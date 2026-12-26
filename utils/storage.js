// utils/storage.js

import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  DEFAULT_ITEM,
  DEFAULT_SETTINGS,
  HABIT_LIMITS,
  STORAGE_KEYS,
} from "../constants/storage";

//helpers

function stripUndefined(obj) {
  return Object.fromEntries(
    Object.entries(obj ?? {}).filter(([, value]) => value !== undefined),
  );
}

async function readJson(key, fallback) {
  try {
    const raw = await AsyncStorage.getItem(key);
    if (raw === null || raw.trim() === "") return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch (e) {
    console.warn("[storage] read error", key, e);
    return fallback;
  }
}

async function writeJson(key, value) {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn("[storage] write error", key, e);
    // Ошибка не выбрасывается повторно, чтобы не вызвать сбой UI.
  }
}

export function todayLocal() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function generateId(existing = []) {
  let id = Date.now().toString();
  while (existing.some((item) => item.id === id)) {
    id = (Number(id) + 1).toString();
  }
  return id;
}

//validation

export function validateItemDraft(draft) {
  if (!draft || typeof draft !== "object" || Array.isArray(draft)) {
    return "Некорректные данные";
  }
  const title = (draft.title ?? "").trim();
  if (title.length < HABIT_LIMITS.minTitleLength) return "Минимум 2 символа";
  if (title.length > HABIT_LIMITS.maxTitleLength) return "Максимум 50 символов";

  if ((draft.description ?? "").length > HABIT_LIMITS.maxDescriptionLength) {
    return "Слишком длинное описание";
  }
  if ((draft.category ?? "").length > HABIT_LIMITS.maxCategoryLength) {
    return "Слишком длинная категория";
  }

  const type = draft.type ?? "habit";
  if (type !== "habit" && type !== "task") return "Некорректный тип";

  const mode = draft.schedule?.mode ?? "weekly";
  if (mode === "weekly") {
    const days = draft.schedule?.weekdays ?? [];
    if (!days.length) return "Выбери хотя бы один день";
    if (days.some((d) => !Number.isInteger(d) || d < 1 || d > 7)) {
      return "Некорректный день";
    }
  } else if (mode === "monthly") {
    const days = draft.schedule?.monthDays ?? [];
    if (!days.length) return "Выбери хотя бы одно число";
    if (days.some((d) => !Number.isInteger(d) || d < 1 || d > 31)) {
      return "Некорректное число";
    }
  } else {
    return "Некорректный режим расписания";
  }

  const before = draft.reminder?.before ?? "none";
  if (!["none", "3h", "2h"].includes(before)) {
    return "Некорректное напоминание";
  }

  const target = draft.targetCount;
  if (target != null && (!Number.isInteger(target) || target < 1)) {
    return "Некорректная цель";
  }

  return null;
}

// items

export async function getItems() {
  const items = await readJson(STORAGE_KEYS.items, []);
  if (!Array.isArray(items)) {
    console.warn("[storage] invalid items structure");
    return [];
  }
  return items;
}

export const saveItems = (items) => writeJson(STORAGE_KEYS.items, items);

export async function getItemById(id) {
  const items = await getItems();
  return items.find((item) => item.id === id) ?? null;
}

export async function addItem(draft) {
  const items = await getItems();
  const cleanDraft = stripUndefined(draft);
  const item = {
    ...DEFAULT_ITEM,
    ...cleanDraft,
    schedule: {
      ...DEFAULT_ITEM.schedule,
      ...stripUndefined(cleanDraft.schedule),
    },
    reminder: {
      ...DEFAULT_ITEM.reminder,
      ...stripUndefined(cleanDraft.reminder),
    },
    id: generateId(items),
    createdAt: todayLocal(),
  };
  await saveItems([...items, item]);
  return item;
}

export async function updateItem(id, patch) {
  const items = await getItems();
  const index = items.findIndex((item) => item.id === id);
  if (index < 0) return null;
  const cleanPatch = stripUndefined(patch);
  const updated = {
    ...items[index],
    ...cleanPatch,
    schedule: {
      ...items[index].schedule,
      ...stripUndefined(cleanPatch.schedule),
    },
    reminder: {
      ...items[index].reminder,
      ...stripUndefined(cleanPatch.reminder),
    },
    id: items[index].id,
    createdAt: items[index].createdAt,
  };
  const next = [...items];
  next[index] = updated;
  await saveItems(next);
  return updated;
}

export async function deleteItem(id) {
  const items = await getItems();
  await saveItems(items.filter((item) => item.id !== id));
  const logs = await getLogs();
  if (logs[id]) {
    delete logs[id];
    await saveLogs(logs);
  }
}

// logs

export async function getLogs() {
  const logs = await readJson(STORAGE_KEYS.logs, {});

  if (!logs || typeof logs !== "object" || Array.isArray(logs)) {
    console.warn("[storage] invalid logs structure");
    return {};
  }

  return logs;
}

export const saveLogs = (logs) => writeJson(STORAGE_KEYS.logs, logs);

export async function getItemLogs(itemId) {
  const logs = await getLogs();
  return logs[itemId] ?? {};
}

export async function setLog(itemId, date, completed) {
  const logs = await getLogs();
  logs[itemId] = { ...(logs[itemId] ?? {}), [date]: !!completed };
  await saveLogs(logs);
}

export async function toggleLog(itemId, date) {
  const logs = await getLogs();
  const current = !!logs[itemId]?.[date];
  logs[itemId] = { ...(logs[itemId] ?? {}), [date]: !current };
  await saveLogs(logs);
  return !current;
}

// settings

export async function getSettings() {
  const stored = await readJson(STORAGE_KEYS.settings, DEFAULT_SETTINGS);
  if (!stored || typeof stored !== "object" || Array.isArray(stored)) {
    return { ...DEFAULT_SETTINGS };
  }
  return {
    ...DEFAULT_SETTINGS,
    ...stored,
    profile: { ...DEFAULT_SETTINGS.profile, ...(stored.profile ?? {}) },
  };
}

export async function updateSettings(patch) {
  const current = await getSettings();
  const next = {
    ...current,
    ...patch,
    profile: { ...current.profile, ...(patch.profile ?? {}) },
  };
  await writeJson(STORAGE_KEYS.settings, next);
  return next;
}

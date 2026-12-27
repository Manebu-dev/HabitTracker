import { DEFAULT_ITEM } from "../constants/storage";
import { todayLocal } from "./storage";

function toDateStr(date) {
  if (!date) return todayLocal();
  if (typeof date === "string") return date.slice(0, 10);
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function parseLocalDate(dateStr) {
  const [y, m, d] = toDateStr(dateStr).split("-").map(Number);
  return new Date(y, m - 1, d);
}

function shiftDays(dateStr, offset) {
  const dt = parseLocalDate(dateStr);
  dt.setDate(dt.getDate() + offset);
  return toDateStr(dt);
}

export function isCompletedOn(logs, itemId, date) {
  if (!logs || !itemId || !date) return false;
  const dateKey = toDateStr(date);
  return logs[itemId]?.[dateKey] === true;
}

export function getItemsForDate(items, date) {
  if (!Array.isArray(items) || !date) return [];
  const targetStr = toDateStr(date);
  const targetDate = parseLocalDate(targetStr);

  const jsDay = targetDate.getDay();
  const weekday = jsDay === 0 ? 7 : jsDay;
  const monthDay = targetDate.getDate();

  return items.filter((item) => {
    if (!item || item.status !== "active") return false;

    if (item.createdAt && targetStr < toDateStr(item.createdAt)) {
      return false;
    }

    const schedule = item.schedule ?? DEFAULT_ITEM.schedule;
    if (!schedule || !schedule.mode) return false;

    if (schedule.mode === "weekly") {
      const days = schedule.weekdays ?? [];
      return Array.isArray(days) && days.includes(weekday);
    }

    if (schedule.mode === "monthly") {
      const days = schedule.monthDays ?? [];
      return Array.isArray(days) && days.includes(monthDay);
    }

    if (schedule.mode === "once") {
      if (!schedule.date) return false;
      return toDateStr(schedule.date) === targetStr;
    }

    return false;
  });
}

// Если сегодня ещё не отмечено (false), серия не обнуляется, а считается до вчерашнего дня включительно.
// Защита от бесконечного цикла: MAX_STREAK_DAYS = 3650.
export function getStreak(logs, itemId, today = todayLocal()) {
  if (!logs || !itemId || !today) return 0;
  const todayStr = toDateStr(today);
  const MAX_STREAK_DAYS = 3650;

  let streak = 0;
  let offset = isCompletedOn(logs, itemId, todayStr) ? 0 : -1;

  for (let i = 0; i < MAX_STREAK_DAYS; i++) {
    const checkDate = shiftDays(todayStr, offset);
    if (isCompletedOn(logs, itemId, checkDate)) {
      streak += 1;
      offset -= 1;
    } else {
      break;
    }
  }

  return streak;
}

export function getLastDays(logs, itemId, today = todayLocal(), n = 5) {
  if (n <= 0) return [];
  const todayStr = toDateStr(today);
  const result = [];

  for (let i = n - 1; i >= 0; i--) {
    const dayStr = shiftDays(todayStr, -i);
    result.push(isCompletedOn(logs, itemId, dayStr));
  }

  return result;
}

// Для MVP done считается за всё время по всем отметкам true у данного itemId.
export function getProgress(logs, item, today) {
  if (!item || item.targetCount == null) return null;

  const itemLogs = logs?.[item.id];
  const done = itemLogs
    ? Object.values(itemLogs).filter((val) => val === true).length
    : 0;

  return {
    done,
    target: item.targetCount,
  };
}

export function filterByStatus(items, status) {
  if (!Array.isArray(items)) return [];
  if (!status || status === "all") return items;
  return items.filter((item) => item.status === status);
}

export function filterByType(items, type) {
  if (!Array.isArray(items)) return [];
  if (!type || type === "all") return items;
  return items.filter((item) => item.type === type);
}
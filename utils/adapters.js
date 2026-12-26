import { DEFAULT_ITEM } from "../constants/storage";
import {
  getLastDays,
  getProgress,
  getStreak,
  isCompletedOn,
} from "./selectors";
import { todayLocal } from "./storage";

export function itemToHabitCard(item, logs, date = todayLocal()) {
  return {
    id: item.id,
    title: item.title,
    icon: item.icon ?? DEFAULT_ITEM.icon,
    color: item.color ?? DEFAULT_ITEM.color,
    time: item.time ?? DEFAULT_ITEM.time,
    showPercent: Boolean(item.showPercent ?? DEFAULT_ITEM.showPercent),
    completedToday: isCompletedOn(logs, item.id, date),
    streak: getStreak(logs, item.id, date),
    lastDays: getLastDays(logs, item.id, date, 5),
    progress: getProgress(logs, item, date),
  };
}

export function itemToTaskCard(item, logs, date = todayLocal()) {
  return {
    id: item.id,
    title: item.title,
    icon: item.icon ?? DEFAULT_ITEM.icon,
    time: item.time ?? DEFAULT_ITEM.time,
    showPercent: Boolean(item.showPercent ?? DEFAULT_ITEM.showPercent),
    completed: isCompletedOn(logs, item.id, date),
  };
}

export function toItemDraft(formState = {}) {
  const mode =
    formState.schedule?.mode ?? formState.scheduleMode ?? DEFAULT_ITEM.schedule.mode;

  let schedule;
  if (mode === "monthly") {
    schedule = {
      mode: "monthly",
      monthDays: formState.schedule?.monthDays ?? formState.monthDays ?? [],
    };
  } else if (mode === "once") {
    const rawDate = formState.schedule?.date ?? formState.date ?? null;
    schedule = {
      mode: "once",
      date: rawDate ? String(rawDate).slice(0, 10) : todayLocal(),
    };
  } else {
    schedule = {
      mode: "weekly",
      weekdays:
        formState.schedule?.weekdays ??
        formState.weekdays ??
        DEFAULT_ITEM.schedule.weekdays,
    };
  }

  const rawBefore =
    formState.reminder?.before ?? formState.reminderBefore ?? DEFAULT_ITEM.reminder.before;
  const before = ["none", "3h", "2h"].includes(rawBefore) ? rawBefore : "none";

  const rawTarget = formState.targetCount;
  const parsedTarget =
    rawTarget === "" || rawTarget == null ? null : Number(rawTarget);
  const targetCount =
    parsedTarget != null && Number.isInteger(parsedTarget) && parsedTarget >= 1
      ? parsedTarget
      : null;

  const rawTime = formState.time;
  const time =
    typeof rawTime === "string" && rawTime.trim() !== "" ? rawTime.trim() : DEFAULT_ITEM.time;

  return {
    type: formState.type === "task" ? "task" : DEFAULT_ITEM.type,
    title: String(formState.title ?? "").trim(),
    description: String(formState.description ?? "").trim(),
    icon: formState.icon ?? formState.emoji ?? DEFAULT_ITEM.icon,
    color: formState.color ?? DEFAULT_ITEM.color,
    category: String(formState.category ?? DEFAULT_ITEM.category).trim(),
    time,
    showPercent: Boolean(formState.showPercent ?? DEFAULT_ITEM.showPercent),
    schedule,
    reminder: {
      enabled: Boolean(
        formState.reminder?.enabled ?? formState.reminderEnabled ?? (before !== "none")
      ),
      before,
    },
    targetCount,
  };
}
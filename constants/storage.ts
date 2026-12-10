export const STORAGE_KEYS = {
  habits: 'habit_tracker:habits:v1',
  logs: 'habit_tracker:logs:v1',
} as const;

export const HABIT_LIMITS = {
  minTitleLength: 2,
  maxTitleLength: 50,
  maxActiveFree: 7,
} as const;

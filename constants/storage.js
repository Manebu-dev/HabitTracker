export const STORAGE_KEYS = {
  items: "habit_tracker:items:v1",
  logs: "habit_tracker:logs:v1",
  settings: "habit_tracker:settings:v1",
};

export const HABIT_LIMITS = {
  minTitleLength: 2,
  maxTitleLength: 50,
  maxDescriptionLength: 200,
  maxCategoryLength: 30,
};

export const DEFAULT_SETTINGS = {
  profile: { name: "", email: "", avatarLetter: "" },
  theme: "dark",
  notificationsEnabled: true,
};

export const DEFAULT_ITEM = {
  type: "habit",
  description: "",
  icon: "✅",
  color: "#3B82F6",
  category: "",
  time: null, // "HH:MM" | null
  showPercent: false,
  schedule: { mode: "weekly", weekdays: [1, 2, 3, 4, 5, 6, 7] }, // mode: 'weekly' | 'monthly' | 'once', date?: 'YYYY-MM-DD'
  reminder: { enabled: false, before: "none" },
  targetCount: null,
  status: "active",
};
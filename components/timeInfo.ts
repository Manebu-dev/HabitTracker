import { useEffect, useState } from 'react';

export type BellState = 'none' | 'outline' | 'filled';

// За сколько минут до события приходит напоминание
const REMINDER_MINUTES: Record<string, number> = {
  'За час': 60,
  'За 2 часа': 120,
};

function plural(n: number, one: string, few: string, many: string) {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
}

// 32 минуты / 1 ч 20 мин / 2 часа / 3 дня
function formatDuration(totalMin: number): string {
  if (totalMin < 60) {
    return `${totalMin} ${plural(totalMin, 'минуту', 'минуты', 'минут')}`;
  }
  if (totalMin < 1440) {
    const h = Math.floor(totalMin / 60);
    const m = totalMin % 60;
    return m ? `${h} ч ${m} мин` : `${h} ${plural(h, 'час', 'часа', 'часов')}`;
  }
  const d = Math.floor(totalMin / 1440);
  return `${d} ${plural(d, 'день', 'дня', 'дней')}`;
}

// Когда событие должно произойти: время + (необязательно) дата ГГГГ-ММ-ДД.
// Без даты берётся сегодняшний день.
function getTargetDate(time: string, date: string | null | undefined, now: Date) {
  const match = /^(\d{2}):(\d{2})$/.exec(time);
  if (!match) return null;

  const hours = Number(match[1]);
  const minutes = Number(match[2]);

  const base = new Date(now);
  if (date) {
    const [y, m, d] = date.split('-').map(Number);
    base.setFullYear(y, m - 1, d);
  }
  base.setHours(hours, minutes, 0, 0);
  return base;
}

export type TimeInfo = {
  timeText: string | null;   // «16:00»
  relative: string | null;   // «через 32 минуты» или «10 минут назад»
  bell: BellState;           // none — не показывать, outline — ещё не было, filled — уже было
};

export function getTimeInfo(
  time: string | null | undefined,
  reminder: string | undefined,
  date: string | null | undefined,
  now: Date
): TimeInfo {
  const empty: TimeInfo = { timeText: null, relative: null, bell: 'none' };
  if (!time) return empty;

  const target = getTargetDate(time, date, now);
  if (!target) return empty;

  const diff = Math.round((target.getTime() - now.getTime()) / 60000);

  const relative =
    diff === 0
      ? 'сейчас'
      : diff > 0
        ? `через ${formatDuration(diff)}`
        : `${formatDuration(-diff)} назад`;

  const offset = REMINDER_MINUTES[reminder ?? ''];
  const bell: BellState =
    offset === undefined ? 'none' : diff <= offset ? 'filled' : 'outline';

  return { timeText: time, relative, bell };
}

// Текущее время телефона, обновляется раз в полминуты
export function useNow(enabled = true, intervalMs = 30000) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    if (!enabled) return;
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), intervalMs);
    return () => clearInterval(id);
  }, [enabled, intervalMs]);

  return now;
}
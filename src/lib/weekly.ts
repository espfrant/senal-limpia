export interface IsoWeekInfo {
  isoYear: number;
  isoWeek: number;
  editionId: string;
  weekIndex: number;
  weekStartIso: string;
  nextRotationIso: string;
  formattedRangeEs: string;
}

const MONTHS_SHORT_ES = [
  'ene',
  'feb',
  'mar',
  'abr',
  'may',
  'jun',
  'jul',
  'ago',
  'sep',
  'oct',
  'nov',
  'dic',
] as const;

const MS_PER_DAY = 86_400_000;
const MS_PER_WEEK = 7 * MS_PER_DAY;
// Monday 1970-01-05T00:00:00Z — monotonic anchor for continuous week rotation across year boundaries
const MONOTONIC_MONDAY_EPOCH_MS = Date.UTC(1970, 0, 5);

export function getIsoWeekInfo(date: Date = new Date()): IsoWeekInfo {
  const utcDay = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
  const d = new Date(utcDay);
  const dayNum = d.getUTCDay() || 7; // Monday = 1 .. Sunday = 7

  // ISO week belongs to the year containing its Thursday
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const isoYear = d.getUTCFullYear();
  const yearStart = Date.UTC(isoYear, 0, 1);
  const isoWeek = Math.ceil(((d.getTime() - yearStart) / MS_PER_DAY + 1) / 7);

  // Monday 00:00 UTC of this ISO week
  const mondayMs = utcDay - (dayNum - 1) * MS_PER_DAY;
  const monday = new Date(mondayMs);
  const sunday = new Date(mondayMs + 6 * MS_PER_DAY);
  const nextMonday = new Date(mondayMs + MS_PER_WEEK);
  nextMonday.setUTCHours(7, 0, 0, 0);

  const weekIndex = Math.floor((mondayMs - MONOTONIC_MONDAY_EPOCH_MS) / MS_PER_WEEK);
  const paddedWeek = String(isoWeek).padStart(2, '0');

  const startDay = monday.getUTCDate();
  const endDay = sunday.getUTCDate();
  const startMonth = MONTHS_SHORT_ES[monday.getUTCMonth()];
  const endMonth = MONTHS_SHORT_ES[sunday.getUTCMonth()];
  const endYear = sunday.getUTCFullYear();

  const formattedRangeEs =
    monday.getUTCMonth() === sunday.getUTCMonth()
      ? `${startDay} – ${endDay} ${endMonth} ${endYear}`
      : `${startDay} ${startMonth} – ${endDay} ${endMonth} ${endYear}`;

  return {
    isoYear,
    isoWeek,
    editionId: `${isoYear}-W${paddedWeek}`,
    weekIndex,
    weekStartIso: monday.toISOString(),
    nextRotationIso: nextMonday.toISOString(),
    formattedRangeEs,
  };
}

export function pickWeeklyItem<T>(items: readonly T[], weekIndex: number, offset = 0): T {
  if (items.length === 0) {
    throw new Error('Cannot pick weekly item from an empty list');
  }
  const len = items.length;
  const idx = (((weekIndex + offset) % len) + len) % len;
  return items[idx];
}

export function formatRelativeDateEs(isoDate: string, now: Date = new Date()): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return '';
  }
  const diffDays = Math.floor((now.getTime() - parsed.getTime()) / MS_PER_DAY);
  if (diffDays <= 0) {
    return 'hoy';
  }
  if (diffDays === 1) {
    return 'ayer';
  }
  if (diffDays <= 14) {
    return `hace ${diffDays} días`;
  }
  return `${parsed.getUTCDate()} ${MONTHS_SHORT_ES[parsed.getUTCMonth()]}`;
}

export function formatShortDateEs(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return '';
  }
  return `${parsed.getUTCDate()} ${MONTHS_SHORT_ES[parsed.getUTCMonth()]} ${parsed.getUTCFullYear()}`;
}

import { addDays, addMonths, daysInMonth, formatDate, monthGrid, parseDate, type CalendarDate, type CalendarGridOptions } from '@en-reve/primitives/interactions/calendar.js';

/** Private calendar boundary. Public values remain ISO dates, never display fields. */
export interface CalendarFields {
  readonly calendar: 'gregory' | 'buddhist';
  readonly era: 'ce' | 'be';
  readonly year: number;
  readonly monthCode: string;
  readonly day: number;
}

export type CalendarAdapter = {
  id: string;
  minimum: string;
  maximum: string;
  supported: (date: CalendarDate) => boolean;
  toFields: (date: CalendarDate) => CalendarFields;
  fromFields: (fields: CalendarFields) => CalendarDate;
  dayIdentity: (date: CalendarDate) => number;
  daysInMonth: (fields: CalendarFields) => number;
  addDays: (date: CalendarDate, delta: number) => CalendarDate;
  addMonths: (date: CalendarDate, delta: number) => CalendarDate;
  grid: (date: CalendarDate, options: CalendarGridOptions) => ReturnType<typeof monthGrid>;
  format: (date: CalendarDate, options: Intl.DateTimeFormatOptions) => string;
};

const adapterCache = new Map<string, CalendarAdapter>();
const defaultResolvedOptions = Intl.DateTimeFormat.prototype.resolvedOptions;

function optionsKey(options: Intl.DateTimeFormatOptions): string {
  return `${options.weekday ?? ''}|${options.era ?? ''}|${options.year ?? ''}|${options.month ?? ''}|${options.day ?? ''}`;
}

export function calendarAdapter(id: string, locale = 'en'): CalendarAdapter {
  if (id !== 'gregory' && id !== 'buddhist') throw new RangeError(`Unsupported calendar: ${id}.`);
  const canCache = Intl.DateTimeFormat.prototype.resolvedOptions === defaultResolvedOptions;
  const cacheKey = `${id}\0${locale}`;
  if (canCache) {
    const cached = adapterCache.get(cacheKey);
    if (cached) return cached;
  }
  const formatters = new Map<string, Intl.DateTimeFormat>();
  const formatter = (options: Intl.DateTimeFormatOptions) => {
    const key = optionsKey(options), existing = formatters.get(key);
    if (existing) return existing;
    const result = new Intl.DateTimeFormat(locale, { ...options, calendar: id, timeZone: 'UTC' });
    if (result.resolvedOptions().calendar !== id) throw new RangeError(`Calendar data unavailable: ${id}.`);
    formatters.set(key, result);
    return result;
  };
  formatter({ year: 'numeric' });
  const minYear = id === 'buddhist' ? 1941 : 1;
  const minimum = id === 'buddhist' ? '1941-01-01' : '0001-01-01';
  const maximum = '9999-12-31';
  const offset = id === 'buddhist' ? 543 : 0;
  const era = id === 'buddhist' ? 'be' : 'ce';
  const scratch = new Date(0);
  function dayIdentity(date: CalendarDate): number {
    checked(date);
    scratch.setUTCFullYear(date.year, date.month - 1, date.day);
    return scratch.getTime() / 86_400_000;
  }
  function moveDays(date: CalendarDate, delta: number): CalendarDate {
    const result = checked(addDays(checked(date), delta));
    if (dayIdentity(result) - dayIdentity(date) !== delta) throw new RangeError('Day navigation exceeds the supported calendar interval.');
    return result;
  }
  function moveMonths(date: CalendarDate, delta: number): CalendarDate {
    const result = checked(addMonths(checked(date), delta));
    if ((result.year - date.year) * 12 + result.month - date.month !== delta) throw new RangeError('Month navigation exceeds the supported calendar interval.');
    return result;
  }
  function supported(date: CalendarDate): boolean {
    return Number.isInteger(date.year) && date.year >= minYear && date.year <= 9999
      && Number.isInteger(date.month) && date.month >= 1 && date.month <= 12
      && Number.isInteger(date.day) && date.day >= 1 && date.day <= daysInMonth(date.year, date.month);
  }
  function checked(date: CalendarDate): CalendarDate {
    if (!supported(date)) throw new RangeError(`${id} supports ISO ${minimum} through ${maximum}.`);
    return date;
  }
  function toFields(date: CalendarDate): CalendarFields {
    checked(date);
    return { calendar: id as 'gregory' | 'buddhist', era, year: date.year + offset, monthCode: `M${String(date.month).padStart(2, '0')}`, day: date.day };
  }
  function fromFields(fields: CalendarFields): CalendarDate {
    if (fields.calendar !== id || fields.era !== era || !/^M(0[1-9]|1[0-2])$/.test(fields.monthCode)) throw new RangeError('Invalid calendar fields.');
    return checked({ year: fields.year - offset, month: Number(fields.monthCode.slice(1)), day: fields.day });
  }
  const asciiDayDigits = id === 'gregory' && /^en(?:[-_]|$)/i.test(locale);
  const formattedCache = new Map<string, string>();
  const adapter: CalendarAdapter = {
    id, minimum, maximum, supported, toFields, fromFields, dayIdentity,
    daysInMonth: (fields: CalendarFields) => { const date = fromFields({ ...fields, day: 1 }); return daysInMonth(date.year, date.month); },
    addDays: moveDays,
    addMonths: moveMonths,
    grid: (date: CalendarDate, options: CalendarGridOptions) => monthGrid(checked(date), options).map(day => day.date && !supported(day.date) ? { date: undefined, value: '', inMonth: false, disabled: true } : day),
    format: (date: CalendarDate, options: Intl.DateTimeFormatOptions) => {
      checked(date);
      if (asciiDayDigits && options.day === 'numeric' && !options.weekday && !options.year && !options.month && !options.era) {
        return String(date.day);
      }
      const key = `${date.year}-${date.month}-${date.day}|${optionsKey(options)}`;
      const hit = formattedCache.get(key);
      if (hit !== undefined) return hit;
      scratch.setUTCFullYear(date.year, date.month - 1, date.day);
      const formatted = formatter(options).format(scratch);
      if (formattedCache.size < 256) formattedCache.set(key, formatted);
      return formatted;
    },
  };
  if (canCache && adapterCache.size < 32) adapterCache.set(cacheKey, adapter);
  return adapter;
}

/** User-visible fallback, without silently substituting another calendar. */
export function calendarConfiguration(calendar: string, locale: string, value?: string) {
  try {
    const adapter = calendarAdapter(calendar, locale);
    const date = value ? parseDate(value) : undefined;
    if (date && !adapter.supported(date)) return { error: `${calendar} supports ISO ${adapter.minimum} through ${adapter.maximum}.` };
    return { adapter };
  } catch {
    return { error: `Calendar “${calendar}” is unsupported or its locale data is unavailable.` };
  }
}

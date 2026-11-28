/** A string of exactly `length` characters (default filler "a"). */
export const repeat = (length: number, char = 'a'): string => char.repeat(length);

/** A string of digits of exactly `length` characters, handy for phone numbers. */
export const digits = (length: number): string => '1'.repeat(length);

/** Add `days` to today and return YYYY-MM-DD (used for check-in/out dates). */
export function isoDateFromToday(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

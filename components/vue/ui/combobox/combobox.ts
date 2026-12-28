/** One value, several, or none, always as a list. */
export function selectedValues<T>(value: T | T[] | null | undefined): T[] {
  if (Array.isArray(value)) return value
  return value === undefined || value === null || value === "" ? [] : [value]
}

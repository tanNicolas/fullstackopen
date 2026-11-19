export function parseCommaList(value: FormDataEntryValue | null): string[] {
  if (typeof value !== 'string') return [];
  return value
    .split(',')
    .map(item => item.trim())
    .filter(Boolean);
}

export function isString(value: unknown): value is string {
  return typeof value === 'string';
}

export function isNumer(value: unknown): value is number {
  return typeof value === 'number';
}

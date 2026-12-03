/** Международный формат: необязательный «+», 7–15 цифр (E.164), допускаются пробелы, скобки, дефисы. */
export function normalizePhone(value: string): string {
  return value.replace(/[\s\-().]/g, '')
}

export function isValidPhone(value: string): boolean {
  return /^\+?\d{7,15}$/.test(normalizePhone(value))
}
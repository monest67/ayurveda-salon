import { siteConfig } from '../config/siteConfig'

/**
 * «Сегодня» в часовом поясе салона в формате YYYY-MM-DD.
 * Если пояс не задан или некорректен — локальный день посетителя.
 * Никаких toISOString(): исключаем сдвиг даты из-за UTC.
 */
export function getSalonTodayISO(): string {
  const tz = siteConfig.salonTimeZone.trim()
  if (tz) {
    try {
      const parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: tz,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      }).formatToParts(new Date())
      const get = (type: string) => parts.find((p) => p.type === type)?.value ?? ''
      const y = get('year')
      const m = get('month')
      const d = get('day')
      if (y && m && d) return `${y}-${m}-${d}`
    } catch {
      /* некорректный timeZone — переходим к локальной дате */
    }
  }
  const now = new Date()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${m}-${d}`
}

/** YYYY-MM-DD → DD.MM.YYYY для читаемого текста заявки (без Date, без TZ-сдвигов). */
export function formatDateHuman(iso: string): string {
  const [y, m, d] = iso.split('-')
  return y && m && d ? `${d}.${m}.${y}` : iso
}
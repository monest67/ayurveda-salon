import { siteConfig } from '../config/siteConfig'
import { formatDateHuman } from '../utils/date'
import { normalizePhone } from '../utils/validation'

export interface BookingPayload {
  name: string
  phone: string
  serviceId: string
  serviceTitle: string
  date: string // YYYY-MM-DD, пожелание клиента
  time: string // HH:MM, пожелание клиента
  comment: string
}

export type BookingChannel = 'api' | 'whatsapp' | 'none'

export type BookingOutcome =
  | { kind: 'api-success' }
  | { kind: 'whatsapp-ready'; url: string }
  | { kind: 'unavailable' }

export function getBookingChannel(): BookingChannel {
  if (siteConfig.bookingApiUrl.trim()) return 'api'
  if (siteConfig.whatsappPhone.trim()) return 'whatsapp'
  return 'none'
}

export function buildWhatsAppUrl(p: BookingPayload): string {
  const phone = siteConfig.whatsappPhone.replace(/\D/g, '')
  const lines = [
    'Здравствуйте! Хочу записаться на процедуру.',
    '',
    `Имя: ${p.name}`,
    `Телефон: ${p.phone}`,
    `Процедура: ${p.serviceTitle}`,
    `Желаемая дата: ${formatDateHuman(p.date)}`,
    `Желаемое время: ${p.time}`
  ]
  if (p.comment) lines.push(`Комментарий: ${p.comment}`)
  lines.push('', 'Дата и время — пожелание. Подтвердите, пожалуйста, удобное время.')
  return `https://wa.me/${phone}?text=${encodeURIComponent(lines.join('\n'))}`
}

export async function submitBooking(p: BookingPayload): Promise<BookingOutcome> {
  const channel = getBookingChannel()

  if (channel === 'api') {
    const controller = new AbortController()
    const timer = window.setTimeout(() => controller.abort(), 15000)
    let res: Response
    try {
      res = await fetch(siteConfig.bookingApiUrl.trim(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          name: p.name,
          phone: normalizePhone(p.phone),
          service: p.serviceTitle,
          serviceId: p.serviceId,
          date: p.date,
          time: p.time,
          comment: p.comment,
          source: 'website'
        })
      })
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        throw new Error('Сервер не отвечает. Попробуйте ещё раз чуть позже.')
      }
      throw new Error('Не удалось отправить заявку. Проверьте соединение и попробуйте ещё раз.')
    } finally {
      window.clearTimeout(timer)
    }

    if (!res.ok) {
      throw new Error(`Сервер вернул ошибку (${res.status}). Попробуйте позже или свяжитесь с нами напрямую.`)
    }
    // Необязательный JSON-ответ вида { success: boolean, message?: string }
    try {
      const data = (await res.json()) as { success?: boolean; message?: string }
      if (data && data.success === false) {
        throw new Error(data.message || 'Сервер отклонил заявку. Попробуйте ещё раз.')
      }
    } catch (err) {
      if (err instanceof Error && !(err instanceof SyntaxError)) throw err
      /* тело не JSON — считаем 2xx успешным */
    }
    return { kind: 'api-success' }
  }

  if (channel === 'whatsapp') {
    return { kind: 'whatsapp-ready', url: buildWhatsAppUrl(p) }
  }

  return { kind: 'unavailable' }
}
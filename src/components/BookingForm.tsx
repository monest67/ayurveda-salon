import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { services } from '../config/siteConfig'
import { getBookingChannel, submitBooking } from '../services/bookingService'
import type { BookingPayload } from '../services/bookingService'
import { getSalonTodayISO } from '../utils/date'
import { isValidPhone } from '../utils/validation'
import { revealDelay } from '../hooks/useReveal'
import { ArrowIcon, CheckIcon, InfoIcon, WhatsAppIcon } from './icons'

export interface ServiceRequest {
  id: string
  at: number
}

interface Props {
  requestedService: ServiceRequest | null
}

type Status = 'idle' | 'sending' | 'success' | 'whatsapp' | 'unavailable' | 'error'

interface Fields {
  name: string
  phone: string
  serviceId: string
  date: string
  time: string
  comment: string
  consent: boolean
}

const emptyFields: Fields = {
  name: '',
  phone: '',
  serviceId: '',
  date: '',
  time: '',
  comment: '',
  consent: false
}

type Errors = Partial<Record<keyof Fields, string>>

export default function BookingForm({ requestedService }: Props) {
  const [fields, setFields] = useState<Fields>(emptyFields)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [errorMsg, setErrorMsg] = useState('')
  const [waUrl, setWaUrl] = useState('')
  const [highlight, setHighlight] = useState(false)

  const minDate = useMemo(() => getSalonTodayISO(), [])
  const channel = getBookingChannel()

  useEffect(() => {
    if (!requestedService) return
    setFields((f) => ({ ...f, serviceId: requestedService.id }))
    setStatus((s) => (s === 'sending' ? s : 'idle'))
    setHighlight(true)
    const t = window.setTimeout(() => setHighlight(false), 1400)
    return () => window.clearTimeout(t)
  }, [requestedService])

  const set = <K extends keyof Fields>(key: K, value: Fields[K]) => {
    setFields((f) => ({ ...f, [key]: value }))
    setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const validate = (): Errors => {
    const e: Errors = {}
    if (fields.name.trim().length < 2) e.name = 'Пожалуйста, укажите имя.'
    if (!isValidPhone(fields.phone)) e.phone = 'Введите корректный номер, например +7 900 000-00-00.'
    if (!fields.serviceId) e.serviceId = 'Выберите процедуру из списка.'
    const today = getSalonTodayISO()
    if (!fields.date) e.date = 'Выберите желаемую дату.'
    else if (fields.date < today) e.date = 'Эта дата уже прошла. Выберите сегодня или позже.'
    if (!fields.time) e.time = 'Укажите удобное время.'
    if (!fields.consent) e.consent = 'Для отправки необходимо согласие на обработку данных.'
    return e
  }

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault()
    if (status === 'sending') return

    const e = validate()
    setErrors(e)
    const firstKey = (Object.keys(e) as (keyof Fields)[]).find((k) => e[k])
    if (firstKey) {
      document.getElementById(`booking-${firstKey}`)?.focus()
      return
    }

    if (channel === 'none') {
      // Ничего не отправляем и не сохраняем.
      setStatus('unavailable')
      return
    }

    const service = services.find((s) => s.id === fields.serviceId)
    const payload: BookingPayload = {
      name: fields.name.trim(),
      phone: fields.phone.trim(),
      serviceId: fields.serviceId,
      serviceTitle: service?.title ?? fields.serviceId,
      date: fields.date,
      time: fields.time,
      comment: fields.comment.trim()
    }

    setStatus('sending')
    setErrorMsg('')
    try {
      const outcome = await submitBooking(payload)
      if (outcome.kind === 'api-success') {
        setStatus('success')
      } else if (outcome.kind === 'whatsapp-ready') {
        setWaUrl(outcome.url)
        window.open(outcome.url, '_blank', 'noopener,noreferrer')
        setStatus('whatsapp')
      } else {
        setStatus('unavailable')
      }
    } catch (err) {
      setStatus('error')
      setErrorMsg(err instanceof Error ? err.message : 'Не удалось отправить заявку. Попробуйте ещё раз.')
    }
  }

  const reset = () => {
    setFields(emptyFields)
    setErrors({})
    setErrorMsg('')
    setStatus('idle')
  }

  const err = (key: keyof Fields) =>
    errors[key] ? (
      <p className="field__error" id={`booking-${key}-error`}>{errors[key]}</p>
    ) : null

  return (
    <section id="booking" className="booking">
      <div className="container booking__grid">
        <div className="booking__intro">
          <span className="eyebrow" data-reveal>Запись на процедуру</span>
          <h2 data-reveal style={revealDelay(80)}>
            Выделите время <em>для себя</em>
          </h2>
          <p className="booking__lead" data-reveal style={revealDelay(160)}>
            Оставьте заявку, и мы поможем согласовать удобное время для процедуры.
          </p>
          <div className="booking__note" data-reveal style={revealDelay(240)}>
            <InfoIcon size={20} />
            <p>
              Дата и время в заявке — ваше пожелание, а не подтверждённый интервал.
              Мы свяжемся с вами и согласуем удобное время — до подтверждения запись
              не считается окончательной.
            </p>
          </div>
        </div>

        <div
          className={`booking__card${highlight ? ' is-highlight' : ''}`}
          data-reveal
          style={revealDelay(140)}
        >
          {status === 'success' ? (
            <div className="form-status" role="status">
              <span className="form-status__icon form-status__icon--success"><CheckIcon size={26} /></span>
              <h3>Спасибо за заявку!</h3>
              <p>
                Ваша заявка успешно отправлена. Мы свяжемся с вами, чтобы подтвердить
                удобное время процедуры.
              </p>
              <button type="button" className="btn btn--ghost" onClick={reset}>
                Отправить ещё одну заявку
              </button>
            </div>
          ) : status === 'whatsapp' ? (
            <div className="form-status" role="status">
              <span className="form-status__icon"><WhatsAppIcon size={26} /></span>
              <h3>Сообщение готово</h3>
              <p>
                Мы подготовили сообщение с вашей заявкой. Проверьте данные и нажмите
                кнопку отправки в WhatsApp. Если окно не открылось автоматически —
                используйте кнопку ниже.
              </p>
              <a className="btn btn--primary" href={waUrl} target="_blank" rel="noopener noreferrer">
                Открыть WhatsApp
                <ArrowIcon />
              </a>
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => setStatus('idle')}>
                Вернуться к форме
              </button>
            </div>
          ) : status === 'unavailable' ? (
            <div className="form-status" role="status">
              <span className="form-status__icon"><InfoIcon size={26} /></span>
              <h3>Онлайн-запись пока не подключена</h3>
              <p>
                Онлайн-запись пока не подключена. Информация для связи появится здесь
                после настройки контактов.
              </p>
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => setStatus('idle')}>
                Вернуться к форме
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate>
              <div className="form-row">
                <div className={`field${errors.name ? ' field--error' : ''}`}>
                  <label htmlFor="booking-name">Имя</label>
                  <input
                    id="booking-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Как к вам обращаться"
                    value={fields.name}
                    onChange={(e) => set('name', e.target.value)}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'booking-name-error' : undefined}
                  />
                  {err('name')}
                </div>
                <div className={`field${errors.phone ? ' field--error' : ''}`}>
                  <label htmlFor="booking-phone">Номер телефона</label>
                  <input
                    id="booking-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="+7 900 000-00-00"
                    value={fields.phone}
                    onChange={(e) => set('phone', e.target.value)}
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? 'booking-phone-error' : undefined}
                  />
                  {err('phone')}
                </div>
              </div>

              <div className={`field${errors.serviceId ? ' field--error' : ''}`}>
                <label htmlFor="booking-serviceId">Процедура</label>
                <div className="select-wrap">
                  <select
                    id="booking-serviceId"
                    value={fields.serviceId}
                    onChange={(e) => set('serviceId', e.target.value)}
                    aria-invalid={!!errors.serviceId}
                    aria-describedby={errors.serviceId ? 'booking-serviceId-error' : undefined}
                  >
                    <option value="" disabled>Выберите процедуру</option>
                    {services.map((s) => (
                      <option key={s.id} value={s.id}>{s.title}</option>
                    ))}
                  </select>
                </div>
                {err('serviceId')}
              </div>

              <div className="form-row">
                <div className={`field${errors.date ? ' field--error' : ''}`}>
                  <label htmlFor="booking-date">Желаемая дата</label>
                  <input
                    id="booking-date"
                    type="date"
                    min={minDate}
                    value={fields.date}
                    onChange={(e) => set('date', e.target.value)}
                    aria-invalid={!!errors.date}
                    aria-describedby={errors.date ? 'booking-date-error' : undefined}
                  />
                  {err('date')}
                </div>
                <div className={`field${errors.time ? ' field--error' : ''}`}>
                  <label htmlFor="booking-time">Предпочтительное время</label>
                  <input
                    id="booking-time"
                    type="time"
                    value={fields.time}
                    onChange={(e) => set('time', e.target.value)}
                    aria-invalid={!!errors.time}
                    aria-describedby={errors.time ? 'booking-time-error' : undefined}
                  />
                  {err('time')}
                </div>
              </div>
              <p className="form-hint">Дата и время — пожелание, мы подтвердим их при согласовании.</p>

              <div className="field">
                <label htmlFor="booking-comment">
                  Комментарий <span className="label-optional">необязательно</span>
                </label>
                <textarea
                  id="booking-comment"
                  rows={3}
                  placeholder="Пожелания, вопросы, удобное время для звонка…"
                  value={fields.comment}
                  onChange={(e) => set('comment', e.target.value)}
                />
              </div>

              <div className={`consent${errors.consent ? ' consent--error' : ''}`}>
                <input
                  id="booking-consent"
                  type="checkbox"
                  checked={fields.consent}
                  onChange={(e) => set('consent', e.target.checked)}
                  aria-invalid={!!errors.consent}
                  aria-describedby={errors.consent ? 'booking-consent-error' : undefined}
                />
                <span className="consent__box" aria-hidden="true"><CheckIcon size={12} /></span>
                <label htmlFor="booking-consent">
                  Я согласен(на) на обработку персональных данных.{' '}
                  <a href="#/privacy">Политика конфиденциальности</a>
                </label>
              </div>
              {err('consent')}

              {status === 'error' && (
                <div className="form-alert" role="alert">
                  <InfoIcon size={18} />
                  <p>{errorMsg}</p>
                </div>
              )}

              <button type="submit" className="btn btn--primary btn--block" disabled={status === 'sending'}>
                {status === 'sending' ? (
                  <><span className="spinner" aria-hidden="true" />Отправляем…</>
                ) : (
                  <>Отправить заявку<ArrowIcon /></>
                )}
              </button>

              {channel === 'none' && (
                <p className="form-hint form-hint--center">
                  Онлайн-запись пока не подключена: данные не отправляются и не сохраняются.
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
import { siteConfig } from '../config/siteConfig'
import { revealDelay } from '../hooks/useReveal'
import { ArrowIcon, ClockIcon, PhoneIcon, PinIcon, ShareIcon, WhatsAppIcon } from './icons'

interface Props {
  onBook: (serviceId?: string) => void
}

export default function Contacts({ onBook }: Props) {
  const phone = siteConfig.salonPhone.trim()
  const address = siteConfig.salonAddress.trim()
  const hours = siteConfig.workingHours.trim()
  const wa = siteConfig.whatsappPhone.replace(/\D/g, '')
  const socials = [
    { label: 'Telegram', url: siteConfig.socials.telegram.trim() },
    { label: 'Instagram', url: siteConfig.socials.instagram.trim() },
    { label: 'VK', url: siteConfig.socials.vk.trim() }
  ].filter((s) => s.url)

  return (
    <section id="contacts" className="contacts">
      <div className="container">
        <div className="contacts__head" data-reveal>
          <span className="eyebrow eyebrow--light">Контакты</span>
          <h2>
            Ваше время для гармонии <em>начинается здесь</em>
          </h2>
          <p>Сделайте первый шаг навстречу отдыху и заботе о себе.</p>
        </div>

        <div className="contacts__grid">
          <div className="contact-item" data-reveal>
            <span className="contact-item__icon"><PhoneIcon /></span>
            <div>
              <span className="contact-item__label">Телефон</span>
              {phone ? (
                <a href={`tel:${phone.replace(/[^\d+]/g, '')}`}>{phone}</a>
              ) : (
                <span className="placeholder">[УКАЗАТЬ ТЕЛЕФОН]</span>
              )}
            </div>
          </div>

          <div className="contact-item" data-reveal style={revealDelay(80)}>
            <span className="contact-item__icon"><PinIcon /></span>
            <div>
              <span className="contact-item__label">Адрес</span>
              {address ? <span>{address}</span> : <span className="placeholder">[УКАЗАТЬ АДРЕС]</span>}
            </div>
          </div>

          <div className="contact-item" data-reveal style={revealDelay(160)}>
            <span className="contact-item__icon"><ClockIcon /></span>
            <div>
              <span className="contact-item__label">График работы</span>
              {hours ? <span>{hours}</span> : <span className="placeholder">[УКАЗАТЬ ГРАФИК]</span>}
            </div>
          </div>

          <div className="contact-item" data-reveal style={revealDelay(240)}>
            <span className="contact-item__icon"><WhatsAppIcon /></span>
            <div>
              <span className="contact-item__label">WhatsApp</span>
              {wa ? (
                <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer">
                  Написать в WhatsApp
                </a>
              ) : (
                <span className="placeholder">[УКАЗАТЬ ССЫЛКУ]</span>
              )}
            </div>
          </div>

          <div className="contact-item" data-reveal style={revealDelay(320)}>
            <span className="contact-item__icon"><ShareIcon /></span>
            <div>
              <span className="contact-item__label">Социальные сети</span>
              {socials.length ? (
                <span className="socials">
                  {socials.map((s) => (
                    <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer">
                      {s.label}
                    </a>
                  ))}
                </span>
              ) : (
                <span className="placeholder">[УКАЗАТЬ ССЫЛКИ]</span>
              )}
            </div>
          </div>
        </div>

        <div className="contacts__cta" data-reveal>
          <button type="button" className="btn btn--gold btn--lg" onClick={() => onBook()}>
            Записаться на процедуру
            <ArrowIcon />
          </button>
        </div>
      </div>
    </section>
  )
}
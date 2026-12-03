import { getService } from '../config/siteConfig'
import { revealDelay } from '../hooks/useReveal'
import Photo from './Photo'
import PriceBlock from './PriceBlock'
import { DropIcon, LotusIcon, PersonIcon } from './icons'

interface Props {
  onBook: (serviceId?: string) => void
}

export default function Services({ onBook }: Props) {
  const shirodhara = getService('shirodhara')
  const compact = [
    { service: getService('abhyanga'), num: '01', Icon: DropIcon },
    { service: getService('head-shoulders'), num: '04', Icon: PersonIcon },
    { service: getService('padabhyanga'), num: '05', Icon: LotusIcon }
  ]

  return (
    <section id="services" className="services">
      <div className="container">
        <div className="section-head">
          <div data-reveal>
            <span className="eyebrow">Каталог процедур</span>
            <h2>
              Ритуалы <em>для вашего времени</em>
            </h2>
          </div>
          <p className="section-head__sub" data-reveal style={revealDelay(120)}>
            Выберите процедуру, которая станет вашим особенным моментом заботы о себе.
          </p>
        </div>

        {/* Большая карточка Широдхары — фото №2 */}
        <div data-reveal>
          <article className="shiro-card">
            <div className="shiro-card__media">
              <Photo
                src="/images/shirodhara-treatment.webp"
                alt="Специалист проводит процедуру Широдхара: тонкая струя тёплого масла льётся из подвешенного латунного сосуда"
                width={1100}
                height={733}
              />
            </div>
            <div className="shiro-card__body">
              <span className="eyebrow eyebrow--light">Сигнатурная процедура · 02</span>
              <h3 className="shiro-card__title">{shirodhara.title}</h3>
              <p className="shiro-card__caption">{shirodhara.caption}</p>
              <p className="shiro-card__text">{shirodhara.description}</p>
              <PriceBlock light onBook={() => onBook(shirodhara.id)} />
            </div>
          </article>
        </div>

        {/* Три компактные карточки */}
        <div className="compact-grid">
          {compact.map(({ service, num, Icon }, i) => (
            <div key={service.id} data-reveal style={revealDelay(i * 120)}>
              <article className="service-card">
                <div className="service-card__top">
                  <span className="service-card__num">{num}</span>
                  <span className="service-card__icon"><Icon size={22} /></span>
                </div>
                <h3 className="service-card__title">{service.title}</h3>
                {service.caption && <p className="service-card__caption">{service.caption}</p>}
                <p className="service-card__text">{service.description}</p>
                <PriceBlock onBook={() => onBook(service.id)} />
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
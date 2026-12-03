import { getService } from '../config/siteConfig'
import { revealDelay } from '../hooks/useReveal'
import Photo from './Photo'
import PriceBlock from './PriceBlock'
import { ArrowIcon } from './icons'

interface Props {
  onBook: (serviceId?: string) => void
}

export default function Ritual({ onBook }: Props) {
  const herbal = getService('herbal')

  return (
    <section id="ritual" className="ritual">
      <div className="container">
        <div className="ritual__head">
          <div data-reveal>
            <span className="eyebrow eyebrow--light">Особый ритуал · 03</span>
            <h2>
              Тепло трав. <em>Сила прикосновения</em>
            </h2>
            <button type="button" className="btn btn--gold" onClick={() => onBook(herbal.id)}>
              Выбрать процедуру
              <ArrowIcon />
            </button>
          </div>
          <div className="ritual__copy" data-reveal style={revealDelay(140)}>
            <p>
              Традиционные аюрведические ритуалы объединяют натуральные компоненты,
              мягкие движения и внимание к каждой детали.
            </p>
            <p>
              Позвольте себе ненадолго замедлиться, отвлечься от повседневных забот
              и посвятить время собственному комфорту.
            </p>
          </div>
        </div>

        {/* Широкая композиция целиком: contain + родное соотношение 1920/900 */}
        <figure className="ritual__figure" data-reveal>
          <Photo
            src="/images/herbal-massage-ritual.webp"
            alt="Широкая аюрведическая композиция: чаши с маслами, травяной мешочек, цветы и массажная процедура"
            width={1920}
            height={900}
            className="ritual__img"
          />
        </figure>

        <div className="ritual__bar" data-reveal>
          <div className="ritual__bar-info">
            <h3>{herbal.title}</h3>
            <p>{herbal.description}</p>
          </div>
          <PriceBlock light onBook={() => onBook(herbal.id)} />
        </div>
      </div>
    </section>
  )
}
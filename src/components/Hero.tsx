import { revealDelay } from '../hooks/useReveal'
import { useParallax } from '../hooks/useParallax'
import Photo from './Photo'
import { ArrowIcon, LeafIcon } from './icons'

interface Props {
  onBook: (serviceId?: string) => void
}

export default function Hero({ onBook }: Props) {
  const parallaxRef = useParallax<HTMLDivElement>(0.05, 26)

  return (
    <section id="home" className="hero">
      <span className="hero__ghost" aria-hidden="true">balance</span>

      <div className="container hero__grid">
        <div className="hero__content">
          <span className="eyebrow" data-reveal>
            Традиции аюрведы • Искусство ухода
          </span>
          <h1 data-reveal style={revealDelay(90)}>
            Искусство замедлиться.
            <br />
            <em>Время для себя</em>
          </h1>
          <p className="hero__lead" data-reveal style={revealDelay(180)}>
            Откройте для себя мир аюрведических массажей и ритуалов, где внимание к деталям,
            натуральные масла и спокойная атмосфера создают особенное время для заботы о себе.
          </p>
          <div className="hero__actions" data-reveal style={revealDelay(260)}>
            <button type="button" className="btn btn--primary" onClick={() => onBook()}>
              Записаться на процедуру
              <ArrowIcon />
            </button>
            <a className="btn btn--ghost" href="#services">Открыть каталог</a>
          </div>
          <p className="hero__note" data-reveal style={revealDelay(340)}>
            <LeafIcon size={16} />
            Почувствуйте особенную атмосферу аюрведического ухода
          </p>
        </div>

        <div className="hero__visual" data-reveal style={revealDelay(200)}>
          <div className="hero__parallax" ref={parallaxRef}>
            <svg className="hero__ring" viewBox="0 0 200 200" aria-hidden="true">
              <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeWidth="1" />
              <circle cx="100" cy="100" r="70" fill="none" stroke="currentColor" strokeWidth="0.6" />
            </svg>
            <div className="hero__frame">
              <Photo
                eager
                src="/images/ayurveda-atmosphere.webp"
                alt="Аюрведические травы, масла в латунных чашах и горящая свеча на фоне живой зелени"
                width={480}
                height={269}
              />
            </div>
            <div className="hero__badge">
              <LeafIcon size={15} />
              <span>Масла · Травы · Тишина</span>
            </div>
          </div>
        </div>
      </div>

      <div className="hero__scroll" aria-hidden="true">
        <span />
        листайте
      </div>
    </section>
  )
}
import { siteConfig } from '../config/siteConfig'
import { revealDelay } from '../hooks/useReveal'
import { LeafIcon } from './icons'

const principles = [
  {
    num: '01',
    title: 'Индивидуальный подход',
    text: 'Внимание к вашим пожеланиям и выбору процедуры.'
  },
  {
    num: '02',
    title: 'Атмосфера спокойствия',
    text: 'Пространство, где можно отвлечься от повседневной суеты.'
  },
  {
    num: '03',
    title: 'Традиции аюрведы',
    text: 'Особенные ритуалы с использованием масел и натуральных компонентов.'
  }
]

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about__grid">
          <div data-reveal>
            <span className="eyebrow">Философия и подход</span>
            <h2 className="about__title">
              Красота начинается <em>с внимания к себе</em>
            </h2>
          </div>
          <div className="about__body" data-reveal style={revealDelay(120)}>
            <p>Аюрведа — древняя традиция ухода за телом и поиска внутреннего равновесия.</p>
            <p>
              Натуральные масла, мягкие движения, травяные ритуалы и спокойная атмосфера помогают
              превратить обычный день в особенное время, посвящённое себе.
            </p>
            <p>
              Мы верим, что забота о себе начинается с простых вещей: остановиться, почувствовать
              момент и уделить внимание собственному комфорту.
            </p>
            <p className="about__sign">— философия {siteConfig.brandName}</p>
          </div>
        </div>

        <div className="ornament" aria-hidden="true" data-reveal>
          <LeafIcon size={18} />
        </div>

        <div className="principles">
          {principles.map((p, i) => (
            <div key={p.num} data-reveal style={revealDelay(i * 120)}>
              <article className="principle">
                <span className="principle__num">{p.num}</span>
                <h3 className="principle__title">{p.title}</h3>
                <p className="principle__text">{p.text}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
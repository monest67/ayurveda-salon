import { revealDelay } from '../hooks/useReveal'

const steps = [
  { num: '01', title: 'Выберите процедуру', text: 'Ознакомьтесь с услугами и выберите подходящий ритуал.' },
  { num: '02', title: 'Оставьте заявку', text: 'Укажите свои контактные данные, желаемую дату и удобное время.' },
  { num: '03', title: 'Получите подтверждение', text: 'Мы свяжемся с вами, чтобы согласовать детали посещения.' }
]

export default function BookingSteps() {
  return (
    <section id="steps" className="steps">
      <div className="container">
        <div className="steps__head" data-reveal>
          <span className="eyebrow">Как проходит запись</span>
          <h2>
            Ваш путь к отдыху начинается <em>с простого шага</em>
          </h2>
        </div>
        <ol className="steps__list">
          {steps.map((s, i) => (
            <li key={s.num} data-reveal style={revealDelay(i * 140)}>
              <div className="step">
                <span className="step__num">{s.num}</span>
                <h3 className="step__title">{s.title}</h3>
                <p className="step__text">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
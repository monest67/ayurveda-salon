import { useState } from 'react'
import { revealDelay } from '../hooks/useReveal'
import { PlusIcon } from './icons'

const faqItems = [
  {
    q: 'Как выбрать подходящую процедуру?',
    a: 'Вы можете ознакомиться с описанием услуг или оставить заявку, чтобы обсудить подходящий вариант со специалистом.'
  },
  {
    q: 'Нужно ли записываться заранее?',
    a: 'Рекомендуем заранее оставить заявку, чтобы согласовать удобные дату и время.'
  },
  {
    q: 'Как подготовиться к процедуре?',
    a: 'Перед посещением уточните у специалиста рекомендации по подготовке к выбранной процедуре.'
  },
  {
    q: 'Можно ли узнать подробности перед записью?',
    a: 'Конечно. Вы можете оставить вопрос в комментарии к заявке или обсудить детали при подтверждении посещения.'
  },
  {
    q: 'Есть ли противопоказания?',
    a: 'У каждой процедуры могут быть индивидуальные ограничения. Перед посещением сообщите специалисту об особенностях своего здоровья. При необходимости проконсультируйтесь с лечащим врачом.'
  }
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="faq">
      <div className="container faq__grid">
        <div className="faq__intro" data-reveal>
          <span className="eyebrow">Вопросы и ответы</span>
          <h2>
            Всё, <em>что важно знать</em>
          </h2>
          <p>Коротко о том, как устроено посещение и запись.</p>
        </div>

        <div className="faq__list">
          {faqItems.map((item, i) => {
            const isOpen = open === i
            return (
              <div key={item.q} data-reveal style={revealDelay(i * 70)}>
                <div className={`faq-item${isOpen ? ' is-open' : ''}`}>
                  <h3>
                    <button
                      type="button"
                      className="faq-item__btn"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      id={`faq-btn-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                    >
                      <span>{item.q}</span>
                      <span className="faq-item__icon" aria-hidden="true"><PlusIcon /></span>
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${i}`}
                    className="faq-panel"
                    role="region"
                    aria-labelledby={`faq-btn-${i}`}
                  >
                    <div className="faq-panel__inner">
                      <p>{item.a}</p>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
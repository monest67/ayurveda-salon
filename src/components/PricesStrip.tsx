import { ArrowIcon } from './icons'

interface Props {
  onBook: (serviceId?: string) => void
}

export default function PricesStrip({ onBook }: Props) {
  return (
    <section id="prices" className="prices-strip">
      <div className="container prices-strip__inner" data-reveal>
        <div className="prices-strip__text">
          <span className="eyebrow">Прайс-лист</span>
          <p>
            Актуальная стоимость появится в карточках процедур. Чтобы уточнить детали,
            оставьте заявку — мы свяжемся с вами.
          </p>
        </div>
        <button type="button" className="btn btn--primary" onClick={() => onBook()}>
          Записаться
          <ArrowIcon />
        </button>
      </div>
    </section>
  )
}
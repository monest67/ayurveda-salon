import { PRICE_PLACEHOLDER } from '../config/siteConfig'
import { ArrowIcon } from './icons'

interface Props {
  light?: boolean
  onBook: () => void
}

export default function PriceBlock({ light = false, onBook }: Props) {
  return (
    <div className={`price${light ? ' price--light' : ''}`}>
      <div className="price__info">
        <span className="price__label">Стоимость процедуры</span>
        <span className="price__value">{PRICE_PLACEHOLDER}</span>
      </div>
      <button
        type="button"
        className={`btn btn--sm ${light ? 'btn--gold' : 'btn--ghost'}`}
        onClick={onBook}
      >
        Записаться
        <ArrowIcon />
      </button>
    </div>
  )
}
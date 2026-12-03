import { ArrowIcon } from './icons'

interface Props {
  hidden: boolean
  onBook: () => void
}

export default function MobileBar({ hidden, onBook }: Props) {
  return (
    <div className={`mobile-bar${hidden ? ' is-hidden' : ''}`}>
      <button
        type="button"
        className="btn btn--gold btn--block mobile-bar__btn"
        onClick={onBook}
        tabIndex={hidden ? -1 : 0}
      >
        Записаться
        <ArrowIcon />
      </button>
    </div>
  )
}
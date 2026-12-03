import { useEffect, useRef, useState } from 'react'
import { navLinks, siteConfig } from '../config/siteConfig'
import { ArrowIcon } from './icons'

interface Props {
  onBook: (serviceId?: string) => void
  menuOpen: boolean
  onMenuToggle: (open: boolean) => void
}

export default function Header({ onBook, menuOpen, onMenuToggle }: Props) {
  const [scrolled, setScrolled] = useState(false)
  const burgerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onMenuToggle(false)
        burgerRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen, onMenuToggle])

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' menu-open' : ''}`}>
      <div className="container site-header__inner">
        <a className="brand" href="#home" onClick={() => onMenuToggle(false)}>
          <span className="brand__name">{siteConfig.brandName}</span>
          <span className="brand__tag">{siteConfig.brandTagline}</span>
        </a>

        <nav className="nav" aria-label="Основная навигация">
          {navLinks.map((l) => (
            <a key={l.href} className="nav__link" href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>

        <button type="button" className="btn btn--primary btn--sm header-cta" onClick={() => onBook()}>
          Записаться
          <ArrowIcon />
        </button>

        <button
          ref={burgerRef}
          type="button"
          className="burger"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
          onClick={() => onMenuToggle(!menuOpen)}
        >
          <span />
          <span />
        </button>
      </div>

      <div id="mobile-menu" className={`mobile-menu${menuOpen ? ' is-open' : ''}`} aria-hidden={!menuOpen}>
        <nav className="mobile-menu__nav" aria-label="Мобильная навигация">
          {navLinks.map((l, i) => (
            <a
              key={l.href}
              className="m-link"
              href={l.href}
              style={{ transitionDelay: menuOpen ? `${120 + i * 60}ms` : '0ms' }}
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => onMenuToggle(false)}
            >
              <span className="m-link__num">0{i + 1}</span>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="mobile-menu__foot">
          <button
            type="button"
            className="btn btn--gold btn--block"
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => {
              onMenuToggle(false)
              onBook()
            }}
          >
            Записаться на процедуру
            <ArrowIcon />
          </button>
          <p className="mobile-menu__tag">{siteConfig.brandTagline}</p>
        </div>
      </div>
    </header>
  )
}
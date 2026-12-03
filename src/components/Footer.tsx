import { navLinks, siteConfig } from '../config/siteConfig'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <span className="brand__name">{siteConfig.brandName}</span>
            <span className="brand__tag">{siteConfig.brandTagline}</span>
            <p>Современное прочтение древних традиций заботы о себе.</p>
          </div>
          <nav className="footer__nav" aria-label="Навигация в подвале">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href}>{l.label}</a>
            ))}
          </nav>
          <div className="footer__legal">
            <a href="#/privacy">Политика конфиденциальности</a>
            <p>
              Процедуры направлены на расслабление и общее самочувствие
              и не заменяют консультацию врача.
            </p>
          </div>
        </div>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} {siteConfig.brandName}. Все права защищены.</span>
          <span>The Art of Balance</span>
        </div>
      </div>
    </footer>
  )
}
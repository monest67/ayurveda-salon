import { siteConfig } from '../config/siteConfig'
import { ArrowIcon, InfoIcon } from './icons'

export default function PrivacyPage() {
  return (
    <main id="main" className="privacy">
      <div className="container privacy__container">
        <a className="privacy__back" href="#home">
          <ArrowIcon className="flip" />
          Вернуться на сайт
        </a>
        <h1>Политика конфиденциальности</h1>
        <div className="privacy__notice">
          <InfoIcon size={20} />
          <p>
            Внимание: ниже — редактируемый текст-заглушка, а не готовый юридический документ.
            Замените его в файле <code>src/config/siteConfig.ts</code>.
          </p>
        </div>
        <p className="privacy__intro">{siteConfig.privacy.intro}</p>
        {siteConfig.privacy.sections.map((s) => (
          <section key={s.title} className="privacy__section">
            <h2>{s.title}</h2>
            <p>{s.body}</p>
          </section>
        ))}
      </div>
    </main>
  )
}
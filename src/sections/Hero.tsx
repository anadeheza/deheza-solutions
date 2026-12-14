import { NetworkPattern } from '../components/NetworkPattern'
import { useLanguage } from '../i18n/LanguageContext'

export function Hero() {
  const { t } = useLanguage()

  return (
    <section id="inicio" className="relative overflow-hidden bg-white pt-24">
      <NetworkPattern className="absolute -right-10 top-16 h-[70%] w-[55%] text-ds-blue/15" />
      <div
        className="pointer-events-none absolute -left-16 top-36 hidden h-40 w-40 rounded-full border-[22px] border-ds-orange/90 md:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-24 right-[44%] hidden h-28 w-28 rounded-full border-[18px] border-ds-blue lg:block"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-10 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:pb-0 lg:pt-16">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-ds-teal">
            {t.hero.eyebrow}
          </p>
          <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-ds-navy sm:text-5xl lg:text-[3.6rem]">
            {t.hero.title}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ds-muted">
            {t.hero.leadBefore}{' '}
            <span className="mt-1 inline-block rounded-sm bg-ds-orange px-1.5 py-0.5 font-semibold text-white">
              {t.hero.leadHighlight}
            </span>
          </p>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-ds-muted">{t.hero.leadAfter}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#contacto"
              className="inline-flex items-center gap-3 rounded-full bg-ds-blue px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-ds-blue/25 transition hover:bg-ds-blue-dark"
            >
              {t.hero.cta}
              <span className="grid h-8 w-8 place-items-center rounded-full bg-ds-orange text-white">
                <Chevron />
              </span>
            </a>
            <a
              href="#proceso"
              className="text-sm font-semibold text-ds-blue underline-offset-4 hover:underline"
            >
              {t.hero.ctaSecondary}
            </a>
          </div>
        </div>

        <div className="relative lg:h-[34rem]">
          <div className="overflow-hidden rounded-t-[2rem] bg-ds-fog lg:absolute lg:inset-x-0 lg:bottom-0 lg:top-0 lg:rounded-t-[2.5rem]">
            <img
              src="/brand/hero-team.jpg"
              alt={t.hero.photoAlt}
              className="h-72 w-full object-cover object-[center_82%] lg:h-full lg:object-[center_88%]"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-ds-navy/20 via-transparent to-transparent" />
            <div className="absolute left-3 right-auto top-3 flex w-[min(92%,20rem)] flex-col gap-2 sm:left-5 sm:top-5 sm:w-[min(72%,22rem)] lg:w-[min(78%,26rem)] lg:gap-2.5">
              {t.hero.cards.map((card) => (
                <p
                  key={card}
                  className="rounded-xl bg-ds-blue px-3 py-2 font-display text-[0.8rem] font-semibold leading-snug text-white shadow-lg sm:px-4 sm:py-2.5 sm:text-sm lg:px-5 lg:py-3 lg:text-base"
                >
                  {card}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Chevron() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" aria-hidden="true">
      <path d="M7 4l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

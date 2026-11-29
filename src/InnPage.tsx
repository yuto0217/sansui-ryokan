import { useEffect } from 'react'
import bathImg from './assets/photos/bath.webp'
import heroImg from './assets/photos/hero.webp'
import mealImg from './assets/photos/meal.webp'
import roomImg from './assets/photos/room.webp'
import { Header } from './components/Header'
import { Heading, Icon, Reveal } from './components/ui'
import { contents, creatorUrl, languages, type LangCode } from './i18n'

/**
 * 宿のホームページ（1ページ）。文章は src/i18n/ の各言語のファイルから読む。
 * 写真は AI で生成した架空の宿のイメージ。
 */
export function InnPage({ lang }: { lang: LangCode }) {
  const t = contents[lang]
  const current = languages.find((l) => l.code === lang)!

  // <html lang> をページの言語に合わせる（読み上げソフトや書体の切り替えに使う）
  useEffect(() => {
    document.documentElement.lang = current.htmlLang
  }, [current.htmlLang])

  const roomPhotos = [roomImg, bathImg]

  return (
    <div id="top">
      <title>{t.meta.title}</title>
      <meta name="description" content={t.meta.description} />
      {languages.map((l) => (
        <link key={l.code} rel="alternate" hrefLang={l.htmlLang} href={l.path} />
      ))}

      <a
        href="#main"
        className="sr-only z-[60] rounded-sm bg-primary px-4 py-3 text-primary-foreground focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        {t.ui.skip}
      </a>

      {/* 見本サイトであることの表示（すべての言語で必ず出す） */}
      <p className="bg-ink px-5 py-2 text-center text-[11px] leading-relaxed text-ink-foreground/90 md:text-xs">
        {t.demo.notice}{' '}
        <a href={creatorUrl} className="underline underline-offset-2 hover:text-ink-foreground">
          {t.demo.link}
        </a>
      </p>

      <Header lang={lang} t={t} />

      <main id="main" tabIndex={-1} className="outline-none">
        {/* ヒーロー */}
        <section className="relative isolate flex min-h-[78svh] items-end overflow-hidden md:min-h-[86svh] md:items-center">
          <img
            src={heroImg}
            alt=""
            width={1536}
            height={864}
            fetchPriority="high"
            className="absolute inset-0 -z-10 size-full object-cover object-[70%_center]"
          />
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink/85 via-ink/30 to-ink/20 md:bg-linear-to-r md:from-ink/75 md:via-ink/30 md:to-transparent" />
          <div className="mx-auto w-full max-w-7xl px-5 pt-24 pb-14 text-ink-foreground md:px-10 md:py-24">
            <p className="kicker">ONSEN RYOKAN</p>
            <h1
              className={`vertical-ja mt-4 font-serif text-[2rem] leading-snug font-medium tracking-[0.12em] md:text-5xl md:leading-[1.6] ${
                lang === 'ja' ? 'md:h-[27rem]' : ''
              }`}
            >
              {t.hero.title.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>
            <p className="mt-6 max-w-md text-sm leading-loose text-ink-foreground/90 md:text-base">{t.hero.lead}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#reserve"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-sm bg-gold px-7 text-sm font-bold text-ink transition hover:brightness-110"
              >
                {t.hero.primary}
                <Icon name="arrowRight" className="size-4" />
              </a>
              <a
                href="#rooms"
                className="inline-flex h-12 items-center justify-center rounded-sm border border-ink-foreground/70 px-7 text-sm font-medium transition hover:bg-ink-foreground/10"
              >
                {t.hero.secondary}
              </a>
            </div>
          </div>
        </section>

        {/* 宿について */}
        <section id="about" className="scroll-mt-20 px-5 py-20 md:py-28">
          <Reveal className="mx-auto max-w-5xl">
            <Heading kicker="ABOUT" title={t.about.heading} lead={t.about.lead} />
            <ul className="mt-14 grid gap-8 sm:grid-cols-3 sm:gap-4">
              {t.about.points.map((point) => (
                <li key={point.value} className="text-center">
                  <p className="font-serif text-2xl font-medium text-primary md:text-3xl">{point.value}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{point.label}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        {/* お部屋 */}
        <section id="rooms" className="scroll-mt-20 bg-secondary px-5 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <Heading kicker="ROOMS" title={t.rooms.heading} lead={t.rooms.lead} />
            </Reveal>
            <div className="mt-14 space-y-14 md:space-y-20">
              {t.rooms.items.map((room, i) => (
                <Reveal key={room.name}>
                  <article className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
                    <img
                      src={roomPhotos[i % roomPhotos.length]}
                      alt=""
                      width={1000}
                      height={750}
                      loading="lazy"
                      className={`aspect-[4/3] w-full rounded-sm object-cover shadow-lg ${i % 2 === 1 ? 'md:order-2' : ''}`}
                    />
                    <div>
                      <h3 className="font-serif text-xl font-medium md:text-2xl">{room.name}</h3>
                      <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
                        <dt className="text-muted-foreground">{t.rooms.sizeLabel}</dt>
                        <dd>{room.size}</dd>
                        <dt className="text-muted-foreground">{t.rooms.capacityLabel}</dt>
                        <dd>{room.capacity}</dd>
                      </dl>
                      <ul className="mt-5 space-y-2 text-sm">
                        {room.features.map((f) => (
                          <li key={f} className="flex items-start gap-2">
                            <Icon name="check" className="mt-0.5 size-4 shrink-0 text-gold" />
                            {f}
                          </li>
                        ))}
                      </ul>
                      <p className="mt-6 border-t pt-5 font-serif text-lg text-primary">{room.price}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 温泉 */}
        <section id="onsen" className="scroll-mt-20 bg-ink text-ink-foreground">
          <div className="grid md:grid-cols-2">
            <img
              src={bathImg}
              alt=""
              width={1000}
              height={750}
              loading="lazy"
              className="aspect-[4/3] size-full object-cover md:aspect-auto"
            />
            <Reveal className="px-5 py-16 md:px-14 md:py-24 lg:px-20">
              <Heading kicker="HOT SPRING" title={t.onsen.heading} lead={t.onsen.lead} align="left" tone="dark" />
              <dl className="mt-10 divide-y divide-ink-foreground/15 border-y border-ink-foreground/15 text-sm">
                {t.onsen.facts.map((fact) => (
                  <div key={fact.label} className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr]">
                    <dt className="text-gold">{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </section>

        {/* お料理 */}
        <section id="cuisine" className="scroll-mt-20 px-5 py-20 md:py-28">
          <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2 md:gap-14">
            <Reveal className="md:order-2">
              <img
                src={mealImg}
                alt=""
                width={1000}
                height={750}
                loading="lazy"
                className="aspect-[4/3] w-full rounded-sm object-cover shadow-lg"
              />
            </Reveal>
            <Reveal>
              <Heading kicker="DINING" title={t.cuisine.heading} lead={t.cuisine.lead} align="left" />
              <dl className="mt-10 divide-y border-y text-sm">
                {t.cuisine.items.map((item) => (
                  <div key={item.label} className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr]">
                    <dt className="font-medium text-primary">{item.label}</dt>
                    <dd className="text-muted-foreground">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </section>

        {/* 宿泊プラン */}
        <section className="bg-secondary px-5 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <Heading kicker="PLANS" title={t.plans.heading} />
            </Reveal>
            <ul className="mt-12 grid gap-5 md:grid-cols-3">
              {t.plans.items.map((plan) => (
                <li key={plan.name}>
                  <Reveal className="h-full">
                    <div className="flex h-full flex-col rounded-sm border-t-2 border-gold bg-card p-7 shadow-sm">
                      <h3 className="font-serif text-lg font-medium">{plan.name}</h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{plan.desc}</p>
                      <p className="mt-6 font-serif text-2xl text-primary">
                        <span className="mr-2 align-middle font-sans text-xs text-muted-foreground">
                          {t.plans.perPerson}
                        </span>
                        {plan.price}
                      </p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-center text-xs text-muted-foreground">※ {t.plans.note}</p>
          </div>
        </section>

        {/* ご利用案内・アクセス */}
        <section id="access" className="scroll-mt-20 px-5 py-20 md:py-28">
          <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-2 md:gap-14">
            <Reveal>
              <Heading kicker="INFORMATION" title={t.guide.heading} align="left" />
              <dl className="mt-10 divide-y border-y text-sm">
                {t.guide.items.map((item) => (
                  <div key={item.label} className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr]">
                    <dt className="font-medium text-primary">{item.label}</dt>
                    <dd>{item.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal>
              <Heading kicker="ACCESS" title={t.access.heading} align="left" />
              <p className="mt-10 flex items-start gap-2 text-sm leading-relaxed">
                <Icon name="mapPin" className="mt-0.5 size-4 shrink-0 text-gold" />
                {t.access.address}
              </p>
              <MapPlaceholder label={t.access.map} />
              <dl className="mt-6 space-y-3 text-sm">
                {t.access.routes.map((route) => (
                  <div key={route.label} className="grid gap-1 sm:grid-cols-[6rem_1fr]">
                    <dt className="font-medium text-primary">{route.label}</dt>
                    <dd className="text-muted-foreground">{route.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </section>

        {/* ご予約・お問い合わせ */}
        <section id="reserve" className="scroll-mt-20 bg-primary px-5 py-20 text-primary-foreground md:py-24">
          <Reveal className="mx-auto max-w-3xl text-center">
            <Heading kicker="RESERVATION" title={t.reserve.heading} lead={t.reserve.lead} tone="dark" />
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="rounded-sm border border-primary-foreground/25 p-6">
                <p className="flex items-center justify-center gap-2 text-sm text-primary-foreground/80">
                  <Icon name="phone" className="size-4" />
                  {t.reserve.phoneLabel}
                </p>
                <p className="mt-2 font-serif text-2xl tracking-wider md:text-3xl">{t.reserve.phone}</p>
                <p className="mt-1 text-xs text-primary-foreground/70">{t.reserve.hours}</p>
              </div>
              <div className="flex items-center justify-center rounded-sm border border-primary-foreground/25 p-6">
                <span
                  aria-disabled="true"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-sm bg-gold px-6 text-sm font-bold text-ink"
                >
                  {t.reserve.online}
                  <Icon name="arrowRight" className="size-4" />
                </span>
              </div>
            </div>
            <p className="mt-5 text-xs text-primary-foreground/70">※ {t.reserve.onlineNote}</p>
          </Reveal>
        </section>
      </main>

      <footer className="bg-ink px-5 py-12 text-ink-foreground">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-serif text-xl tracking-[0.15em]">{t.innName}</p>
            <p className="mt-3 text-xs leading-relaxed text-ink-foreground/70">{t.access.address}</p>
          </div>
          <div className="text-xs text-ink-foreground/70 md:text-right">
            <a href={creatorUrl} className="underline underline-offset-2 hover:text-ink-foreground">
              {t.footer.credit}
            </a>
            <p className="mt-2">© 2026 {t.innName}</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

/** 地図の代わりの図（見本サイトのため、本物の地図は使わない） */
function MapPlaceholder({ label }: { label: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className="relative mt-6 aspect-[16/9] overflow-hidden rounded-sm border bg-secondary"
    >
      <svg viewBox="0 0 320 180" className="absolute inset-0 size-full" aria-hidden="true">
        <path
          d="M-10 140 C 60 120, 90 60, 170 70 S 280 30, 340 40"
          fill="none"
          stroke="var(--color-border)"
          strokeWidth="10"
        />
        <path d="M-10 60 C 80 80, 140 130, 330 120" fill="none" stroke="var(--color-card)" strokeWidth="6" />
        <path d="M120 -10 C 130 60, 150 120, 140 200" fill="none" stroke="var(--color-card)" strokeWidth="4" />
        <path
          d="M0 175 L60 120 L110 160 L170 105 L240 165 L320 120 L320 180 L0 180 Z"
          fill="var(--color-primary)"
          opacity="0.12"
        />
      </svg>
      <span className="absolute top-[38%] left-[46%] flex -translate-x-1/2 -translate-y-full flex-col items-center text-primary">
        <Icon name="mapPin" className="size-8 fill-card" />
      </span>
      <span className="absolute right-3 bottom-2 text-[10px] text-muted-foreground">{label}</span>
    </div>
  )
}

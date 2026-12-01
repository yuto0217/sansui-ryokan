import { useEffect } from 'react'
import { Link, useLocation } from 'react-router'
import { photos as P } from '../assets/photos'
import { formatYen } from '../booking/client'
import { pick } from '../booking/content'
import { usePlans } from '../booking/useContent'
import { SiteFrame } from '../components/SiteFrame'
import { Contours, Heading, Icon, Reveal, Wave, WaveLine } from '../components/ui'
import { contents, languages, pagePath, type LangCode, type SitePage } from '../i18n'
import { NewsSection } from './NewsPage'

/** 各ページへの入口のカード（写真と、写真のどこを見せるか） */
const cards: { page: SitePage; image: string; position?: string }[] = [
  { page: 'rooms', image: P.onsenroom },
  { page: 'onsen', image: P.bigbath },
  { page: 'cuisine', image: P.meal },
  { page: 'facilities', image: P.lounge },
  { page: 'sightseeing', image: P.waterfall },
  { page: 'access', image: P.entrance },
]

/** WELCOME の「土地の魅力」の写真（文章の並び順：清流・朝市・星空） */
const localPhotos = [P.river, P.market, P.stars]

/**
 * トップページ：大きな写真で宿の雰囲気を伝える（予約はヘッダー・スマホ下部のボタンから）。
 * 下に、お知らせ・WELCOME（宿のコンセプト・土地の魅力・あゆみを写真中心で）・各ページへの入口・宿泊プラン（管理画面で更新）
 */
export function HomePage({ lang }: { lang: LangCode }) {
  const t = contents[lang]
  const a = t.about
  const locale = languages.find((l) => l.code === lang)!.htmlLang
  const plans = usePlans()
  const { hash } = useLocation()

  // 以前の「宿について」の URL（/about）から来たときは、WELCOME の場所を見せる
  useEffect(() => {
    if (hash === '#about') document.getElementById('about')?.scrollIntoView()
  }, [hash])

  return (
    <SiteFrame lang={lang} page="home" title={t.meta.title} description={t.meta.description}>
      {/* 大きな写真（ゆっくり寄っていく動き） */}
      <section className="relative isolate flex min-h-[calc(100svh-12.5rem)] flex-col md:min-h-[calc(100svh-6rem)] justify-end overflow-hidden">
        <img
          src={P.hero}
          alt=""
          width={1536}
          height={864}
          fetchPriority="high"
          className="slow-zoom absolute inset-0 -z-10 size-full object-cover object-[70%_center]"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink/90 via-ink/30 to-ink/20 md:bg-linear-to-r md:from-ink/80 md:via-ink/30 md:to-transparent" />
        <div className="mx-auto w-full max-w-7xl px-5 pt-20 pb-16 text-ink-foreground md:px-10 md:pb-28">
          <p className="kicker">ONSEN RYOKAN</p>
          <h1
            className={`vertical-ja mt-4 font-serif text-[2rem] leading-snug font-medium tracking-[0.12em] md:text-5xl md:leading-[1.6] ${
              lang === 'ja' ? 'md:h-[27rem]' : ''
            }`}
          >
            {t.home.title.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-md text-sm leading-loose text-ink-foreground/90 md:text-base">{t.home.lead}</p>
        </div>
        <Wave shape="slant" />
      </section>

      {/* お知らせ（管理画面で更新。1件もなければ出さない）。宿の紹介より先に見せる */}
      <NewsSection lang={lang} />

      {/* WELCOME：宿のコンセプト・土地の魅力・あゆみ（以前の「宿について」のページ）。写真を大きく見せる */}
      <section id="about" className="relative isolate scroll-mt-20 overflow-hidden px-5 pt-20 pb-16 md:pt-28 md:pb-24">
        <Contours side="left" />
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <Heading kicker="WELCOME" title={t.home.introHeading} lead={t.home.introLead} />
          </Reveal>

          {/* コンセプト：大きな写真2枚を重ね、横に短い文章 */}
          <Reveal className="mt-14 grid items-center gap-12 md:mt-20 md:grid-cols-12 md:gap-10">
            <div className="relative pb-10 md:col-span-7 md:pb-16">
              <img
                src={P.lobby}
                alt=""
                loading="lazy"
                className="aspect-[4/3] w-full rounded-[5rem_0.25rem_5rem_0.25rem] object-cover shadow-xl"
              />
              <img
                src={P.entrance}
                alt=""
                loading="lazy"
                className="absolute right-0 bottom-0 w-2/5 rounded-[0.25rem_2.5rem_0.25rem_2.5rem] border-4 border-background object-cover shadow-xl md:-right-6"
              />
            </div>
            <div className="md:col-span-5">
              <p className="kicker">CONCEPT</p>
              <h3 className="mt-3 font-serif text-2xl leading-relaxed md:text-3xl">{a.concept.heading}</h3>
              <WaveLine className="mt-5" />
              <div className="mt-6 space-y-5 text-sm leading-loose text-muted-foreground md:text-base">
                {a.concept.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </Reveal>

          {/* 土地の魅力：縦長の写真に文字を重ねる */}
          <Reveal className="mt-20 md:mt-28">
            <p className="kicker text-center">LOCAL</p>
            <h3 className="mt-3 text-center font-serif text-2xl leading-relaxed md:text-3xl">{a.local.heading}</h3>
            <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-loose text-muted-foreground md:text-base">
              {a.local.lead}
            </p>
          </Reveal>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {a.local.items.map((item, i) => (
              <li key={item.title} className={i === 1 ? 'md:translate-y-10' : ''}>
                <Reveal>
                  <div
                    className={`relative aspect-[4/3] overflow-hidden shadow-lg md:aspect-[4/5] ${
                      i % 2 === 0 ? 'rounded-[3rem_0.25rem_3rem_0.25rem]' : 'rounded-[0.25rem_3rem_0.25rem_3rem]'
                    }`}
                  >
                    <img src={localPhotos[i % 3]} alt="" loading="lazy" className="size-full object-cover" />
                    <div className="absolute inset-0 bg-linear-to-t from-ink/85 via-ink/15 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6 text-ink-foreground">
                      <h4 className="font-serif text-xl">{item.title}</h4>
                      <p className="mt-2 text-sm leading-relaxed text-ink-foreground/85">{item.text}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 宿のあゆみ：写真を背景に、年表を横に並べる */}
      <section className="relative isolate overflow-hidden px-5 py-28 text-ink-foreground md:py-40">
        <img src={P.clouds} alt="" loading="lazy" className="absolute inset-0 -z-10 size-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-ink/75" />
        <Wave place="top" />
        <Wave shape="slant" />
        <Reveal className="mx-auto max-w-6xl">
          <p className="kicker text-center">HISTORY</p>
          <h3 className="mt-3 text-center font-serif text-2xl md:text-3xl">{a.history.heading}</h3>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 md:grid-cols-4 md:gap-6">
            {a.history.items.map((item) => (
              <li key={item.year} className="border-l border-gold/70 pl-5">
                <p className="font-serif text-2xl text-gold">{item.year}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-foreground/90">{item.text}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      {/* 各ページへの入口 */}
      <section className="relative isolate overflow-hidden px-5 py-20 md:py-28">
        <Contours />
        <Contours side="left" />
        <div className="mx-auto max-w-6xl">
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((card, i) => (
              <li key={card.page} className={i % 3 === 1 ? 'lg:translate-y-8' : ''}>
                <Link
                  to={pagePath(lang, card.page)}
                  className={`group relative block aspect-[4/3] overflow-hidden shadow-md ${
                    i % 2 === 0 ? 'rounded-[3rem_0.25rem_3rem_0.25rem]' : 'rounded-[0.25rem_3rem_0.25rem_3rem]'
                  }`}
                >
                  <img
                    src={card.image}
                    alt=""
                    loading="lazy"
                    className="size-full object-cover transition duration-700 group-hover:scale-105"
                    style={{ objectPosition: card.position ?? 'center' }}
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-ink/85 via-ink/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-ink-foreground">
                    <p className="font-serif text-xl">{t.nav[card.page]}</p>
                    <p className="mt-1 text-xs leading-relaxed text-ink-foreground/85">{t.home.cards[card.page]}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs text-gold">
                      {t.ui.more}
                      <Icon name="arrowRight" className="size-3.5 transition group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 宿泊プラン（管理画面で更新した内容） */}
      <section className="px-5 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <Heading kicker="PLANS" title={t.pages.plans.title} lead={t.pages.plans.lead} />
          </Reveal>
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {plans.data?.slice(0, 3).map((plan) => (
              <li key={plan.id}>
                <Link
                  to={`${pagePath(lang, 'reserve')}?plan=${encodeURIComponent(plan.id)}`}
                  className="flex h-full flex-col rounded-tl-[2.5rem] rounded-br-[2.5rem] border-t-2 border-gold bg-card p-7 shadow-md transition hover:shadow-lg"
                >
                  <h3 className="font-serif text-lg font-medium">{pick(plan.name, lang)}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{pick(plan.desc, lang)}</p>
                  <p className="mt-6 font-serif text-2xl text-primary">
                    <span className="mr-2 align-middle font-sans text-xs text-muted-foreground">
                      {t.plans.perPerson}
                    </span>
                    {formatYen(plan.price, locale)}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-primary">
                    {t.plans.book}
                    <Icon name="arrowRight" className="size-4" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10 text-center">
            <Link
              to={pagePath(lang, 'plans')}
              className="inline-flex h-11 items-center gap-2 rounded-full border bg-card px-6 text-sm transition hover:bg-secondary"
            >
              {t.nav.plans}
              <Icon name="arrowRight" className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </SiteFrame>
  )
}

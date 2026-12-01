import { Link } from 'react-router'
import { photos as P } from '../assets/photos'
import { formatYen } from '../booking/client'
import { pick } from '../booking/content'
import { usePlans } from '../booking/useContent'
import { SearchBox } from '../components/SearchBox'
import { SiteFrame } from '../components/SiteFrame'
import { Contours, Heading, Icon, Reveal, Wave } from '../components/ui'
import { contents, languages, pagePath, type LangCode, type SitePage } from '../i18n'
import { NewsSection } from './NewsPage'

/** 各ページへの入口のカード（写真と、写真のどこを見せるか） */
const cards: { page: SitePage; image: string; position?: string }[] = [
  { page: 'about', image: P.entrance },
  { page: 'rooms', image: P.onsenroom },
  { page: 'onsen', image: P.bigbath },
  { page: 'cuisine', image: P.meal },
  { page: 'facilities', image: P.lounge },
  { page: 'sightseeing', image: P.waterfall },
]

/**
 * トップページ：大きな写真で宿の雰囲気を伝え、空室検索から予約へ。
 * 下に、宿の紹介・各ページへの入口・宿泊プラン（管理画面で更新）・お知らせ
 */
export function HomePage({ lang }: { lang: LangCode }) {
  const t = contents[lang]
  const locale = languages.find((l) => l.code === lang)!.htmlLang
  const plans = usePlans()

  return (
    <SiteFrame lang={lang} page="home" title={t.meta.title} description={t.meta.description}>
      {/* 大きな写真（ゆっくり寄っていく動き）と空室検索 */}
      <section className="relative isolate flex min-h-[calc(100svh-6rem)] flex-col justify-end overflow-hidden">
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
          <div className="mt-8 max-w-4xl">
            <SearchBox lang={lang} />
          </div>
        </div>
        <Wave shape="slant" />
      </section>

      {/* 宿の紹介 */}
      <section className="px-5 py-20 md:py-28">
        <Reveal className="mx-auto max-w-5xl">
          <Heading kicker="WELCOME" title={t.home.introHeading} lead={t.home.introLead} />
          <ul className="mt-14 grid gap-8 sm:grid-cols-3 sm:gap-4">
            {t.home.points.map((point) => (
              <li key={point.value} className="text-center">
                <p className="font-serif text-2xl font-medium text-primary md:text-3xl">{point.value}</p>
                <p className="mt-2 text-sm text-muted-foreground">{point.label}</p>
              </li>
            ))}
          </ul>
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

      {/* お知らせ（管理画面で更新。1件もなければ出さない） */}
      <NewsSection lang={lang} />
    </SiteFrame>
  )
}

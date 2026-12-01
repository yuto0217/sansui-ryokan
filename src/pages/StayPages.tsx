/**
 * 宿の中身を紹介するページ：宿について・客室・温泉・お料理・館内と過ごし方
 * 文章は src/i18n/ の各言語のファイル。写真は AI で生成した架空の宿のイメージ
 */
import type { ReactNode } from 'react'
import { photos as P } from '../assets/photos'
import { fill, formatYen } from '../booking/client'
import type { RoomType } from '../booking/rules'
import { usePlans } from '../booking/useContent'
import { PageHeader, SiteFrame } from '../components/SiteFrame'
import { Icon, Reveal, Wave, WaveLine } from '../components/ui'
import { contents, languages, type LangCode, type SitePage } from '../i18n'
import { Block, MediaRow, PhotoCard } from './parts'

/** ページの枠（タイトル・説明・上の写真） */
function StayPage({
  lang,
  page,
  kicker,
  image,
  position,
  children,
}: {
  lang: LangCode
  page: SitePage
  kicker: string
  image: string
  position?: string
  children: ReactNode
}) {
  const t = contents[lang]
  return (
    <SiteFrame lang={lang} page={page} title={`${t.pages[page].title}｜${t.innName}`} description={t.pages[page].lead}>
      <PageHeader
        image={image}
        kicker={kicker}
        title={t.pages[page].title}
        lead={t.pages[page].lead}
        position={position}
      />
      {children}
    </SiteFrame>
  )
}

/* ---------- 宿について ---------- */

export function AboutPage({ lang }: { lang: LangCode }) {
  const t = contents[lang]
  const a = t.about
  return (
    <StayPage lang={lang} page="about" kicker="ABOUT" image={P.entrance}>
      <Block>
        <MediaRow image={P.lobby}>
          <p className="kicker">CONCEPT</p>
          <h2 className="mt-3 font-serif text-2xl leading-relaxed md:text-3xl">{a.concept.heading}</h2>
          <WaveLine className="mt-5" />
          <div className="mt-6 space-y-5 text-sm leading-loose md:text-base">
            {a.concept.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </MediaRow>
      </Block>

      <Block kicker="HISTORY" title={a.history.heading} tone="tint" narrow>
        <ol className="relative space-y-8 border-l border-gold/60 pl-6">
          {a.history.items.map((item) => (
            <li key={item.year} className="relative">
              <span aria-hidden="true" className="absolute top-2 -left-[29px] size-2.5 rounded-full bg-gold" />
              <p className="font-serif text-lg text-primary">{item.year}</p>
              <p className="mt-1 text-sm leading-relaxed md:text-base">{item.text}</p>
            </li>
          ))}
        </ol>
      </Block>

      <Block kicker="LOCAL" title={a.local.heading} lead={a.local.lead}>
        <ul className="grid gap-5 md:grid-cols-3">
          {a.local.items.map((item, i) => (
            <li key={item.title}>
              {/* 写真は文章の並び順（清流・朝市・星空）に合わせる */}
              <PhotoCard image={[P.river, P.market, P.stars][i % 3]}>
                <h3 className="font-serif text-lg">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </PhotoCard>
            </li>
          ))}
        </ul>
      </Block>
    </StayPage>
  )
}

/* ---------- 客室 ---------- */

export function RoomsPage({ lang }: { lang: LangCode }) {
  const t = contents[lang]
  const r = t.rooms
  const locale = languages.find((l) => l.code === lang)!.htmlLang
  const plans = usePlans()
  const photos: Record<RoomType, string> = { mountain: P.room, onsen: P.onsenroom }

  /** その部屋のプランの一番安い料金（宿の方が管理画面で決めたもの） */
  const lowestPrice = (room: RoomType) => {
    const prices = (plans.data ?? []).filter((p) => p.room === room).map((p) => p.price)
    return prices.length ? Math.min(...prices) : null
  }

  return (
    <StayPage lang={lang} page="rooms" kicker="ROOMS" image={P.onsenroom} position="center 40%">
      <Block>
        <div className="space-y-16 md:space-y-24">
          {r.items.map((room, i) => (
            <MediaRow key={room.type} image={photos[room.type]} reverse={i % 2 === 1}>
              <h2 className="font-serif text-2xl leading-snug">{room.name}</h2>
              <p className="mt-4 text-sm leading-loose text-muted-foreground md:text-base">{room.text}</p>
              <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
                <dt className="text-muted-foreground">{r.labels.size}</dt>
                <dd>{room.size}</dd>
                <dt className="text-muted-foreground">{r.labels.beds}</dt>
                <dd>{room.beds}</dd>
                <dt className="text-muted-foreground">{r.labels.capacity}</dt>
                <dd>{room.capacity}</dd>
                <dt className="text-muted-foreground">{r.labels.view}</dt>
                <dd>{room.view}</dd>
              </dl>
              <p className="mt-5 text-xs font-bold text-muted-foreground">{r.labels.facilities}</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {room.facilities.map((f) => (
                  <li key={f} className="rounded-full border bg-card px-3 py-1 text-xs">
                    {f}
                  </li>
                ))}
              </ul>
              {lowestPrice(room.type) !== null && (
                <p className="mt-6 border-t pt-5 font-serif text-xl text-primary">
                  {fill(r.priceFrom, { price: formatYen(lowestPrice(room.type)!, locale) })}
                </p>
              )}
            </MediaRow>
          ))}
        </div>
      </Block>

      <Block kicker="AMENITIES" title={r.amenities.heading} tone="tint">
        <ul className="mx-auto grid max-w-4xl gap-3 sm:grid-cols-2 md:grid-cols-3">
          {r.amenities.items.map((item) => (
            <li key={item} className="flex items-center gap-2 rounded-full border bg-card px-5 py-3 text-sm">
              <Icon name="check" className="size-4 shrink-0 text-gold" />
              {item}
            </li>
          ))}
        </ul>
      </Block>
    </StayPage>
  )
}

/* ---------- 温泉 ---------- */

export function OnsenPage({ lang }: { lang: LangCode }) {
  const o = contents[lang].onsen
  // 写真は文章の並び順（大浴場・貸切風呂・客室の露天風呂）に合わせる
  const photos = [P.bigbath, P.privatebath, P.onsenroom]
  const positions = ['center', 'center', '85% center']
  return (
    <StayPage lang={lang} page="onsen" kicker="HOT SPRING" image={P.bath}>
      <Block>
        <div className="space-y-16 md:space-y-24">
          {o.baths.map((bath, i) => (
            <MediaRow key={bath.name} image={photos[i % photos.length]} position={positions[i]} reverse={i % 2 === 1}>
              <h2 className="font-serif text-2xl leading-snug">{bath.name}</h2>
              <p className="mt-4 text-sm leading-loose text-muted-foreground md:text-base">{bath.text}</p>
              <p className="mt-5 flex items-center gap-2 text-sm">
                <Icon name="clock" className="size-4 text-gold" />
                {bath.hours}
              </p>
            </MediaRow>
          ))}
        </div>
      </Block>
      <section className="relative bg-ink px-5 py-24 text-ink-foreground md:py-36">
        <Wave place="top" shape="slant" />
        <Wave />
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
          <Reveal>
            <p className="kicker">SPRING</p>
            <h2 className="mt-3 font-serif text-2xl">{o.spring.heading}</h2>
            <dl className="mt-8 divide-y divide-ink-foreground/15 border-y border-ink-foreground/15 text-sm">
              {o.spring.items.map((item) => (
                <div key={item.label} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr]">
                  <dt className="text-gold">{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal>
            <p className="kicker">MANNERS</p>
            <h2 className="mt-3 font-serif text-2xl">{o.rules.heading}</h2>
            <ul className="mt-8 space-y-3 text-sm leading-relaxed">
              {o.rules.items.map((rule) => (
                <li key={rule} className="flex items-start gap-3">
                  <Icon name="check" className="mt-0.5 size-4 shrink-0 text-gold" />
                  {rule}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </StayPage>
  )
}

/* ---------- お料理 ---------- */

export function CuisinePage({ lang }: { lang: LangCode }) {
  const c = contents[lang].cuisine
  return (
    <StayPage lang={lang} page="cuisine" kicker="DINING" image={P.meal}>
      <Block>
        <div className="grid gap-6 md:grid-cols-2">
          {c.meals.map((meal, i) => (
            <Reveal key={meal.name} className="h-full">
              {/* 写真は文章の並び順（夕食・朝食）に合わせる */}
              <PhotoCard image={[P.meal, P.breakfast][i % 2]}>
                <h2 className="font-serif text-2xl">{meal.name}</h2>
                <p className="mt-2 text-sm font-medium text-primary">{meal.style}</p>
                <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                  <Icon name="clock" className="size-4 text-gold" />
                  {meal.time}
                </p>
                <p className="mt-4 text-sm leading-loose md:text-base">{meal.text}</p>
              </PhotoCard>
            </Reveal>
          ))}
        </div>
      </Block>
      <Block tone="tint">
        <MediaRow image={P.hero} position="70% center" reverse>
          <p className="kicker">MENU</p>
          <h2 className="mt-3 font-serif text-2xl">{c.menu.heading}</h2>
          <ul className="mt-6 divide-y border-y">
            {c.menu.items.map((item) => (
              <li key={item} className="py-3 text-sm md:text-base">
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-muted-foreground">※ {c.menu.note}</p>
        </MediaRow>
      </Block>
      <Block kicker="ALLERGY" title={c.allergy.heading} narrow>
        <p className="text-sm leading-loose md:text-base">{c.allergy.text}</p>
      </Block>
    </StayPage>
  )
}

/* ---------- 館内・過ごし方 ---------- */

export function FacilitiesPage({ lang }: { lang: LangCode }) {
  const f = contents[lang].facilities
  return (
    <StayPage lang={lang} page="facilities" kicker="FACILITIES" image={P.lounge}>
      <Block>
        <ul className="grid gap-5 sm:grid-cols-2">
          {f.items.map((item, i) => (
            <li key={item.name}>
              <Reveal className="h-full">
                {/* 写真は文章の並び順（ラウンジ・売店・足湯・図書）に合わせる */}
                <PhotoCard image={[P.lounge, P.shop, P.footbath, P.library][i % 4]}>
                  <h2 className="font-serif text-xl">{item.name}</h2>
                  <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                    <Icon name="clock" className="size-4 text-gold" />
                    {item.hours}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed">{item.text}</p>
                </PhotoCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </Block>
      <Block kicker="EXPERIENCES" title={f.activities.heading} tone="tint">
        <ul className="grid gap-5 md:grid-cols-3">
          {f.activities.items.map((item, i) => (
            <li key={item.name}>
              {/* 写真は文章の並び順（朝の散歩・そば打ち・星空）に合わせる */}
              <PhotoCard image={[P.river, P.soba, P.stars][i % 3]}>
                <h3 className="font-serif text-lg">{item.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                <p className="mt-4 text-xs font-bold text-primary">{item.note}</p>
              </PhotoCard>
            </li>
          ))}
        </ul>
      </Block>
    </StayPage>
  )
}

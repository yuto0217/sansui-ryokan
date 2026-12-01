/** 宿の各ページで共通に使う小さな部品 */
import type { ReactNode } from 'react'
import { Contours, Heading, Reveal } from '../components/ui'

/** ページの中のひとまとまり。tone='tint' は白い背景に薄い曲線の飾りを入れて、区切りを分かりやすくする */
export function Block({
  kicker,
  title,
  lead,
  tone = 'plain',
  narrow = false,
  children,
}: {
  kicker?: string
  title?: string
  lead?: string
  tone?: 'plain' | 'tint'
  narrow?: boolean
  children: ReactNode
}) {
  return (
    <section className="relative isolate overflow-hidden px-5 py-16 md:py-24">
      {tone === 'tint' && <Contours />}
      <div className={`mx-auto ${narrow ? 'max-w-3xl' : 'max-w-6xl'}`}>
        {kicker && title && (
          <Reveal>
            <Heading kicker={kicker} title={title} lead={lead} />
          </Reveal>
        )}
        <div className={kicker && title ? 'mt-12' : ''}>{children}</div>
      </div>
    </section>
  )
}

/** 「項目：内容」の一覧（チェックイン：15:00〜 など） */
export function InfoList({
  items,
  labelWidth = '9rem',
}: {
  items: { label: string; value: string }[]
  labelWidth?: string
}) {
  return (
    <dl className="divide-y border-y text-sm md:text-base">
      {items.map((item) => (
        <div
          key={item.label}
          className="grid gap-1 py-4 sm:grid-cols-[var(--label)_1fr]"
          style={{ ['--label' as string]: labelWidth }}
        >
          <dt className="font-medium text-primary">{item.label}</dt>
          <dd className="leading-relaxed">{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}

/** 写真と文章を横に並べる（スマホでは縦）。reverse で写真を右に */
export function MediaRow({
  image,
  position = 'center',
  reverse = false,
  children,
}: {
  image: string
  position?: string
  reverse?: boolean
  children: ReactNode
}) {
  return (
    <Reveal>
      <div className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
        <img
          src={image}
          alt=""
          loading="lazy"
          className={`aspect-[4/3] w-full object-cover shadow-lg ${
            reverse ? 'rounded-[0.25rem_4rem_0.25rem_4rem] md:order-2' : 'rounded-[4rem_0.25rem_4rem_0.25rem]'
          }`}
          style={{ objectPosition: position }}
        />
        <div>{children}</div>
      </div>
    </Reveal>
  )
}

/** 写真が上にあるカード（館内・周辺観光・土地の魅力など） */
export function PhotoCard({ image, children }: { image: string; children: ReactNode }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-tr-[2.5rem] rounded-bl-[2.5rem] bg-card shadow-md">
      <img
        src={image}
        alt=""
        loading="lazy"
        width={1200}
        height={800}
        className="cut-slant aspect-[3/2] w-full object-cover"
      />
      <div className="flex flex-1 flex-col p-6">{children}</div>
    </article>
  )
}

import { useEffect, useRef, useState, type ReactNode, type SVGProps } from 'react'

/** スクロールして画面に入ったら、ふわっと表示する（動きを減らす設定のときは CSS 側で止める） */
export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return (
    <div ref={ref} className={`reveal ${visible ? 'reveal-visible' : ''} ${className}`}>
      {children}
    </div>
  )
}

/** セクションの見出し（上に小さな英字、下に明朝体の見出し） */
export function Heading({
  kicker,
  title,
  lead,
  align = 'center',
  tone = 'light',
  as: Tag = 'h2',
}: {
  kicker: string
  title: string
  lead?: string
  align?: 'center' | 'left'
  tone?: 'light' | 'dark'
  /** ページの一番上の見出しのときは h1 */
  as?: 'h1' | 'h2'
}) {
  const center = align === 'center'
  return (
    <div className={center ? 'text-center' : ''}>
      <p className="kicker">{kicker}</p>
      <Tag className="mt-3 font-serif text-2xl leading-relaxed font-medium md:text-3xl">{title}</Tag>
      <WaveLine className={`mt-5 ${center ? 'mx-auto' : ''}`} />
      {lead && (
        <p
          className={`mt-6 max-w-2xl text-sm leading-loose md:text-base ${center ? 'mx-auto' : ''} ${
            tone === 'dark' ? 'text-ink-foreground/80' : 'text-muted-foreground'
          }`}
        >
          {lead}
        </p>
      )}
    </div>
  )
}

const iconPaths = {
  calendar: (
    <>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </>
  ),
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
    </>
  ),
  moon: <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z" />,
  search: (
    <>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" />
    </>
  ),
  chevronDown: <path d="m6 9 6 6 6-6" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M18 6 6 18M6 6l12 12" />,
  phone: (
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
  ),
  mapPin: (
    <>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  check: <path d="M20 6 9 17l-5-5" />,
  arrowRight: <path d="M5 12h14m-6-6 6 6-6 6" />,
}

export type IconName = keyof typeof iconPaths

export function Icon({ name, className = 'size-5', ...props }: { name: IconName } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {iconPaths[name]}
    </svg>
  )
}

/** 見出しの下の、金色の小さな波線 */
export function WaveLine({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 64 10" className={`block h-2.5 w-16 text-gold ${className}`}>
      <path
        d="M1 5 C 9 -1, 15 11, 22 5 S 35 -1, 43 5 S 56 11, 63 5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  )
}

/**
 * セクションの境目の曲線・斜め線。親は relative にする
 *   fill：はみ出す側（隣のセクション）の色。place：上下どちらに置くか
 */
export function Wave({
  fill = 'var(--color-background)',
  place = 'bottom',
  shape = 'wave',
}: {
  fill?: string
  place?: 'top' | 'bottom'
  shape?: 'wave' | 'slant'
}) {
  const paths =
    shape === 'wave'
      ? [
          'M0 50 C 260 100, 520 0, 800 40 S 1240 90, 1440 30 V100 H0 Z',
          'M0 70 C 300 20, 560 110, 880 60 S 1280 40, 1440 70 V100 H0 Z',
        ]
      : ['M0 100 L1440 10 V100 Z', 'M0 100 L1440 45 V100 Z']
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 100"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-x-0 z-10 block h-10 w-full md:h-20 ${
        place === 'top' ? '-top-px -scale-y-100' : '-bottom-px'
      }`}
      style={{ fill }}
    >
      <path d={paths[0]} opacity="0.45" />
      <path d={paths[1]} />
    </svg>
  )
}

/** 白い背景に入れる、山の等高線のような薄い曲線の飾り */
export function Contours({ side = 'right' }: { side?: 'left' | 'right' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 400"
      className={`pointer-events-none absolute -z-10 size-[26rem] text-primary opacity-[0.09] md:size-[36rem] ${
        side === 'right' ? '-top-24 -right-40' : '-bottom-24 -left-40 -scale-x-100'
      }`}
    >
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <path
          key={i}
          d={`M${-20 + i * 12} 400 C ${60 + i * 10} ${260 - i * 22}, ${140 + i * 6} ${120 - i * 14}, 420 ${60 + i * 26}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      ))}
    </svg>
  )
}

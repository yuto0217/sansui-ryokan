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
}: {
  kicker: string
  title: string
  lead?: string
  align?: 'center' | 'left'
  tone?: 'light' | 'dark'
}) {
  const center = align === 'center'
  return (
    <div className={center ? 'text-center' : ''}>
      <p className="kicker">{kicker}</p>
      <h2 className="mt-3 font-serif text-2xl leading-relaxed font-medium md:text-3xl">{title}</h2>
      <span aria-hidden="true" className={`mt-5 block h-px w-12 bg-gold ${center ? 'mx-auto' : ''}`} />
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

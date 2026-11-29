import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { languages, type LangCode } from '../i18n'
import type { Content } from '../i18n/types'
import { Icon } from './ui'

const sectionIds = ['about', 'rooms', 'onsen', 'cuisine', 'access'] as const

export function Header({ lang, t }: { lang: LangCode; t: Content }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const close = () => setMenuOpen(false)

  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 md:h-20 md:px-10">
        <a href="#top" className="flex items-baseline gap-2" onClick={close}>
          <span className="font-serif text-lg font-bold tracking-[0.15em] md:text-xl">{t.innName}</span>
          <span className="hidden text-[10px] tracking-[0.35em] text-muted-foreground sm:inline">SANSUI</span>
        </a>

        <nav aria-label={t.ui.menu} className="hidden items-center gap-6 text-sm lg:flex">
          {sectionIds.map((id) => (
            <a key={id} href={`#${id}`} className="py-2 transition-colors hover:text-primary">
              {t.nav[id]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher lang={lang} label={t.ui.language} />
          <a
            href="#reserve"
            className="hidden h-10 items-center rounded-sm bg-primary px-5 text-sm font-medium text-primary-foreground transition hover:brightness-110 sm:inline-flex"
          >
            {t.nav.reserve}
          </a>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-sm hover:bg-secondary lg:hidden"
            aria-label={menuOpen ? t.ui.menuClose : t.ui.menuOpen}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label={t.ui.menu}
          className="absolute inset-x-0 top-full grid border-b bg-background px-5 py-2 lg:hidden"
        >
          {[...sectionIds, 'reserve' as const].map((id) => (
            <a key={id} href={`#${id}`} onClick={close} className="border-b py-4 text-sm last:border-b-0">
              {t.nav[id]}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}

/** 右上の言語メニュー。選ぶとその言語のページ（/en など）に移動する */
function LanguageSwitcher({ lang, label }: { lang: LangCode; label: string }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const current = languages.find((l) => l.code === lang)

  // メニューの外を押したとき・Esc キーで閉じる
  useEffect(() => {
    if (!open) return
    const onClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('click', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('click', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={`${label}: ${current?.label}`}
        onClick={() => setOpen((v) => !v)}
        className="flex h-10 items-center gap-1.5 rounded-sm border px-3 text-sm transition-colors hover:bg-secondary"
      >
        <Icon name="globe" className="size-4 text-primary" />
        <span>{current?.label}</span>
        <Icon name="chevronDown" className={`size-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <ul className="absolute top-full right-0 z-50 mt-2 w-40 overflow-hidden rounded-sm border bg-card py-1 shadow-lg">
          {languages.map((l) => (
            <li key={l.code}>
              <Link
                to={l.path}
                lang={l.htmlLang}
                hrefLang={l.htmlLang}
                aria-current={l.code === lang ? 'true' : undefined}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between px-4 py-2.5 text-sm hover:bg-secondary ${
                  l.code === lang ? 'font-bold text-primary' : ''
                }`}
              >
                {l.label}
                {l.code === lang && <Icon name="check" className="size-4 text-gold" />}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

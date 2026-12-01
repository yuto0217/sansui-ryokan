import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, NavLink } from 'react-router'
import { languages, pagePath, sitePages, type LangCode, type PageKind, type SitePage } from '../i18n'
import type { Content } from '../i18n/types'
import { Icon } from './ui'

/** 広い画面のヘッダーにいつも出すページ（ほかは「メニュー」の中） */
const mainPages: SitePage[] = ['rooms', 'onsen', 'cuisine', 'plans', 'access', 'news']

/**
 * ヘッダー：宿の名前・主なページ・言語・「空室検索・予約」ボタン・すべてのページのメニュー。
 * 予約ボタンはどのページにも出す（スマホでは画面下の固定ボタン＝ReserveBar も出す）
 */
export function Header({ lang, t, page }: { lang: LangCode; t: Content; page: PageKind }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const close = () => setMenuOpen(false)

  // メニューを開いている間は Esc で閉じ、後ろのページが動かないようにする
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `py-2 transition-colors hover:text-primary ${isActive ? 'font-bold text-primary' : ''}`

  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 md:h-20 md:px-8">
        <Link to={pagePath(lang)} className="flex shrink-0 items-baseline gap-2" onClick={close}>
          <span className="font-serif text-lg font-bold tracking-[0.15em] md:text-xl">{t.innName}</span>
          <span className="hidden text-[10px] tracking-[0.35em] text-muted-foreground sm:inline">SANSUI</span>
        </Link>

        <nav aria-label={t.ui.menu} className="hidden items-center gap-5 text-sm xl:flex">
          {mainPages.map((p) => (
            <NavLink key={p} to={pagePath(lang, p)} className={navClass}>
              {t.nav[p]}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher lang={lang} page={page} label={t.ui.language} />
          <Link
            to={pagePath(lang, 'reserve')}
            className="hidden h-10 items-center gap-1.5 rounded-sm bg-primary px-4 text-sm font-medium text-primary-foreground transition hover:brightness-110 md:inline-flex"
          >
            <Icon name="calendar" className="size-4" />
            {t.ui.reserveCta}
          </Link>
          <button
            type="button"
            className="inline-flex h-10 items-center gap-1.5 rounded-sm px-2 text-sm hover:bg-secondary"
            aria-label={menuOpen ? t.ui.menuClose : t.ui.menuOpen}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} />
            <span className="hidden sm:inline">{t.ui.menu}</span>
          </button>
        </div>
      </div>

      {/*
        すべてのページのメニュー（画面全体）。ヘッダーは backdrop-blur のため、中に fixed の要素を置くと
        ヘッダーの範囲に閉じ込められてしまう。そこで body の直下に出す（createPortal）
      */}
      {menuOpen &&
        createPortal(
          <div
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label={t.ui.allPages}
            className="fixed inset-0 z-50 overflow-y-auto bg-background"
          >
            <div className="sticky top-0 border-b bg-background">
              <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:h-20 md:px-8">
                <Link
                  to={pagePath(lang)}
                  onClick={close}
                  className="font-serif text-lg font-bold tracking-[0.15em] md:text-xl"
                >
                  {t.innName}
                </Link>
                <button
                  type="button"
                  autoFocus
                  onClick={close}
                  aria-label={t.ui.menuClose}
                  className="inline-flex h-10 items-center gap-1.5 rounded-sm px-2 text-sm hover:bg-secondary"
                >
                  <Icon name="close" />
                  <span className="hidden sm:inline">{t.ui.menu}</span>
                </button>
              </div>
            </div>
            <nav aria-label={t.ui.allPages} className="mx-auto max-w-5xl px-5 py-8 md:py-12">
              <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
                {(['home', ...sitePages] as const).map((p) => (
                  <li key={p}>
                    <NavLink
                      to={pagePath(lang, p)}
                      end
                      onClick={close}
                      className={({ isActive }) =>
                        `flex items-center justify-between border-b py-4 font-serif text-lg ${isActive ? 'text-primary' : ''}`
                      }
                    >
                      {t.nav[p]}
                      <Icon name="arrowRight" className="size-4 text-gold" />
                    </NavLink>
                  </li>
                ))}
              </ul>
              <Link
                to={pagePath(lang, 'reserve')}
                onClick={close}
                className="mt-8 flex h-14 items-center justify-center gap-2 rounded-sm bg-primary text-base font-bold text-primary-foreground"
              >
                <Icon name="calendar" className="size-5" />
                {t.ui.reserveCta}
              </Link>
            </nav>
          </div>,
          document.body,
        )}
    </header>
  )
}

/** 右上の言語メニュー。選ぶとその言語のページ（/en など）に移動する */
function LanguageSwitcher({ lang, page, label }: { lang: LangCode; page: PageKind; label: string }) {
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
                to={pagePath(l.code, page)}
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

import { useEffect, type ReactNode } from 'react'
import { contents, creatorUrl, languages, pagePath, type LangCode, type PageKind } from '../i18n'
import { Header } from './Header'

/** すべてのページに共通の枠（見本サイトの表示・ヘッダー・フッター・ページの言語とタイトル） */
export function SiteFrame({
  lang,
  page,
  title,
  description,
  children,
}: {
  lang: LangCode
  page: PageKind
  title: string
  description: string
  children: ReactNode
}) {
  const t = contents[lang]
  const current = languages.find((l) => l.code === lang)!

  // <html lang> をページの言語に合わせる（読み上げソフトや書体の切り替えに使う）
  useEffect(() => {
    document.documentElement.lang = current.htmlLang
  }, [current.htmlLang])

  return (
    <div id="top">
      <title>{title}</title>
      <meta name="description" content={description} />
      {languages.map((l) => (
        <link key={l.code} rel="alternate" hrefLang={l.htmlLang} href={pagePath(l.code, page)} />
      ))}

      <a
        href="#main"
        className="sr-only z-[60] rounded-sm bg-primary px-4 py-3 text-primary-foreground focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        {t.ui.skip}
      </a>

      {/* 見本サイトであることの表示（すべての言語・すべてのページで必ず出す） */}
      <p className="bg-ink px-5 py-2 text-center text-[11px] leading-relaxed text-ink-foreground/90 md:text-xs">
        {t.demo.notice}{' '}
        <a href={creatorUrl} className="underline underline-offset-2 hover:text-ink-foreground">
          {t.demo.link}
        </a>
      </p>

      <Header lang={lang} t={t} page={page} />

      <main id="main" tabIndex={-1} className="outline-none">
        {children}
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

import { en } from './en'
import { ja } from './ja'
import { ko } from './ko'
import type { Content, SitePage } from './types'
import { zh } from './zh'

export { sitePages, type SitePage } from './types'

export type LangCode = 'ja' | 'en' | 'zh' | 'ko'

/** 対応する言語。path がその言語のページの URL（日本語はトップ） */
export const languages: { code: LangCode; path: string; label: string; htmlLang: string; ogLocale: string }[] = [
  { code: 'ja', path: '/', label: '日本語', htmlLang: 'ja', ogLocale: 'ja_JP' },
  { code: 'en', path: '/en', label: 'English', htmlLang: 'en', ogLocale: 'en_US' },
  { code: 'zh', path: '/zh', label: '简体中文', htmlLang: 'zh-Hans', ogLocale: 'zh_CN' },
  { code: 'ko', path: '/ko', label: '한국어', htmlLang: 'ko', ogLocale: 'ko_KR' },
]

export const contents: Record<LangCode, Content> = { ja, en, zh, ko }

/** ページの種類。トップ（home）・予約（reserve）と、宿の各ページ（rooms など） */
export type PageKind = 'home' | 'reserve' | SitePage

/**
 * その言語の各ページの URL
 *   日本語：/・/rooms・/onsen・…・/reserve
 *   英語：/en・/en/rooms・…・/en/reserve（中国語・韓国語も同じ）
 */
export function pagePath(lang: LangCode, page: PageKind = 'home') {
  const base = languages.find((l) => l.code === lang)!.path
  if (page === 'home') return base
  return `${base === '/' ? '' : base}/${page}`
}

/** サイトクリエイト（制作者）の URL */
export const creatorUrl = 'https://sitecreate-web.com'

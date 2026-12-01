import type { RoomType } from '../booking/rules'

/**
 * 1つの言語ぶんのサイトの文章。言語を足すときは、この形に合わせて ja.ts などと同じファイルを作る。
 * 宿泊プラン・料金・お知らせは宿の方が管理画面で変えるので、ここにはない（データベースにある）。
 */

/** 宿のサイトのページ（トップと予約ページ以外）。並び順がメニューの順 */
export const sitePages = [
  'about',
  'rooms',
  'onsen',
  'cuisine',
  'facilities',
  'plans',
  'access',
  'sightseeing',
  'guide',
  'news',
] as const
export type SitePage = (typeof sitePages)[number]

type Item = { label: string; value: string }

export interface Content {
  meta: { title: string; description: string }
  /** 画面の一番上に出す「見本サイトです」の表示 */
  demo: { notice: string; link: string }
  /** 宿の名前（ロゴ・フッター） */
  innName: string
  /** メニューに出す各ページの名前 */
  nav: { home: string } & Record<SitePage, string>
  /** 各ページの上の見出し（タイトルと、ひとこと説明） */
  pages: Record<SitePage, { title: string; lead: string }>
  ui: {
    menu: string
    language: string
    menuOpen: string
    menuClose: string
    skip: string
    /** どのページにも出す予約ボタン */
    reserveCta: string
    more: string
    allPages: string
  }
  /** 空室検索（トップページ） */
  search: {
    title: string
    checkIn: string
    nights: string
    guests: string
    /** {n} が泊数・人数に置き換わる */
    nightsUnit: string
    guestsUnit: string
    submit: string
  }
  home: {
    title: string[]
    lead: string
    introHeading: string
    introLead: string
    points: { value: string; label: string }[]
    /** 各ページへの入口のカードの説明 */
    cards: Partial<Record<SitePage, string>>
  }
  about: {
    concept: { heading: string; body: string[] }
    history: { heading: string; items: { year: string; text: string }[] }
    local: { heading: string; lead: string; items: { title: string; text: string }[] }
  }
  rooms: {
    labels: { size: string; beds: string; capacity: string; view: string; facilities: string }
    /** {price} が、その部屋のプランの一番安い料金に置き換わる */
    priceFrom: string
    items: {
      type: RoomType
      name: string
      text: string
      size: string
      beds: string
      capacity: string
      view: string
      facilities: string[]
    }[]
    amenities: { heading: string; items: string[] }
  }
  onsen: {
    baths: { name: string; text: string; hours: string }[]
    spring: { heading: string; items: Item[] }
    rules: { heading: string; items: string[] }
  }
  cuisine: {
    meals: { name: string; style: string; time: string; text: string }[]
    menu: { heading: string; note: string; items: string[] }
    allergy: { heading: string; text: string }
  }
  facilities: {
    items: { name: string; hours: string; text: string }[]
    activities: { heading: string; items: { name: string; text: string; note: string }[] }
  }
  plans: {
    note: string
    perPerson: string
    /** 表示できるプランがないとき */
    empty: string
    book: string
  }
  access: {
    address: string
    map: string
    routes: Item[]
    parking: { heading: string; text: string }
    shuttle: { heading: string; text: string }
  }
  sightseeing: {
    spots: { name: string; distance: string; text: string }[]
    course: { heading: string; lead: string; steps: { time: string; title: string; text: string }[] }
  }
  guide: {
    info: { heading: string; items: Item[] }
    cancel: { heading: string; items: Item[]; note: string }
    faq: { heading: string; items: { q: string; a: string }[] }
  }
  /** 電話・オンラインでの予約の案内（各ページの下） */
  reserve: {
    heading: string
    lead: string
    phoneLabel: string
    phone: string
    hours: string
    online: string
    onlineNote: string
  }
  /** お知らせ（トップページの欄と、/news の一覧ページ） */
  news: {
    heading: string
    more: string
    empty: string
    back: string
    loadFailed: string
  }
  footer: { credit: string; sitemap: string }
  /** 予約ページ（/reserve など） */
  booking: {
    title: string
    lead: string
    demoNote: string
    steps: [string, string, string]
    plan: string
    guests: string
    /** {n} が人数に置き換わる */
    guestsUnit: string
    calendarHelp: string
    pickCheckOut: string
    legend: { available: string; few: string; full: string; closed: string }
    prevMonth: string
    nextMonth: string
    checkIn: string
    checkOut: string
    /** {n} が泊数に置き換わる */
    nights: string
    maxNights: string
    notSelected: string
    total: string
    /** {price}・{guests}・{nights} が置き換わる */
    breakdown: string
    toGuestInfo: string
    back: string
    toConfirm: string
    submit: string
    submitting: string
    required: string
    form: {
      name: string
      namePlaceholder: string
      email: string
      phone: string
      arrival: string
      arrivalUndecided: string
      message: string
      messagePlaceholder: string
    }
    confirmTitle: string
    /** 選んだ日程に予約できない日があるとき */
    unavailable: string
    done: { title: string; number: string; note: string; backHome: string }
    errors: {
      loadFailed: string
      full: string
      invalid: string
      generic: string
    }
  }
}

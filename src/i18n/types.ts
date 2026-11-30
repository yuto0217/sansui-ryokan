import type { RoomType } from '../booking/rules'

/**
 * 1つの言語ぶんのサイトの文章。言語を足すときは、この形に合わせて ja.ts などと同じファイルを作る。
 * 宿泊プラン・料金・お知らせは宿の方が管理画面で変えるので、ここにはない（データベースにある）。
 */
export interface Content {
  meta: { title: string; description: string }
  /** 画面の一番上に出す「見本サイトです」の表示 */
  demo: { notice: string; link: string }
  /** 宿の名前（ロゴ・フッター） */
  innName: string
  nav: { news: string; about: string; rooms: string; onsen: string; cuisine: string; access: string; reserve: string }
  ui: { menu: string; language: string; menuOpen: string; menuClose: string; skip: string }
  hero: { title: string[]; lead: string; primary: string; secondary: string }
  about: { heading: string; lead: string; points: { value: string; label: string }[] }
  rooms: {
    heading: string
    lead: string
    sizeLabel: string
    capacityLabel: string
    /** {price} が、その部屋のプランの一番安い料金に置き換わる */
    priceFrom: string
    items: { type: RoomType; name: string; size: string; capacity: string; features: string[] }[]
  }
  onsen: { heading: string; lead: string; facts: { label: string; value: string }[] }
  cuisine: { heading: string; lead: string; items: { label: string; value: string }[] }
  plans: {
    heading: string
    note: string
    perPerson: string
    /** 表示できるプランがないとき */
    empty: string
  }
  guide: { heading: string; items: { label: string; value: string }[] }
  access: { heading: string; address: string; routes: { label: string; value: string }[]; map: string }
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
    pageTitle: string
    pageLead: string
    back: string
    loadFailed: string
  }
  footer: { credit: string }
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
    done: { title: string; number: string; note: string; backHome: string }
    errors: {
      loadFailed: string
      full: string
      invalid: string
      generic: string
    }
  }
}

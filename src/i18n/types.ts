/** 1つの言語ぶんのサイトの文章。言語を足すときは、この形に合わせて ja.ts などと同じファイルを作る */
export interface Content {
  meta: { title: string; description: string }
  /** 画面の一番上に出す「見本サイトです」の表示 */
  demo: { notice: string; link: string }
  /** 宿の名前（ロゴ・フッター） */
  innName: string
  nav: { about: string; rooms: string; onsen: string; cuisine: string; access: string; reserve: string }
  ui: { menu: string; language: string; menuOpen: string; menuClose: string; skip: string }
  hero: { title: string[]; lead: string; primary: string; secondary: string }
  about: { heading: string; lead: string; points: { value: string; label: string }[] }
  rooms: {
    heading: string
    lead: string
    sizeLabel: string
    capacityLabel: string
    items: { name: string; size: string; capacity: string; features: string[]; price: string }[]
  }
  onsen: { heading: string; lead: string; facts: { label: string; value: string }[] }
  cuisine: { heading: string; lead: string; items: { label: string; value: string }[] }
  plans: { heading: string; note: string; perPerson: string; items: { name: string; desc: string; price: string }[] }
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
  footer: { credit: string }
}

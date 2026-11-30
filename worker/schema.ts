/**
 * データベース（D1）のテーブル。初回のアクセスで作る（すでにあれば何もしない）。
 * 既存のテーブルに列を足すときは、下の statements の最後に ALTER TABLE を追記する（書き換えない）。
 */
const statements = [
  `CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    code TEXT NOT NULL UNIQUE,
    status TEXT NOT NULL DEFAULT 'confirmed',
    plan_id TEXT NOT NULL,
    room_type TEXT NOT NULL,
    check_in TEXT NOT NULL,
    check_out TEXT NOT NULL,
    guests INTEGER NOT NULL,
    total_price INTEGER NOT NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    arrival TEXT NOT NULL DEFAULT '',
    message TEXT NOT NULL DEFAULT '',
    lang TEXT NOT NULL DEFAULT 'ja',
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    cancelled_at TEXT
  )`,
  `CREATE INDEX IF NOT EXISTS idx_bookings_room_dates ON bookings (room_type, status, check_in, check_out)`,
  `CREATE TABLE IF NOT EXISTS closed_dates (date TEXT PRIMARY KEY)`,

  // 宿泊プラン（宿の方が管理画面で変える）。削除はせず active = 0 で非表示にする（過去の予約が plan_id で参照するため）
  `CREATE TABLE IF NOT EXISTS plans (
    id TEXT PRIMARY KEY,
    room_type TEXT NOT NULL,
    price INTEGER NOT NULL,
    name_ja TEXT NOT NULL, name_en TEXT, name_zh TEXT, name_ko TEXT,
    desc_ja TEXT NOT NULL DEFAULT '', desc_en TEXT, desc_zh TEXT, desc_ko TEXT,
    sort_order INTEGER NOT NULL DEFAULT 0,
    active INTEGER NOT NULL DEFAULT 1,
    updated_at TEXT
  )`,
  // 最初から入れておく3プラン（すでにあれば何もしない。宿の方が変えた内容は上書きしない）
  `INSERT OR IGNORE INTO plans (id, room_type, price, name_ja, name_en, name_zh, name_ko, desc_ja, desc_en, desc_zh, desc_ko, sort_order) VALUES
    ('standard', 'mountain', 18000, 'スタンダードプラン', 'Standard', '标准方案', '스탠다드 플랜',
      '山側和室で、季節の会席料理を', 'Mountain-view room with seasonal kaiseki', '山景和室与时令会席料理', '산 전망 화실과 계절 가이세키 요리', 10),
    ('anniversary', 'mountain', 24000, '記念日プラン', 'Anniversary', '纪念日方案', '기념일 플랜',
      'ケーキと地酒のプレゼント付き', 'With a cake and local sake', '附赠蛋糕与当地清酒', '케이크와 지역 사케 선물 포함', 20),
    ('onsen', 'onsen', 32000, '露天風呂付き客室プラン', 'Private open-air bath', '带露天温泉客房方案', '노천탕 딸린 객실 플랜',
      'お部屋の露天風呂でゆったりと', 'Relax in your own outdoor bath', '在客房的露天温泉中放松', '객실 노천탕에서 여유롭게', 30)`,

  // お知らせ（写真は下の images テーブルに保存し、image_key にそのキーを入れる）
  `CREATE TABLE IF NOT EXISTS news (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    date TEXT NOT NULL,
    title_ja TEXT NOT NULL, title_en TEXT, title_zh TEXT, title_ko TEXT,
    body_ja TEXT NOT NULL, body_en TEXT, body_zh TEXT, body_ko TEXT,
    image_key TEXT,
    published INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT
  )`,
  `CREATE INDEX IF NOT EXISTS idx_news_published_date ON news (published, date)`,

  // お知らせの写真（ブラウザで縮小した WebP など。D1 の1件あたりの上限は 2MB なので、1.5MB までにしている）
  `CREATE TABLE IF NOT EXISTS images (
    key TEXT PRIMARY KEY,
    content_type TEXT NOT NULL,
    data BLOB NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
]

let ready: Promise<unknown> | null = null

export function ensureSchema(db: D1Database) {
  ready ??= db.batch(statements.map((sql) => db.prepare(sql))).catch((err) => {
    ready = null // 失敗したら次のアクセスでやり直す
    throw err
  })
  return ready
}

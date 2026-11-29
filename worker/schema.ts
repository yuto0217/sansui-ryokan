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
]

let ready: Promise<unknown> | null = null

export function ensureSchema(db: D1Database) {
  ready ??= db.batch(statements.map((sql) => db.prepare(sql))).catch((err) => {
    ready = null // 失敗したら次のアクセスでやり直す
    throw err
  })
  return ready
}

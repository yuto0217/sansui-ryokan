/**
 * 予約のきまり（画面とサーバー＝worker/ の両方から使う。DOM や Node.js の機能は使わない）
 * 部屋数・定員・料金・予約できる期間を変えるときは、ここだけを直す。
 */

/** 客室の種類。inventory はその種類の部屋数（全8室） */
export const roomTypes = {
  mountain: { inventory: 6, minGuests: 1, maxGuests: 4 },
  onsen: { inventory: 2, minGuests: 1, maxGuests: 3 },
} as const
export type RoomType = keyof typeof roomTypes

/** 宿泊プラン。price は 1名1泊あたり（税込・2食付き） */
export const plans = {
  standard: { room: 'mountain', price: 18000 },
  anniversary: { room: 'mountain', price: 24000 },
  onsen: { room: 'onsen', price: 32000 },
} as const satisfies Record<string, { room: RoomType; price: number }>
export type PlanId = keyof typeof plans

export const isPlanId = (v: unknown): v is PlanId => typeof v === 'string' && v in plans

/** 一度に予約できる最大の泊数 */
export const maxNights = 7
/** 何日先まで予約できるか（今日から数えて） */
export const bookableDays = 180
/** 残り部屋数がこの数以下なら「残りわずか」 */
export const fewRoomsThreshold = 1
/** 到着予定時刻の選択肢 */
export const arrivalTimes = ['15:00', '15:30', '16:00', '16:30', '17:00', '17:30', '18:00']

export function totalPrice(plan: PlanId, guests: number, nights: number) {
  return plans[plan].price * guests * nights
}

/* ---------- 日付（"YYYY-MM-DD" の文字列で扱う。宿の場所＝日本時間で考える） ---------- */

const DAY = 24 * 60 * 60 * 1000

/** 日本時間の今日 */
export function todayJst(now = Date.now()): string {
  return new Date(now + 9 * 60 * 60 * 1000).toISOString().slice(0, 10)
}

export function addDays(date: string, days: number): string {
  return new Date(Date.parse(`${date}T00:00:00Z`) + days * DAY).toISOString().slice(0, 10)
}

export function diffDays(from: string, to: string): number {
  return Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / DAY)
}

export function isDateString(v: unknown): v is string {
  return typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && addDays(v, 0) === v
}

/** チェックイン日からチェックアウト日の前日までの「泊まる夜」の一覧 */
export function nightsOf(checkIn: string, checkOut: string): string[] {
  const n = diffDays(checkIn, checkOut)
  return Array.from({ length: Math.max(n, 0) }, (_, i) => addDays(checkIn, i))
}

/** 予約できる最初の日（明日）と最後の日 */
export function bookableRange(now = Date.now()) {
  const today = todayJst(now)
  return { first: addDays(today, 1), last: addDays(today, bookableDays) }
}

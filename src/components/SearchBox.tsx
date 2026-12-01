import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router'
import { fill } from '../booking/client'
import { bookableRange, maxNights, roomTypes } from '../booking/rules'
import { contents, pagePath, type LangCode } from '../i18n'
import { Icon } from './ui'

const maxGuests = Math.max(...Object.values(roomTypes).map((r) => r.maxGuests))

/**
 * 空室検索（トップページ）。日付・泊数・人数を選ぶと、予約ページをその条件で開く
 * （/reserve?checkIn=2026-12-24&nights=1&guests=2）
 */
export function SearchBox({ lang }: { lang: LangCode }) {
  const t = contents[lang]
  const navigate = useNavigate()
  const { first, last } = bookableRange()
  const [checkIn, setCheckIn] = useState(first)
  const [nights, setNights] = useState(1)
  const [guests, setGuests] = useState(2)

  function submit(e: FormEvent) {
    e.preventDefault()
    const params = new URLSearchParams({ checkIn, nights: String(nights), guests: String(guests) })
    navigate(`${pagePath(lang, 'reserve')}?${params}`)
  }

  const field =
    'mt-1 h-11 w-full rounded-sm border bg-card px-3 text-base text-foreground outline-none focus:border-primary'

  return (
    <form
      onSubmit={submit}
      aria-label={t.search.title}
      className="grid gap-3 rounded-sm bg-background/95 p-4 text-foreground shadow-2xl backdrop-blur sm:grid-cols-[1.4fr_1fr_1fr_auto] sm:items-end md:p-5"
    >
      <p className="flex items-center gap-2 font-serif text-base sm:col-span-4">
        <Icon name="search" className="size-4 text-gold" />
        {t.search.title}
      </p>
      <label className="text-xs font-bold">
        {t.search.checkIn}
        <input
          type="date"
          required
          min={first}
          max={last}
          value={checkIn}
          onChange={(e) => setCheckIn(e.target.value)}
          className={field}
        />
      </label>
      <label className="text-xs font-bold">
        {t.search.nights}
        <select value={nights} onChange={(e) => setNights(Number(e.target.value))} className={field}>
          {Array.from({ length: maxNights }, (_, i) => i + 1).map((n) => (
            <option key={n} value={n}>
              {fill(t.search.nightsUnit, { n })}
            </option>
          ))}
        </select>
      </label>
      <label className="text-xs font-bold">
        {t.search.guests}
        <select value={guests} onChange={(e) => setGuests(Number(e.target.value))} className={field}>
          {Array.from({ length: maxGuests }, (_, i) => i + 1).map((n) => (
            <option key={n} value={n}>
              {fill(t.search.guestsUnit, { n })}
            </option>
          ))}
        </select>
      </label>
      <button
        type="submit"
        className="inline-flex h-11 items-center justify-center gap-2 rounded-sm bg-primary px-5 text-sm font-bold text-primary-foreground transition hover:brightness-110"
      >
        <Icon name="search" className="size-4" />
        {t.search.submit}
      </button>
    </form>
  )
}

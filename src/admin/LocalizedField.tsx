import { useId } from 'react'
import type { Localized } from '../booking/content'
import { inputClass } from './shared'

const otherLangs = [
  { code: 'en', label: '英語' },
  { code: 'zh', label: '中国語' },
  { code: 'ko', label: '韓国語' },
] as const

/**
 * 4言語の入力欄。日本語はいつも表示し、ほかの言語は「外国語でも入力する」を開くと出る。
 * 外国語が空欄なら、外国語のページでは日本語が表示される。
 */
export function LocalizedField({
  label,
  value,
  onChange,
  maxLength,
  multiline = false,
  required = false,
}: {
  label: string
  value: Localized
  onChange: (value: Localized) => void
  maxLength: number
  multiline?: boolean
  required?: boolean
}) {
  const id = useId()
  const filled = otherLangs.filter((l) => value[l.code]).length
  const Control = multiline ? 'textarea' : 'input'
  return (
    <div>
      <label htmlFor={`${id}-ja`} className="text-sm font-bold">
        {label}
        {required && <span className="ml-2 text-xs font-normal text-danger">必須</span>}
      </label>
      <Control
        id={`${id}-ja`}
        required={required}
        maxLength={maxLength}
        rows={multiline ? 6 : undefined}
        value={value.ja}
        onChange={(e) => onChange({ ...value, ja: e.target.value })}
        className={inputClass}
      />
      <details className="mt-2 rounded-sm border bg-secondary/60 px-3 py-2" open={filled > 0}>
        <summary className="cursor-pointer text-xs text-muted-foreground">
          外国語でも入力する（任意。空欄なら日本語を表示）{filled > 0 && `：${filled}言語 入力済み`}
        </summary>
        <div className="mt-2 space-y-3 pb-1">
          {otherLangs.map((l) => (
            <div key={l.code}>
              <label htmlFor={`${id}-${l.code}`} className="text-xs font-bold">
                {label}（{l.label}）
              </label>
              <Control
                id={`${id}-${l.code}`}
                lang={l.code}
                maxLength={maxLength}
                rows={multiline ? 4 : undefined}
                value={value[l.code] ?? ''}
                onChange={(e) => onChange({ ...value, [l.code]: e.target.value })}
                className={inputClass}
              />
            </div>
          ))}
        </div>
      </details>
    </div>
  )
}

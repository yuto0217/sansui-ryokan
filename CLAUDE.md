# CLAUDE.md — 山翠の宿（見本サイト）

サイトクリエイトの営業用の見本として作った、架空の温泉旅館「山翠の宿」のホームページ。サイトクリエイトのトップのヒーローに出てくる宿と同じ。

## ページ構成（4言語。日本語は `/`、英語は `/en` から始まる）

| ページ | URL | ファイル |
|---|---|---|
| トップ（大きな写真・お知らせ・WELCOME（宿のコンセプト・土地の魅力・あゆみ）・各ページへの入口・プラン） | `/` | `src/pages/HomePage.tsx` |
| 客室・温泉・お料理・館内と過ごし方 | `/rooms`・`/onsen`・`/cuisine`・`/facilities` | `src/pages/StayPages.tsx` |
| 宿泊プラン・アクセス・周辺観光・ご利用案内（FAQ） | `/plans`・`/access`・`/sightseeing`・`/guide` | `src/pages/GuidePages.tsx` |
| お知らせ | `/news` | `src/pages/NewsPage.tsx` |
| 予約 | `/reserve` | `src/ReservePage.tsx` |

- ページの一覧と順番は `src/i18n/types.ts` の `sitePages`、URL は `pagePath()`（`src/i18n/index.ts`）、ルートは `src/main.tsx`
- 共通の枠は `src/components/SiteFrame.tsx`（見本サイトの表示・ヘッダー・各ページ上の写真つき見出し・ご予約の案内・フッターのサイトマップ・スマホ下部の予約ボタン）
- 「空室検索・予約」ボタンはどのページにも出す（ヘッダー、スマホは画面下にも固定）
- プランのカード（トップ・宿泊プランのページ）からは、予約ページにプランを選んだ状態で移動する（`/reserve?plan=…`。`?checkIn=…&nights=…&guests=…` も受け付ける）
- 「宿について」のページはトップの WELCOME（`#about`）にまとめた。写真を大きく見せる作り。以前の URL（`/about`・`/en/about` など）はトップのその場所へ移動する（`src/main.tsx`）
- 全ページのメニューは body の直下に出す（ヘッダーの backdrop-blur の中に fixed を置くと、ヘッダーの範囲に閉じ込められるため）

## 予約の仕組み

- お客様：`/reserve`（英語は `/en/reserve` など）でカレンダーから日程・プラン・人数を選び、お客様情報を入れて予約する
- 宿の方：`/admin` にパスワード（シークレット `ADMIN_PASSWORD`）でログインする（日本語のみ）。タブは「予約」（確認・キャンセル・休館日）「お知らせ」「プラン・料金」
- 部屋数・定員・予約できる期間は `src/booking/rules.ts` だけで決める（画面と Worker の両方が使う）
- **宿泊プランと料金は D1 の `plans` テーブル**にあり、宿の方が管理画面で変える（コードには書かない）。トップページの「宿泊プラン」、「お部屋」の料金（その部屋のプランの最安値）、予約ページ、サーバーでの金額計算はすべてここから読む
  - プランは削除せず非表示（`active = 0`）にする。過去の予約が `plan_id` で参照するため
  - 最初の3プランは `worker/schema.ts` の `INSERT OR IGNORE` で入れている
- **お知らせは D1 の `news` テーブル**、写真も D1 の `images` テーブル（1件 1.5MB まで）。R2 はアカウントで有効にする手続きが要るため使っていない。トップページに新しい3件、`/news`（`/en/news` など）に全件を出す
  - 公開中で、日付が今日以前のものだけを出す（先の日付にすると予約投稿になる）
  - 写真は管理画面で送る前にブラウザで縮小・WebP 化する（`src/admin/shared.ts`）。サーバーは中身のバイトで画像か確かめる
  - 本文は文字としてだけ表示する（HTML として扱わない）
- プランとお知らせの文章は4言語（`ja` 必須、`en`・`zh`・`ko` は任意）。外国語が空欄なら日本語を出す（`pick()`、`src/booking/content.ts`）
- 計画と API の一覧は `PLAN.md`
- API は `worker/`（`/api/availability`・`/api/bookings`・`/api/admin/*`）。予約は Cloudflare D1（バインディング `DB`）に保存する
  - 空室の確認と保存は 1 つの SQL で行い、同時に申し込まれても部屋数を超えない（`worker/booking.ts`）
  - テーブルは `worker/schema.ts` が初回のアクセスで作る。列を足すときは ALTER TABLE を追記する（既存の文は書き換えない）
  - D1 は `wrangler.jsonc` に ID を書かず、初回のデプロイで自動作成している
- ローカルでは `.dev.vars` に `ADMIN_PASSWORD=...` を書く（コミットしない。見本は `.dev.vars.example`）
- 確認メールは送っていない（見本サイトのため）。実際の宿に使うときは、メール送信・迷惑な予約への対策（Turnstile など）を足す

## 守ること

- **架空の宿であることを必ず示す**。画面上部の「見本サイトです」の表示（全言語）と、`index.html` の `noindex`・`public/robots.txt` を消さない
- 住所・電話番号は実在しない形（〇〇県・000-000-0000）のままにする。実在の宿・地名・予約サイトの名前は使わない
- 文章は `src/i18n/` の言語ごとのファイル（`ja.ts`・`en.ts`・`zh.ts`・`ko.ts`）にある。項目を足すときは `types.ts` を変えて、4言語すべてに書く
- 言語を足すときは `src/i18n/index.ts` の `languages` に追加する（URL は `/言語コード`）
- 写真は `src/assets/photos/`（Figma の画像生成で作った架空の写真21枚、WebP・横幅1200〜1536px）。ページからは `photos`（`src/assets/photos/index.ts`）で使う。足すときは WebP・横幅 1000〜1500px 程度に軽量化し、index.ts に追加する
- 色は `src/index.css` の `@theme` に OKLCH で定義（山の緑 `primary`、金色 `gold`、白 `background`、濃い緑 `ink`）。セクションの背景は基本白にする（`secondary` はボタンを指したときなどの小さな部分だけ）
- 曲線・斜め線を多めに使う：セクションの境目は `Wave`（波 `wave`・斜め `slant`）、見出しの下は金色の波線 `WaveLine`、白いセクションの飾りは等高線のような `Contours`（すべて `src/components/ui.tsx`）。写真は片側だけ大きく丸めた角（`rounded-[4rem_0.25rem_…]`）、カードの写真は下を斜めに切る（`.cut-slant`）
- 構成・パッケージのバージョンはサイトクリエイト（MyHomepage リポジトリ）とそろえている。`package-lock.json` のバージョンを不用意に上げない
- バインディングを変えたら `npm run cf-typegen`
- 作業の最後に `npm run build` と `npm run lint` が通ることを確認する

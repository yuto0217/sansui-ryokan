# CLAUDE.md — 山翠の宿（見本サイト）

サイトクリエイトの営業用の見本として作った、架空の温泉旅館「山翠の宿」のホームページ。サイトクリエイトのトップのヒーローに出てくる宿と同じ。

## 予約の仕組み

- お客様：`/reserve`（英語は `/en/reserve` など）でカレンダーから日程・プラン・人数を選び、お客様情報を入れて予約する
- 宿の方：`/admin` にパスワード（シークレット `ADMIN_PASSWORD`）でログインし、予約の確認・キャンセル、休館日の設定をする（日本語のみ）
- 部屋数・定員・料金・予約できる期間は `src/booking/rules.ts` だけで決める（画面と Worker の両方が使う）
- API は `worker/`（`/api/availability`・`/api/bookings`・`/api/admin/*`）。予約は Cloudflare D1（バインディング `DB`）に保存する
  - 空室の確認と保存は 1 つの SQL で行い、同時に申し込まれても部屋数を超えない（`worker/booking.ts`）
  - テーブルは `worker/schema.ts` が初回のアクセスで作る。列を足すときは ALTER TABLE を追記する（既存の文は書き換えない）
  - D1 は `wrangler.jsonc` に database_id を書かず、初回のデプロイで自動作成している
- ローカルでは `.dev.vars` に `ADMIN_PASSWORD=...` を書く（コミットしない。見本は `.dev.vars.example`）
- 確認メールは送っていない（見本サイトのため）。実際の宿に使うときは、メール送信・迷惑な予約への対策（Turnstile など）を足す

## 守ること

- **架空の宿であることを必ず示す**。画面上部の「見本サイトです」の表示（全言語）と、`index.html` の `noindex`・`public/robots.txt` を消さない
- 住所・電話番号は実在しない形（〇〇県・000-000-0000）のままにする。実在の宿・地名・予約サイトの名前は使わない
- 文章は `src/i18n/` の言語ごとのファイル（`ja.ts`・`en.ts`・`zh.ts`・`ko.ts`）にある。項目を足すときは `types.ts` を変えて、4言語すべてに書く
- 言語を足すときは `src/i18n/index.ts` の `languages` に追加する（URL は `/言語コード`）
- 写真は `src/assets/photos/`（AI で生成した架空の写真、WebP）。足すときは WebP・横幅 1000〜1500px 程度に軽量化し、`width`/`height` を付ける
- 色は `src/index.css` の `@theme` に OKLCH で定義（山の緑 `primary`、金色 `gold`、生成り `background`、濃い緑 `ink`）
- 構成・パッケージのバージョンはサイトクリエイト（MyHomepage リポジトリ）とそろえている。`package-lock.json` のバージョンを不用意に上げない
- バインディングを変えたら `npm run cf-typegen`
- 作業の最後に `npm run build` と `npm run lint` が通ることを確認する

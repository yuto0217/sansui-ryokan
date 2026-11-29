# CLAUDE.md — 山翠の宿（見本サイト）

サイトクリエイトの営業用の見本として作った、架空の温泉旅館「山翠の宿」のホームページ。サイトクリエイトのトップのヒーローに出てくる宿と同じ。

## 守ること

- **架空の宿であることを必ず示す**。画面上部の「見本サイトです」の表示（全言語）と、`index.html` の `noindex`・`public/robots.txt` を消さない
- 住所・電話番号は実在しない形（〇〇県・000-000-0000）のままにする。実在の宿・地名・予約サイトの名前は使わない
- 文章は `src/i18n/` の言語ごとのファイル（`ja.ts`・`en.ts`・`zh.ts`・`ko.ts`）にある。項目を足すときは `types.ts` を変えて、4言語すべてに書く
- 言語を足すときは `src/i18n/index.ts` の `languages` に追加する（URL は `/言語コード`）
- 写真は `src/assets/photos/`（AI で生成した架空の写真、WebP）。足すときは WebP・横幅 1000〜1500px 程度に軽量化し、`width`/`height` を付ける
- 色は `src/index.css` の `@theme` に OKLCH で定義（山の緑 `primary`、金色 `gold`、生成り `background`、濃い緑 `ink`）
- 構成・パッケージのバージョンはサイトクリエイト（MyHomepage リポジトリ）とそろえている。`package-lock.json` のバージョンを不用意に上げない
- 作業の最後に `npm run build` と `npm run lint` が通ることを確認する

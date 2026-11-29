# 山翠の宿（見本サイト）

サイトクリエイト（https://sitecreate-web.com）が制作した、架空の温泉旅館「山翠の宿」のホームページの見本です。
宿・住所・電話番号・料金・写真（AI で生成）はすべて架空です。

- 日本語（`/`）・英語（`/en`）・中国語 簡体字（`/zh`）・韓国語（`/ko`）に対応
- カレンダーから予約できる（`/reserve`）。宿の方は `/admin` で予約の確認・キャンセル・休館日の設定ができる
- React 19 + TypeScript + Vite + Tailwind CSS v4、Cloudflare Workers（静的アセット＋API）と D1 で公開

```bash
npm install
npm run dev      # 開発サーバー
npm run build    # 型チェック＋本番ビルド
npm run lint     # oxlint
npm run deploy   # Cloudflare Workers にデプロイ
```

## 管理画面のパスワード

`/admin` のパスワードはシークレット `ADMIN_PASSWORD` で設定する。

- 本番：Cloudflare のダッシュボード → Workers → sansui-ryokan → 設定 → 変数とシークレット に追加（種類は「シークレット」）
- ローカル：`.dev.vars.example` を `.dev.vars` にコピーしてパスワードを書く

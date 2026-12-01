# 山翠の宿（見本サイト）

サイトクリエイト（https://sitecreate-web.com）が制作した、架空の温泉旅館「山翠の宿」のホームページの見本です。
宿・住所・電話番号・料金・写真（AI で生成）はすべて架空です。

- 日本語（`/`）・英語（`/en`）・中国語 簡体字（`/zh`）・韓国語（`/ko`）に対応
- 10ページ構成：トップ（宿について＝WELCOME を含む）・客室・温泉・お料理・館内と過ごし方・宿泊プラン・アクセス・周辺観光・ご利用案内（FAQ）・お知らせ
- カレンダーから予約できる（`/reserve`）。プランのカードからプランを選んだ状態で開ける
- お知らせ（写真つき）をトップページと `/news` に表示
- 宿の方は `/admin` で、予約の確認・キャンセル・休館日の設定、お知らせの更新、宿泊プランと料金の変更ができる
- React 19 + TypeScript + Vite + Tailwind CSS v4、Cloudflare Workers（静的アセット＋API）・D1（データ・写真）で公開
- 開発の計画は `PLAN.md`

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

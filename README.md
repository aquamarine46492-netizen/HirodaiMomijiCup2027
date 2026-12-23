# 英語スピーチコンテスト（2027年1月17日開催予定）HP テンプレート

[Hiroshima University 2nd Momiji Cup](https://humomiji.wixsite.com/momijicup) の構成・配色（紅葉テラコッタ `#AE3D1A` × 淡いクリーム系交互バンド）をベースに作成した、静的HTML/CSS/JS製のシングルページWebサイトです。

未定の項目（**出演者・審査員・スポンサー・過去の開催歴・お問い合わせ**）は、将来そのままデータを追加して拡張できる**外形（スケルトン・プレースホルダー）**として構築してあります。

## ファイル構成

- `index.html` — 全体のページ構造（スティッキーヘッダー + 8セクション）
- `styles.css` — 紅葉テーマの配色、レスポンシブ対応、未定項目のスケルトン表示スタイル
- `data/contest-data.js` — **編集用データファイル**（ここを更新するだけでページ表示が切り替わります）
- `main.js` — `CONTEST_DATA` を読み込んで各セクション・カルーセル・ナビ追従を描画

## プレビュー方法

ビルドツール不要です。`index.html` をそのままブラウザで開くだけで動作します（ローカルの `file://` 環境でも動作するよう設計しています）。

## 未定項目の更新・拡張方法

すべて `data/contest-data.js` の該当箇所を編集するだけで自動的にプレースホルダーが実データに切り替わります。

1. **出演者 (`contestants.items`)**
   - `{ honorific: "Ms.", name: "...", university: "...", speechTitle: "..." }` を追加すると2カラムの出演者一覧に切り替わります。
2. **審査員 (`judges.preliminary` / `judges.final`)**
   - `{ name: "...", affiliation: "..." }` を追加すると予選・本選の2カラム一覧に切り替わります。
3. **スポンサー (`sponsors.tiers`)**
   - `Premier Sponsor` / `Supporting Sponsor` / `General Sponsor` の各 `items` 配列に `{ name: "...", logoUrl: "...", url: "..." }` を追加してください。
4. **過去の開催歴 (`history.editions`)**
   - 受賞者（`1st` / `2nd` / `3rd Place Winner`）とステージ写真（`photos` 配列）を追加すると、受賞者カード＋ギャラリーカルーセルが表示されます。
5. **お問い合わせ (`contact`)**
   - `email` にメールアドレス、`socialLinks` の各 `url`・`handle` にSNS情報を入力し、`isUndecided: false` に変更すると準備中バナーが自動で消えます。
6. **大会名・会場・タイムテーブル (`event` / `venue` / `management`)**
   - 現時点では `2027.1.17 [SUN] 開催`（仮称：第三回広島大学紅葉杯争奪英語弁論大会）としています。正式名称や会場が決まったら `event` / `venue` を書き換えてください。

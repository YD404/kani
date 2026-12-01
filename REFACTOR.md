# リファクタメモ（refactor/css-js-cleanup）

見た目・文言・リンク先は変更しないことを前提に、保守性と読み込みを整理した記録です。

## 実施したこと

- 全ページ共通
  - Google Fonts の読み込みを2リクエストから1リクエストに統合
  - メニューテンプレート取得のインラインスクリプト（6ページ重複）を `script.js` に集約
  - `script.js` のタグを `</body>` の内側へ移動
  - Google フォームの iframe に `loading="lazy"` と `title` を付与し、非推奨属性（frameborder 等）を削除
  - `target="_blank"` のリンクに `rel="noopener"` を付与
- `script.js`
  - 4つに分散していた `DOMContentLoaded` を1つの初期化に統合
  - 各処理を関数化し、対象要素がないページでは何もしないようガードを追加
    （従来は Safari 警告が、要素のないページでエラーの要因になっていた）
  - フッターの重複した `id="footer"` を `class="footer-text"` に変更
  - スライド切り替えを「現在のスライドを外して次を付ける」方式に簡略化
- `styles.css`（501行 → 405行）
  - 色を `:root` の CSS 変数に集約（`--color-bg` / `--color-primary` / `--color-text` / `--color-white`）
  - 二重定義されていた `body` / `.logo` を統合
  - 入れ子になっていた `@media (max-width: 500px)` を独立したクエリに分離
  - 未使用セレクタ（`.hamburger-menu`、`.rule`、空ルール）とコメントアウト済みルールを削除
  - `rule.html` の重複 `id="Q"` / `id="A"` を `.qa-q` / `.qa-a` クラスに変更（見た目は同一指定）
- `html/menu-template.html`
  - 入れ子になっていた `<header>` を `<nav class="menu" aria-label="メインメニュー">` に置換（`.menu` の指定は同一）
- その他
  - `about.html` の不明な `<border>` タグを削除
  - 音声の MIME を `audio/mp3` から正規の `audio/mpeg` に修正
  - 背景動画に `playsinline` を追加（モバイルでの自動再生維持）
  - `404.html` の `history.back(-1)` を `history.back()` に修正

## 外部ライブラリへの置換について

検討の結果、このサイトでは導入しませんでした。

- スライド切り替えは約10行で済み、Swiper 等を入れると読み込み量が増え、見た目の再現確認も必要になります
- メニュー／フッターの差し込みも標準の `fetch` で十分で、フレームワーク導入は過剰です
- すでに外部に寄せているもの（Google Fonts、Google フォーム、Google マップ、ニコニコ埋め込み）はそのまま利用しています

## 残課題（今回未実施・要確認）

- `test.html` / `test.css` / `test.js`: ローディング表示の実験用で、本番ページから参照されていません。削除候補です
- 未使用の可能性がある画像: `items/` 内の PNG 群（ページでは AVIF 版を使用）など、約5MB分あります。
  ただし `items/kanimusumeLogo.png` のようにダウンロードリンクで直接使われているものもあるため、
  一括削除せず、参照チェックをした上で個別に判断してください
- 背景動画は `background.mp4` のみ使用中です。`background.webm` / `background-high.mp4` は参照されていません

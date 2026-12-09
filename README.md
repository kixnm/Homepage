# Homepage

応用地域経済学ワークショップ（AREW）の Web サイトです（GitHub Pages: https://kixnm.github.io/Homepage/ ）。

## フォルダ構成

```
index.html            トップページ（今年の開催情報・ニュース）
past_workshop.html    過去の開催一覧（js/site.js の設定から自動生成）
404.html              旧URL（2026_home.html など）を新URLへ転送
style.css             全ページ共通のスタイル
js/site.js            全ページ共通のスクリプト + 開催年の設定
assets/               年度に依存しない画像など
workshop/
  2023/ 2024/ ...     年度ごとのページ一式
    home.html         開催概要
    access.html       アクセス
    application.html  参加・報告申し込み
    program.html      プログラム
    admin.html        事務局
    (ロゴ・PDF など、その年だけで使うファイルもこのフォルダへ)
sitemap.xml
google517efb50125da334.html   Google Search Console の所有権確認用（削除しない）
```

年度フォルダ内のページは、同じ年のページを `home.html` のように、
共通ファイルを `../../style.css` のように参照しているので、
フォルダごとコピーしてもリンクは壊れません。

## 毎年の更新手順（例: 2027 年）

1. **年度フォルダを作る**
   `workshop/2026/` をコピーして `workshop/2027/` を作る。
2. **2027 年のページを編集する**
   - 各ページの `<title>`、`description`、`canonical`（`workshop/2027/...`）、ヘッダーの `AREW 2027`
   - 日時・会場・プログラムなどの本文
   - 2026 年専用のロゴや PDF は削除し、2027 年のものを置く
3. **`js/site.js` の `SITE` を更新する**
   ```js
   currentYear: 2027,
   workshops: [
     { year: 2027, no: 5, place: '開催地' },   // ← 先頭に追加
     { year: 2026, no: 4, place: '広島県尾道市' },
     ...
   ```
   これだけで全ページの「Past workshop」メニューと過去の開催一覧に 2026 年が追加されます。
4. **トップページ（`index.html`）と `past_workshop.html` を更新する**
   - ナビのリンクを `workshop/2026/` → `workshop/2027/` に置換
   - `index.html` のニュース・「今年のAREW」・概要文を更新
5. **`sitemap.xml` に 2027 年の 5 ページを追加する**

過去の年度フォルダは一切触る必要はありません。

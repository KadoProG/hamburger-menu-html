# ハンバーガーメニュー図鑑

いろいろなハンバーガーメニューを、動かしながら見比べられるページ。Vite + React + TypeScript。

公開先: <https://kadoprog.github.io/hamburger-menu-html/>

main に入ると、GitHub Actions（`.github/workflows/pages.yml`）が lint・ビルドをして GitHub Pages に公開する。

```sh
npm install
npm run dev      # 開発サーバー
npm run build    # 型チェックと、dist/ への出力
npm run lint
```

## 載せているもの

| 分類 | 数 | 中身 |
| --- | --- | --- |
| アイコンの動き | 25 | 三本線が、開いたときにどう形を変えるか |
| 横から出る | 14 | 引き出し（ドロワー、オフキャンバス） |
| 上下から出る | 6 | ヘッダーの下に開く、下からせり上がる、など |
| 全画面 | 13 | 画面全体を覆うメニューの、出し方の違い |
| 階層と中身 | 5 | アコーディオン、ドリルダウン、など |
| 仲間と代わりの形 | 9 | ケバブやベントーと、タブバーなどの代わりの形 |

## 構成

```
src/
  catalog.ts    分類と、メニューの一覧
  App.tsx       URL に合わせた画面の出し分け
  menus/        分類ごとに1フォルダ。index.ts に、その分類のメニューを並べる
  demo/         実演で共通に使う部品。Burger が三本線のボタン、SiteDemo がメニュー付きの見本サイト
  components/   一覧（Gallery）、個別の画面（Detail）、実演の枠（Frame）
  lib/          URL の切り替え、設定の保存
```

## URL

| パス | 画面 |
| --- | --- |
| `/` | 一覧 |
| `/menus/<id>` | そのメニュー。`<id>` は各 `MenuDef` の `id` |

## メニューを増やす

1. `src/menus/<分類>/` に、`DemoProps`（`open` / `onToggle` / `onClose` / `preview`）を受け取る実演の部品を作る。
2. 同じフォルダの `index.ts` に、説明と一緒に `MenuDef` を1件足す。
3. 分類を増やすときは、`src/catalog.ts` の `CATEGORIES` と `MENUS` にも足す。

実演は、一覧の小さなプレビューと個別の画面で同じ部品を使う。寸法は `em` で書く。
1em は枠の幅の 1/20 で、枠の大きさに合わせて中身ごと伸び縮みする。

スマホの画面で見せるものは `SiteDemo` を使う。部品に `data-part`（page / bar / content / scrim / panel / list / close）が
付いていて、開いている間は `data-open` が付く。出し方は、分類ごとの CSS から `.クラス [data-part='panel']` のように書く。

開いているかどうかは外（`Detail` と `Preview`）が持つ。実演の部品は、開くボタンに `data-menu-trigger` を付ける
（`Burger` を使えば付く）。閉じたときに、そこへフォーカスを戻すため。

# Apographa-reader

[Apographa](https://github.com/pithos-day/Apographa) のテキストを読むための静的サイト。Astro。公開先は https://apographa.pithos.day (GitHub Pages)。

テキストはこのリポジトリに置かず、ビルドのときに Apographa から読む。場所は環境変数 `APOGRAPHA` (既定は `~/ghq/github.com/pithos-day/Apographa`)。データの形式は Apographa の README。

## URL

`/<テキストの id>/#<箇所>`。id と loc は Apographa の値そのまま。[Archeion](https://github.com/pithos-day/Archeion) はこの形でリンクを作るので、形を変えるとリンクが切れる。

| 例 | 指す箇所 |
| --- | --- |
| `/tzetzes/chiliades/kiessling-grc/#1.5` | 1 つの箇所 |
| `/tzetzes/chiliades/kiessling-grc/#7.100-7.104` | 範囲 |
| `/tzetzes/chiliades/kiessling-grc/#7.100-104` | 範囲 (終わりの上位の番号を省いた形) |

loc は 1 つのテキストに何行もあるので、`id` は各 loc の最初の行だけに付く。フラグメントの読み方は `src/lib/range.ts`。

## ファイル

| 場所 | 中身 |
| --- | --- |
| `src/lib/texts.ts` | Apographa のテキストを読み、表示する行にする |
| `src/lib/range.ts` | URL のフラグメントを箇所の始まりと終わりにする |
| `src/pages/[...id].astro` | テキストのページ |
| `src/styles/reader.css` | 配色とフォント。Archeion に合わせてある |
| `.github/workflows/deploy.yml` | ビルドとデプロイ。`main` への push と、Apographa からの `repository_dispatch` (`apographa-updated`) で動く |

## コマンド

| コマンド | 用途 |
| --- | --- |
| `pnpm dev` / `pnpm build` | 開発サーバー / ビルド |
| `pnpm lint` / `pnpm check` / `pnpm knip` / `pnpm test` | Biome / 型チェック / 未使用のコード / テスト |

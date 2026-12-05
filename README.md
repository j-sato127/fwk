# FINDER WILL KARTE

渋谷発オルタナティブ／ギターロックバンド FINDER WILL KARTE のオフィシャルサイトです。

## 開発

```bash
npm install
npm run dev
```

## ビルド

```bash
npm run build
npm run preview
```

## 公開

`main` への push で GitHub Pages にデプロイされます。

https://j-sato127.github.io/fwk/

初回はリポジトリの Settings → Pages で Source を GitHub Actions にしてください。GitHub Free では、公開ページを出すためにリポジトリを public にする必要があります。

## 構成

ドメインの事実と、画面の描き方を分けています。

- `src/domain` … バンド、ライブ、音源、お知らせのルール
- `src/application` … トップページに必要な情報の組み立て
- `src/infrastructure` … 東京の日付と、いま掲載しているデータ
- `src/presentation` … HTMLと動き、スタイル
- `images` … 写真と静止画

ライブや音源を足すときは `src/infrastructure/repository/static-site-repository.js` を編集します。画面はそこから組み上がります。

## テスト

```bash
npm test
```

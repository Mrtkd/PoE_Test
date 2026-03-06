# PoE_Test (PoE_InformationAPP)

Path of Exile (PoE) の攻略・最新情報を自動的にスクレイピングしてまとめるサイトです。
Next.js (App Router), TypeScript, Tailwind CSS を使って構築されており、Markdown ファイルを静的にレンダリングします。

## プロジェクトの仕組み

- **スクレイピング:** Node.js の `scripts/update-news.ts` が指定された情報サイト（例: `poedb.tw/jp/`）の Equipment、Skill、Crafting ページから情報を取得し、Markdownファイルを `posts/` フォルダに生成します。
- **データ連携 (Next.js):**
  - `src/lib/posts.ts` が生成された Markdown ファイルをパースし、フロントマターやコンテンツを取得します。
  - トップページ (`src/app/page.tsx`) で、取得した記事一覧を自動表示します。
  - 各記事ページ (`src/app/posts/[slug]/page.tsx`) は、`generateStaticParams` によって静的に事前生成（SSG）され、`react-markdown` でレンダリングされます。

## セットアップと実行方法

### 1. 依存関係のインストール

```bash
npm install
```

### 2. 最新ニュースの取得（スクレイピング）

以下のコマンドを実行すると、最新の情報が取得され、`posts/` ディレクトリ配下に Markdown 形式で保存されます。

```bash
npm run update-news
```

### 3. 開発サーバーの起動

```bash
npm run dev
```
起動後、ブラウザで [http://localhost:3000](http://localhost:3000) にアクセスするとサイトを確認できます。

### 4. ビルドと本番稼働

静的エクスポートなどのビルドコマンドを実行して、本番用のアセットを構築します。

```bash
npm run build
npm run start
```

## 注意事項
- スクレイピングの対象サイトである [https://poedb.tw/jp/](https://poedb.tw/jp/) や [https://www.poewiki.net/](https://www.poewiki.net/) などの規約に従って運用してください。過度なアクセスによるサーバー負荷を避けるため、リクエスト頻度を制御するなどの工夫を検討してください。
- バックエンドのスクレイピング部分は `curl` コマンドを通じて実行するため、OS に `curl` がインストールされている必要があります。

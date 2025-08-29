# TikTok TTS

TikTok の音声合成 API を利用して、テキストを音声に変換する Web アプリケーションです。

## 概要

このプロジェクトは、フロントエンド（React）から入力されたテキストを、バックエンド（Node.js/Express）で受け取り、gRPC を通じて TikTok の TTS（Text-to-Speech）サービスに連携して音声ファイルを生成します。

## ✨ 機能

- テキストから音声を合成するシンプルな Web インターフェース
- Express と gRPC を組み合わせたバックエンドサーバー
- Docker によるコンテナ化対応

## 🛠️ 使用技術

- **フロントエンド**: React, Vite, TypeScript
- **バックエンド**: Node.js, Express, TypeScript, gRPC
- **TTS ライブラリ**: [tiktok-tts](https://www.npmjs.com/package/tiktok-tts)
- **その他**: Docker, ESLint, Prettier

## 📁 プロジェクト構造

```
.
├── frontend/         # Reactフロントエンド
├── src/              # Node.jsバックエンドソース
│   ├── grpc/         # gRPCサーバー、クライアント、プロキシ
│   └── index.ts      # Expressサーバーエントリーポイント
├── proto/            # Protocol Buffers定義ファイル
├── audio-output/     # 生成された音声ファイルの出力先
├── Dockerfile        # バックエンド用Dockerfile
├── docker-compose.yml # Docker Compose設定
└── package.json
```

## 🚀 実行方法

### 前提条件

- [Node.js](https://nodejs.org/) (v14 以上)
- [Docker](https://www.docker.com/) (推奨)

### 1. Docker Compose を使用する場合 (推奨)

プロジェクトのルートで以下のコマンドを実行します。

```bash
docker-compose up --build
```

これにより、フロントエンドとバックエンドのコンテナが起動します。

- フロントエンド: `http://localhost:80`
- バックエンド: `http://localhost:50053`

### 2. ローカルで開発する場合

#### バックエンド

1.  ルートディレクトリで依存関係をインストールします。

    ```bash
    npm install
    ```

2.  開発サーバーを起動します。
    ```bash
    npm run dev
    ```

#### フロントエンド

1.  `frontend`ディレクトリに移動し、依存関係をインストールします。

    ```bash
    cd frontend
    npm install
    ```

2.  開発サーバーを起動します。
    ```bash
    npm run dev
    ```

## 使い方

1.  ブラウザでフロントエンドの URL（デフォルト: `http://localhost:5173`）を開きます。
2.  テキストエリアに変換したい文字を入力します。
3.  生成ボタンを押すと、バックエンドで音声が生成され、再生またはダウンロードできます。（※UI の実装によります）

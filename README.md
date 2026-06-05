# 山手線ルーレット旅

山手線の駅をランダムに選ぶルーレットWebアプリです。  
友人や夫婦で実際に街歩きを楽しむ「山手線ルーレット旅ゲーム」として使えます。

## アプリ概要

- **通常モード** … 何度でもルーレットを回して次の目的地を決められます
- **現地到着チャレンジモード** … 抽選された駅に実際に行かないと次のルーレットは回せません
- **GPS到着判定** … スマートフォンの位置情報で、駅から500m以内に入ると到着成功
- **クールダウン** … 到着後は1時間待ってから次の抽選が可能
- **制覇機能** … 全30駅の制覇状況を記録・表示
- **履歴** … 過去の抽選結果を日付付きで保存
- **PWA対応** … ホーム画面に追加してアプリのように使えます

### 対象駅（全30駅）

東京 → 神田 → 秋葉原 → 御徒町 → 上野 → 鶯谷 → 日暮里 → 西日暮里 → 田端 → 駒込 → 巣鴨 → 大塚 → 池袋 → 目白 → 高田馬場 → 新大久保 → 新宿 → 代々木 → 原宿 → 渋谷 → 恵比寿 → 目黒 → 五反田 → 大崎 → 品川 → 高輪ゲートウェイ → 田町 → 浜松町 → 新橋 → 有楽町

---

## ローカル起動方法

### 方法1：簡易HTTPサーバー（推奨）

GPS（位置情報）とPWAを正しく動かすには **HTTPS または localhost** が必要です。

#### Python 3 が入っている場合

```bash
# プロジェクトフォルダに移動
cd roulette_train

# サーバーを起動
python3 -m http.server 8080
```

ブラウザで `http://localhost:8080` を開いてください。

#### Node.js が入っている場合

```bash
npx serve .
```

表示された URL（例：`http://localhost:3000`）をブラウザで開いてください。

### 方法2：VS Code の Live Server 拡張

1. VS Code でこのフォルダを開く
2. `index.html` を右クリック
3. 「Open with Live Server」を選択

### 注意事項

- `file://` で直接 HTML を開くと、Service Worker や GPS が動作しない場合があります
- チャレンジモードの GPS 到着判定は **スマートフォン + HTTPS（または localhost）** でご利用ください

---

## GitHub Pages 公開方法

以下の手順で、無料でインターネット上に公開できます。

### 1. GitHub アカウントを作成

まだアカウントがない場合は [https://github.com](https://github.com) で無料登録してください。

### 2. 新しいリポジトリを作成

1. GitHub にログイン
2. 右上の「＋」→「New repository」をクリック
3. リポジトリ名を入力（例：`yamanote-roulette`）
4. 「Public」を選択
5. 「Create repository」をクリック

### 3. ファイルをアップロード

1. 作成したリポジトリのページで「uploading an existing file」リンクをクリック
2. 以下の4ファイルをドラッグ＆ドロップでアップロード
   - `index.html`
   - `manifest.json`
   - `service-worker.js`
   - `README.md`
3. ページ下部の「Commit changes」をクリック

### 4. GitHub Pages を有効化

1. リポジトリの「Settings」タブを開く
2. 左メニューの「Pages」をクリック
3. 「Source」で「Deploy from a branch」を選択
4. 「Branch」で `main`（または `master`）と `/ (root)` を選択
5. 「Save」をクリック

### 5. 公開 URL を確認

数分待つと、次のような URL でアプリにアクセスできます：

```
https://<あなたのユーザー名>.github.io/<リポジトリ名>/
```

例：`https://tanaka.github.io/yamanote-roulette/`

### 6. スマートフォンに追加（PWA）

1. スマホのブラウザ（Safari / Chrome）で公開 URL を開く
2. **iPhone（Safari）** … 共有ボタン →「ホーム画面に追加」
3. **Android（Chrome）** … メニュー →「ホーム画面に追加」または「アプリをインストール」

---

## 使い方

### 通常モード

1. 「スタート」ボタンを押す
2. 約3秒間ルーレットが回転して駅名が表示される
3. 何度でも繰り返し可能

### 現地到着チャレンジモード

1. モードを「現地到着チャレンジ」に切り替え
2. 「スタート」でルーレットを回す
3. 表示された駅が「ミッション駅」になる（到着するまで再抽選不可）
4. 実際にその駅へ向かう
5. 「📍 現在地を確認して到着判定」ボタンを押す（または自動監視）
6. 駅から500m以内に入ると「到着しました！」
7. 到着後1時間のクールダウン後、次のルーレットが可能

---

## 技術仕様

| 項目 | 内容 |
|------|------|
| 言語 | HTML / CSS / JavaScript（外部ライブラリなし） |
| データ保存 | LocalStorage |
| 位置情報 | Geolocation API（到着半径 500m） |
| PWA | manifest.json + Service Worker |
| 対応端末 | iPhone / Android / PC（レスポンシブ） |

---

## ファイル構成

```
roulette_train/
├── index.html          # メインアプリ（HTML/CSS/JS）
├── manifest.json       # PWA マニフェスト
├── service-worker.js   # オフライン対応 Service Worker
└── README.md           # このファイル
```

---

## ライセンス

個人利用・学習目的で自由にご利用ください。

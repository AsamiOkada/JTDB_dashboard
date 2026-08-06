# 開発ワークフロー

## ブランチ戦略

```
main          ← 本番リリース済みコード（直接コミット禁止）
development   ← 開発の統合ブランチ（PRのマージ先）
feature/xxx   ← 機能開発ブランチ
fix/xxx       ← バグ修正
docs/xxx      ← ドキュメント更新
```

### 基本フロー

```
1. development から feature/xxx ブランチを作成
2. 実装・コミット
3. development へ PR を作成
4. レビュー・マージ
5. リリース時に development → main へ PR・マージ
```

---

## コミットメッセージ規則（Conventional Commits）

```
feat:     新機能
fix:      バグ修正
docs:     ドキュメント変更
refactor: 動作変更を伴わないコード改善
chore:    ビルド・設定変更
style:    フォーマット変更（ロジック変更なし）
```

例:
```
feat: 年次搬送件数グラフを実装
fix: Forest Plot のCI幅計算を修正
docs: データモデル設計書にCSVスキーマを追記
```

---

## ローカル開発環境セットアップ

```bash
# 1. リポジトリクローン
git clone https://github.com/AsamiOkada/JTDB_dashboard.git
cd JTDB_dashboard

# 2. 依存パッケージインストール
pnpm install

# 3. 環境変数設定
cp .env.example .env.local
# .env.local を編集

# 4. Docker で PostgreSQL 起動
docker compose up -d

# 5. DBマイグレーション実行
pnpm db:migrate

# 6. 開発サーバー起動
pnpm dev
# viewer: http://localhost:3000
# admin:  http://localhost:3001  （フェーズ2から）
```

---

## 環境変数

```bash
# データベース
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/jtdb_dev

# AWS（フェーズ2から）
AWS_REGION=ap-northeast-1
S3_BUCKET_NAME=jtdb-csv-bucket
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...

# アプリ
APP_ENV=development   # development / staging / production
APP_BASE_URL=http://localhost:3000
```

---

## デプロイフロー

### フェーズ1（暫定・手動デプロイ）

```
1. main ブランチに PR をマージ
2. GitHub Actions が自動でビルド・テスト
3. AWS ECS へデプロイ（手動または自動化）
```

### フェーズ2以降（CI/CD整備後）

```
development マージ → ステージング環境に自動デプロイ
main マージ        → 本番環境に自動デプロイ
```

---

## フェーズ別 開発優先順位

### フェーズ1 タスクリスト

- [ ] Next.js プロジェクト初期化
- [ ] Tailwind CSS + shadcn/ui セットアップ
- [ ] DBスキーマ実装（organizations / datasets / charts / data_rows）
- [ ] デモデータ（合成データ）のシード投入
- [ ] viewer: ヘッダー・レイアウト実装
- [ ] viewer: 年次搬送件数グラフ（Recharts）
- [ ] viewer: メカニズム別グラフ（小グラフグリッド）
- [ ] viewer: Forest Plot（カスタムSVGコンポーネント）
- [ ] viewer: 患者背景比較（バイオリン・箱ひげ・棒グラフ）
- [ ] viewer: レスポンシブ対応
- [ ] viewer: 本番データへの差し替え（CSVデータ受領後）
- [ ] AWS デプロイ

### フェーズ2 タスクリスト

- [ ] admin: 認証（ログイン・セッション管理）
- [ ] admin: CSVアップロード画面
- [ ] admin: CSV列自動検出・プレビュー
- [ ] admin: グラフビルダー（軸・色・タイプ選択）
- [ ] admin: ダッシュボード構成管理
- [ ] admin: データセット公開管理

### フェーズ3 タスクリスト

- [ ] organizations テーブルの本格運用
- [ ] テナントごとのサブドメイン対応
- [ ] セルフサービス登録フロー
- [ ] テンプレート機能

---

## コーディング規約

- TypeScript の `any` 型は禁止。`unknown` を使う
- ユーザー入力は必ず Zod でバリデーション
- コンポーネントファイルは PascalCase（例: `AnnualChart.tsx`）
- ユーティリティ関数は camelCase（例: `parseCSV.ts`）
- DBアクセスは Server Actions 経由（Route Handlers は原則不使用）
- 患者データ・個人情報をログに出力しない

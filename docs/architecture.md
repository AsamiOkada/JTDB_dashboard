# アーキテクチャ設計書

## プロジェクト概要

**プロジェクト名:** JTDB Dashboard  
**目的:** 日本外傷データバンク（JTDB）の年次統計データを一般公開するインタラクティブダッシュボード  
**運営:** 一般社団法人 日本外傷学会  
**公開先:** 既存HP（https://www.jtcr-jatec.org/traumabank/index.htm）からリンク

---

## フェーズ構成

| フェーズ | 内容 | 状態 |
|---|---|---|
| 1 | 公開ダッシュボード（固定データ表示） | 最初に開発 |
| 2 | 管理者画面（CSVアップロード → グラフ作成） | フェーズ1完了後 |
| 3 | マルチテナント化・SaaSプロダクト化 | フェーズ2完了後 |

---

## 技術スタック

| 層 | 技術 | 選定理由 |
|---|---|---|
| フロントエンド | Next.js 15 (App Router) + TypeScript | SEO対応・SSR・将来のAPI実装 |
| スタイリング | Tailwind CSS + shadcn/ui | 高品質UIの迅速な構築 |
| グラフ描画 | Recharts | React ネイティブ・カスタマイズ性 |
| ORM | Drizzle ORM | nextstage-edc と同一スタック |
| データベース | PostgreSQL (AWS RDS) | nextstage-edc と同一インフラ |
| ホスティング | AWS ECS (Fargate) | nextstage-edc と同一インフラ |
| ストレージ | AWS S3 | CSVファイル・エクスポートデータ保管 |
| 認証 | DBセッション方式（独自実装） | nextstage-edc と同一パターン |
| パッケージ管理 | pnpm | nextstage-edc と統一 |

---

## システム構成図

```
[一般閲覧者]
  ↓ HTTPSアクセス
[jtdb-dashboard.txpmedical.com]  ← viewer app (Next.js)
  ↓
[AWS RDS: PostgreSQL]  ← 集計データ・グラフ設定

[管理者]
  ↓ ログイン
[admin.jtdb-dashboard.txpmedical.com]  ← admin app (Next.js)
  ↓ CSVアップロード
[AWS S3]  ← 原データ保管
  ↓ データ処理
[AWS RDS: PostgreSQL]  ← 集計データ更新
```

---

## アプリ構成

```
JTDB_dashboard/
├── apps/
│   ├── viewer/          # 公開ダッシュボード（ログイン不要）
│   └── admin/           # 管理者画面（ログイン必要）
├── packages/
│   ├── db/              # DBスキーマ・マイグレーション
│   ├── ui/              # 共通UIコンポーネント
│   ├── auth/            # 認証ロジック
│   └── csv-parser/      # CSV解析・バリデーション
├── docs/                # 設計書（このフォルダ）
├── demo/                # プレゼン用デモHTML
└── demo/index.html      # 既存デモ（保存用）
```

> フェーズ1では `apps/viewer` のみ実装。`apps/admin` はフェーズ2から。

---

## マルチテナント設計方針

フェーズ3のSaaS化を見越し、最初からテナント概念を設計に組み込む。

- すべてのデータテーブルに `organization_id` を持たせる
- フェーズ1・2は `organization_id = 'jtdb'`（固定）で運用
- フェーズ3でログイン・組織管理機能を追加し、複数組織対応に拡張

---

## インフラ（AWS）

```
Route 53
└── jtdb-dashboard.txpmedical.com  → ECS (Fargate)

ECS
├── viewer-task   (port 3000)
└── admin-task    (port 3001)  ← フェーズ2から追加

RDS (PostgreSQL)
└── jtdb_prod / jtdb_dev

S3
└── csv-bucket（アップロードCSVの保管）

CloudFront
└── S3 CDN配信
```

---

## ドメイン戦略（暫定）

| 環境 | URL |
|---|---|
| 本番（viewer） | `jtdb-dashboard.txpmedical.com`（またはドメイン決定後に変更） |
| 本番（admin） | `admin.jtdb-dashboard.txpmedical.com` |
| 開発 | `localhost:3000`（viewer）/ `localhost:3001`（admin） |

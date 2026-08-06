# データモデル設計書

## 概要

CSVで提供される年次集計データをPostgreSQLに格納し、ダッシュボードで表示する。  
CSVの列名・形式が確定次第、このドキュメントを更新する。

---

## テーブル設計

### organizations（組織マスター）
フェーズ3のマルチテナント対応のために最初から用意する。

```sql
organizations
├── id            UUID  PK
├── slug          VARCHAR  UNIQUE  (例: 'jtdb')
├── name          VARCHAR          (例: '日本外傷データバンク')
├── created_at    TIMESTAMPTZ
└── deleted_at    TIMESTAMPTZ      (論理削除)
```

---

### datasets（データセット）
CSVアップロード1件 = 1レコード。年次報告ごとに1件作成する。

```sql
datasets
├── id              UUID  PK
├── organization_id UUID  FK → organizations.id
├── year            INTEGER        (対象年度 例: 2024)
├── label           VARCHAR        (表示名 例: '第22回年次報告')
├── status          VARCHAR        (draft / published)
├── uploaded_by     UUID  FK → admin_users.id
├── s3_key          VARCHAR        (元CSVのS3パス)
├── created_at      TIMESTAMPTZ
└── deleted_at      TIMESTAMPTZ
```

---

### charts（グラフ設定）
ダッシュボードに表示するグラフ1つ = 1レコード。
フェーズ2の管理者画面で設定する。フェーズ1は初期データとして投入。

```sql
charts
├── id              UUID  PK
├── organization_id UUID  FK → organizations.id
├── dataset_id      UUID  FK → datasets.id
├── title           VARCHAR        (グラフタイトル)
├── chart_type      VARCHAR        (bar / line / pie / forest_plot / violin / box)
├── config          JSONB          (軸設定・色・表示オプションなど)
├── sort_order      INTEGER        (ダッシュボード表示順)
├── section         VARCHAR        (所属セクション名)
├── created_at      TIMESTAMPTZ
└── deleted_at      TIMESTAMPTZ
```

**config の例（棒グラフ）:**
```json
{
  "x_field": "year",
  "y_field": "total_cases",
  "color": "#8cbce0",
  "stacked": false,
  "overlays": ["sex_breakdown", "mortality_rate"]
}
```

---

### data_rows（集計データ行）
CSVをパースした結果を格納する汎用テーブル。

```sql
data_rows
├── id              UUID  PK
├── dataset_id      UUID  FK → datasets.id
├── row_data        JSONB          (CSVの1行をそのままJSON化)
├── created_at      TIMESTAMPTZ
```

**row_data の例:**
```json
{
  "year": 2024,
  "total_cases": 589,
  "male": 435,
  "female": 175,
  "mean_age": 69.7,
  "mortality_rate": 4.1,
  "mechanism_traffic": 178,
  "mechanism_fall_height": 115
}
```

> CSVの列が確定したら、汎用JSONB方式から型付きカラム方式に移行するか判断する。

---

### admin_users（管理者ユーザー）
CSVアップロード・グラフ設定を行う管理者。

```sql
admin_users
├── id              UUID  PK
├── organization_id UUID  FK → organizations.id
├── email           VARCHAR  UNIQUE
├── password_hash   VARCHAR
├── name            VARCHAR
├── is_active       BOOLEAN  DEFAULT true
├── created_at      TIMESTAMPTZ
└── deleted_at      TIMESTAMPTZ
```

---

### admin_sessions（管理者セッション）

```sql
admin_sessions
├── id              UUID  PK
├── admin_user_id   UUID  FK → admin_users.id
├── session_token   VARCHAR  UNIQUE  (SHA-256 hash)
├── expires_at      TIMESTAMPTZ
├── last_activity_at TIMESTAMPTZ
└── created_at      TIMESTAMPTZ
```

---

## CSVスキーマ（暫定）

実際のCSVが届き次第、以下を確定させる。

| 列名（予想） | 型 | 説明 |
|---|---|---|
| year | INTEGER | 年度 |
| total_cases | INTEGER | 総搬送件数 |
| male | INTEGER | 男性件数 |
| female | INTEGER | 女性件数 |
| mean_age | FLOAT | 平均年齢 |
| mortality_rate | FLOAT | 死亡率（%） |
| mechanism_* | INTEGER | メカニズム別件数 |
| hospital_* | 複数 | 病院別データ |

> **TODO:** CSVサンプルを受領後にこのセクションを更新する

---

## データフロー

```
[CSVファイル]
  ↓ 管理者がアップロード
[S3: csv-bucket]
  ↓ サーバーサイドでパース
[data_rows テーブル: row_data JSONB]
  ↓ グラフ設定に基づいて集計
[viewer: ダッシュボード表示]
```

---

## 設計方針

- **論理削除のみ:** すべてのテーブルに `deleted_at` を持たせ、物理削除は行わない
- **UUID主キー:** すべてのテーブルで UUID を使用
- **タイムゾーン:** すべての timestamp は UTC で保存、表示時に JST 変換
- **JSONB活用:** CSVスキーマが変動しうるため、データ行は JSONB で柔軟に保持

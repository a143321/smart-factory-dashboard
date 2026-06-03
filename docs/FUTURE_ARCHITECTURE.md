# Smart Factory: スケーラブルな理想のシステムアーキテクチャ

「あとから応答遅延やコスト高で作り直す（リプレイスの負債）」を避けるため、最初からスケール可能（拡張可能）なIoTアーキテクチャを設計する場合の最適解です。

IoTシステムが破綻する最大の原因は **「大量のセンサーデータをすべてRDB（リレーショナルデータベース）に直接・同期的に書き込もうとすること」** です。これを回避し、将来的な工場規模の拡大にもそのまま耐えられる設計をご提案します。

---

## 1. 全体アーキテクチャ図 (クラウドネイティブ構成)

```mermaid
graph LR
    subgraph "1. Edge (Factory)"
        Machine(CNC Machines) -->|MQTT| IoT[IoT Broker]
    end

    subgraph "2. Stream & Buffer"
        IoT -->|Push| Kafka[Apache Kafka / Amazon Kinesis]
    end

    subgraph "3. Backend Services (Microservices)"
        Kafka -->|Consume| GoApp[Go: Data Processor]
        Kafka -->|Consume| PyApp[Python: AI Worker]
    end

    subgraph "4. Databases (適材適所)"
        GoApp -->|Read/Write| TSDB[(Time-Series DB\nInfluxDB / Timestream)]
        GoApp -->|Read/Write| RDB[(PostgreSQL\nMaster Data)]
        GoApp -->|Archive| S3[(Amazon S3\nCold Data)]
        PyApp -->|Write Insights| RDB
    end

    subgraph "5. Frontend"
        GoApp <-->|WebSocket/GraphQL| React[React/TS Dashboard]
    end
```

---

## 2. コンポーネント別の選定理由と「作り直しを防ぐ」ポイント

### ① データ受信とバッファ層（Kafka / MQTT）
* **よくある失敗**: 工作機械から直接HTTP(REST API)でバックエンドサーバーにデータを送る構成。台数が増えるとサーバーのリソースが枯渇してダウンします。
* **解決策**: IoT通信に特化した軽量な **MQTT** でデータを受け、**Apache Kafka** や **Amazon Kinesis** といったメッセージキュー（バッファ）に一度貯めます。
* **メリット**: 瞬間的に膨大なデータ（スパイク）が来ても、キューがクッションになるためバックエンドがダウンしません。サーバーは自分のペースでデータを処理できます。

### ② データベースの適材適所（ここが一番重要）
* **よくある失敗**: 毎秒飛んでくる温度や振動のデータをすべてMySQLやPostgreSQL（RDB）にINSERTする。数ヶ月でインデックスが肥大化し、検索が絶望的に遅くなり、ストレージコストが爆発します。
* **解決策**:
  * **時系列DB (TSDB)**: センサーデータは **InfluxDB** や **Amazon Timestream** などの時系列専用DBに入れます。これらは時間の絞り込み検索が圧倒的に速く、古いデータの自動削除機能なども備えています。
  * **RDB (PostgreSQL)**: 機械のマスター情報やユーザー情報など「書き換えが発生する」データのみRDBに入れます。
  * **オブジェクトストレージ (S3)**: 1ヶ月以上経過した分析用の古いセンサーデータは、コストの高いDBから安価な **Amazon S3**（データレイク）に退避（アーカイブ）させます。これでコスト爆発を防ぎます。

### ③ バックエンド（APIサーバー）
* **データ処理・配信 (Go言語)**: 
  * フロントエンドへのWebSocketによるリアルタイム配信や、DBへの高速な書き込みは並行処理に特化した **Go言語** が最適です。Node.jsやPythonよりも遥かに少ないメモリで大量のアクセスを捌けます。
* **AI推論ワーカー (Python / FastAPI)**:
  * Kafkaからデータを拾い、異常検知モデルやLLMを回す部分は **Python** で独立したワーカー（非同期実行プログラム）として動かします。AI処理が重くなっても、ダッシュボードの表示速度（Goサーバーの役割）には一切影響を与えません。

### ④ フロントエンド（Webフレームワーク）
* **React + TypeScript (Next.js または Vite)**: 
  * 今回作成した通り、UI/UXの構築には React がベストです。将来的に画面が複雑化した場合に備え、状態管理やルーティングを強固にするなら **Next.js** を採用するのも有効です。

---

## 3. まとめ：なぜこの構成なら「後から作り直さなくて済む」のか？

1. **ボトルネックが分散されている**: キュー（Kafka）、DB（TSDB/RDB）、API（Go/Python）が完全に分かれている（疎結合）ため、一部の負荷がシステム全体を巻き込んでダウンさせることがありません。
2. **個別にスケール可能**: 「データの読み書きが増えた」ならGoサーバーだけを増やし、「AIの計算が遅い」ならPythonサーバー（GPU）だけを増やすといった、ピンポイントの拡張（スケールアウト）が可能です。
3. **コスト最適化**: 高価なDBには最新のデータだけを置き、古いデータは安いS3に流す仕組み（データライフサイクル管理）を作ることで、数年運用してもコストが一定に保たれます。

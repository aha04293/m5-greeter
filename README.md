# greeter

ポート 3000 で待ち受ける Node.js アプリです。

| URL | 内容 |
|---|---|
| `/` | `Hello from greeter` |
| `/healthz` | 常に `ok` |
| `/ready` | 起動から 5 秒間は 503、その後は 200 |
| `/config` | 環境変数 `DB_USER`、`DB_PASSWORD`、`APP_COLOR`、`APP_SIZE` と、`/opt/app-root/config/app.properties` の中身 |

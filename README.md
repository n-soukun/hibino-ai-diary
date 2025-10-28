# hibino - AI Diary Bot

AI と一日について会話すると、日記にまとめてくれる DiscordBot です。

## 使い方

### 必要な環境

- bun
- PotgreSQL

### DB の用意

PostgreSQL を用意してください。付属の`docker-compose.yml`でも立ち上げることができます。

```shell
docker-compose up -d
```

### 環境変数の設定

API と DiscordBot それぞれに環境変数を設定してください。詳しくは、それぞれの`env.example`を参照ください。

### 依存関係のインストール

```shell
bun install
```

### API サーバーの起動

```shell
cd ./packages/api
bun run start
```

### Discord Bot の起動

```shell
cd ./packages/discord-bot
bun run regist #コマンドの登録用。初回のみ実行してください。
bun run start
```

## License

MIT (See `License` file.)

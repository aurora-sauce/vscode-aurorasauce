# 🤝 コントリビューション

![aurorasauce 説明画像：オーロラ色の鍋と幾何学図形](assets/aurorasauce-docs.jpg)

[日本語](CONTRIBUTING.md) | [English](CONTRIBUTING.en.md)

Aurora Sauce Language VS Code 拡張への関心をありがとうございます。日本語版が正本です。

## 🐛 不具合・提案の報告先

| 内容 | 報告先 |
|---|---|
| 拡張機能（ハイライト・補完・診断・整形・スニペット・CI） | [`aurora-sauce/vscode-aurorasauce` の Issues](https://github.com/aurora-sauce/vscode-aurorasauce/issues) |
| 言語本体（`asl` コマンド・構文・組み込み関数・`asl lsp`） | [`aurora-sauce/aurorasauce` の Issues](https://github.com/aurora-sauce/aurorasauce/issues) |
| 脆弱性・セキュリティ問題 | 非公開報告（[SECURITY.md](SECURITY.md) を参照） |

報告するときは、拡張 / 本体の版、OS、再現手順、期待した結果と実際の結果を添えてください。トークンや個人情報などの秘密値は貼らないでください。

## 🛠️ 変更手順

| ステップ | やること |
|---|---|
| 1. ブランチ作成 | `main` から作業ブランチを切ります（`main` へ直接 push しない） |
| 2. 実装・テスト | 変更は小さく絞り、挙動が変わる場合は `test/extension.test.js` へテストを追加します |
| 3. ローカル検証 | 下表のコマンドでエラーがないことを確認します |
| 4. PR 作成 | 何を・なぜ変えたか、検証結果を書いて PR を出します（`check` が必須） |

## 🧪 ローカル検証コマンド

| コマンド | 確認内容 |
|---|---|
| `npm run verify` | 構文検査・JSON 検証・相対リンク検査・ユニットテストを一括実行 |
| `npm test` | `extension.js` の構文チェックと拡張テストを実行 |
| `npm run check:json` | リポジトリ内すべての JSON ファイルが妥当か検証 |
| `npm run check:links` | Markdown / HTML の相対リンク切れを検出 |
| `npm run package` | `@vscode/vsce` で VSIX をビルド（配布物の動作確認用） |

VS Code 上では `F5`（`.vscode/launch.json`）で `test/fixtures/sample.asl` を開いた Extension Development Host をすぐ起動できます。

## 📐 リポジトリの規約

| 項目 | 規約 |
|---|---|
| ドキュメント言語 | 日本語が正本、英語版は `.en.md` に配置 |
| コード内コメント | 絵文字付き 1 行形式、本文は日本語 |
| 文字コード・改行 | UTF-8、LF、末尾改行あり（`.editorconfig` / `.gitattributes` 準拠） |
| 依存関係 | 拡張の実行時依存は追加しない（標準ライブラリ / Node 組み込みのみ） |
| マージ・公開 | `main` へのマージ・タグ付け・公開は承認後に実施 |

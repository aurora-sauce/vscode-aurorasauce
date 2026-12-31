![aurorasauce バナー：オーロラ色の湯気が立つソースの器とトマト](assets/aurorasauce-banner.jpg)

# 🍅 Aurora Sauce Language for VS Code

![aurorasauce の流れ図：材料、レシピ、味見、仕上げる](assets/aurorasauce-flow.jpg)

[日本語](README.md) | [English](README.en.md)

Aurora Sauce Language（`.asl`）のエディタ支援です。

- シンタックスハイライト、括弧の対応付けと自動補完
- `say` / `add` / `recipe` / `if` / `repeat` / `while` / `try` /
  `ask` のスニペット
- キーワード、ファイル内で定義した名前、よく使う組み込みの補完
- キーワードと定義済み名前のホバー説明
- `asl check` による診断（`asl` コマンドが PATH に無い場合は
  `aurorasauce.aslPath` を設定してください）
- ドキュメント整形（`asl format` と同じ字下げ）と、レシピ・変数の
  ドキュメントシンボル

ほかのエディタでは言語サーバー `asl lsp` が使えます（診断・補完・
ホバー・整形・ドキュメントシンボルを標準入出力で受け渡します。
Discord へは接続せず、秘密値も読み書きしません）。

## 📦 導入

VS Codeマーケットプレイスで「Aurora Sauce Language」を検索して導入できます（[Marketplaceページ](https://marketplace.visualstudio.com/items?itemName=i-mabu.aurorasauce)）。

### VSIX から入れる

このリポジトリの [GitHub Release](https://github.com/aurora-sauce/vscode-aurorasauce/releases) から
`aurorasauce-vscode-0.1.2.vsix` を取得し、
VS Code の「拡張機能: VSIX からインストール...」で選んでください。

## 🚀 公開について

マーケットプレイス公開はGitHub ActionsのTrusted Publishing
（OIDC）で行い、`publish-vscode.yml` ワークフローを手動実行します。
PATは不要で、Marketplace側へのポリシー登録が前提です。手順は本体リポジトリの
[PUBLISHING.md](https://github.com/aurora-sauce/aurorasauce/blob/main/PUBLISHING.md)
を見てください。

## 📚 ドキュメント

- [コントリビューション](CONTRIBUTING.md) / [セキュリティ](SECURITY.md)
- [更新履歴](CHANGELOG.md)
- [リリース準備の下書き](docs/release-draft.md)

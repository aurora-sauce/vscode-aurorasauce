![aurorasauce バナー：オーロラ色の湯気が立つソースの器とトマト](assets/aurorasauce-banner.jpg)

# 🍅 Aurora Sauce Language for VS Code

![aurorasauce の流れ図：材料、レシピ、味見、仕上げる](assets/aurorasauce-flow.jpg)

[日本語](README.md) | [English](README.en.md)

Aurora Sauce Language（`.asl`）向けの VS Code 拡張です。依存パッケージなし・軽量構成で、シンタックスハイライトから診断・補完・整形・実行までをまとめて支援します。

| 項目 | 内容 |
|---|---|
| 拡張 ID | `i-mabu.aurorasauce` |
| 現在のバージョン | `0.1.4`（最新公開本体: `aurora-sauce/aurorasauce` `v2.71.3`。補完・予約語リストの基準は `v2.71.0` で検証済み） |
| 対象拡張子 | `.asl`（言語 ID: `aurorasauce`） |
| 対応 VS Code | `^1.85.0` |
| ライセンス | Apache-2.0 |
| 公開先 | [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=i-mabu.aurorasauce) / [GitHub Releases](https://github.com/aurora-sauce/vscode-aurorasauce/releases) |

## ✨ 主な機能

| 機能 | 内容 | 備考 |
|---|---|---|
| シンタックスハイライト | コメント・文字列・宣言語（`add` / `recipe`）・制御語・演算子・数値・主要組み込み関数・関数呼び出し・区切り記号・変数 | 全 16 予約語と主要 128 組み込みに対応 |
| 括弧・自動整形 | `{}` / `[]` / `()` / `""` の対応付けと自動閉じ、Enter 時のブロック字下げ、`asl format` と同じ 2 スペース字下げ | コメントや文字列内の括弧を誤認識しません |
| スニペット | `say` / `add` / `recipe` / `if` / `repeat` / `while` / `try` / `ask` など 16 種類 | 詳細は下のスニペット一覧を参照 |
| 入力補完 | 予約語（16）・ファイル内の定義済み名前（重複除去）・主要組み込み関数（128、引数仕様・日本語説明付き） | 引数 0 個の関数（`today` 等）は `()` を自動挿入 |
| ホバー説明 | 予約語・定義済み変数 / レシピ・主要組み込み関数の説明と引数数を表示 | コメント・文字列内の偽宣言は除外 |
| リアルタイム診断 | `asl check` による構文エラー検出（編集デバウンス・保存・開く・設定変更時） | `aurorasauce.enableDiagnostics` で切替可 |
| アウトライン | `recipe` と `add` のドキュメントシンボル表示 | 識別子そのものを正確に選択 |
| ファイル実行 | 編集中の `.asl` ファイルをタスク経由で `asl run` 実行 | エディタ右上の再生ボタンまたはコマンドパレット |

### 記述例（`.asl`）

```asl
# 🍅 レシピと主要組み込みの例
add flour = 200;
add eggs = 2;

recipe pancake(flour, eggs) {
  add total = flour + eggs * 50;
  if total > 250 {
    say format("生地たっぷり（{}g）", total);
  } else {
    say "生地少なめ";
  }
  serve total;
}

say pancake(flour, eggs);
say today();
```

## 🧩 スニペット一覧

| prefix | 展開内容の概要 | 説明 |
|---|---|---|
| `say` | `say $1;` | 値を表示する |
| `add` | `add name = value;` | 変数を定義する |
| `recipe` | `recipe name(args) { ... serve value; }` | レシピを定義する |
| `serve` | `serve value;` | レシピから値を返す |
| `if` | `if condition { ... } else { ... }` | 条件分岐（`else` あり） |
| `ifonly` | `if condition { ... }` | 条件分岐（`else` なし） |
| `repeat` | `repeat 3 { ... }` | 回数指定の繰り返し |
| `while` | `while condition { ... }` | 条件付き繰り返し |
| `loop` | `add i = 0; while i < count { ... i = i + 1; }` | カウンタ付き `while` ループ |
| `try` | `try { ... } rescue error { ... }` | エラーを受け止める |
| `ask` | `add answer = ask "質問";` | 入力を受け取る |
| `import` | `import "recipes.asl";` | 別の ASL ファイルを取り込む |
| `list` | `add items = [1, 2, 3];` | リストを定義する |
| `dict` | `add map = {"key": value};` | 辞書を定義する |
| `env` | `add value = env("NAME", "default");` | 環境変数を既定値付きで読み取る |
| `jsonfile` | `add data = parse_json(read_file("data.json"));` | JSON ファイルを読み込む |

## ⚙️ 設定・コマンド

| 種別 | 名前 | 既定値 | 説明 |
|---|---|---|---|
| 設定 | `aurorasauce.aslPath` | `"asl"` | 診断（`asl check`）と実行（`asl run`）に使う `asl` コマンドのパス |
| 設定 | `aurorasauce.enableDiagnostics` | `true` | `asl check` による構文診断の有効 / 無効 |
| コマンド | `Aurora Sauce: Run Current File`（`aurorasauce.runFile`） | — | 編集中の `.asl` ファイルをシェル解釈なしで安全に `asl run` 実行 |

## 📦 導入

| 方法 | 向いている用途 | 手順 |
|---|---|---|
| Marketplace（推奨） | 通常利用・自動更新 | VS Code 拡張機能ビューで「Aurora Sauce Language」を検索、または [Marketplace ページ](https://marketplace.visualstudio.com/items?itemName=i-mabu.aurorasauce) から導入 |
| VSIX ファイル | オフライン・特定版の固定 | [GitHub Releases](https://github.com/aurora-sauce/vscode-aurorasauce/releases) から `aurorasauce-vscode-0.1.4.vsix` を取得し、「拡張機能: VSIX からインストール...」で選択 |

### ほかのエディタを使う場合

| 手段 | 対応機能 | 補足 |
|---|---|---|
| 言語サーバー `asl lsp` | 診断・補完・ホバー・整形・ドキュメントシンボル | 標準入出力で動作。Discord 接続や秘密値の読み書きは行いません |

## 🛠️ 開発環境と検証コマンド

`.vscode/` にデバッグ実行（`F5` で `test/fixtures/sample.asl` を開く Extension Development Host）・推奨拡張・タスク・整形設定を用意しています。

| コマンド | 内容 |
|---|---|
| `npm run verify` | 構文検査・JSON 検証・相対リンク検査・ユニットテストを一括実行（CI 相当） |
| `npm test` | `extension.js` の構文チェックと `test/extension.test.js` を実行 |
| `npm run check:syntax` | `extension.js` / テスト / スクリプトの構文チェック |
| `npm run check:json` | リポジトリ内すべての JSON ファイルの妥当性検証 |
| `npm run check:links` | Markdown / HTML の相対リンク切れ検証（`scripts/check_links.py`） |
| `npm run package` | `@vscode/vsce` で VSIX を生成し、manifest・版・同梱 JSON・必須ファイルを検証 |
| `npm run check:vsix` | 生成済み VSIX の manifest・package metadata・文法 / スニペット JSON・同梱ファイルを検証 |

オフライン環境でローカル確認したい場合のみ、フォールバックとして `python3 scripts/package_vscode.py` も利用できます（Marketplace 公開用の正式パッケージは `npm run package` を使ってください）。

## 🚀 公開・リリース運用

| ワークフロー | トリガー | 役割 |
|---|---|---|
| `.github/workflows/ci.yml` | `main` push / PR / 手動 | `npm run verify`、VSIX 生成、成果物の中身検証（必須チェック `check`） |
| `.github/workflows/release.yml` | タグ push（`v*`） | 版一致検証、テスト、VSIX + `SHA256SUMS` 作成、GitHub Release 公開 |
| `.github/workflows/publish-vscode.yml` | タグ push（`v*`） / 手動 | Trusted Publishing（OIDC、PAT 不要）で Marketplace へ公開 |

手順の詳細は本体リポジトリの [PUBLISHING.md](https://github.com/aurora-sauce/aurorasauce/blob/main/PUBLISHING.md) を参照してください。

## 📚 ドキュメント

| ドキュメント | 内容 |
|---|---|
| [CONTRIBUTING.md](CONTRIBUTING.md)（[English](CONTRIBUTING.en.md)） | 貢献手順・検証フロー・ドキュメント方針 |
| [SECURITY.md](SECURITY.md)（[English](SECURITY.en.md)） | 脆弱性の報告方法・対象範囲 |
| [CHANGELOG.md](CHANGELOG.md)（[English](CHANGELOG.en.md)） | バージョンごとの変更履歴 |
| [docs/release-draft.md](docs/release-draft.md)（[English](docs/release-draft.en.md)） | 次回リリース準備の下書き |
| [LICENSE](LICENSE) | Apache License 2.0 |

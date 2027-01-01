# 📝 更新履歴

[日本語](CHANGELOG.md) | [English](CHANGELOG.en.md)

Aurora Sauce Language VS Code 拡張の主な変更を記録します。
形式は Keep a Changelog、版は Semantic Versioning に従います。
日本語版が正本です。

## [Unreleased]

### 変更

- `README.md` / `README.en.md` の最新公開本体表記を `v2.71.0` から `v2.71.3` へ更新（補完・予約語リストの基準は `v2.71.0` で検証済みの旨を明記。コード変更はないため拡張版は `0.1.4` 据え置き）

## [0.1.4] - 2027-01-01

### 追加

- 公開済み本体 `aurorasauce` `v2.71.0` に合わせ、主要組み込み 128 個の補完・ホバー説明（引数仕様・日本語説明付き、引数 0 個は `()` を自動挿入）を追加
- `aurorasauce.runFile` コマンド（エディタ右上の再生ボタン、`ProcessExecution` タスクでシェル解釈なしに `asl run` を実行）と `aurorasauce.enableDiagnostics` 設定を追加
- TextMate 文法を拡張し、全 16 予約語、宣言語 `add` / `recipe`、演算子、区切り記号、主要組み込み関数をハイライト
- スニペットを 8 種類から 16 種類へ拡充（`serve` / `ifonly` / `loop` / `import` / `list` / `dict` / `env` / `jsonfile`）。言語設定にコメント・文字列を考慮するインデント・改行ルールを追加
- `.vscode/` 開発設定、`.gitattributes`、`.editorconfig` / `.gitignore` / `.vscodeignore`、検証フィクスチャと `scripts/check_json.js` / `scripts/build_vsix.js` / `scripts/check_vsix.py` を整備
- 文法・予約語・組み込みメタデータ・スニペット・フォーマッタ・診断解析・モック `activate()` を検証するテストを追加し、CI に `npm run verify` と VSIX の版・manifest・文法 / スニペット JSON・必須ファイル検証を導入

### 修正

- 診断のドキュメント間競合を解消（個別デバウンス、一意な一時ファイル、古い結果の破棄、5 秒タイムアウト、行全体の診断範囲）
- コメント・文字列内の偽 `add` / `recipe` 宣言と重複補完の誤検出を修正し、整形処理を公開済み本体 `asl format` と同じ状態遷移に統一
- この拡張リポジトリでは無効な非公開脆弱性報告を案内していた日英 SECURITY 文書を修正し、本体リポジトリの有効な報告フォームへ誘導

### 変更

- README、CONTRIBUTING、SECURITY、リリース準備文書を日英で表形式中心に整理し、リリース手順・版表記・公開先リンクを更新
- npm パッケージ／README／VSIX 名／リリース下書きのバージョンを `0.1.4` に統一

## [0.1.3] - 2026-12-31

### 変更

- 版を 0.1.3 へ上げ、マーケットプレイス公開ワークフローをタグ push でも実行するようにした（0.1.2 は GitHub Release のみで、マーケットプレイス表示は 0.1.1 のままだったため）

## [0.1.2] - 2026-12-31

- docs・CONTRIBUTING・SECURITY 等へ説明画像と流れ図を追加しました。
- README へ生成バナー画像を追加しました。

### 追加

- 拡張の実テスト（`test/extension.test.js`）を追加した（package.json の参照先、文法・スニペット JSON、`formatText`、`definedNames`）
- マーケットプレイス用メタデータをそろえた（`qna`、`galleryBanner`、`preview`、`Linters` カテゴリ）
- CONTRIBUTING・SECURITY（日本語正本・英語版）、相対リンク切れ検査、リリース準備の下書き（`docs/release-draft.md`）を追加した

### 変更

- 版を 0.1.2 へ上げ、タグ付けと GitHub Release を行った（マーケットプレイス公開は 0.1.3 で実施）
- README を日本語正本に統一し、導入案内をマーケットプレイス先行へ合わせた
- CI・公開・リリースのワークフローを Node.js 24・Python 3.13 へ更新した。リリースワークフローは CHANGELOG からリリースノートを生成し、成果物の中身を検証してから公開する形へそろえた

## [0.1.1] - 2026-12-30

### Fixed

- VSIX packaging switched to the official `vsce package`, so the
  Marketplace listing is created as public instead of private
  (the hand-written manifest lacked the public gallery flag and
  the extension did not appear in VS Code search).

### Changed

- Marketplace publishing switched from a personal access token to
  GitHub Actions Trusted Publishing (OIDC); no PAT or secrets are
  needed once the policy is registered on the Marketplace side.

### Added

- Extension icon (`images/icon.png`) and `icon` in `package.json`.
- Release workflow: pushing a `v*` tag builds the VSIX and attaches
  it with `SHA256SUMS` to a GitHub Release.
- Dependabot for GitHub Actions (weekly).

### Changed

- README (English/Japanese) now points to this repository's GitHub
  Release for the VSIX and to the core repository's `PUBLISHING.md`.

## [0.1.0] - 2026-12-29

### Added

- Initial standalone repository, split from the core repository.
  Highlighting, snippets, completion, hover, diagnostics via
  `asl check`, formatting, and document symbols.

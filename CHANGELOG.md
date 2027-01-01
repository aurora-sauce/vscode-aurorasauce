# 📝 更新履歴

[日本語](CHANGELOG.md) | [English](CHANGELOG.en.md)

Aurora Sauce Language VS Code 拡張の主な変更を記録します。
形式は Keep a Changelog、版は Semantic Versioning に従います。
日本語版が正本です。

## [Unreleased]

### 追加

- 本体 `aurorasauce` `v2.71.0` と照合した主要組み込み 128 個の補完・ホバー説明（引数仕様・日本語説明付き、引数 0 個の関数は `()` を自動挿入）
- `aurorasauce.runFile` コマンドとエディタ右上の再生ボタン（`ProcessExecution` タスクでシェル解釈なしに `asl run` を実行）
- `aurorasauce.enableDiagnostics` 設定（診断の有効 / 無効を切替可能）
- TextMate 文法の宣言語（`add` / `recipe`）、演算子、区切り記号、主要組み込み関数のハイライト
- スニペットを 8 種類から 16 種類へ拡充（`serve` / `ifonly` / `loop` / `import` / `list` / `dict` / `env` / `jsonfile` を追加）
- `.vscode/` 開発設定（`launch.json` / `tasks.json` / `settings.json` / `extensions.json`）、`.gitattributes`、検証用フィクスチャ `test/fixtures/sample.asl`
- `scripts/check_json.js`・`scripts/build_vsix.js` と `npm run verify` / `lint` / `check:*` / `package` スクリプト
- テスト拡充（文法・全 16 予約語・組み込みメタデータ・スニペット・フォーマッタ・コメント/文字列除外・`parseDiagnostic`・`activate()` モック結合テスト）

### 修正

- 診断の一時ファイル共有・グローバルタイマー競合を解消（ドキュメントごとのデバウンス、一意な一時ファイル、版番号による古い結果の破棄、タイムアウト 5 秒、行全体ハイライト）
- `definedNames` とアウトラインシンボルでコメント・文字列内の `add` / `recipe` を誤検出していた問題を修正し、重複補完を解消
- `formatText` の文字列・コメント除去処理を本体 `asl format` と同じ状態遷移へ揃え、`#` の後ろに引用符がある行などのエッジケースに対応
- `README.md` / `README.en.md` の公開手順がタグ push 公開（v0.1.3 以降）と食い違っていた記述、`docs/release-draft.md` の旧版表記（v0.1.2）を最新化

### 変更

- `README.md` / `README.en.md`、`CONTRIBUTING.md` / `CONTRIBUTING.en.md`、`SECURITY.md` / `SECURITY.en.md`、`docs/release-draft.md` / `docs/release-draft.en.md` を表形式中心の読みやすい構成へ刷新
- `.github/workflows/ci.yml` の `check` ジョブで `npm run verify` と VSIX 必須ファイル検証を実行するよう強化
- `.editorconfig` / `.gitignore` / `.vscodeignore` を整備し、`scripts/package_vscode.py`（オフライン用フォールバック）を `package.json` 準拠へ更新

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

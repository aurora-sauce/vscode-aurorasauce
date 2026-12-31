# 📝 更新履歴

[日本語](CHANGELOG.md) | [English](CHANGELOG.en.md)

Aurora Sauce Language VS Code拡張の主な変更を記録します。
形式はKeep a Changelog、版はSemantic Versioningに従います。
日本語版が正本です。

## [Unreleased]

## [0.1.3] - 2026-12-31

### 変更

- 版を0.1.3へ上げ、マーケットプレイス公開ワークフローをタグpushでも実行するようにした（0.1.2はGitHub Releaseのみで、マーケットプレイス表示は0.1.1のままだったため）

## [0.1.2] - 2026-12-31

- docs・CONTRIBUTING・SECURITY等へ説明画像と流れ図を追加しました。
- READMEへ生成バナー画像を追加しました。

### 追加

- 拡張の実テスト（`test/extension.test.js`）を追加した（package.jsonの参照先、文法・スニペットJSON、`formatText`、`definedNames`）
- マーケットプレイス用メタデータをそろえた（`qna`、`galleryBanner`、`preview`、`Linters` カテゴリ）
- CONTRIBUTING・SECURITY（日本語正本・英語版）、相対リンク切れ検査、リリース準備の下書き（`docs/release-draft.md`）を追加した

### 変更

- 版を0.1.2へ上げ、タグ付けとGitHub Releaseを行った（マーケットプレイス公開は0.1.3で実施）
- READMEを日本語正本に統一し、導入案内をマーケットプレイス先行へ合わせた
- CI・公開・リリースのワークフローをNode.js 24・Python 3.13へ更新した。リリースワークフローはCHANGELOGからリリースノートを生成し、成果物の中身を検証してから公開する形へそろえた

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

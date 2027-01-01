# 📌 リリース準備の下書き

[日本語](release-draft.md) | [English](release-draft.en.md)

Aurora Sauce Language VS Code 拡張の次回リリース準備の下書きです。日本語版が正本です。
この下書き自体は公開物ではありません。タグ付け、リリース公開、マーケットプレイス公開は承認後に別途行います。

| 項目 | 内容 |
|---|---|
| 対象版（候補） | `v0.1.5`（現行公開版: `v0.1.4`） |
| 変更内容の正本 | [CHANGELOG.md](../CHANGELOG.md) の `[Unreleased]` |
| GitHub Release | タグ `v*` の push で `release.yml` が自動作成（VSIX + `SHA256SUMS`） |
| Marketplace 公開 | タグ `v*` の push または手動実行で `publish-vscode.yml` が OIDC 公開 |

## ✅ 公開前チェック

- [ ] `CHANGELOG.md` / `CHANGELOG.en.md` の `[Unreleased]` を対象版・日付の節へ移し、空の `[Unreleased]` を残す
- [ ] 版表記（`package.json`・`README.md`・`README.en.md`・VSIX ファイル名）が一致している
- [ ] `npm run verify` と `npm run package` が通り、VSIX の必須ファイル検証が完了している
- [ ] リリースノート本文を CHANGELOG から起こし、検証結果と成果物を明記する
- [ ] 公開順序（本体 → 拡張 → サイト等）を確認する

## 📝 リリースノート下書き（Misskey 形式）

### Note

- Enhance: Aurora Sauce Language VS Code 拡張の開発環境・補完・文法・ドキュメントを改善しました

### General

- Enhance: 本体 `v2.71.0` に合わせた主要組み込み 128 個の補完・ホバー、`asl run` 実行コマンド、診断競合修正、テスト/CI 強化、README 等の表形式刷新を含みます

### Verification

- Enhance: `npm run verify`、VSIX ビルドと中身検証の結果を公開時にここへ記録します

### Assets

- Enhance: 成果物がある場合はファイル名と `SHA256SUMS` をここへ記録します

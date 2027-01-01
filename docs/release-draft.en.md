# 📌 Release preparation draft

[日本語](release-draft.md) | [English](release-draft.en.md)

Draft release preparation for the next Aurora Sauce Language VS Code extension release. The Japanese [release-draft.md](release-draft.md) is canonical. This draft is not a publication: tagging, GitHub Releases, and Marketplace publishing happen separately after approval.

| Item | Value |
|---|---|
| Target version (candidate) | `v0.1.4` (current: `v0.1.3`) |
| Change list (canonical) | `[Unreleased]` in [CHANGELOG.md](../CHANGELOG.md) |
| GitHub Release | Pushing a `v*` tag runs `release.yml` (VSIX + `SHA256SUMS`) |
| Marketplace publish | Pushing a `v*` tag or manual dispatch runs `publish-vscode.yml` (OIDC) |

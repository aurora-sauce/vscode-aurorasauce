# Changelog

All notable changes to Aurora Sauce Language VS Code extension are documented here.
The format follows Keep a Changelog and Semantic Versioning.

## [Unreleased]

### Added

- Marketplace metadata parity with the SabaLang extension: `qna`,
  `galleryBanner`, `preview`, and the `Linters` category
  (diagnostics via `asl check`).

### Added

- Real extension tests (`test/extension.test.js`): package
  references, grammar/snippet JSON, `formatText`, and
  `definedNames`. `npm test` runs them after the syntax check.
- README (English/Japanese) now leads with Marketplace install.

### Changed

- 📌 READMEを日本語正本に統一した（日本語を `README.md`、英語を `README.en.md` とし、相互リンクと参照を更新）。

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

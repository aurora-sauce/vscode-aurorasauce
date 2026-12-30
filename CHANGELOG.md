# Changelog

All notable changes to Aurora Sauce Language VS Code extension are documented here.
The format follows Keep a Changelog and Semantic Versioning.

## [Unreleased]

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

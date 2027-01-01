# 📝 Changelog

[日本語](CHANGELOG.md) | [English](CHANGELOG.en.md)

The Japanese [CHANGELOG.md](CHANGELOG.md) is canonical for the Aurora Sauce Language VS Code extension; this file is a summary. The format follows Keep a Changelog and Semantic Versioning.

## [Unreleased]

### Changed

- Updated the latest published core reference in `README.md` and `README.en.md` from `v2.71.0` to `v2.71.3` (noting the keyword/built-in catalog was verified against `v2.71.0`; extension version remains `0.1.4` because no extension code changed).

## [0.1.4] - 2027-01-01

### Added

- Added 128 curated built-in completions and hover docs aligned with the published `aurorasauce` `v2.71.0` release (arity and Japanese descriptions; zero-argument built-ins insert `()`).
- Added `aurorasauce.runFile` (editor title play button; `ProcessExecution` task runs `asl run` without shell interpolation) and the `aurorasauce.enableDiagnostics` setting.
- Expanded the TextMate grammar for all 16 keywords, `add` / `recipe` declarations, operators, punctuation, and curated built-ins.
- Expanded snippets from 8 to 16 and added comment/string-aware indentation and Enter rules.
- Added `.vscode/` development settings, repository formatting/ignore rules, a sample fixture, JSON/VSIX scripts, unit coverage, and CI verification plus VSIX manifest/version/grammar/snippets/content checks.

### Fixed

- Removed diagnostic races with per-document debounce, unique temporary files, stale-result rejection, a 5-second timeout, and full-line diagnostic ranges.
- Fixed false `add` / `recipe` declarations inside comments and strings, duplicate completions, and formatter edge cases; aligned formatting state transitions with the published core formatter.
- Corrected both SECURITY guides: this extension repository has private reporting disabled, so reports now go to the core repository's enabled private reporting form and identify this extension as affected.

### Changed

- Restructured README, CONTRIBUTING, SECURITY, and release-preparation docs in Japanese and English, and updated release/workflow references and version text.
- Synchronized the package version, both README version/download references, and release-draft version references at `0.1.4`.

## [0.1.3] - 2026-12-31

### Changed

- Bumped version to 0.1.3 and triggered the Marketplace publish workflow on tag pushes as well as manual dispatch.

## [0.1.2] - 2026-12-31

- Added explanatory illustrations and flow diagrams to the docs, CONTRIBUTING, SECURITY, and related pages.
- Japanese-canonical documentation (README, CONTRIBUTING, SECURITY, CHANGELOG, release draft), with English versions in `.en.md` files.
- CI/workflow updates (Node.js 24, Python 3.13 where applicable), relative-link checking, and release-preparation notes.
- See the Japanese changelog for the full list.

# 📝 Changelog

[日本語](CHANGELOG.md) | [English](CHANGELOG.en.md)

The Japanese [CHANGELOG.md](CHANGELOG.md) is canonical for the Aurora Sauce Language VS Code extension; this file is a summary. The format follows Keep a Changelog and Semantic Versioning.

## [Unreleased]

### Added

- Curated 128 built-in completions and hover docs aligned with `aurorasauce` `v2.71.0` (verified arity and Japanese descriptions; zero-arg built-ins insert `()`).
- `aurorasauce.runFile` command with editor title play button (`ProcessExecution` task, no shell interpolation) and `aurorasauce.enableDiagnostics` setting.
- Enhanced TextMate grammar (declaration keywords, operators, punctuation, curated built-ins) and expanded snippets (8 → 16).
- Developer environment configs (`.vscode/launch.json`, `tasks.json`, `settings.json`, `extensions.json`), `.gitattributes`, `test/fixtures/sample.asl`, `scripts/check_json.js`, `scripts/build_vsix.js`, and `npm run verify`.
- Comprehensive unit tests and mocked `activate()` provider tests.

### Fixed

- Race conditions in diagnostics (per-document debounce, unique temp files, version guard, 5s timeout, full-line range).
- False-positive `add` / `recipe` definitions inside comments/strings and duplicate completion items.
- Formatter string/comment stripping parity with core `asl format`.
- Outdated publishing and release-draft version notes.

### Changed

- Redesigned `README`, `CONTRIBUTING`, `SECURITY`, and `docs/release-draft` (Japanese and English) with visual summary tables.
- Strengthened CI `check` job with `npm run verify` and VSIX content verification.
- Updated `.editorconfig`, `.gitignore`, `.vscodeignore`, and offline fallback packager `scripts/package_vscode.py`.

## [0.1.3] - 2026-12-31

### Changed

- Bumped version to 0.1.3 and triggered the Marketplace publish workflow on tag pushes as well as manual dispatch.

## [0.1.2] - 2026-12-31

- Added explanatory illustrations and flow diagrams to the docs, CONTRIBUTING, SECURITY, and related pages.
- Japanese-canonical documentation (README, CONTRIBUTING, SECURITY, CHANGELOG, release draft), with English versions in `.en.md` files.
- CI/workflow updates (Node.js 24, Python 3.13 where applicable), relative-link checking, and release-preparation notes.
- See the Japanese changelog for the full list.

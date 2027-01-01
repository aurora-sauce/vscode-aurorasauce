# 🤝 Contributing

![aurorasauce illustration: aurora-colored pot with geometric shapes](assets/aurorasauce-docs.jpg)

[日本語](CONTRIBUTING.md) | [English](CONTRIBUTING.en.md)

Thank you for your interest in `aurora-sauce/vscode-aurorasauce`. The Japanese version ([CONTRIBUTING.md](CONTRIBUTING.md)) is canonical.

## 🐛 Where to report

| Area | Destination |
|---|---|
| Extension (highlighting, completion, diagnostics, formatting, snippets, CI) | [`aurora-sauce/vscode-aurorasauce` Issues](https://github.com/aurora-sauce/vscode-aurorasauce/issues) |
| Core language (`asl` CLI, syntax, built-ins, `asl lsp`) | [`aurora-sauce/aurorasauce` Issues](https://github.com/aurora-sauce/aurorasauce/issues) |
| Security vulnerabilities | Private report (see [SECURITY.en.md](SECURITY.en.md)) |

Include the version, OS, reproduction steps, and expected vs. actual results. Never paste tokens or other secrets.

## 🛠️ Workflow & checks

| Command | Purpose |
|---|---|
| `npm run verify` | Run syntax check, JSON validation, relative-link check, and tests |
| `npm test` | Syntax-check `extension.js` and run `test/extension.test.js` |
| `npm run check:json` | Validate all JSON files |
| `npm run check:links` | Check relative Markdown/HTML links |
| `npm run package` | Build the VSIX package via `@vscode/vsce` |

1. Branch from `main` (do not push directly to `main`).
2. Keep changes focused and add tests in `test/extension.test.js` when behavior changes.
3. Run `npm run verify` locally and ensure the required `check` CI job passes.
4. Open a pull request explaining what changed and why. Merging and releasing happen after review.

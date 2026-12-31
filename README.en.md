![aurorasauce banner: a bowl of sauce with aurora-colored steam and tomatoes](assets/aurorasauce-banner.jpg)

# 🍅 Aurora Sauce Language for VS Code

![aurorasauce illustration: aurora-colored pot with geometric shapes](assets/aurorasauce-docs.jpg)

[日本語](README.md) | [English](README.en.md)

Editor support for Aurora Sauce Language (`.asl`):

- Syntax highlighting, bracket matching and auto-closing pairs
- Snippets for `say` / `add` / `recipe` / `if` / `repeat` / `while` /
  `try` / `ask`
- Completion for keywords, names defined in the file, and common
  built-ins
- Hover descriptions for keywords and defined names
- Diagnostics by running `asl check` (set `aurorasauce.aslPath` if the
  `asl` command is not on your PATH)
- Document formatting (same indentation rules as `asl format`) and
  document symbols for recipes and variables

Other editors can use the language server instead: `asl lsp`
(diagnostics, completion, hover, formatting and document symbols over
stdio; it never connects to Discord and reads no secrets).

## 📦 Install

Install from the Visual Studio Code Marketplace: search for "Aurora Sauce Language" in the Extensions view, or open the [Marketplace page](https://marketplace.visualstudio.com/items?itemName=i-mabu.aurorasauce).

### Install from a VSIX

Download `aurorasauce-vscode-0.1.3.vsix` from this repository's
[GitHub Release](https://github.com/aurora-sauce/vscode-aurorasauce/releases),
then run **Extensions: Install from VSIX...** in VS Code and pick
the file.

## 🚀 Publishing

Marketplace publishing uses GitHub Actions Trusted Publishing
(OIDC) via the `publish-vscode.yml` workflow, so no personal access
token is needed once the policy is registered on the Marketplace
side. See [PUBLISHING.md](https://github.com/aurora-sauce/aurorasauce/blob/main/PUBLISHING.md)
in the core repository for the checklist.

## 📚 Documentation

- [Contributing](CONTRIBUTING.en.md) / [Security](SECURITY.en.md)
- [Changelog](CHANGELOG.en.md)
- [Release preparation draft](docs/release-draft.en.md)

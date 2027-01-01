![aurorasauce banner: a bowl of sauce with aurora-colored steam and tomatoes](assets/aurorasauce-banner.jpg)

# 🍅 Aurora Sauce Language for VS Code

![aurorasauce illustration: aurora-colored pot with geometric shapes](assets/aurorasauce-docs.jpg)

[日本語](README.md) | [English](README.en.md)

Lightweight, zero-dependency VS Code support for Aurora Sauce Language (`.asl`), covering highlighting, snippets, completion, hover, diagnostics, formatting, and running scripts.

| Item | Value |
|---|---|
| Extension ID | `i-mabu.aurorasauce` |
| Version | `0.1.4` (latest published core: `aurora-sauce/aurorasauce` `v2.71.3`; keyword/built-in catalog verified against `v2.71.0`) |
| File extension | `.asl` (language ID: `aurorasauce`) |
| VS Code engine | `^1.85.0` |
| License | Apache-2.0 |
| Distribution | [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=i-mabu.aurorasauce) / [GitHub Releases](https://github.com/aurora-sauce/vscode-aurorasauce/releases) |

## ✨ Features

| Feature | Summary | Notes |
|---|---|---|
| Syntax highlighting | Comments, strings, declaration keywords (`add` / `recipe`), control keywords, operators, numbers, curated built-ins, calls, punctuation, and variables | Covers all 16 keywords and 128 curated built-ins |
| Brackets & formatting | Auto-closing pairs, smart Enter block indentation, and 2-space brace formatting matching `asl format` | Ignores braces inside strings and `#` comments |
| Snippets | 16 templates including `say`, `add`, `recipe`, `if`, `repeat`, `while`, `try`, `ask`, and more | See the snippet table below |
| Completion | All 16 keywords, deduplicated file-local definitions, and 128 curated built-ins with arity and descriptions | Zero-arg built-ins (e.g. `today`) insert `()` |
| Hover docs | Explanations for keywords, defined recipes/variables, and curated built-ins (with arity) | Ignores fake declarations in comments/strings |
| Diagnostics | Live syntax checking via `asl check` (on open, edit debounce, save, and config change) | Toggle with `aurorasauce.enableDiagnostics` |
| Outline | Document symbols for `recipe` and `add` declarations | Exact identifier selection range |
| Run command | Execute the active `.asl` file via a VS Code task (`asl run`) | Editor title play button or Command Palette |

### Quick example (`.asl`)

```asl
# 🍅 Sample recipe and built-ins
add flour = 200;
add eggs = 2;

recipe pancake(flour, eggs) {
  add total = flour + eggs * 50;
  if total > 250 {
    say format("Plenty of batter ({}g)", total);
  } else {
    say "A little batter";
  }
  serve total;
}

say pancake(flour, eggs);
say today();
```

## 🧩 Snippets

| Prefix | Expansion overview | Description |
|---|---|---|
| `say` | `say $1;` | Print a value |
| `add` | `add name = value;` | Define a variable |
| `recipe` | `recipe name(args) { ... serve value; }` | Define a recipe (function) |
| `serve` | `serve value;` | Return a value from a recipe |
| `if` | `if condition { ... } else { ... }` | Conditional branch with `else` |
| `ifonly` | `if condition { ... }` | Conditional branch without `else` |
| `repeat` | `repeat 3 { ... }` | Fixed-count loop |
| `while` | `while condition { ... }` | Condition loop |
| `loop` | `add i = 0; while i < count { ... i = i + 1; }` | Counter-based `while` loop |
| `try` | `try { ... } rescue error { ... }` | Catch runtime errors |
| `ask` | `add answer = ask "question";` | Read user input as text |
| `import` | `import "recipes.asl";` | Import another `.asl` file |
| `list` | `add items = [1, 2, 3];` | Define a list |
| `dict` | `add map = {"key": value};` | Define a dictionary |
| `env` | `add value = env("NAME", "default");` | Read an env var with default |
| `jsonfile` | `add data = parse_json(read_file("data.json"));` | Read and parse a JSON file |

## ⚙️ Settings & Commands

| Kind | Name | Default | Description |
|---|---|---|---|
| Setting | `aurorasauce.aslPath` | `"asl"` | Path to the `asl` command used by `asl check` and `asl run` |
| Setting | `aurorasauce.enableDiagnostics` | `true` | Enable or disable live diagnostics via `asl check` |
| Command | `Aurora Sauce: Run Current File` (`aurorasauce.runFile`) | — | Run the active `.asl` file without shell interpolation |

## 📦 Install

| Method | Best for | How to install |
|---|---|---|
| Marketplace (recommended) | Everyday use & auto-updates | Search for "Aurora Sauce Language" in Extensions, or open the [Marketplace page](https://marketplace.visualstudio.com/items?itemName=i-mabu.aurorasauce) |
| VSIX file | Offline / pinned version | Download `aurorasauce-vscode-0.1.4.vsix` from [GitHub Releases](https://github.com/aurora-sauce/vscode-aurorasauce/releases) and choose **Extensions: Install from VSIX...** |

### Other editors

| Option | Capabilities | Notes |
|---|---|---|
| Language server `asl lsp` | Diagnostics, completion, hover, formatting, document symbols | Communicates over stdio; no Discord connection or secret access |

## 🛠️ Development & Verification

`.vscode/` provides a debug launch profile (`F5` opens `test/fixtures/sample.asl` in the Extension Development Host), recommended extensions, tasks, and editor formatting defaults.

| Command | Purpose |
|---|---|
| `npm run verify` | Run syntax check, JSON validation, relative-link check, and tests (matches CI) |
| `npm test` | Syntax-check `extension.js` and run `test/extension.test.js` |
| `npm run check:syntax` | Syntax-check `extension.js`, tests, and scripts |
| `npm run check:json` | Validate all JSON files in the repository |
| `npm run check:links` | Check relative links in Markdown and HTML (`scripts/check_links.py`) |
| `npm run package` | Build a VSIX with `@vscode/vsce` and validate its manifest, version, bundled JSON, and required files |
| `npm run check:vsix` | Validate a generated VSIX manifest, package metadata, grammar/snippets JSON, and bundled files |

For offline local packaging only, `python3 scripts/package_vscode.py` is available as a fallback; always use `npm run package` for Marketplace publishing.

## 🚀 CI & Publishing

| Workflow | Trigger | Role |
|---|---|---|
| `.github/workflows/ci.yml` | `main` push / PR / manual | Runs `npm run verify`, packages VSIX, and inspects contents (required check: `check`) |
| `.github/workflows/release.yml` | Tag push (`v*`) | Checks tag/version match, tests, builds VSIX + `SHA256SUMS`, creates GitHub Release |
| `.github/workflows/publish-vscode.yml` | Tag push (`v*`) / manual | Publishes to Marketplace via Trusted Publishing (OIDC, no PAT needed) |

See [PUBLISHING.md](https://github.com/aurora-sauce/aurorasauce/blob/main/PUBLISHING.md) in the core repository for the publishing checklist.

## 📚 Documentation

| Document | Contents |
|---|---|
| [CONTRIBUTING.en.md](CONTRIBUTING.en.md) ([日本語](CONTRIBUTING.md)) | Contribution workflow, verification steps, doc conventions |
| [SECURITY.en.md](SECURITY.en.md) ([日本語](SECURITY.md)) | Vulnerability reporting and scope |
| [CHANGELOG.en.md](CHANGELOG.en.md) ([日本語](CHANGELOG.md)) | Release history (Japanese is canonical) |
| [docs/release-draft.en.md](docs/release-draft.en.md) ([日本語](docs/release-draft.md)) | Draft notes for the next release |
| [LICENSE](LICENSE) | Apache License 2.0 |

// 📌 VS Code 拡張のユニットテスト（依存パッケージなし）
"use strict";

const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const Module = require("node:module");

const root = path.join(__dirname, "..");

// 1. package.json の構造と参照ファイル
const pkg = JSON.parse(
  fs.readFileSync(path.join(root, "package.json"), "utf8"));
assert.strictEqual(pkg.name, "aurorasauce");
assert.match(pkg.version, /^\d+\.\d+\.\d+$/);
for (const readme of ["README.md", "README.en.md"]) {
  const text = fs.readFileSync(path.join(root, readme), "utf8");
  assert.ok(text.includes(`\`${pkg.version}\``), `${readme} version should match package.json`);
  assert.ok(text.includes(`aurorasauce-vscode-${pkg.version}.vsix`), `${readme} VSIX name should match package.json`);
}
for (const securityDoc of ["SECURITY.md", "SECURITY.en.md"]) {
  const text = fs.readFileSync(path.join(root, securityDoc), "utf8");
  assert.ok(
    text.includes("https://github.com/aurora-sauce/aurorasauce/security/advisories/new"),
    `${securityDoc} should link to the enabled private reporting form`,
  );
  assert.ok(text.includes("aurora-sauce/vscode-aurorasauce"));
}
assert.ok(pkg.engines && pkg.engines.vscode);
assert.ok(pkg.contributes.languages[0].extensions.includes(".asl"));
assert.ok(!pkg.dependencies, "the extension should not add runtime dependencies");
for (const grammar of pkg.contributes.grammars) {
  assert.ok(fs.existsSync(path.join(root, grammar.path)), `missing grammar: ${grammar.path}`);
  assert.strictEqual(grammar.language, pkg.contributes.languages[0].id);
  assert.strictEqual(
    JSON.parse(fs.readFileSync(path.join(root, grammar.path), "utf8")).scopeName,
    grammar.scopeName,
  );
}
for (const snippet of pkg.contributes.snippets) {
  assert.ok(fs.existsSync(path.join(root, snippet.path)), `missing snippets: ${snippet.path}`);
  assert.strictEqual(snippet.language, pkg.contributes.languages[0].id);
}
for (const relative of [
  pkg.main,
  pkg.icon,
  pkg.contributes.languages[0].configuration,
  pkg.contributes.grammars[0].path,
  pkg.contributes.snippets[0].path,
  "README.md",
  "README.en.md",
  "CHANGELOG.md",
  "CHANGELOG.en.md",
  "CONTRIBUTING.md",
  "CONTRIBUTING.en.md",
  "SECURITY.md",
  "SECURITY.en.md",
  "LICENSE",
  "assets/aurorasauce-banner.jpg",
  "assets/aurorasauce-docs.jpg",
  "assets/aurorasauce-flow.jpg",
]) {
  assert.ok(fs.existsSync(path.join(root, relative)), `missing file: ${relative}`);
}
assert.ok(pkg.contributes.configuration.properties["aurorasauce.aslPath"]);
assert.ok(pkg.contributes.configuration.properties["aurorasauce.enableDiagnostics"]);
assert.ok(
  pkg.contributes.commands.some((cmd) => cmd.command === "aurorasauce.runFile"),
  "aurorasauce.runFile command should be declared",
);
for (const scriptName of ["check:syntax", "check:json", "check:links", "check:vsix", "lint", "test", "verify", "package"]) {
  assert.ok(pkg.scripts[scriptName], `missing npm script: ${scriptName}`);
}

// 2. language-configuration.json の検証と正規表現コンパイル
const langConfig = JSON.parse(
  fs.readFileSync(path.join(root, "language-configuration.json"), "utf8"));
assert.strictEqual(langConfig.comments.lineComment, "#");
assert.doesNotThrow(() => new RegExp(langConfig.indentationRules.increaseIndentPattern));
assert.doesNotThrow(() => new RegExp(langConfig.indentationRules.decreaseIndentPattern));
for (const rule of langConfig.onEnterRules || []) {
  assert.doesNotThrow(() => new RegExp(rule.beforeText));
  assert.doesNotThrow(() => new RegExp(rule.afterText));
}

// 3. TextMate 文法の検証・全キーワード網羅・正規表現コンパイル
const {
  formatText,
  definedNames,
  findDefinitions,
  stripStringsAndComment,
  parseDiagnostic,
  KEYWORDS,
  BUILTINS,
} = require("../extension.js");

const grammar = JSON.parse(
  fs.readFileSync(path.join(root, "syntaxes/aurorasauce.tmLanguage.json"), "utf8"));
assert.strictEqual(grammar.scopeName, "source.asl");

const allGrammarMatches = [];
for (const section of Object.values(grammar.repository)) {
  for (const rule of section.patterns || []) {
    if (rule.match) {
      assert.doesNotThrow(() => new RegExp(rule.match), `bad regex: ${rule.match}`);
      allGrammarMatches.push(rule.match);
    }
    if (rule.begin) assert.doesNotThrow(() => new RegExp(rule.begin));
    if (rule.end) assert.doesNotThrow(() => new RegExp(rule.end));
  }
}
const combinedGrammar = allGrammarMatches.join("\n");
assert.strictEqual(KEYWORDS.length, 16, "expected 16 ASL keywords");
for (const [word, doc] of KEYWORDS) {
  assert.ok(doc && doc.length > 0, `empty keyword doc: ${word}`);
  assert.ok(
    new RegExp(`\\b${word}\\b`).test(combinedGrammar),
    `keyword missing from grammar: ${word}`,
  );
}

// 4. 組み込みメタデータの検証
assert.ok(BUILTINS.length >= 100, "expected curated built-in catalog");
const builtinNames = new Set();
for (const [name, arity, doc] of BUILTINS) {
  assert.ok(!builtinNames.has(name), `duplicate builtin: ${name}`);
  builtinNames.add(name);
  assert.match(name, /^[a-z][a-z0-9_]*$/);
  assert.match(arity, /^(0|[1-9]\d*)(-([1-9]\d*)|\+)?$/);
  assert.ok(doc && doc.length > 0, `empty builtin doc: ${name}`);
}

// 5. スニペット検証（必須項目・prefix 重複なし）
const snippets = JSON.parse(
  fs.readFileSync(path.join(root, "snippets/aurorasauce.json"), "utf8"));
assert.ok(Object.keys(snippets).length >= 12);
const prefixes = new Set();
for (const [label, entry] of Object.entries(snippets)) {
  assert.ok(entry.prefix && !prefixes.has(entry.prefix), `bad/duplicate prefix: ${label}`);
  prefixes.add(entry.prefix);
  assert.ok(Array.isArray(entry.body) && entry.body.length > 0, `empty body: ${label}`);
  assert.ok(entry.description && entry.description.length > 0, `empty desc: ${label}`);
}

// 6. stripStringsAndComment のエッジケース
assert.strictEqual(stripStringsAndComment('say "a # b"; # { comment'), "say ; ");
assert.strictEqual(stripStringsAndComment('# "unclosed {'), "");
assert.strictEqual(stripStringsAndComment('say "x\\"y {";'), "say ;");
assert.strictEqual(
  stripStringsAndComment('add label = "recipe ghost"; # add ignored = 1', true).length,
  'add label = "recipe ghost"; '.length,
);

// 7. formatText のエッジケース（本体 asl format との整合）
assert.strictEqual(
  formatText("recipe greet {\nsay \"hi\"\n}\n"),
  "recipe greet {\n  say \"hi\"\n}\n",
);
assert.strictEqual(
  formatText("if x > 1 {\r\n\r\n\r\nsay \"{\"; # }\r\n} else {\r\nsay \"# {\";\r\n}\r\n\r\n"),
  "if x > 1 {\n\n  say \"{\"; # }\n} else {\n  say \"# {\";\n}\n",
);
assert.strictEqual(formatText("   \n\n  "), "");
assert.strictEqual(
  formatText("try {\nsay \"ok\";\n} rescue err {\nsay err;\n}"),
  "try {\n  say \"ok\";\n} rescue err {\n  say err;\n}\n",
);

const sampleFixture = fs.readFileSync(
  path.join(root, "test/fixtures/sample.asl"), "utf8");
assert.strictEqual(formatText(sampleFixture), sampleFixture, "fixture should be pre-formatted");

// 8. findDefinitions / definedNames（コメント・文字列の誤検出防止）
assert.deepStrictEqual(
  definedNames("add total = 0\nrecipe greet {\n}\n"),
  [{ name: "total", kind: "add" }, { name: "greet", kind: "recipe" }],
);
assert.deepStrictEqual(
  definedNames('# add fake = 1\nsay "recipe ghost";\nadd real = 2; # recipe nope\n'),
  [{ name: "real", kind: "add" }],
);
const fixtureDefs = findDefinitions(sampleFixture);
assert.deepStrictEqual(
  fixtureDefs.map((d) => `${d.kind}:${d.name}`),
  ["add:flour", "add:eggs", "add:label", "add:card", "recipe:pancake", "add:total"],
);
assert.strictEqual(fixtureDefs[4].line, 8);
assert.strictEqual(fixtureDefs[4].startCol, 7);
assert.strictEqual(fixtureDefs[4].endCol, 14);

// 9. parseDiagnostic
assert.deepStrictEqual(
  parseDiagnostic("❌ /tmp/a.asl: 構文エラー: line 4: expected ';'", 10),
  { line: 3, message: "expected ';'" },
);
assert.deepStrictEqual(
  parseDiagnostic("line 99: unexpected token", 5),
  { line: 4, message: "unexpected token" },
);
assert.strictEqual(parseDiagnostic("no line info", 5), null);

// 10. activate() のモック結合テスト（補完・ホバー・整形・シンボル・コマンド登録）
function runMockedActivateTest() {
  const registered = {
    completion: null,
    hover: null,
    format: null,
    symbol: null,
    commands: new Map(),
  };
  const fakeVscode = {
    languages: {
      createDiagnosticCollection: () => ({
        set() {},
        delete() {},
        dispose() {},
      }),
      registerCompletionItemProvider: (_sel, provider) => {
        registered.completion = provider;
        return { dispose() {} };
      },
      registerHoverProvider: (_sel, provider) => {
        registered.hover = provider;
        return { dispose() {} };
      },
      registerDocumentFormattingEditProvider: (_sel, provider) => {
        registered.format = provider;
        return { dispose() {} };
      },
      registerDocumentSymbolProvider: (_sel, provider) => {
        registered.symbol = provider;
        return { dispose() {} };
      },
    },
    workspace: {
      textDocuments: [],
      getConfiguration: () => ({
        get: (_k, def) => def,
      }),
      onDidOpenTextDocument: () => ({ dispose() {} }),
      onDidSaveTextDocument: () => ({ dispose() {} }),
      onDidChangeTextDocument: () => ({ dispose() {} }),
      onDidCloseTextDocument: () => ({ dispose() {} }),
      onDidChangeConfiguration: () => ({ dispose() {} }),
    },
    commands: {
      registerCommand: (id, fn) => {
        registered.commands.set(id, fn);
        return { dispose() {} };
      },
    },
    window: {
      activeTextEditor: null,
      showInformationMessage() {},
      showWarningMessage() {},
    },
    tasks: {
      executeTask: async () => {},
    },
    ProcessExecution: class { constructor(cmd, args) { this.cmd = cmd; this.args = args; } },
    Task: class { constructor(...args) { this.args = args; } },
    TaskScope: { Workspace: 1 },
    CompletionItem: class { constructor(label, kind) { this.label = label; this.kind = kind; } },
    CompletionItemKind: { Keyword: 14, Function: 3, Variable: 6 },
    SnippetString: class { constructor(value) { this.value = value; } },
    Hover: class { constructor(contents) { this.contents = contents; } },
    MarkdownString: class { constructor(value) { this.value = value; } },
    SymbolKind: { Function: 12, Variable: 13 },
    DocumentSymbol: class {
      constructor(name, detail, kind, range, selectionRange) {
        this.name = name;
        this.detail = detail;
        this.kind = kind;
        this.range = range;
        this.selectionRange = selectionRange;
      }
    },
    Range: class {
      constructor(sl, sc, el, ec) {
        this.sl = sl; this.sc = sc; this.el = el; this.ec = ec;
      }
    },
    TextEdit: { replace: (range, newText) => ({ range, newText }) },
    Diagnostic: class { constructor(range, message, severity) { this.range = range; this.message = message; this.severity = severity; } },
    DiagnosticSeverity: { Error: 0 },
  };

  const origLoad = Module._load;
  Module._load = function (request, parent, isMain) {
    if (request === "vscode") return fakeVscode;
    return origLoad.call(this, request, parent, isMain);
  };
  const extPath = require.resolve("../extension.js");
  delete require.cache[extPath];
  try {
    const ext = require("../extension.js");
    const context = { subscriptions: [] };
    ext.activate(context);

    assert.ok(registered.commands.has("aurorasauce.runFile"));
    const doc = {
      getText: () => "add eggs = 2;\nadd eggs = 3;\n# add ignored = 4\nsay today();\n",
      getWordRangeAtPosition: (pos) => pos,
    };
    const items = registered.completion.provideCompletionItems(doc);
    assert.strictEqual(items.filter((i) => i.label === "eggs").length, 1, "completions deduplicated");
    assert.ok(!items.some((i) => i.label === "ignored"), "comment var excluded");
    const todayItem = items.find((i) => i.label === "today");
    assert.strictEqual(todayItem.insertText.value, "today()", "0-arg builtin omits $1");
    const formatItem = items.find((i) => i.label === "format");
    assert.strictEqual(formatItem.insertText.value, "format($1)", "1+-arg builtin uses $1");

    const hoverBuiltin = registered.hover.provideHover(
      { ...doc, getText: (arg) => (arg ? "today" : doc.getText()) },
      { line: 3, character: 5 },
    );
    assert.ok(hoverBuiltin.contents.value.includes("今日の日付"));

    const symbols = registered.symbol.provideDocumentSymbols(doc);
    assert.strictEqual(symbols.length, 2);
    assert.strictEqual(symbols[0].selectionRange.sc, 4);
    assert.strictEqual(symbols[0].selectionRange.ec, 8);

    for (const sub of context.subscriptions) sub.dispose();
    ext.deactivate();
  } finally {
    Module._load = origLoad;
    delete require.cache[extPath];
  }
}

runMockedActivateTest();

console.log(`vscode extension tests passed (${BUILTINS.length} builtins, ${Object.keys(snippets).length} snippets)`);

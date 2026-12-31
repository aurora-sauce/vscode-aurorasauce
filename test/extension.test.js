// 📌 VS Code拡張の素性テスト
"use strict";

const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");

// 💡 JSONが読めて、参照先ファイルがそろっていること
const pkg = JSON.parse(
  fs.readFileSync(path.join(root, "package.json"), "utf8"));
assert.strictEqual(pkg.name, "aurorasauce");
assert.ok(pkg.contributes.languages[0].extensions.includes(".asl"));
for (const relative of [
  pkg.main,
  pkg.icon,
  pkg.contributes.languages[0].configuration,
  pkg.contributes.grammars[0].path,
  pkg.contributes.snippets[0].path,
  "README.md",
  "README.en.md",
  "CHANGELOG.md",
  "LICENSE",
]) {
  assert.ok(fs.existsSync(path.join(root, relative)), relative);
}

// 💡 文法とスニペットがJSONとして読めること
const grammar = JSON.parse(fs.readFileSync(
  path.join(root, "syntaxes/aurorasauce.tmLanguage.json"), "utf8"));
assert.strictEqual(grammar.scopeName, "source.asl");
const snippets = JSON.parse(fs.readFileSync(
  path.join(root, "snippets/aurorasauce.json"), "utf8"));
assert.ok(Object.keys(snippets).length >= 8);

// 💡 整形と定義名の抽出が期待どおり動くこと
const { formatText, definedNames } = require("../extension.js");
assert.strictEqual(
  formatText("recipe greet {\nsay \"hi\"\n}\n"),
  "recipe greet {\n  say \"hi\"\n}\n");
assert.deepStrictEqual(
  definedNames("add total = 0\nrecipe greet {\n}\n"),
  [{ name: "total", kind: "add" }, { name: "greet", kind: "recipe" }]);
assert.ok(pkg.contributes.configuration.properties[
  "aurorasauce.aslPath"]);

console.log("vscode extension tests passed");

// 📌 OS を問わず vsce で VSIX を生成する
"use strict";

const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
const distDir = path.join(root, "dist");
const outPath = path.join(distDir, `aurorasauce-vscode-${pkg.version}.vsix`);

fs.mkdirSync(distDir, { recursive: true });

const npx = process.platform === "win32" ? "npx.cmd" : "npx";
const result = spawnSync(
  npx,
  ["--yes", "@vscode/vsce@^4", "package", "--out", outPath],
  { cwd: root, stdio: "inherit" },
);

if (result.error) {
  console.error(result.error.message);
  process.exit(1);
}
if (result.status !== 0) {
  process.exit(result.status ?? 1);
}
console.log(`built ${path.relative(root, outPath)}`);

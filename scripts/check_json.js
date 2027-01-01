// 📌 リポジトリ内の JSON ファイルがすべて妥当か検証する
"use strict";

const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const skipDirs = new Set([".git", "dist", "node_modules", "__pycache__"]);

function collectJson(dir, results = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!skipDirs.has(entry.name)) {
        collectJson(path.join(dir, entry.name), results);
      }
      continue;
    }
    if (entry.name.endsWith(".json")) {
      results.push(path.join(dir, entry.name));
    }
  }
  return results;
}

const files = collectJson(root).sort();
let failed = false;

for (const file of files) {
  const rel = path.relative(root, file);
  try {
    JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (error) {
    console.error(`invalid json: ${rel}: ${error.message}`);
    failed = true;
  }
}

if (failed) process.exit(1);
console.log(`json ok (${files.length} files)`);

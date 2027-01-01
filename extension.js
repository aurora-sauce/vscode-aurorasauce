// 🍅 Aurora Sauce Language の VS Code 拡張（依存パッケージなし）
"use strict";

let vscode = null;
try { vscode = require("vscode"); } catch { /* 💡 テスト時は読み込めなくてよい */ }
const { execFile } = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");

// 📌 本体 aurorasauce v2.71.0 の予約語（src/asl/tokens.py・lexer.py と一致）
const KEYWORDS = [
  ["say", "式の値を表示します"],
  ["add", "変数を定義します"],
  ["if", "条件で分岐します"],
  ["else", "条件が成り立たないときの分岐です"],
  ["repeat", "回数を指定して繰り返します"],
  ["while", "条件が成り立つ間繰り返します"],
  ["recipe", "レシピ（関数）を定義します"],
  ["serve", "レシピから値を返します"],
  ["ask", "入力を文字列で受け取ります"],
  ["try", "エラーを rescue で受け止めます"],
  ["rescue", "try のエラーを受け止めます"],
  ["break", "繰り返しを抜けます"],
  ["continue", "繰り返しの次へ進みます"],
  ["import", "別の ASL ファイルを取り込みます"],
  ["true", "真を表します"],
  ["false", "偽を表します"],
];

// 💡 本体 aurorasauce v2.71.0 の主要組み込み（全 1,979 個から厳選した 128 個）
// 形式: [名前, 引数仕様, 日本語説明]。引数は本体 _evaluator_arity.py と照合済み
const BUILTINS = [
  // 文字列
  ["upper", "1", "文字列を大文字にします"],
  ["lower", "1", "文字列を小文字にします"],
  ["trim", "1", "前後の空白を取り除きます"],
  ["replace", "3", "文字列の一部を置換します"],
  ["split", "2", "区切り文字でリストへ分けます"],
  ["split_lines", "1", "行ごとのリストへ分けます"],
  ["split_words", "1", "単語ごとのリストへ分けます"],
  ["join", "2", "リストの要素を区切り文字でつなぎます"],
  ["contains", "2", "文字列またはリストに含まれるか判定します"],
  ["starts_with", "2", "指定の文字列で始まるか判定します"],
  ["ends_with", "2", "指定の文字列で終わるか判定します"],
  ["format", "1+", "文字列の {} へ値を埋め込みます"],
  ["pad_left", "2-3", "左側を埋めて幅をそろえます"],
  ["pad_right", "2-3", "右側を埋めて幅をそろえます"],
  ["pad_center", "2-3", "左右を埋めて中央寄せします"],
  ["repeat_text", "2", "文字列を指定回数くり返します"],
  ["reverse", "1", "文字列またはリストを逆順にします"],
  // リスト・辞書
  ["count", "1", "要素数または文字数を返します"],
  ["push", "2", "リストの末尾に値を追加します"],
  ["pop", "1", "リストの末尾を取り出して返します"],
  ["keys", "1", "辞書のキー一覧を返します"],
  ["values", "1", "辞書の値一覧を返します"],
  ["has", "2", "辞書にキーがあるか判定します"],
  ["remove", "2", "辞書またはリストから要素を取り除きます"],
  ["sort", "1-2", "リストを並び替えます（第2引数 \"desc\" で降順）"],
  ["sort_by", "2-3", "辞書のリストを指定キーで並び替えます"],
  ["unique", "1", "重複を除いたリストを返します"],
  ["union", "2", "2 つのリストの和集合を返します"],
  ["intersection", "2", "2 つのリストの積集合を返します"],
  ["difference", "2", "2 つのリストの差集合を返します"],
  ["symmetric_difference", "2", "2 つのリストの対称差を返します"],
  ["tally", "1", "値ごとの出現件数を辞書で返します"],
  ["group_by", "2", "指定キーの値ごとにまとめます"],
  ["count_by", "2", "指定キーの値ごとの件数を数えます"],
  ["index_of", "2", "要素が見つかった最初の位置を返します"],
  ["sum", "1", "数値リストの合計を返します"],
  ["average", "1", "数値リストの平均を返します"],
  ["median", "1", "数値リストの中央値を返します"],
  ["merge_dicts", "2", "2 つの辞書を統合した辞書を返します"],
  ["get_or", "3", "キーが無ければ既定値を返します"],
  ["pick", "2", "指定キーだけを残した辞書を返します"],
  ["omit", "2", "指定キーを除いた辞書を返します"],
  // 数値・数学
  ["abs", "1", "絶対値を返します"],
  ["min", "2", "2 つの値の小さい方を返します"],
  ["max", "2", "2 つの値の大きい方を返します"],
  ["round", "1", "数値を丸めます"],
  ["floor", "1", "小数点以下を切り捨てます"],
  ["ceil", "1", "小数点以下を切り上げます"],
  ["sqrt", "1", "平方根を返します"],
  ["sin", "1", "正弦（ラジアン）を返します"],
  ["cos", "1", "余弦（ラジアン）を返します"],
  ["tan", "1", "正接（ラジアン）を返します"],
  ["asin", "1", "逆正弦（ラジアン）を返します"],
  ["acos", "1", "逆余弦（ラジアン）を返します"],
  ["atan", "1", "逆正接（ラジアン）を返します"],
  ["atan2", "2", "座標 (y, x) の偏角を返します"],
  ["hypot", "2", "直角三角形の斜辺の長さを返します"],
  ["degrees", "1", "ラジアンを度に変換します"],
  ["radians", "1", "度をラジアンに変換します"],
  ["exp", "1", "自然指数関数 e^x を返します"],
  ["log", "1-2", "対数（第2引数で底を指定可）を返します"],
  ["log10", "1", "常用対数を返します"],
  ["pi", "0", "円周率 π を返します"],
  ["e", "0", "ネイピア数 e を返します"],
  ["clamp", "3", "値を最小〜最大の範囲に収めます"],
  // 乱数
  ["random", "2", "範囲内のランダムな整数を返します"],
  ["seed", "1", "乱数生成器のシードを設定します"],
  ["random_choice", "1", "リストからランダムに 1 件選びます"],
  ["random_sample", "2", "リストから重複なしでランダム抽出します"],
  ["random_shuffle", "1", "リストをランダムに並び替えます"],
  // 型・変換
  ["type_of", "1", "値の型名を文字列で返します"],
  ["text", "1", "値を文字列へ変換します"],
  ["number", "1", "値を数値へ変換します"],
  ["is_number", "1", "数値かどうか判定します"],
  ["is_text", "1", "文字列かどうか判定します"],
  ["is_boolean", "1", "真偽値かどうか判定します"],
  ["is_list", "1", "リストかどうか判定します"],
  ["is_dict", "1", "辞書かどうか判定します"],
  ["is_integer", "1", "整数かどうか判定します"],
  ["is_decimal", "1", "小数かどうか判定します"],
  // 日付・時刻
  ["today", "0", "今日の日付を返します"],
  ["now", "0", "現在の日時を返します"],
  ["date", "3", "年・月・日から日付を作ります"],
  ["datetime", "6", "年・月・日・時・分・秒から日時を作ります"],
  ["add_days", "2", "日付に日数を加減します"],
  ["add_hours", "2", "日時に時間を加減します"],
  ["add_minutes", "2", "日時に分を加減します"],
  ["add_seconds", "2", "日時に秒を加減します"],
  ["days_between", "2", "2 つの日付の日数差を返します"],
  ["seconds_between", "2", "2 つの日時の秒数差を返します"],
  ["format_date", "2", "日付・日時を書式化して文字列にします"],
  ["year", "1", "日付から年を取り出します"],
  ["month", "1", "日付から月を取り出します"],
  ["day", "1", "日付から日を取り出します"],
  ["weekday", "1", "日付の曜日名を返します"],
  ["is_weekend", "1", "土日かどうか判定します"],
  ["is_leap_year", "1", "うるう年かどうか判定します"],
  // 入出力・環境・ファイル・パス
  ["args", "0", "起動時のコマンドライン引数をリストで返します"],
  ["env", "1-2", "環境変数を文字列で読み取ります"],
  ["has_env", "1", "環境変数が設定されているか判定します"],
  ["wait", "1", "指定した秒数だけ待機します"],
  ["read_file", "1", "ファイル全文を文字列で読み込みます"],
  ["write_file", "2", "ファイルへ文字列を書き込みます"],
  ["append_file", "2", "ファイル末尾へ文字列を追記します"],
  ["file_exists", "1", "ファイルが存在するか判定します"],
  ["folder_exists", "1", "フォルダが存在するか判定します"],
  ["list_files", "0-1", "フォルダ内のファイル一覧を返します"],
  ["read_lines", "1", "ファイルを行のリストで読み込みます"],
  ["write_lines", "2", "行のリストをファイルへ書き込みます"],
  ["join_path", "2+", "パス要素をつなぎます"],
  ["path_name", "1", "パスからファイル名を取り出します"],
  ["path_folder", "1", "パスから親フォルダを取り出します"],
  ["path_extension", "1", "パスから拡張子を取り出します"],
  ["path_stem", "1", "パスから拡張子を除いた名前を返します"],
  // データ形式・正規表現・ハッシュ・符号化
  ["parse_json", "1", "JSON 文字列を値へ変換します"],
  ["to_json", "1", "値を JSON 文字列へ変換します"],
  ["to_json_pretty", "1-2", "値を整形済み JSON 文字列へ変換します"],
  ["parse_csv", "1-2", "CSV 文字列を行のリストへ変換します"],
  ["to_csv", "1-2", "行のリストを CSV 文字列へ変換します"],
  ["pattern_matches", "2-3", "正規表現に一致するか判定します"],
  ["pattern_full_matches", "2-3", "正規表現に全体一致するか判定します"],
  ["pattern_find", "2-3", "正規表現に一致した最初の文字列を返します"],
  ["pattern_find_all", "2-3", "正規表現に一致した全文字列をリストで返します"],
  ["pattern_replace", "3-4", "正規表現に一致した部分を置換します"],
  ["pattern_split", "2-3", "正規表現で文字列を分割します"],
  ["hash_sha256", "1", "文字列の SHA-256 ハッシュを返します"],
  ["encode_base64", "1", "文字列を Base64 符号化します"],
  ["decode_base64", "1", "Base64 文字列を復号します"],
];

const BUILTIN_MAP = new Map(
  BUILTINS.map(([name, arity, doc]) => [name, { name, arity, doc }]),
);

// ✂️ 文字列リテラルの中身（同幅空白へ置換）と # コメントを剥がす（asl format と一致）
function stripStringsAndComment(text, maskStrings = false) {
  let result = "";
  let inString = false;
  let escaped = false;
  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (char === "\\") {
        escaped = true;
      } else if (char === "\"") {
        inString = false;
      }
      if (maskStrings) result += " ";
      continue;
    }
    if (char === "\"") {
      inString = true;
      if (maskStrings) result += " ";
    } else if (char === "#") {
      break;
    } else {
      result += char;
    }
  }
  return result;
}

// 📌 コメントと文字列を無視して、宣言（recipe / add）の位置と種別を集める
function findDefinitions(text) {
  const definitions = [];
  const lines = text.split(/\r\n|\r|\n/);
  const pattern = /\b(recipe|add)\s+([A-Za-z_]\w*)/g;
  lines.forEach((rawLine, line) => {
    const masked = stripStringsAndComment(rawLine, true);
    pattern.lastIndex = 0;
    let match;
    while ((match = pattern.exec(masked)) !== null) {
      const name = match[2];
      const offsetInMatch = match[0].lastIndexOf(name);
      const startCol = match.index + offsetInMatch;
      definitions.push({
        name,
        kind: match[1],
        line,
        startCol,
        endCol: startCol + name.length,
        lineLength: rawLine.length,
      });
    }
  });
  return definitions;
}

// 📌 後方互換用: 定義済みの名前と種別だけ返す
function definedNames(text) {
  return findDefinitions(text).map(({ name, kind }) => ({ name, kind }));
}

// 🎨 波括弧の深さで字下げする（本体 asl format と同じ規則）
function formatText(text) {
  const lines = [];
  let depth = 0;
  for (const raw of text.split(/\r\n|\r|\n/)) {
    const trimmed = raw.trim();
    if (!trimmed) {
      if (lines.length && lines[lines.length - 1] !== "") lines.push("");
      continue;
    }
    const level = trimmed.startsWith("}") ? depth - 1 : depth;
    lines.push("  ".repeat(Math.max(level, 0)) + trimmed);
    const code = stripStringsAndComment(trimmed, false);
    const opens = (code.match(/\{/g) || []).length;
    const closes = (code.match(/\}/g) || []).length;
    depth = Math.max(depth + opens - closes, 0);
  }
  while (lines.length && lines[lines.length - 1] === "") lines.pop();
  return lines.join("\n") + (lines.length ? "\n" : "");
}

// 🔍 asl check の標準エラーから行番号と本文を取り出す
function parseDiagnostic(stderr, lineCount = 1) {
  const found = /line (\d+):\s*(.*)/.exec(stderr || "");
  if (!found) return null;
  const maxLine = Math.max(lineCount - 1, 0);
  const line = Math.min(Math.max(Number(found[1]) - 1, 0), maxLine);
  return { line, message: found[2].trim() };
}

function activate(context) {
  const selector = { language: "aurorasauce" };
  const diagnostics = vscode.languages.createDiagnosticCollection("asl");
  context.subscriptions.push(diagnostics);

  // 🔍 ドキュメントごとのタイマーと一時ファイルで競合を防ぐ
  const timers = new Map();
  let checkSeq = 0;

  const isDiagnosticsEnabled = () => vscode.workspace
    .getConfiguration("aurorasauce").get("enableDiagnostics", true);

  const getAslPath = () => vscode.workspace
    .getConfiguration("aurorasauce").get("aslPath", "asl");

  const check = (document) => {
    if (document.languageId !== "aurorasauce") return;
    if (!isDiagnosticsEnabled()) {
      diagnostics.delete(document.uri);
      return;
    }
    const aslPath = getAslPath();
    const version = document.version;
    const uriKey = document.uri.toString();
    const temp = path.join(
      os.tmpdir(), `asl-check-${process.pid}-${++checkSeq}.asl`);
    fs.writeFile(temp, document.getText(), "utf8", (writeErr) => {
      if (writeErr) {
        fs.unlink(temp, () => {});
        return;
      }
      execFile(
        aslPath,
        ["check", temp],
        { timeout: 5000, encoding: "utf8" },
        (error, _stdout, stderr) => {
          fs.unlink(temp, () => {});
          // 💡 実行中に編集が進んだ場合は古い結果を捨てる
          const current = vscode.workspace.textDocuments
            .find((doc) => doc.uri.toString() === uriKey);
          if (!current || current.version !== version) return;
          if (!error) {
            diagnostics.set(document.uri, []);
            return;
          }
          const parsed = parseDiagnostic(stderr, current.lineCount);
          if (!parsed) {
            diagnostics.set(document.uri, []);
            return;
          }
          const lineText = current.lineAt(parsed.line);
          const range = lineText.isEmptyOrWhitespace
            ? new vscode.Range(parsed.line, 0, parsed.line, 1)
            : new vscode.Range(
              parsed.line,
              lineText.firstNonWhitespaceCharacterIndex,
              parsed.line,
              lineText.text.length);
          diagnostics.set(document.uri, [
            new vscode.Diagnostic(
              range, parsed.message, vscode.DiagnosticSeverity.Error),
          ]);
        },
      );
    });
  };

  const schedule = (document) => {
    if (document.languageId !== "aurorasauce") return;
    const key = document.uri.toString();
    const existing = timers.get(key);
    if (existing) clearTimeout(existing);
    timers.set(key, setTimeout(() => {
      timers.delete(key);
      check(document);
    }, 400));
  };

  const clearTimers = () => {
    for (const handle of timers.values()) clearTimeout(handle);
    timers.clear();
  };

  context.subscriptions.push(
    { dispose: clearTimers },
    vscode.workspace.onDidOpenTextDocument(check),
    vscode.workspace.onDidSaveTextDocument(check),
    vscode.workspace.onDidChangeTextDocument(
      (event) => schedule(event.document)),
    vscode.workspace.onDidCloseTextDocument((document) => {
      const key = document.uri.toString();
      const existing = timers.get(key);
      if (existing) {
        clearTimeout(existing);
        timers.delete(key);
      }
      diagnostics.delete(document.uri);
    }),
    vscode.workspace.onDidChangeConfiguration((event) => {
      if (
        event.affectsConfiguration("aurorasauce.enableDiagnostics") ||
        event.affectsConfiguration("aurorasauce.aslPath")
      ) {
        vscode.workspace.textDocuments.forEach(check);
      }
    }),
  );
  vscode.workspace.textDocuments.forEach(check);

  // ▶️ 現在の .asl ファイルをシェル解釈なしで安全に実行する
  context.subscriptions.push(
    vscode.commands.registerCommand("aurorasauce.runFile", async () => {
      const editor = vscode.window.activeTextEditor;
      if (!editor || editor.document.languageId !== "aurorasauce") {
        vscode.window.showInformationMessage(
          "実行する .asl ファイルを開いてください。");
        return;
      }
      const { document } = editor;
      if (document.isUntitled) {
        vscode.window.showWarningMessage(
          "実行する前にファイルを保存してください。");
        return;
      }
      if (document.isDirty) await document.save();
      const aslPath = getAslPath();
      const execution = new vscode.ProcessExecution(
        aslPath, ["run", document.fileName]);
      const task = new vscode.Task(
        { type: "aurorasauce", task: "run" },
        vscode.TaskScope.Workspace,
        `Run ${path.basename(document.fileName)}`,
        "aurorasauce",
        execution,
      );
      await vscode.tasks.executeTask(task);
    }),
  );

  // 💡 補完：キーワード・定義済み名前・主要組み込み（128 個）
  context.subscriptions.push(
    vscode.languages.registerCompletionItemProvider(selector, {
      provideCompletionItems(document) {
        const items = KEYWORDS.map(([word, doc]) => {
          const item = new vscode.CompletionItem(
            word, vscode.CompletionItemKind.Keyword);
          item.detail = doc;
          return item;
        });
        const seen = new Set(KEYWORDS.map(([word]) => word));
        for (const { name, kind } of findDefinitions(document.getText())) {
          if (seen.has(name)) continue;
          seen.add(name);
          const item = new vscode.CompletionItem(
            name,
            kind === "recipe"
              ? vscode.CompletionItemKind.Function
              : vscode.CompletionItemKind.Variable);
          item.detail = kind === "recipe" ? "レシピ" : "変数";
          items.push(item);
        }
        for (const [name, arity, doc] of BUILTINS) {
          if (seen.has(name)) continue;
          const item = new vscode.CompletionItem(
            name, vscode.CompletionItemKind.Function);
          item.detail = `組み込み（引数: ${arity}）`;
          item.documentation = doc;
          item.insertText = arity === "0"
            ? new vscode.SnippetString(`${name}()`)
            : new vscode.SnippetString(`${name}($1)`);
          items.push(item);
        }
        return items;
      },
    }),
  );

  // 💡 ホバー：キーワード・定義済み名前・主要組み込みの説明
  context.subscriptions.push(
    vscode.languages.registerHoverProvider(selector, {
      provideHover(document, position) {
        const range = document.getWordRangeAtPosition(position);
        if (!range) return null;
        const word = document.getText(range);
        const keyword = KEYWORDS.find(([name]) => name === word);
        if (keyword) {
          return new vscode.Hover(
            new vscode.MarkdownString(`**${word}** — ${keyword[1]}`));
        }
        const defined = findDefinitions(document.getText())
          .find((entry) => entry.name === word);
        if (defined) {
          return new vscode.Hover(new vscode.MarkdownString(
            `**${word}** — ${defined.kind === "recipe" ? "レシピ" : "変数"}`));
        }
        const builtin = BUILTIN_MAP.get(word);
        if (builtin) {
          return new vscode.Hover(new vscode.MarkdownString(
            `**${word}** — ${builtin.doc}（組み込み / 引数: ${builtin.arity}）`));
        }
        return null;
      },
    }),
  );

  // 🎨 整形とドキュメントシンボル
  context.subscriptions.push(
    vscode.languages.registerDocumentFormattingEditProvider(selector, {
      provideDocumentFormattingEdits(document) {
        const text = document.getText();
        const formatted = formatText(text);
        if (formatted === text) return [];
        const whole = new vscode.Range(
          document.positionAt(0),
          document.positionAt(text.length));
        return [vscode.TextEdit.replace(whole, formatted)];
      },
    }),
    vscode.languages.registerDocumentSymbolProvider(selector, {
      provideDocumentSymbols(document) {
        return findDefinitions(document.getText()).map((entry) => {
          const fullRange = new vscode.Range(
            entry.line, 0, entry.line, entry.lineLength);
          const selectionRange = new vscode.Range(
            entry.line, entry.startCol, entry.line, entry.endCol);
          return new vscode.DocumentSymbol(
            entry.name,
            entry.kind === "recipe" ? "レシピ" : "変数",
            entry.kind === "recipe"
              ? vscode.SymbolKind.Function
              : vscode.SymbolKind.Variable,
            fullRange,
            selectionRange,
          );
        });
      },
    }),
  );
}

function deactivate() {}

module.exports = {
  activate,
  deactivate,
  formatText,
  definedNames,
  findDefinitions,
  stripStringsAndComment,
  parseDiagnostic,
  KEYWORDS,
  BUILTINS,
};

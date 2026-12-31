import "./style.css";
import * as monaco from "monaco-editor";
import editorWorker from "monaco-editor/esm/vs/editor/editor.worker?worker";
import { EXAMPLES } from "./examples";
import { analyzeSource, BUILTINS, type LimeDiagnostic } from "./ide/language";
import { KEYWORDS } from "./lexer/token";
import { createWorkspaceFile, normalizeFileName, restoreWorkspace, serializeWorkspace, type WorkspaceFile } from "./ide/workspace";
import { filterCommands } from "./ide/commands";
import { registerProviders } from "./ide/providers";
import { setupDebugger } from "./ide/debugger-ui";
import { findOccurrences, replaceOccurrences } from "./ide/search";

(self as unknown as { MonacoEnvironment: { getWorker: () => Worker } }).MonacoEnvironment = { getWorker: () => new editorWorker() };
const KEY = "lime:ide:workspace:v1";
const starter: WorkspaceFile[] = [
  { name: "main.lime", content: EXAMPLES["Hello, Lime"], saved: true },
  { name: "fibonacci.lime", content: EXAMPLES.Fibonacci, saved: true },
  { name: "lists.lime", content: EXAMPLES.Lists, saved: true }
];
const $ = <T extends HTMLElement>(selector: string) => document.querySelector<T>(selector)!;
const tabs = $("#tabs"), tree = $("#file-tree"), output = $("#output");
let files = restoreWorkspace(localStorage.getItem(KEY), starter);
let active = files[0].name, worker: Worker | null = null, running = false, bottom = true;
let diagnostics: LimeDiagnostic[] = [];
let commandIndex = 0;
let switchingModel = false;
const current = () => files.find(file => file.name === active)!;
const persist = () => { try { localStorage.setItem(KEY, serializeWorkspace(files)); } catch { status("Could not save workspace storage", true); } };
function status(message: string, error = false) {
  $("#status-left").textContent = (error ? "● " : "● ") + message;
  $("#status-left").classList.toggle("error", error);
}
monaco.languages.register({ id: "lime" });
monaco.languages.setMonarchTokensProvider("lime", {
  defaultToken: "", tokenPostfix: ".lime",
  keywords: [...KEYWORDS],
  builtins: [...BUILTINS],
  tokenizer: {
    root: [
      [/#[^\n]*/, "comment"], [/\/\*/, "comment", "@comment"],
      [/"([^"\\]|\\.)*$/, "string.invalid"], [/"([^"\\]|\\.)*"/, "string"],
      [/'([^'\\]|\\.)*$/, "string.invalid"], [/'([^'\\]|\\.)*'/, "string"],
      [/\b\d+(?:_\d+)*(?:\.\d+)?\b/, "number"],
      [/[a-zA-Z_][\w]*/, { cases: { "@keywords": "keyword", "@builtins": "type.identifier", "@default": "identifier" } }],
      [/[{}()[\]]/, "@brackets"], [/[=><!~?:&|+*/%-]+/, "operator"],
      [/[;,\.]/, "delimiter"]
    ],
    comment: [[/[^*/]+/, "comment"], [/\*\//, "comment", "@pop"], [/[*/]/, "comment"]]
  }
});
monaco.editor.defineTheme("lime-darcula", {
  base: "vs-dark", inherit: true, rules: [
    { token: "keyword", foreground: "C586C0" },
    { token: "type.identifier", foreground: "DCDCAA" },
    { token: "string", foreground: "CE9178" },
    { token: "number", foreground: "B5CEA8" },
    { token: "comment", foreground: "6A9955", fontStyle: "italic" }
  ],
  colors: {
    "editor.background": "#1E1F22", "editor.foreground": "#BCBEC4",
    "editorLineNumber.foreground": "#606366", "editorLineNumber.activeForeground": "#AEB4BE",
    "editorCursor.foreground": "#A9D36E", "editor.selectionBackground": "#36588080",
    "editor.lineHighlightBackground": "#2B2D30", "editorIndentGuide.background1": "#383A3E",
    "editorIndentGuide.activeBackground1": "#62666D", "editorWidget.background": "#2B2D30",
    "editorWidget.border": "#45484D", "editorSuggestWidget.background": "#2B2D30",
    "editorSuggestWidget.selectedBackground": "#365880", "focusBorder": "#7FA34B"
  }
});
const codeEditor = monaco.editor.create($("#editor"), {
  value: current().content, language: "lime", theme: "lime-darcula",
  automaticLayout: true, minimap: { enabled: true, scale: 1 },
  fontFamily: "'JetBrains Mono', 'Cascadia Code', monospace", fontSize: 13,
  lineHeight: 22, tabSize: 2, insertSpaces: true, smoothScrolling: true,
  cursorBlinking: "smooth", cursorSmoothCaretAnimation: "on",
  renderLineHighlight: "all", roundedSelection: false,
  scrollBeyondLastLine: false, padding: { top: 12, bottom: 18 },
  guides: { indentation: true, bracketPairs: true },
  bracketPairColorization: { enabled: true },
  folding: true, foldingHighlight: true, glyphMargin: true,
  suggest: { preview: true, showIcons: true }, wordWrap: "off",
  stickyScroll: { enabled: true }
});
registerProviders();
const debug = setupDebugger(codeEditor, () => active);
monaco.languages.registerCompletionItemProvider("lime", {
  triggerCharacters: [".", " "],
  provideCompletionItems(model, position) {
    const word = model.getWordUntilPosition(position);
    const range = new monaco.Range(position.lineNumber, word.startColumn, position.lineNumber, word.endColumn);

    const entries: monaco.languages.CompletionItem[] = [...KEYWORDS].map(label => ({
      label,
      kind: monaco.languages.CompletionItemKind.Keyword,
      insertText: label,
      range
    }));

    const functions: monaco.languages.CompletionItem[] = [...BUILTINS].map(label => ({
      label,
      kind: monaco.languages.CompletionItemKind.Function,
      insertText: label,
      range
    }));

    const snippets: monaco.languages.CompletionItem[] = [
      { label: "function", insertText: "fn ${1:name}(${2:args}) {\n  ${0}\n}", detail: "Function declaration" },
      { label: "if", insertText: "if (${1:condition}) {\n  ${0}\n}", detail: "If statement" },
      { label: "while", insertText: "while (${1:condition}) {\n  ${0}\n}", detail: "While loop" },
      { label: "for", insertText: "for ${1:item} in ${2:items} {\n  ${0}\n}", detail: "For loop" },
      { label: "print", insertText: "print(${1:value})", detail: "Print a value" }
    ].map(item => ({
      ...item,
      kind: monaco.languages.CompletionItemKind.Snippet,
      range,
      insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet
    }));

    return { suggestions: [...entries, ...functions, ...snippets] };
  }
});

function validate() {
  diagnostics = analyzeSource(codeEditor.getValue());
  $("#problem-count").textContent = String(diagnostics.length);
  const model = codeEditor.getModel();
  if (!model) return;
  monaco.editor.setModelMarkers(model, "lime", diagnostics.map(issue => ({
    severity: issue.message.toLowerCase().includes("warning") ? monaco.MarkerSeverity.Warning : monaco.MarkerSeverity.Error,
    message: issue.message, startLineNumber: issue.line, endLineNumber: issue.line,
    startColumn: issue.column, endColumn: issue.column + 1
  })));
  const list = $("#problems-list"); list.replaceChildren();
  if (!diagnostics.length) { list.textContent = "No problems detected."; return; }
  for (const issue of diagnostics) {
    const item = document.createElement("button"); item.className = "problem-item";
    item.textContent = `${issue.message} · ${active}:${issue.line}:${issue.column}`;
    item.onclick = () => { codeEditor.revealLineInCenter(issue.line); codeEditor.setPosition({ lineNumber: issue.line, column: issue.column }); codeEditor.focus(); };
    list.append(item);
  }
}
function cursor() {
  const pos = codeEditor.getPosition() ?? { lineNumber: 1, column: 1 };
  $("#status-right").textContent = `Ln ${pos.lineNumber}, Col ${pos.column}　 UTF-8　 Spaces: 2　 Lime`;
}
function render() {
  tabs.replaceChildren();
  for (const file of files) {
    const wrap = document.createElement("div"); wrap.className = "tab" + (file.name === active ? " active" : "");
    const button = document.createElement("button"); button.className = "tab-name";
    button.textContent = "◈ " + file.name + (file.saved ? "" : " •"); button.onclick = () => switchTo(file.name);
    const closeButton = document.createElement("button"); closeButton.textContent = "×"; closeButton.title = "Close editor";
    closeButton.onclick = () => close(file.name); wrap.append(button, closeButton); tabs.append(wrap);
  }
  tree.replaceChildren();
  const folder = document.createElement("div"); folder.className = "project-root"; folder.textContent = "▾  lime";
  tree.append(folder);
  for (const file of files) {
    const button = document.createElement("button"); button.className = "tree-file" + (file.name === active ? " selected" : "");
    button.innerHTML = '<span class="file-glyph">L</span><span></span>';
    button.lastElementChild!.textContent = file.name; button.onclick = () => switchTo(file.name); tree.append(button);
  }
  $("#breadcrumb-file").textContent = active;
  $("#workspace-label").textContent = "lime";
}
function switchTo(name: string) {
  stop(); active = name; switchingModel = true;
  codeEditor.setValue(current().content);
  const model = codeEditor.getModel();
  if (model) monaco.editor.setModelLanguage(model, "lime");
  switchingModel = false;
  debug.fileChanged(); validate(); render(); cursor(); codeEditor.focus();
}
function save() { current().content = codeEditor.getValue(); current().saved = true; persist(); render(); status("Saved " + active); }
function newFile() {
  const requested = prompt("New Lime file name", "untitled.lime"); if (!requested) return;
  try { const file = createWorkspaceFile(files, requested); files.push(file); switchTo(file.name); }
  catch (error) { alert(error instanceof Error ? error.message : String(error)); }
}
function close(name: string) {
  const file = files.find(item => item.name === name); if (!file) return;
  if (!file.saved && !confirm("Discard unsaved changes in " + name + "?")) return;
  files = files.filter(item => item.name !== name);
  if (!files.length) files.push({ name: "main.lime", content: "", saved: true });
  if (active === name) active = files[Math.max(0, files.length - 1)].name;
  switchTo(active); persist();
}
function finish() { worker?.terminate(); worker = null; running = false; $("#run").removeAttribute("disabled"); $("#stop").setAttribute("disabled", ""); }
function stop() { if (!running) return; finish(); output.textContent += "\n[Execution stopped]\n"; status("Execution stopped"); }
function run() {
  stop(); current().content = codeEditor.getValue(); persist(); output.textContent = "";
  status("Running " + active); running = true; $("#run").setAttribute("disabled", ""); $("#stop").removeAttribute("disabled");
  const started = performance.now(); worker = new Worker(new URL("./ide/runner.worker.ts", import.meta.url), { type: "module" });
  worker.onmessage = (event: MessageEvent<{ type: string; lines: string[]; error?: string; line?: number }>) => {
    const result = event.data; if (result.lines.length) output.textContent = result.lines.join("\n") + "\n";
    if (result.type === "error") { output.textContent += (result.error || "Execution error") + "\n"; status("Execution failed", true); }
    else status("Finished in " + (performance.now() - started).toFixed(1) + " ms");
    finish(); validate();
  };
  worker.onerror = event => { output.textContent += event.message; status("Worker error", true); finish(); };
  worker.postMessage({ code: codeEditor.getValue() });
}
function loadExample(name: string) {
  if (!name) return;
  const filename = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + ".lime";
  const found = files.find(file => file.name === filename);
  if (found) switchTo(filename); else { files.push({ name: filename, content: EXAMPLES[name], saved: true }); switchTo(filename); persist(); }
}
function openFile(file: File) {
  const reader = new FileReader();
  reader.onload = () => {
    let name: string;
    try { name = normalizeFileName(file.name.replace(/\.(?:lime|txt)$/i, "")); }
    catch (error) { alert(error instanceof Error ? error.message : String(error)); return; }
    const content = String(reader.result || ""), old = files.find(item => item.name.toLowerCase() === name.toLowerCase());
    if (old) { old.content = content; old.saved = true; name = old.name; } else files.push({ name, content, saved: true });
    switchTo(name); persist();
  };
  reader.readAsText(file);
}
function goToLine() {
  const requested = Number(prompt("Go to line", String(codeEditor.getPosition()?.lineNumber ?? 1)));
  if (Number.isInteger(requested) && requested > 0) { codeEditor.revealLineInCenter(requested); codeEditor.setPosition({ lineNumber: requested, column: 1 }); codeEditor.focus(); }
}
function runCommand(id: string) {
  closeCommandPalette();
  switch (id) {
    case "new-file": newFile(); break; case "open-file": ($("#file-picker") as HTMLInputElement).click(); break;
    case "save-file": save(); break; case "close-file": close(active); break; case "run": run(); break;
    case "debug": debug.start(); break; case "stop": stop(); debug.stop(); break; case "clear-output": output.textContent = ""; break;
    case "toggle-explorer": $("#sidebar").classList.toggle("collapsed"); break;
    case "focus-search": document.querySelector<HTMLButtonElement>('.activitybar [data-view="search"]')?.click(); $("#search-input").focus(); break;
    case "go-to-line": goToLine(); break;
  }
}
function renderCommands() {
  const input = $("#command-input") as HTMLInputElement, results = $("#command-results"); results.replaceChildren(); commandIndex = 0;
  const commands = filterCommands(input.value);
  if (!commands.length) { const empty = document.createElement("div"); empty.className = "command-empty"; empty.textContent = "No matching commands"; results.append(empty); return; }
  for (const command of commands) {
    const button = document.createElement("button"); button.className = "command-option"; button.setAttribute("aria-selected", String(commandIndex === 0));
    const group = document.createElement("span"); group.className = "command-group"; group.textContent = command.group;
    const label = document.createElement("span"); label.textContent = command.label;
    const shortcut = document.createElement("span"); shortcut.className = "command-shortcut"; shortcut.textContent = command.shortcut ?? "";
    button.append(group, label, shortcut); button.onclick = () => runCommand(command.id); results.append(button);
  }
}
function openCommandPalette() { const palette = $("#command-palette") as HTMLElement, input = $("#command-input") as HTMLInputElement; input.value = ""; renderCommands(); palette.hidden = false; input.focus(); }
function closeCommandPalette() { ($("#command-palette") as HTMLElement).hidden = true; codeEditor.focus(); }
function moveCommand(delta: number) {
  const buttons = $("#command-results").querySelectorAll<HTMLButtonElement>(".command-option"); if (!buttons.length) return;
  commandIndex = (commandIndex + delta + buttons.length) % buttons.length;
  buttons.forEach((button, index) => button.setAttribute("aria-selected", String(index === commandIndex)));
  buttons[commandIndex].scrollIntoView({ block: "nearest" });
  buttons[commandIndex].focus();
}

function installArrowNavigation(
  containerSelector: string,
  itemSelector: string,
  orientation: "horizontal" | "vertical"
) {
  const container = document.querySelector<HTMLElement>(containerSelector);
  if (!container) return;

  const getItems = () =>
    [...container.querySelectorAll<HTMLElement>(itemSelector)]
      .filter(item => !item.hasAttribute("disabled") && !item.hidden);

  const syncTabStops = (active: HTMLElement) => {
    for (const item of getItems()) {
      item.tabIndex = item === active ? 0 : -1;
    }
  };

  container.addEventListener("focusin", event => {
    const target = event.target;
    if (target instanceof HTMLElement && target.matches(itemSelector)) {
      syncTabStops(target);
    }
  });

  container.addEventListener("keydown", event => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;

    const items = getItems();
    const index = items.indexOf(target);
    if (index < 0 || !items.length) return;

    let next = index;

    if (event.key === "Home") next = 0;
    else if (event.key === "End") next = items.length - 1;
    else if (orientation === "horizontal" && event.key === "ArrowRight")
      next = (index + 1) % items.length;
    else if (orientation === "horizontal" && event.key === "ArrowLeft")
      next = (index - 1 + items.length) % items.length;
    else if (orientation === "vertical" && event.key === "ArrowDown")
      next = (index + 1) % items.length;
    else if (orientation === "vertical" && event.key === "ArrowUp")
      next = (index - 1 + items.length) % items.length;
    else return;

    event.preventDefault();
    syncTabStops(items[next]);
    items[next].focus();
  });

  getItems().forEach((item, index) => {
    item.tabIndex = index === 0 ? 0 : -1;
  });
}

function renderSearchResults() {
  const query = ($("#search-input") as HTMLInputElement).value, box = $("#search-results"), count = $("#search-count");
  box.replaceChildren(); if (!query) { count.textContent = ""; return; }
  let total = 0;
  for (const file of files) for (const match of findOccurrences(file.content, query)) {
    total++; const lineText = file.content.split("\n")[match.line - 1] ?? "";
    const button = document.createElement("button"); button.className = "search-result";
    button.textContent = file.name + " · " + match.line + ":" + match.column + ": " + lineText.trim();
    button.onclick = () => { switchTo(file.name); codeEditor.setPosition({ lineNumber: match.line, column: match.column }); codeEditor.revealLineInCenter(match.line); codeEditor.focus(); };
    box.append(button);
  }
  count.textContent = total + " matches across open files";
}
function replaceAllInWorkspace() {
  const query = ($("#search-input") as HTMLInputElement).value, replacement = ($("#replace-input") as HTMLInputElement).value;
  if (!query) return;
  const total = files.reduce((count, file) => count + findOccurrences(file.content, query).length, 0);
  if (!total) { renderSearchResults(); return; }
  if (!confirm("Replace " + total + " matches across all open files?")) return;
  for (const file of files) { const result = replaceOccurrences(file.content, query, replacement); if (result.count) { file.content = result.content; file.saved = false; } }
  persist(); switchTo(active); render(); status("Replaced " + total + " occurrences"); renderSearchResults();
}

type LimeMenuItem = {
  label: string;
  action: () => void;
};

let activeLimeMenu: HTMLElement | null = null;

function closeLimeMenu() {
  activeLimeMenu?.remove();
  activeLimeMenu = null;
}

function openLimeMenu(anchor: HTMLElement, items: LimeMenuItem[]) {
  closeLimeMenu();

  const menu = document.createElement("div");
  menu.className = "lime-dropdown";
  menu.setAttribute("role", "menu");

  for (const item of items) {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("role", "menuitem");
    button.textContent = item.label;
    button.onclick = () => {
      closeLimeMenu();
      item.action();
    };
    menu.append(button);
  }

  document.body.append(menu);
  activeLimeMenu = menu;

  const rect = anchor.getBoundingClientRect();
  const width = 190;
  menu.style.left = `${Math.max(8, Math.min(rect.right - width, innerWidth - width - 8))}px`;
  menu.style.top = `${Math.min(rect.bottom + 5, innerHeight - menu.offsetHeight - 8)}px`;

  menu.querySelector<HTMLButtonElement>("button")?.focus();

  menu.addEventListener("keydown", event => {
    const buttons = [...menu.querySelectorAll<HTMLButtonElement>("button")];
    const index = buttons.indexOf(document.activeElement as HTMLButtonElement);

    if (event.key === "Escape") {
      event.preventDefault();
      closeLimeMenu();
      anchor.focus();
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const delta = event.key === "ArrowDown" ? 1 : -1;
      buttons[(index + delta + buttons.length) % buttons.length]?.focus();
    } else if (event.key === "Home") {
      event.preventDefault();
      buttons[0]?.focus();
    } else if (event.key === "End") {
      event.preventDefault();
      buttons.at(-1)?.focus();
    }
  });
}

document.addEventListener("pointerdown", event => {
  if (activeLimeMenu &&
      !activeLimeMenu.contains(event.target as Node) &&
      !activeLimeMenu.contains(event.target as Node)) {
    closeLimeMenu();
  }
});

function bindLimeMenus() {
  $("#run-config-button").onclick = () => openLimeMenu(
    $("#run-config-button"),
    files.map(file => ({
      label: (file.name === active ? "✓  " : "    ") + file.name,
      action: () => switchTo(file.name)
    }))
  );

  $("#project-menu-button").onclick = () => openLimeMenu(
    $("#project-menu-button"),
    [
      { label: "New Lime file", action: newFile },
      { label: "Open file…", action: () => ($("#file-picker") as HTMLInputElement).click() },
      { label: "Save current file", action: save },
      { label: "Hide project panel", action: () => $("#sidebar").classList.add("collapsed") }
    ]
  );

  $("#window-menu-button").onclick = () => openLimeMenu(
    $("#window-menu-button"),
    [
      { label: "New file", action: newFile },
      { label: "Open file…", action: () => ($("#file-picker") as HTMLInputElement).click() },
      { label: "Save current file", action: save },
      { label: "Toggle project panel", action: () => $("#sidebar").classList.toggle("collapsed") },
      { label: "Hide bottom panel", action: () => { bottom = false; $("#bottom-panel").classList.add("hidden"); } }
    ]
  );

  $("#editor-menu-button").onclick = () => openLimeMenu(
    $("#editor-menu-button"),
    [
      { label: "Save file", action: save },
      { label: "Close current file", action: () => close(active) },
      { label: "Close other files", action: () => {
        for (const file of [...files]) {
          if (file.name !== active) close(file.name);
        }
      }},
      { label: "New file", action: newFile }
    ]
  );
}

for (const name of Object.keys(EXAMPLES)) { const option = document.createElement("option"); option.value = name; option.textContent = name; $("#examples").append(option); }
$("#new-file").onclick = newFile; $("#add-file").onclick = newFile; $("#save-file").onclick = save;
$("#open-file").onclick = () => ($("#file-picker") as HTMLInputElement).click();
$("#file-picker").onchange = event => { const file = (event.target as HTMLInputElement).files?.[0]; if (file) openFile(file); (event.target as HTMLInputElement).value = ""; };
$("#run").onclick = run; $("#stop").onclick = stop;
$("#clear-output").onclick = () => { output.textContent = ""; status("Output cleared"); };
$("#copy-output").onclick = () => { navigator.clipboard.writeText(output.textContent ?? "").then(() => status("Output copied")).catch(() => status("Clipboard unavailable", true)); };
$("#examples").onchange = event => loadExample((event.target as HTMLSelectElement).value);
$("#collapse-sidebar").onclick = () => $("#sidebar").classList.toggle("collapsed");
$("#toggle-bottom").onclick = () => { bottom = !bottom; $("#bottom-panel").classList.toggle("hidden", !bottom); };
document.querySelectorAll<HTMLButtonElement>(".bottom-tabs [data-panel]").forEach(button => button.onclick = () => {
  document.querySelectorAll(".bottom-tabs [data-panel]").forEach(item => item.classList.remove("active")); button.classList.add("active");
  for (const panel of ["output", "problems", "terminal"]) $("#" + panel + "-panel").toggleAttribute("hidden", panel !== button.dataset.panel);
});
document.querySelectorAll<HTMLButtonElement>(".activitybar [data-view]").forEach(button => button.onclick = () => {
  document.querySelectorAll(".activitybar [data-view]").forEach(item => item.classList.remove("active")); button.classList.add("active");
  for (const view of ["explorer", "search", "settings"]) $("#" + view + "-view").toggleAttribute("hidden", view !== button.dataset.view);
  $("#side-title").textContent = button.dataset.view === "explorer" ? "PROJECT" : (button.dataset.view ?? "").toUpperCase();
  $("#sidebar").classList.remove("collapsed");
});
$("#search-input").oninput = renderSearchResults; $("#replace-all").onclick = replaceAllInWorkspace;
codeEditor.onDidChangeModelContent(() => {
  if (switchingModel) return;
  current().content = codeEditor.getValue(); current().saved = false; validate(); render(); cursor();
});
codeEditor.onDidChangeCursorPosition(cursor);
codeEditor.addAction({ id: "lime-run", label: "Run Lime file", keybindings: [monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter], run });
codeEditor.addAction({ id: "lime-debug", label: "Debug Lime file", keybindings: [monaco.KeyCode.F9], run: debug.start });
codeEditor.addAction({ id: "lime-save", label: "Save file", keybindings: [monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyS], run: save });
codeEditor.addAction({ id: "lime-new", label: "New file", keybindings: [monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyN], run: newFile });
codeEditor.addAction({ id: "lime-goto-line", label: "Go to line", keybindings: [monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyG], run: goToLine });
codeEditor.addAction({ id: "lime-command-palette", label: "Find action", keybindings: [monaco.KeyMod.CtrlCmd | monaco.KeyMod.Shift | monaco.KeyCode.KeyP], run: openCommandPalette });
codeEditor.addAction({ id: "lime-close-tab", label: "Close editor tab", keybindings: [monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyW], run: () => close(active) });
codeEditor.addAction({ id: "lime-search", label: "Find in files", keybindings: [monaco.KeyMod.CtrlCmd | monaco.KeyMod.Shift | monaco.KeyCode.KeyF], run: () => { document.querySelector<HTMLButtonElement>('.activitybar [data-view="search"]')?.click(); $("#search-input").focus(); } });
const commandInput = $("#command-input") as HTMLInputElement;
commandInput.oninput = renderCommands;
commandInput.onkeydown = event => {
  if (event.key === "ArrowDown") { event.preventDefault(); moveCommand(1); }
  else if (event.key === "ArrowUp") { event.preventDefault(); moveCommand(-1); }
  else if (event.key === "Enter") { event.preventDefault(); $("#command-results").querySelector<HTMLButtonElement>('[aria-selected="true"]')?.click(); }
  else if (event.key === "Escape") { event.preventDefault(); closeCommandPalette(); }
};
$("#command-palette").addEventListener("mousedown", event => { if (event.target === $("#command-palette")) closeCommandPalette(); });
document.querySelectorAll<HTMLButtonElement>(".menubar button").forEach(button => button.onclick = () => {
  switch (button.dataset.menu) {
    case "file": newFile(); break; case "run": run(); break; case "view": $("#sidebar").classList.toggle("collapsed"); break;
    case "edit": codeEditor.focus(); break; case "help": alert("Lime IDE\nCtrl+Enter Run · Ctrl+S Save · Ctrl+N New file · Ctrl+P Find Action"); break;
  }
});

installArrowNavigation(".menubar", "button", "horizontal");
installArrowNavigation(".activitybar", "button[data-view]", "vertical");
installArrowNavigation(".bottom-tabs", "button[data-panel]", "horizontal");
installArrowNavigation("#tabs", ".tab-name", "horizontal");
installArrowNavigation("#file-tree", ".tree-file", "vertical");
installArrowNavigation("#search-results", ".search-result", "vertical");
installArrowNavigation("#command-results", ".command-option", "vertical");

bindLimeMenus();
switchTo(active); persist();
window.addEventListener("beforeunload", event => { if (files.some(file => !file.saved)) { event.preventDefault(); event.returnValue = ""; } });

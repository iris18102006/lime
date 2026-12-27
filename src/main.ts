import "./style.css";
import { Lexer } from "./lexer/lexer";
import { Parser } from "./parser/parser";
import { Interpreter } from "./interpreter/interpreter";
import { EXAMPLES } from "./examples";
import { explain } from "./errors";

const editor = document.querySelector<HTMLTextAreaElement>("#editor")!;
const output = document.querySelector<HTMLPreElement>("#output")!;
const status = document.querySelector<HTMLElement>("#status")!;
const runButton = document.querySelector<HTMLButtonElement>("#run")!;
const select = document.querySelector<HTMLSelectElement>("#examples")!;

const gutter = document.querySelector<HTMLPreElement>("#gutter")!;
const STORAGE_KEY = "lime:code";

for (const name of Object.keys(EXAMPLES)) {
  const option = document.createElement("option");
  option.value = name;
  option.textContent = name;
  select.appendChild(option);
}

function loadSaved(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function save(code: string): void {
  try {
    localStorage.setItem(STORAGE_KEY, code);
  } catch {
    // storage can be blocked, ignore
  }
}

function run(): void {
  const code = editor.value;
  save(code);
  output.textContent = "";
  status.className = "";
  drawGutter();

  const start = performance.now();
  try {
    const program = new Parser(new Lexer(code).tokenize()).parse();
    new Interpreter((line) => {
      output.textContent += line + "\n";
    }, 2_000_000).run(program);
    const ms = (performance.now() - start).toFixed(1);
    status.textContent = `finished in ${ms} ms`;
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    const span = document.createElement("span");
    span.className = "error";
    span.textContent = explain(e, code) + "\n";
    output.appendChild(span);
    status.textContent = "error";
    status.className = "error";
    drawGutter(Number(message.match(/line (\d+)/)?.[1] ?? 0));
  }
}

runButton.addEventListener("click", run);

editor.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
    e.preventDefault();
    run();
    return;
  }
  if (e.key === "Enter") {
    e.preventDefault();
    const before = editor.value.slice(0, editor.selectionStart);
    const line = before.slice(before.lastIndexOf("\n") + 1);
    const indent = line.match(/^ */)![0] + (line.trimEnd().endsWith("{") ? "  " : "");
    editor.setRangeText("\n" + indent, editor.selectionStart, editor.selectionEnd, "end");
    drawGutter();
    return;
  }
  if (e.key === "Tab") {
    e.preventDefault();
    editor.setRangeText("  ", editor.selectionStart, editor.selectionEnd, "end");
    drawGutter();
  }
});

select.addEventListener("change", () => {
  editor.value = EXAMPLES[select.value];
  drawGutter();
  run();
});


document.querySelector("#clear")!.addEventListener("click", () => {
  output.textContent = "";
  status.className = "";
  status.textContent = "ready";
});


function drawGutter(badLine = 0): void {
  const count = editor.value.split("\n").length;
  gutter.replaceChildren(
    ...Array.from({ length: count }, (_, i) => {
      const row = document.createElement("div");
      row.textContent = String(i + 1);
      if (i + 1 === badLine) row.className = "bad";
      return row;
    }),
  );
  gutter.scrollTop = editor.scrollTop;
}

editor.addEventListener("input", () => drawGutter());
editor.addEventListener("scroll", () => (gutter.scrollTop = editor.scrollTop));

// the code travels in the URL hash, so no server is needed
function fromHash(): string | null {
  if (!location.hash.startsWith("#code=")) return null;
  try {
    return decodeURIComponent(location.hash.slice(6));
  } catch {
    return null;
  }
}

document.querySelector("#share")!.addEventListener("click", async () => {
  location.hash = "code=" + encodeURIComponent(editor.value);
  try {
    await navigator.clipboard.writeText(location.href);
    status.textContent = "link copied";
  } catch {
    status.textContent = "copy the link from the address bar";
  }
});

const shared = fromHash();
editor.value = shared ?? loadSaved() ?? EXAMPLES["Hello, Lime"];
drawGutter();
if (shared === null) run();

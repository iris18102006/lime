import * as monaco from "monaco-editor";
import { toggle, serialize, deserialize } from "../debug/breakpoints";
import { continueRun, stepBack, stepInto, stepOut, stepOver, startAt, reverseContinue, visit, nextChange, history, changedNames } from "../debug/navigate";
import type { Trace } from "../debug/trace";

export function setupDebugger(editor: monaco.editor.IStandaloneCodeEditor, fileName: () => string) {
  const breakpoints = deserialize(localStorage.getItem("lime-breakpoints"));
  const save = () => localStorage.setItem("lime-breakpoints", serialize(breakpoints));
  const dots = editor.createDecorationsCollection();
  const lines = () => breakpoints.get(fileName()) ?? new Set<number>();

  function drawBreakpoints() {
    dots.set([...lines()].map((line) => ({
      range: new monaco.Range(line, 1, line, 1),
      options: { glyphMarginClassName: "breakpoint-dot" },
    })));
  }

  editor.onMouseDown((event) => {
    const line = event.target.position?.lineNumber;
    if (event.target.type !== monaco.editor.MouseTargetType.GUTTER_GLYPH_MARGIN || !line) return;
    breakpoints.set(fileName(), toggle(lines(), line));
    save();
    drawBreakpoints();
  });

  // keep dots on their statements while the code is edited
  editor.onDidChangeModelContent((event) => {
    if (event.isFlush) return;
    breakpoints.set(fileName(), new Set(dots.getRanges().map((range) => range.startLineNumber)));
    save();
    drawBreakpoints();
  });

  const panel = document.createElement("aside");
  panel.className = "debug-panel";
  panel.hidden = true;
  const info = document.createElement("div");
  const controls = document.createElement("div");
  controls.className = "debug-controls";
  const variables = document.createElement("table");
  const printed = document.createElement("pre");
  const slider = document.createElement("input");
  slider.type = "range";
  slider.setAttribute("aria-label", "Timeline");
  slider.oninput = () => move(() => Number(slider.value));
  const filter = document.createElement("input");
  filter.type = "search";
  filter.placeholder = "Filter variables";
  filter.oninput = () => show();
  panel.append(controls, slider, info, filter, variables, printed);
  document.body.append(panel);

  const current = editor.createDecorationsCollection();
  let trace: Trace | null = null;
  let worker: Worker | null = null;
  let at = 0;

  function show() {
    if (!trace) return;
    const step = trace.steps[at];
    slider.max = String(Math.max(trace.steps.length - 1, 0));
    slider.value = String(at);
    info.textContent = step ? `Line ${step.line} · step ${at + 1}/${trace.steps.length}` : (trace.error ?? "Nothing to debug");
    if (step && visit(trace.steps, at).total > 1) info.textContent += ` · visit ${visit(trace.steps, at).nth}/${visit(trace.steps, at).total}`;
    if (step && step.depth > 0) info.textContent += ` · depth ${step.depth}`;
    if (step && trace.error && at === trace.steps.length - 1) info.textContent += ` · ${trace.error}`;
    info.classList.toggle("failed", !!trace.error && at >= trace.steps.length - 1);
    current.set(step ? [{
      range: new monaco.Range(step.line, 1, step.line, 1),
      options: { isWholeLine: true, className: "debug-line" },
    }] : []);
    if (step && lines().has(step.line)) info.textContent += " · breakpoint";
    variables.replaceChildren();
    const changed = changedNames(trace.steps, at);
    for (const [name, value] of step?.variables ?? []) {
      if (!name.includes(filter.value.trim())) continue;
      const row = variables.insertRow();
      row.classList.toggle("changed", changed.has(name));
      row.onclick = () => move(() => nextChange(trace!.steps, at, name));
      row.title = history(trace.steps, at, name).join(" → ");
      row.insertCell().textContent = name;
      row.insertCell().textContent = value;
    }
    printed.textContent = trace.output.slice(0, step?.printed ?? 0).join("\n");
    if (step) editor.revealLineInCenterIfOutsideViewport(step.line);
  }

  function stop() {
    worker?.terminate();
    worker = null;
    trace = null;
    current.clear();
    panel.hidden = true;
    editor.updateOptions({ readOnly: false });
  }

  function start() {
    stop();
    // editing mid-session would move lines away from the recorded ones
    editor.updateOptions({ readOnly: true });
    panel.hidden = false;
    info.textContent = "Recording…";
    info.classList.remove("failed");
    filter.value = "";
    variables.replaceChildren();
    slider.value = "0";
    slider.max = "0";
    printed.textContent = "";
    worker = new Worker(new URL("../debug/worker.ts", import.meta.url), { type: "module" });
    worker.onmessage = (event: MessageEvent<Trace>) => {
      trace = event.data;
      at = startAt(trace.steps, lines());
      show();
    };
    worker.postMessage({ code: editor.getValue() });
  }

  function button(label: string, action: () => void, hint = "") {
    const element = document.createElement("button");
    element.type = "button";
    element.textContent = label;
    element.title = hint;
    element.onclick = action;
    controls.append(element);
  }

  function move(next: () => number) {
    if (!trace?.steps.length) return;
    at = next();
    show();
  }

  button("Continue", () => move(() => continueRun(trace!.steps, at, lines())), "F8");
  button("Reverse", () => move(() => reverseContinue(trace!.steps, at, lines())), "Shift+F8");
  button("Over", () => move(() => stepOver(trace!.steps, at)), "F10");
  button("Into", () => move(() => stepInto(trace!.steps, at)), "F11");
  button("Out", () => move(() => stepOut(trace!.steps, at)), "Shift+F11");
  button("Back", () => move(() => stepBack(at)), "Shift+F10");
  button("Clear breakpoints", () => {
    breakpoints.delete(fileName());
    save();
    drawBreakpoints();
  });
  button("Start", () => move(() => 0));
  button("End", () => move(() => trace!.steps.length - 1));
  button("Restart", () => move(() => startAt(trace!.steps, lines())));
  button("Copy output", () => void navigator.clipboard.writeText(printed.textContent ?? ""));
  button("Stop", stop, "Esc");

  drawBreakpoints();

  const keys: Record<string, () => number> = {
    F8: () => continueRun(trace!.steps, at, lines()),
    "shift+F8": () => reverseContinue(trace!.steps, at, lines()),
    F10: () => stepOver(trace!.steps, at),
    F11: () => stepInto(trace!.steps, at),
    "shift+F11": () => stepOut(trace!.steps, at),
    "shift+F10": () => stepBack(at),
  };
  window.addEventListener("keydown", (event) => {
    if (trace && event.key === "Escape") return stop();
    const action = keys[(event.shiftKey ? "shift+" : "") + event.key];
    if (!trace || !action) return;
    event.preventDefault();
    event.stopPropagation();
    move(action);
  }, true);

  return {
    start,
    stop,
    fileChanged() {
      stop();
      drawBreakpoints();
    },
  };
}

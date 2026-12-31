import * as monaco from "monaco-editor";
import { toggle } from "../debug/breakpoints";
import type { Trace } from "../debug/trace";

export function setupDebugger(editor: monaco.editor.IStandaloneCodeEditor, fileName: () => string) {
  const breakpoints = new Map<string, Set<number>>();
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
    drawBreakpoints();
  });

  const panel = document.createElement("aside");
  panel.className = "debug-panel";
  panel.hidden = true;
  const info = document.createElement("div");
  panel.append(info);
  document.body.append(panel);

  const current = editor.createDecorationsCollection();
  let trace: Trace | null = null;
  let worker: Worker | null = null;
  let at = 0;

  function show() {
    if (!trace) return;
    const step = trace.steps[at];
    info.textContent = step ? `Line ${step.line} · step ${at + 1}/${trace.steps.length}` : (trace.error ?? "Nothing to debug");
    current.set(step ? [{
      range: new monaco.Range(step.line, 1, step.line, 1),
      options: { isWholeLine: true, className: "debug-line" },
    }] : []);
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
    worker = new Worker(new URL("../debug/worker.ts", import.meta.url), { type: "module" });
    worker.onmessage = (event: MessageEvent<Trace>) => {
      trace = event.data;
      at = 0;
      show();
    };
    worker.postMessage({ code: editor.getValue() });
  }

  return {
    start,
    stop,
    fileChanged() {
      stop();
      drawBreakpoints();
    },
  };
}

import * as monaco from "monaco-editor";
import { toggle } from "../debug/breakpoints";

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

  return { fileChanged: drawBreakpoints };
}

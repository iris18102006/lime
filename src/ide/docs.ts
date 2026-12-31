export interface BuiltinDoc {
  name: string;
  signature: string;
  params: string[];
  body: string;
}

// docs/builtins.md is the single source, so hovers never drift from the docs
export function parseDocs(markdown: string): Map<string, BuiltinDoc> {
  const docs = new Map<string, BuiltinDoc>();
  for (const section of markdown.split(/^## /m).slice(1)) {
    const match = section.match(/^`((\w+)\((.*?)\))`\r?\n([\s\S]*)$/);
    if (!match) continue;
    const [, signature, name, params, body] = match;
    docs.set(name, { name, signature, params: params ? params.split(",").map((p) => p.trim()) : [], body: body.trim() });
  }
  return docs;
}

// finds the call around the cursor and which argument is being typed
export function activeCall(before: string): { name: string; argument: number } | null {
  const code = before.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, '""');
  const open: { name: string; argument: number }[] = [];
  for (const match of code.matchAll(/(\w*)\s*([([{])|([)\]}])|(,)/g)) {
    const [, name, opening, closing, comma] = match;
    if (opening) open.push({ name: opening === "(" ? name : "", argument: 0 });
    else if (closing) open.pop();
    else if (comma && open.length) open[open.length - 1].argument++;
  }
  return [...open].reverse().find((call) => call.name) ?? null;
}

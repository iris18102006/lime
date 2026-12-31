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

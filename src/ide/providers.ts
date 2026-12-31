import * as monaco from "monaco-editor";
import markdown from "../../docs/builtins.md?raw";
import { parseDocs } from "./docs";

const docs = parseDocs(markdown);

export function registerProviders() {
  monaco.languages.registerHoverProvider("lime", {
    provideHover(model, position) {
      const doc = docs.get(model.getWordAtPosition(position)?.word ?? "");
      return doc && { contents: [{ value: "```\n" + doc.signature + "\n```" }, { value: doc.body }] };
    },
  });
}

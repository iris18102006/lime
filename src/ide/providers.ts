import * as monaco from "monaco-editor";
import markdown from "../../docs/builtins.md?raw";
import { activeCall, parseDocs } from "./docs";

const docs = parseDocs(markdown);

export function registerProviders() {
  monaco.languages.registerHoverProvider("lime", {
    provideHover(model, position) {
      const doc = docs.get(model.getWordAtPosition(position)?.word ?? "");
      return doc && { contents: [{ value: "```\n" + doc.signature + "\n```" }, { value: doc.body }] };
    },
  });

  monaco.languages.registerSignatureHelpProvider("lime", {
    signatureHelpTriggerCharacters: ["(", ","],
    provideSignatureHelp(model, position) {
      const before = model.getValueInRange(new monaco.Range(1, 1, position.lineNumber, position.column));
      const call = activeCall(before);
      const doc = call && docs.get(call.name);
      if (!call || !doc) return null;
      return {
        value: {
          signatures: [{ label: doc.signature, parameters: doc.params.map((label) => ({ label })) }],
          activeSignature: 0,
          activeParameter: call.argument,
        },
        dispose() {},
      };
    },
  });
}

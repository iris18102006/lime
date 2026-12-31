import * as monaco from "monaco-editor";
import markdown from "../../docs/builtins.md?raw";
import { activeCall, parseDocs } from "./docs";
import { definitions, references, type Spot } from "./symbols";

const docs = parseDocs(markdown);

const range = (s: Spot) => new monaco.Range(s.line, s.column, s.line, s.column + s.length);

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

  monaco.languages.registerDefinitionProvider("lime", {
    provideDefinition(model, position) {
      const word = model.getWordAtPosition(position)?.word;
      const found = definitions(model.getValue()).find((d) => d.name === word);
      return found && { uri: model.uri, range: range(found) };
    },
  });

  monaco.languages.registerReferenceProvider("lime", {
    provideReferences(model, position) {
      const word = model.getWordAtPosition(position)?.word ?? "";
      return references(model.getValue(), word).map((s) => ({ uri: model.uri, range: range(s) }));
    },
  });

  // renames by name across the file, without telling apart two scopes
  monaco.languages.registerRenameProvider("lime", {
    provideRenameEdits(model, position, newName) {
      const word = model.getWordAtPosition(position)?.word ?? "";
      if (!/^[A-Za-z_]\w*$/.test(newName)) return { edits: [], rejectReason: "Not a valid name" };
      return {
        edits: references(model.getValue(), word).map((s) => ({
          resource: model.uri,
          versionId: undefined,
          textEdit: { range: range(s), text: newName },
        })),
      };
    },
  });

  monaco.languages.registerDocumentSymbolProvider("lime", {
    provideDocumentSymbols(model) {
      return definitions(model.getValue()).map((d) => ({
        name: d.name,
        detail: d.kind,
        kind: d.kind === "fn" ? monaco.languages.SymbolKind.Function : monaco.languages.SymbolKind.Variable,
        tags: [],
        range: range(d),
        selectionRange: range(d),
      }));
    },
  });
}

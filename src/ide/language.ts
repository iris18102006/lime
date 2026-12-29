import { Lexer } from "../lexer/lexer";
import { KEYWORDS } from "../lexer/token";
import { Parser } from "../parser/parser";

export type LimeDiagnostic = {
  message: string;
  line: number;
  column: number;
  severity: "error";
};

export type Completion = {
  label: string;
  kind: "keyword" | "builtin" | "snippet";
  insertText: string;
};

const BUILTINS = [
  "print", "len", "type", "str", "num", "clock",
  "range", "push", "pop", "join", "contains", "sort", "reverse",
  "map", "filter", "reduce", "sum", "average", "median",
  "upper", "lower", "split", "replace", "trim", "starts_with", "ends_with",
  "floor", "round", "abs", "sqrt", "random", "min", "max",
  "keys", "values", "entries", "has", "merge",
  "is_nil", "is_bool", "is_number", "is_string", "is_list", "is_map",
  "is_function", "unique", "flatten", "take", "drop", "zip", "chunk",
] as const;

const SNIPPETS: Completion[] = [
  { label: "fn", kind: "snippet", insertText: "fn ${1:name}(${2}) {\n  ${3}\n}" },
  { label: "if", kind: "snippet", insertText: "if ${1:condition} {\n  ${2}\n}" },
  { label: "for", kind: "snippet", insertText: "for ${1:item} in ${2:items} {\n  ${3}\n}" },
  { label: "while", kind: "snippet", insertText: "while ${1:condition} {\n  ${2}\n}" },
  { label: "print", kind: "snippet", insertText: "print(${1:value})" },
];

export function analyzeSource(source: string): LimeDiagnostic[] {
  if (!source.trim()) return [];
  try {
    new Parser(new Lexer(source).tokenize()).parse();
    return [];
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    const line = Number(message.match(/(?:\[line |at line )(\d+)/)?.[1] ?? 1);
    const column = Number((error as { col?: number } | null)?.col ?? 1);
    return [{ message: message.replace(/^\[line \d+\] /, ""), line, column, severity: "error" }];
  }
}

export function completeAt(source: string, cursor: number): {
  from: number;
  to: number;
  options: Completion[];
} {
  const safeCursor = Math.max(0, Math.min(cursor, source.length));
  const before = source.slice(0, safeCursor);
  const match = before.match(/[A-Za-z_][A-Za-z0-9_]*$/);
  const prefix = match?.[0] ?? "";
  const from = safeCursor - prefix.length;
  const normalized = prefix.toLowerCase();

  const options: Completion[] = [
    ...SNIPPETS,
    ...[...KEYWORDS].map((label) => ({ label, kind: "keyword" as const, insertText: label })),
    ...BUILTINS.map((label) => ({ label, kind: "builtin" as const, insertText: label })),
  ]
    .filter((item) => item.label.toLowerCase().startsWith(normalized))
    .filter((item, index, all) => all.findIndex((candidate) => candidate.label === item.label) === index)
    .sort((a, b) => {
      const rank = (item: Completion) => item.kind === "snippet" ? 0 : item.kind === "keyword" ? 1 : 2;
      return rank(a) - rank(b) || a.label.localeCompare(b.label);
    })
    .slice(0, 12);

  return { from, to: safeCursor, options };
}

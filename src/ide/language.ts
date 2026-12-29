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

export const BUILTINS = [
  "abs",
  "acos",
  "asin",
  "atan",
  "atan2",
  "average",
  "caesar",
  "cbrt",
  "ceil",
  "center",
  "char_code",
  "chars",
  "chunk",
  "clamp",
  "clock",
  "compact",
  "contains",
  "cos",
  "count",
  "count_if",
  "count_text",
  "degrees",
  "difference",
  "digits",
  "divisors",
  "drop",
  "ends_with",
  "entries",
  "every",
  "exp",
  "factorial",
  "filter",
  "filter_map",
  "find",
  "find_index",
  "first",
  "flat_map",
  "flatten",
  "floor",
  "frequencies",
  "from_char_code",
  "gcd",
  "get",
  "group_by",
  "has",
  "has_value",
  "hypot",
  "index_of",
  "insert",
  "interleave",
  "intersection",
  "is_alpha",
  "is_bool",
  "is_digit",
  "is_even",
  "is_function",
  "is_list",
  "is_lower",
  "is_map",
  "is_nil",
  "is_number",
  "is_odd",
  "is_palindrome",
  "is_prime",
  "is_sorted",
  "is_space",
  "is_string",
  "is_upper",
  "join",
  "keys",
  "last",
  "last_index_of",
  "lcm",
  "len",
  "lerp",
  "lines",
  "log",
  "log10",
  "log2",
  "lower",
  "map",
  "map_values",
  "max",
  "max_of",
  "median",
  "merge",
  "min",
  "min_of",
  "mod",
  "num",
  "omit",
  "pad_left",
  "pad_right",
  "partition",
  "pi",
  "pick",
  "pop",
  "pow",
  "print",
  "product",
  "push",
  "radians",
  "random",
  "random_int",
  "range",
  "reduce",
  "remove",
  "remove_prefix",
  "remove_suffix",
  "repeat",
  "replace",
  "reverse",
  "reverse_text",
  "rotate",
  "round",
  "round_to",
  "sign",
  "sin",
  "slice",
  "slugify",
  "some",
  "sort",
  "sort_by",
  "split",
  "sqrt",
  "starts_with",
  "str",
  "sum",
  "sum_by",
  "swap_case",
  "take",
  "tan",
  "title",
  "to_binary",
  "to_fixed",
  "to_hex",
  "transpose",
  "trim",
  "trunc",
  "truncate",
  "type",
  "union",
  "unique",
  "upper",
  "values",
  "windows",
  "without",
  "words",
  "zip",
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

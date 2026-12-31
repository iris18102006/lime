import type { Environment } from "../interpreter/environment";
import { stringify } from "../interpreter/values";
import { Interpreter } from "../interpreter/interpreter";
import { Lexer } from "../lexer/lexer";
import { Parser } from "../parser/parser";

export interface Step {
  line: number;
  depth: number;
  variables: [string, string][];
}

// values are turned into text right away, because lists and maps change later
function snapshot(scope: Environment): [string, string][] {
  return [...scope.entries()]
    .filter(([, v]) => !(v !== null && typeof v === "object" && "kind" in v && v.kind === "native"))
    .map(([name, v]) => [name, stringify(v)]);
}

export function record(source: string): Step[] {
  const steps: Step[] = [];
  const program = new Parser(new Lexer(source).tokenize()).parse();
  new Interpreter(() => {}, 2_000_000, (line, depth, scope) =>
    steps.push({ line, depth, variables: snapshot(scope) }),
  ).run(program);
  return steps;
}

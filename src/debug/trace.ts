import type { Environment } from "../interpreter/environment";
import { stringify } from "../interpreter/values";
import { Interpreter } from "../interpreter/interpreter";
import { Lexer } from "../lexer/lexer";
import { Parser } from "../parser/parser";

export interface Step {
  line: number;
  depth: number;
  variables: [string, string][];
  printed: number; // how many output lines existed at this point
}

export interface Trace {
  steps: Step[];
  output: string[];
  error?: string;
}

// values are turned into text right away, because lists and maps change later
function snapshot(scope: Environment): [string, string][] {
  return [...scope.entries()]
    .filter(([, v]) => !(v !== null && typeof v === "object" && "kind" in v && v.kind === "native"))
    .map(([name, v]) => [name, stringify(v)]);
}

export const MAX_STEPS = 5_000;

export function record(source: string, maxSteps = MAX_STEPS): Trace {
  const steps: Step[] = [];
  const output: string[] = [];
  const program = new Parser(new Lexer(source).tokenize()).parse();
  try {
    new Interpreter((text) => output.push(text), maxSteps, (line, depth, scope) =>
      steps.push({ line, depth, variables: snapshot(scope), printed: output.length }),
    ).run(program);
  } catch (e) {
    return { steps, output, error: e instanceof Error ? e.message : String(e) };
  }
  return { steps, output };
}

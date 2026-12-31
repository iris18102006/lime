import { Interpreter } from "../interpreter/interpreter";
import { Lexer } from "../lexer/lexer";
import { Parser } from "../parser/parser";

export interface Step {
  line: number;
  depth: number;
}

export function record(source: string): Step[] {
  const steps: Step[] = [];
  const program = new Parser(new Lexer(source).tokenize()).parse();
  new Interpreter(() => {}, 2_000_000, (line, depth) => steps.push({ line, depth })).run(program);
  return steps;
}

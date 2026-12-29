import { explain } from "../errors";
import { Lexer } from "../lexer/lexer";
import { Parser } from "../parser/parser";
import { Interpreter } from "../interpreter/interpreter";

export type ExecutionResult =
  | { type: "success"; lines: string[] }
  | { type: "error"; lines: string[]; error: string; line: number };

export function executeLime(source: string, stepBudget = 2_000_000): ExecutionResult {
  const lines: string[] = [];
  try {
    const program = new Parser(new Lexer(source).tokenize()).parse();
    new Interpreter((line) => lines.push(line), stepBudget).run(program);
    return { type: "success", lines };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    const line = Number(message.match(/line (\d+)/)?.[1] ?? 0);
    return { type: "error", lines, error: explain(error, source), line };
  }
}

import { Lexer } from "../src/lexer/lexer";
import { Parser } from "../src/parser/parser";
import { Interpreter } from "../src/interpreter/interpreter";

export function run(src: string): string[] {
  const out: string[] = [];
  const program = new Parser(new Lexer(src).tokenize()).parse();
  new Interpreter((s) => out.push(s)).run(program);
  return out;
}

import { readFileSync } from "node:fs";
import { Lexer } from "../src/lexer/lexer";
import { Parser } from "../src/parser/parser";
import { Interpreter } from "../src/interpreter/interpreter";

const file = process.argv[2];
if (!file) {
  console.error("Usage: lime <file.lime>");
  process.exit(1);
}

try {
  const source = readFileSync(file, "utf8");
  const program = new Parser(new Lexer(source).tokenize()).parse();
  new Interpreter().run(program);
} catch (e) {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
}

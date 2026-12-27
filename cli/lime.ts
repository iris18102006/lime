import { readFileSync } from "node:fs";
import { createInterface } from "node:readline";
import { Lexer } from "../src/lexer/lexer";
import { Parser } from "../src/parser/parser";
import { Interpreter } from "../src/interpreter/interpreter";
import { explain } from "../src/errors";

function repl(): void {
  const interpreter = new Interpreter();
  const rl = createInterface({ input: process.stdin, output: process.stdout, prompt: "lime> " });
  let buffer = "";

  rl.on("line", (line) => {
    buffer += line + "\n";
    try {
      const tokens = new Lexer(buffer).tokenize();
      // keep reading while brackets are still open
      const open = tokens.filter((t) => ["LBRACE", "LBRACKET", "LPAREN"].includes(t.type)).length;
      const closed = tokens.filter((t) => ["RBRACE", "RBRACKET", "RPAREN"].includes(t.type)).length;
      if (open > closed) {
        rl.setPrompt("...   ");
        rl.prompt();
        return;
      }
      interpreter.run(new Parser(tokens).parse());
    } catch (e) {
      console.error(explain(e, buffer));
    }
    buffer = "";
    rl.setPrompt("lime> ");
    rl.prompt();
  });

  rl.prompt();
}

const file = process.argv[2];
if (!file) {
  repl();
} else {
  let source = "";
  try {
    source = readFileSync(file, "utf8");
    const program = new Parser(new Lexer(source).tokenize()).parse();
    new Interpreter().run(program);
  } catch (e) {
    console.error(explain(e, source));
    process.exit(1);
  }
}

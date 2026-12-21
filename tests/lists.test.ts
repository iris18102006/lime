import { describe, expect, it } from "vitest";
import { Lexer } from "../src/lexer/lexer";
import { Parser } from "../src/parser/parser";
import { Interpreter } from "../src/interpreter/interpreter";

function run(src: string): string[] {
  const out: string[] = [];
  new Interpreter((l) => out.push(l)).run(new Parser(new Lexer(src).tokenize()).parse());
  return out;
}

it("prints lists", () => {
  expect(run("print([1, \"a\", [true]])")).toEqual(["[1, a, [true]]"]);
});

it("allows multiline lists", () => {
  expect(run("print([\n  1,\n  2\n])")).toEqual(["[1, 2]"]);
});

it("allows a trailing comma", () => {
  expect(run("print([1, 2,])")).toEqual(["[1, 2]"]);
});

it("reads by index", () => {
  expect(run("let xs = [[1, 2]]\nprint(xs[0][1])")).toEqual(["2"]);
});

it("indexes strings", () => {
  expect(run("print(\"lime\"[0])")).toEqual(["l"]);
});

it("rejects out of range", () => {
  expect(() => run("[1][5]")).toThrow("out of range");
});

it("rejects fractions", () => {
  expect(() => run("[1][0.5]")).toThrow("whole number");
});

it("assigns by index", () => {
  expect(run("let xs = [1]\nxs[0] = 9\nprint(xs)")).toEqual(["[9]"]);
});

it("measures lists", () => {
  expect(run("print(len([1, 2, 3]))")).toEqual(["3"]);
});

it("pushes", () => {
  expect(run("let xs = []\npush(xs, 1)\nprint(xs)")).toEqual(["[1]"]);
});

it("pops", () => {
  expect(run("let xs = [1, 2]\nprint(pop(xs), xs)")).toEqual(["2 [1]"]);
});

it("compares lists", () => {
  expect(run("print([1, [2]] == [1, [2]])")).toEqual(["true"]);
});

it("joins with plus", () => {
  expect(run("print([1] + [2])")).toEqual(["[1, 2]"]);
});

it("loops over lists", () => {
  expect(run("for x in [1, 2] {\n print(x)\n}")).toEqual(["1", "2"]);
});

it("loops over strings", () => {
  expect(run("for c in \"hi\" {\n print(c)\n}")).toEqual(["h", "i"]);
});

it("builds ranges", () => {
  expect(run("print(range(3))")).toEqual(["[0, 1, 2]"]);
});

it("breaks out", () => {
  expect(run("for x in range(5) {\n if x == 2 {\n  break\n }\n print(x)\n}")).toEqual(["0", "1"]);
});

it("continues", () => {
  expect(run("for x in range(3) {\n if x == 1 {\n  continue\n }\n print(x)\n}")).toEqual(["0", "2"]);
});

it("joins", () => {
  expect(run("print(join([1, 2], \"-\"))")).toEqual(["1-2"]);
});

it("finds items", () => {
  expect(run("print(contains([1, 2], 2))")).toEqual(["true"]);
});

import { it, expect } from "vitest";
import { run } from "./run";

it("has a nil literal", () => {
  expect(run("print(nil == nil)")).toEqual(["true"]);
});

it("supports the and keyword", () => {
  expect(run("print(true and false)")).toEqual(["false"]);
});

it("supports the or keyword", () => {
  expect(run("print(true or false)")).toEqual(["true"]);
});

it("supports the not keyword", () => {
  expect(run("print(not true)")).toEqual(["false"]);
});

it("supports compound assignment", () => {
  expect(run("let x = 5\nx += 3\nx *= 2\nprint(x)")).toEqual(["16"]);
});

it("supports negative indexes", () => {
  expect(run("print([1, 2, 3][-1])")).toEqual(["3"]);
});

it("range takes a start and end", () => {
  expect(run("print(range(2, 5))")).toEqual(["[2, 3, 4]"]);
});

it("feat: add str()", () => {
  expect(run("print(str(1) + str(2))")).toEqual(["12"]);
});

it("feat: add num()", () => {
  expect(run("print(num(\"4\") + 1)\nprint(num(\"x\"))")).toEqual(["5", "nil"]);
});

it("feat: add type()", () => {
  expect(run("print(type([]))")).toEqual(["list"]);
});

it("feat: add floor()", () => {
  expect(run("print(floor(2.7))")).toEqual(["2"]);
});

it("feat: add round()", () => {
  expect(run("print(round(2.5))")).toEqual(["3"]);
});

it("feat: add abs()", () => {
  expect(run("print(abs(-4))")).toEqual(["4"]);
});

it("feat: add sqrt()", () => {
  expect(run("print(sqrt(81))")).toEqual(["9"]);
});

it("feat: add random()", () => {
  expect(run("print(random() < 1)")).toEqual(["true"]);
});

it("feat: add upper()", () => {
  expect(run("print(upper(\"lime\"))")).toEqual(["LIME"]);
});

it("feat: add lower()", () => {
  expect(run("print(lower(\"LIME\"))")).toEqual(["lime"]);
});

it("feat: add split()", () => {
  expect(run("print(split(\"a,b\", \",\"))")).toEqual(["[a, b]"]);
});

it("feat: add reverse()", () => {
  expect(run("print(reverse(\"emil\"))")).toEqual(["lime"]);
});

it("feat: add sort()", () => {
  expect(run("print(sort([10, 2, 1]))")).toEqual(["[1, 2, 10]"]);
});

it("supports anonymous functions", () => {
  expect(run("let double = fn(x) { return x * 2 }\nprint(double(4))")).toEqual(["8"]);
});

it("has map()", () => {
  expect(run("print(map([1, 2], fn(x) { return x * 10 }))")).toEqual(["[10, 20]"]);
});

it("has filter()", () => {
  expect(run("print(filter([1, 2, 3], fn(x) { return x > 1 }))")).toEqual(["[2, 3]"]);
});

it("has reduce()", () => {
  expect(run("print(reduce([1, 2, 3], fn(a, b) { return a + b }, 0))")).toEqual(["6"]);
});

it("supports maps", () => {
  expect(run("let m = {\"a\": 1}\nm[\"b\"] = 2\nprint(m)\nprint(m[\"zzz\"])")).toEqual(["{a: 1, b: 2}", "nil"]);
});

it("len works on maps", () => {
  expect(run("print(len({\"a\": 1}))")).toEqual(["1"]);
});

it("has keys()", () => {
  expect(run("print(keys({\"a\": 1, \"b\": 2}))")).toEqual(["[a, b]"]);
});

it("loops over map keys", () => {
  expect(run("for k in {\"x\": 1} {\n  print(k)\n}")).toEqual(["x"]);
});

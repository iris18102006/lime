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

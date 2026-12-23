import { expect, it } from "vitest";
import { run } from "../run";

it("insert() inserts at a position", () => {
  expect(run("let xs = [1, 3]\ninsert(xs, 1, 2)\nprint(xs)")).toEqual(["[1, 2, 3]"]);
});

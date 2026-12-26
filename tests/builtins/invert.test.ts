import { expect, it } from "vitest";
import { run } from "../run";

it("invert() swaps keys and values", () => {
  expect(run(`print(invert({"a": "x"}))`)).toEqual([`{x: a}`]);
});

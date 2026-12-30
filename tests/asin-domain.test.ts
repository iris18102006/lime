import { expect, it } from "vitest";
import { run } from "./run";

it("asin() rejects values outside -1..1", () => {
  expect(() => run(`asin(2)`)).toThrow("from -1 to 1");
});

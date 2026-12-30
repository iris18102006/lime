import { expect, it } from "vitest";
import { run } from "./run";

it("acos() rejects values outside -1..1", () => {
  expect(() => run(`acos(2)`)).toThrow("from -1 to 1");
});

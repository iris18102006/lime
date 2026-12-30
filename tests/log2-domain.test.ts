import { expect, it } from "vitest";
import { run } from "./run";

it("log2() rejects zero", () => {
  expect(() => run(`log2(0)`)).toThrow("above 0");
});

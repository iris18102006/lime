import { expect, it } from "vitest";
import { run } from "./run";

it("log10() rejects zero", () => {
  expect(() => run(`log10(0)`)).toThrow("above 0");
});

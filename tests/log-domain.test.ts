import { expect, it } from "vitest";
import { run } from "./run";

it("log() rejects zero", () => {
  expect(() => run(`log(0)`)).toThrow("above 0");
});

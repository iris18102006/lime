import { expect, it } from "vitest";
import { run } from "./run";

it("suggests && for a single &", () => {
  expect(() => run(`print(true & false)`)).toThrow("Did you mean '&&'?");
});

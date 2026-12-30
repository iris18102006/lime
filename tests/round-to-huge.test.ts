import { expect, it } from "vitest";
import { run } from "./run";

it("survives a huge precision", () => {
  expect(run(`print(round_to(1.5, 1000))`)).toEqual(["1.5"]);
});

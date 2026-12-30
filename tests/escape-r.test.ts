import { expect, it } from "vitest";
import { run } from "./run";

it("supports carriage return", () => {
  expect(run(`print(len("a\\rb"))`)).toEqual(["3"]);
});

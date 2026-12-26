import { expect, it } from "vitest";
import { run } from "../run";

it("to_hex() writes a number in base 16", () => {
  expect(run(`print(to_hex(255))`)).toEqual([`ff`]);
});

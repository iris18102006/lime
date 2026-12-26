import { expect, it } from "vitest";
import { run } from "../run";

it("to_binary() writes a number in base 2", () => {
  expect(run(`print(to_binary(5))`)).toEqual([`101`]);
});

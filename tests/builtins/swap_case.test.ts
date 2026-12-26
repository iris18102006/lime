import { expect, it } from "vitest";
import { run } from "../run";

it("swap_case() flips upper and lower case", () => {
  expect(run(`print(swap_case("aB"))`)).toEqual([`Ab`]);
});

import { expect, it } from "vitest";
import { run } from "../run";

it("is_number() works", () => {
  expect(run(`print(is_number(3))`)).toEqual(['true']);
});

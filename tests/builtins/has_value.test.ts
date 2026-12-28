import { expect, it } from "vitest";
import { run } from "../run";

it("has_value() works", () => {
  expect(run(`print(has_value({"a": 1}, 1))`)).toEqual(['true']);
});

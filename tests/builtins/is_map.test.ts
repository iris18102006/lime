import { expect, it } from "vitest";
import { run } from "../run";

it("is_map() works", () => {
  expect(run(`print(is_map({}))`)).toEqual(['true']);
});

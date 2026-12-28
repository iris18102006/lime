import { expect, it } from "vitest";
import { run } from "../run";

it("constants works", () => {
  expect(run(`const a = 1
print(a)`)).toEqual(['1']);
});

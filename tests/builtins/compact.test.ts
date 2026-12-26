import { expect, it } from "vitest";
import { run } from "../run";

it("compact() removes nil values", () => {
  expect(run(`print(compact([1, nil, 2]))`)).toEqual([`[1, 2]`]);
});

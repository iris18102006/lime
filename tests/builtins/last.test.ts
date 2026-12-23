import { expect, it } from "vitest";
import { run } from "../run";

it("last() last item, or nil", () => {
  expect(run("print(last([4, 5]))")).toEqual(["5"]);
});

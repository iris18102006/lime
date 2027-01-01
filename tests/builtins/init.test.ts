import { expect, it } from "vitest";
import { run } from "../run";

it("init() everything but the last item", () => {
  expect(run("print(init([1, 2, 3]))")).toEqual(["[1, 2]"]);
});

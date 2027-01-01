import { expect, it } from "vitest";
import { run } from "../run";

it("lengths() length of every string", () => {
  expect(run("print(lengths([\"a\", \"abc\"]))")).toEqual(["[1, 3]"]);
});

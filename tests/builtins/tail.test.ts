import { expect, it } from "vitest";
import { run } from "../run";

it("tail() everything but the first item", () => {
  expect(run("print(tail([1, 2, 3]))")).toEqual(["[2, 3]"]);
});

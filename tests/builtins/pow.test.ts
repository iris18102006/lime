import { expect, it } from "vitest";
import { run } from "../run";

it("pow() raises a to the power b", () => {
  expect(run("print(pow(2, 8))")).toEqual(["256"]);
});

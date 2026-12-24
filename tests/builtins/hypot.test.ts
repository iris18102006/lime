import { expect, it } from "vitest";
import { run } from "../run";

it("hypot() works", () => {
  expect(run("print(hypot(3, 4))")).toEqual(["5"]);
});

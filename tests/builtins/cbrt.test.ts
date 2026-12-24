import { expect, it } from "vitest";
import { run } from "../run";

it("cbrt() works", () => {
  expect(run("print(cbrt(27))")).toEqual(["3"]);
});

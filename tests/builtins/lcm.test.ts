import { expect, it } from "vitest";
import { run } from "../run";

it("lcm() works", () => {
  expect(run("print(lcm(4, 6))")).toEqual(["12"]);
});

import { expect, it } from "vitest";
import { run } from "../run";

it("factorial() works", () => {
  expect(run("print(factorial(5))")).toEqual(["120"]);
});

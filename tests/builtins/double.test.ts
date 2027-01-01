import { expect, it } from "vitest";
import { run } from "../run";

it("double() twice the number", () => {
  expect(run("print(double(21))")).toEqual(["42"]);
});

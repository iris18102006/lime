import { expect, it } from "vitest";
import { run } from "../run";

it("trunc() drops the fraction", () => {
  expect(run("print(trunc(2.9))")).toEqual(["2"]);
});

import { expect, it } from "vitest";
import { run } from "../run";

it("frac() the part after the decimal point", () => {
  expect(run("print(frac(2.5))")).toEqual(["0.5"]);
});

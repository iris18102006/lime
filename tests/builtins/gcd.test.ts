import { expect, it } from "vitest";
import { run } from "../run";

it("gcd() works", () => {
  expect(run("print(gcd(12, 18))")).toEqual(["6"]);
});

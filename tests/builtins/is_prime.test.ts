import { expect, it } from "vitest";
import { run } from "../run";

it("is_prime() works", () => {
  expect(run("print(is_prime(7))")).toEqual(["true"]);
});

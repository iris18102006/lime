import { expect, it } from "vitest";
import { run } from "../run";

it("product() works", () => {
  expect(run("print(product([2, 3, 4]))")).toEqual(["24"]);
});

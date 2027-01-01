import { expect, it } from "vitest";
import { run } from "../run";

it("sum_to() adds 1 up to n", () => {
  expect(run("print(sum_to(4))")).toEqual(["10"]);
});

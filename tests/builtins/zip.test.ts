import { expect, it } from "vitest";
import { run } from "../run";

it("zip() pairs up two lists", () => {
  expect(run("print(zip([1, 2], [3, 4]))")).toEqual(["[[1, 3], [2, 4]]"]);
});

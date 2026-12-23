import { expect, it } from "vitest";
import { run } from "../run";

it("unique() removes duplicates", () => {
  expect(run("print(unique([1, 2, 1]))")).toEqual(["[1, 2]"]);
});

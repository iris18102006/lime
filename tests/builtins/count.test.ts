import { expect, it } from "vitest";
import { run } from "../run";

it("count() counts matching items", () => {
  expect(run("print(count([1, 2, 1], 1))")).toEqual(["2"]);
});

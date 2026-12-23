import { expect, it } from "vitest";
import { run } from "../run";

it("remove_at() removes and returns an item", () => {
  expect(run("print(remove_at([7, 8], 0))")).toEqual(["7"]);
});

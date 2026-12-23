import { expect, it } from "vitest";
import { run } from "../run";

it("find() position of a match, or -1", () => {
  expect(run("print(find(\"lime\", \"m\"))")).toEqual(["2"]);
});

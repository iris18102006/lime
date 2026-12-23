import { expect, it } from "vitest";
import { run } from "../run";

it("has() checks for a key", () => {
  expect(run("print(has({\"a\": 1}, \"a\"))")).toEqual(["true"]);
});

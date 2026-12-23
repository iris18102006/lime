import { expect, it } from "vitest";
import { run } from "../run";

it("starts_with() checks a prefix", () => {
  expect(run("print(starts_with(\"lime\", \"li\"))")).toEqual(["true"]);
});

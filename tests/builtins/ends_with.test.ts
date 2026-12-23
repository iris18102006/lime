import { expect, it } from "vitest";
import { run } from "../run";

it("ends_with() checks a suffix", () => {
  expect(run("print(ends_with(\"lime\", \"me\"))")).toEqual(["true"]);
});

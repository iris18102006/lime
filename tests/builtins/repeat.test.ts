import { expect, it } from "vitest";
import { run } from "../run";

it("repeat() repeats a string", () => {
  expect(run("print(repeat(\"ab\", 3))")).toEqual(["ababab"]);
});

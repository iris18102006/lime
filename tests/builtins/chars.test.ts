import { expect, it } from "vitest";
import { run } from "../run";

it("chars() splits into characters", () => {
  expect(run("print(chars(\"abc\"))")).toEqual(["[a, b, c]"]);
});

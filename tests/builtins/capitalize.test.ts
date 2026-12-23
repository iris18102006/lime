import { expect, it } from "vitest";
import { run } from "../run";

it("capitalize() uppercases the first letter", () => {
  expect(run("print(capitalize(\"lime\"))")).toEqual(["Lime"]);
});

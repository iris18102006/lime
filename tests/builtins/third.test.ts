import { expect, it } from "vitest";
import { run } from "../run";

it("third() third item, or nil", () => {
  expect(run("print(third([1, 2, 3]))")).toEqual(["3"]);
});

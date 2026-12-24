import { expect, it } from "vitest";
import { run } from "../run";

it("title() works", () => {
  expect(run("print(title(\"hello lime\"))")).toEqual(["Hello Lime"]);
});

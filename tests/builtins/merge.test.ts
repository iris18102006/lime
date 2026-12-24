import { expect, it } from "vitest";
import { run } from "../run";

it("merge() works", () => {
  expect(run("print(len(merge({\"a\": 1}, {\"b\": 2})))")).toEqual(["2"]);
});

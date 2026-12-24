import { expect, it } from "vitest";
import { run } from "../run";

it("lines() works", () => {
  expect(run("print(len(lines(\"a\\nb\")))")).toEqual(["2"]);
});

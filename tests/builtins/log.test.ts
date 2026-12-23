import { expect, it } from "vitest";
import { run } from "../run";

it("log() natural logarithm", () => {
  expect(run("print(log(1))")).toEqual(["0"]);
});

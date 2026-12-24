import { expect, it } from "vitest";
import { run } from "../run";

it("log10() works", () => {
  expect(run("print(log10(1000))")).toEqual(["3"]);
});

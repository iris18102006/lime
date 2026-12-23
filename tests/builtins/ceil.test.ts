import { expect, it } from "vitest";
import { run } from "../run";

it("ceil() rounds up", () => {
  expect(run("print(ceil(1.2))")).toEqual(["2"]);
});

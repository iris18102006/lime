import { expect, it } from "vitest";
import { run } from "../run";

it("half() half the number", () => {
  expect(run("print(half(9))")).toEqual(["4.5"]);
});

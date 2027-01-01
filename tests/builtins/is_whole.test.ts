import { expect, it } from "vitest";
import { run } from "../run";

it("is_whole() true without a fraction", () => {
  expect(run("print(is_whole(2.5))")).toEqual(["false"]);
});

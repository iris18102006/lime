import { expect, it } from "vitest";
import { run } from "../run";

it("evens() keeps the even numbers", () => {
  expect(run("print(evens([1, 2, 3, 4]))")).toEqual(["[2, 4]"]);
});

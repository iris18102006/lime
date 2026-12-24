import { expect, it } from "vitest";
import { run } from "../run";

it("words() works", () => {
  expect(run("print(words(\"hi  there\"))")).toEqual(["[hi, there]"]);
});

import { expect, it } from "vitest";
import { run } from "../run";

it("first_char() the first character", () => {
  expect(run("print(first_char(\"lime\"))")).toEqual(["l"]);
});

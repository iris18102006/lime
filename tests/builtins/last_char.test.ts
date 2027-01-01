import { expect, it } from "vitest";
import { run } from "../run";

it("last_char() the last character", () => {
  expect(run("print(last_char(\"lime\"))")).toEqual(["e"]);
});

import { expect, it } from "vitest";
import { run } from "../run";

it("is_blank() true if only whitespace", () => {
  expect(run("print(is_blank(\"  \"))")).toEqual(["true"]);
});

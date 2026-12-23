import { expect, it } from "vitest";
import { run } from "../run";

it("trim() removes outer spaces", () => {
  expect(run("print(trim(\"  hi  \"))")).toEqual(["hi"]);
});

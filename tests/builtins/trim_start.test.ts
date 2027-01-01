import { expect, it } from "vitest";
import { run } from "../run";

it("trim_start() removes leading whitespace", () => {
  expect(run("print(trim_start(\"  hi\"))")).toEqual(["hi"]);
});

import { expect, it } from "vitest";
import { run } from "../run";

it("trim_end() removes trailing whitespace", () => {
  expect(run("print(trim_end(\"hi  \"))")).toEqual(["hi"]);
});

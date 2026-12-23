import { expect, it } from "vitest";
import { run } from "../run";

it("replace() replaces every match", () => {
  expect(run("print(replace(\"a-b-c\", \"-\", \"+\"))")).toEqual(["a+b+c"]);
});

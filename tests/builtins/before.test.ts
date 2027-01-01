import { expect, it } from "vitest";
import { run } from "../run";

it("before() text before the first separator", () => {
  expect(run("print(before(\"a=b\", \"=\"))")).toEqual(["a"]);
});

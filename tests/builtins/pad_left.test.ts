import { expect, it } from "vitest";
import { run } from "../run";

it("pad_left() pads the start", () => {
  expect(run("print(pad_left(\"7\", 3, \"0\"))")).toEqual(["007"]);
});

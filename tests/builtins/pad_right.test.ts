import { expect, it } from "vitest";
import { run } from "../run";

it("pad_right() pads the end", () => {
  expect(run("print(pad_right(\"7\", 3, \".\"))")).toEqual(["7.."]);
});

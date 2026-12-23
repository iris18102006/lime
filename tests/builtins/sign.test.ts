import { expect, it } from "vitest";
import { run } from "../run";

it("sign() gives -1, 0 or 1", () => {
  expect(run("print(sign(0 - 5))")).toEqual(["-1"]);
});

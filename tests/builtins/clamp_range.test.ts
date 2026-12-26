import { expect, it } from "vitest";
import { run } from "../run";

it("clamp() rejects a backwards range", () => {
  expect(() => run("clamp(1, 5, 0)")).toThrow("lo <= hi");
});

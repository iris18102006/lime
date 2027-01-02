import { expect, it } from "vitest";
import { serialize, deserialize } from "../../src/debug/breakpoints";

it("persist", () => {
  const all = new Map([["a.lime", new Set([2, 5])]]);
  expect(deserialize(serialize(all))).toEqual(all);
  expect(deserialize("nope").size).toBe(0);
});

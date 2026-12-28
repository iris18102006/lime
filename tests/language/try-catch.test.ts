import { expect, it } from "vitest";
import { run } from "../run";

it("try / catch / throw works", () => {
  expect(run(`try {
  throw "boom"
} catch e {
  print(e)
}`)).toEqual(['boom']);
  expect(run(`try {
  print(1 / 0)
} catch e {
  print("Division" in e)
}`)).toEqual(['true']);
});

import { expect, it } from "vitest";
import { run } from "../run";

it("negate() flips the sign", () => {
  expect(run("print(negate(5))")).toEqual(["-5"]);
});

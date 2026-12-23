import { expect, it } from "vitest";
import { run } from "../run";

it("values() list of values", () => {
  expect(run("print(values({\"a\": 1}))")).toEqual(["[1]"]);
});

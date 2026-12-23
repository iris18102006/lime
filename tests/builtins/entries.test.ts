import { expect, it } from "vitest";
import { run } from "../run";

it("entries() list of key and value pairs", () => {
  expect(run("print(entries({\"a\": 1}))")).toEqual(["[[a, 1]]"]);
});

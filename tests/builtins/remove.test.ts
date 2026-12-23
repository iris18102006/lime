import { expect, it } from "vitest";
import { run } from "../run";

it("remove() deletes a key", () => {
  expect(run("print(remove({\"a\": 1}, \"a\"))")).toEqual(["true"]);
});

import { expect, it } from "vitest";
import { run } from "../run";

it("remove_suffix() drops a suffix if present", () => {
  expect(run(`print(remove_suffix("lime.lime", ".lime"))`)).toEqual([`lime`]);
});

import { expect, it } from "vitest";
import { run } from "../run";

it("truncate() keeps the first n characters", () => {
  expect(run(`print(truncate("lime", 2))`)).toEqual([`li`]);
});

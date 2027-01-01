import { expect, it } from "vitest";
import { run } from "../run";

it("percent() part as a percentage of whole", () => {
  expect(run("print(percent(1, 4))")).toEqual(["25"]);
});

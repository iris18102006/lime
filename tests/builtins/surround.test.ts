import { expect, it } from "vitest";
import { run } from "../run";

it("surround() puts the same text on both sides", () => {
  expect(run("print(surround(\"hi\", \"*\"))")).toEqual(["*hi*"]);
});

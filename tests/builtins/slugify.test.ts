import { expect, it } from "vitest";
import { run } from "../run";

it("slugify() works", () => {
  expect(run(`print(slugify("Hello, Lime World!"))`)).toEqual(['hello-lime-world']);
});

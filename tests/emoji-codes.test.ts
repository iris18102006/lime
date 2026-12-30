import { expect, it } from "vitest";
import { run } from "./run";

it("builds emoji from their code", () => {
  expect(run(`print(from_char_code(128512))`)).toEqual(["😀"]);
});

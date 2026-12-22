import { describe, it, expect } from "vitest";
import { EXAMPLES } from "../src/examples";
import { run } from "./run";

describe("playground examples", () => {
  it.each(Object.entries(EXAMPLES))("%s runs", (_, code) => {
    expect(() => run(code)).not.toThrow();
  });
});

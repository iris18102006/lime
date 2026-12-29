import { describe, expect, it } from "vitest";
import { filterCommands, IDE_COMMANDS } from "../../src/ide/commands";

describe("IDE command palette", () => {
  it("defines unique command identifiers", () => {
    const ids = IDE_COMMANDS.map((command) => command.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("finds commands by their visible label", () => {
    expect(filterCommands("run").map((command) => command.id)).toContain("run");
  });

  it("searches command groups and identifiers too", () => {
    expect(filterCommands("view").every((command) => command.group === "View")).toBe(true);
    expect(filterCommands("toggle-explorer").map((command) => command.id)).toContain("toggle-explorer");
  });

  it("returns all commands for an empty query", () => {
    expect(filterCommands("")).toHaveLength(IDE_COMMANDS.length);
  });
});

import { describe, expect, it } from "vitest";
import {
  createWorkspaceFile,
  normalizeFileName,
  restoreWorkspace,
  serializeWorkspace,
  type WorkspaceFile,
} from "../../src/ide/workspace";

const starter: WorkspaceFile[] = [{ name: "main.lime", content: "print(1)", saved: true }];

describe("workspace file handling", () => {
  it("adds the Lime extension when it is missing", () => {
    expect(normalizeFileName("  notes  ")).toBe("notes.lime");
  });

  it("keeps an existing extension without duplicating it", () => {
    expect(normalizeFileName("main.lime")).toBe("main.lime");
  });

  it("rejects paths and unsafe names", () => {
    expect(() => normalizeFileName("../secret")).toThrow();
    expect(() => normalizeFileName("folder/file")).toThrow();
    expect(() => normalizeFileName("")).toThrow();
  });

  it("prevents duplicate tabs regardless of case", () => {
    expect(() => createWorkspaceFile(starter, "MAIN")).toThrow("already open");
  });

  it("creates a clean unsaved file", () => {
    expect(createWorkspaceFile(starter, "new")).toEqual({
      name: "new.lime",
      content: "",
      saved: false,
    });
  });

  it("round-trips workspace state", () => {
    const files = [...starter, { name: "scratch.lime", content: "let x = 2", saved: false }];
    expect(restoreWorkspace(serializeWorkspace(files), starter)).toEqual(files);
  });

  it("falls back when local storage is malformed", () => {
    expect(restoreWorkspace("{broken", starter)).toEqual(starter);
  });

  it("ignores malformed and duplicate restored entries", () => {
    const raw = JSON.stringify([
      { name: "main.lime", content: "first" },
      { name: "MAIN.LIME", content: "duplicate" },
      { name: "../bad", content: "nope" },
      null,
    ]);
    expect(restoreWorkspace(raw, starter)).toEqual([{ name: "main.lime", content: "first", saved: true }]);
  });
});

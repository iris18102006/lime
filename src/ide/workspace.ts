export type WorkspaceFile = {
  name: string;
  content: string;
  saved: boolean;
};

export function normalizeFileName(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) throw new Error("File name cannot be empty.");
  if (trimmed.includes("/") || trimmed.includes("\\")) {
    throw new Error("Use a file name, not a path.");
  }
  const name = /\.lime$/i.test(trimmed) ? trimmed : trimmed + ".lime";
  if (name === ".lime" || name === "..lime" || name.startsWith(".")) {
    throw new Error("Choose a name that starts with a letter or number.");
  }
  if (!/^[A-Za-z0-9 _.-]+\.lime$/i.test(name)) {
    throw new Error("Use only letters, numbers, spaces, dots, dashes and underscores.");
  }
  return name;
}

export function createWorkspaceFile(files: WorkspaceFile[], requestedName: string): WorkspaceFile {
  const name = normalizeFileName(requestedName);
  if (files.some((file) => file.name.toLowerCase() === name.toLowerCase())) {
    throw new Error(`"${name}" is already open.`);
  }
  return { name, content: "", saved: false };
}

export function restoreWorkspace(raw: string | null, fallback: WorkspaceFile[]): WorkspaceFile[] {
  if (!raw) return fallback.map((file) => ({ ...file }));
  try {
    const value: unknown = JSON.parse(raw);
    if (!Array.isArray(value)) return fallback.map((file) => ({ ...file }));
    const restored: WorkspaceFile[] = [];
    const seen = new Set<string>();
    for (const item of value) {
      if (!item || typeof item !== "object") continue;
      const candidate = item as Partial<WorkspaceFile>;
      if (typeof candidate.name !== "string" || typeof candidate.content !== "string") continue;
      let name: string;
      try { name = normalizeFileName(candidate.name); } catch { continue; }
      const key = name.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      restored.push({ name, content: candidate.content, saved: candidate.saved !== false });
    }
    return restored.length ? restored : fallback.map((file) => ({ ...file }));
  } catch {
    return fallback.map((file) => ({ ...file }));
  }
}

export function serializeWorkspace(files: WorkspaceFile[]): string {
  return JSON.stringify(files);
}

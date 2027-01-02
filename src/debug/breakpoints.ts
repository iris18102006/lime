export function toggle(lines: Set<number>, line: number): Set<number> {
  const next = new Set(lines);
  if (!next.delete(line)) next.add(line);
  return next;
}

export function serialize(all: Map<string, Set<number>>): string {
  return JSON.stringify([...all].map(([file, lines]) => [file, [...lines]]));
}

// bad or missing saved data just means no breakpoints
export function deserialize(text: string | null): Map<string, Set<number>> {
  try {
    const entries: [string, number[]][] = JSON.parse(text ?? "[]");
    return new Map(entries.map(([file, lines]) => [file, new Set(lines)]));
  } catch {
    return new Map();
  }
}

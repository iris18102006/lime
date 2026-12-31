export function toggle(lines: Set<number>, line: number): Set<number> {
  const next = new Set(lines);
  if (!next.delete(line)) next.add(line);
  return next;
}

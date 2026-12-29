export type SearchMatch = {
  index: number;
  line: number;
  column: number;
};

export function findOccurrences(source: string, query: string): SearchMatch[] {
  if (!query) return [];
  const matches: SearchMatch[] = [];
  let from = 0;
  while (from <= source.length - query.length) {
    const index = source.indexOf(query, from);
    if (index < 0) break;
    const before = source.slice(0, index);
    const line = before.split("\n").length;
    const column = index - before.lastIndexOf("\n");
    matches.push({ index, line, column });
    from = index + query.length;
  }
  return matches;
}

export function replaceOccurrences(source: string, query: string, replacement: string): {
  content: string;
  count: number;
} {
  if (!query) return { content: source, count: 0 };
  const matches = findOccurrences(source, query);
  return {
    content: source.split(query).join(replacement),
    count: matches.length,
  };
}

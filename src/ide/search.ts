export type SearchMatch = {
  index: number;
  line: number;
  column: number;
};

export function findOccurrences(source: string, query: string): SearchMatch[] {
  if (!query) return [];
  const haystack = source.toLocaleLowerCase();
  const needle = query.toLocaleLowerCase();
  const matches: SearchMatch[] = [];
  let from = 0;
  while (from <= source.length - query.length) {
    const index = haystack.indexOf(needle, from);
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
  const matches = findOccurrences(source, query);
  if (!matches.length) return { content: source, count: 0 };
  let content = "";
  let cursor = 0;
  for (const match of matches) {
    content += source.slice(cursor, match.index) + replacement;
    cursor = match.index + query.length;
  }
  return { content: content + source.slice(cursor), count: matches.length };
}

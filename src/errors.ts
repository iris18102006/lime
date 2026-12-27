/**
 * Turns an error into a friendly message that shows the broken line:
 *
 *   [line 2] Expected variable name
 *     2 | let = 5
 *       |     ^
 */
export function explain(error: unknown, source: string): string {
  if (!(error instanceof Error)) return String(error);

  const line = Number(error.message.match(/line (\d+)/)?.[1] ?? 0);
  const code = source.split("\n")[line - 1];
  if (code === undefined) return error.message;

  const gutter = `  ${line} | `;
  let result = `${error.message}\n${gutter}${code}`;

  // only syntax errors know the exact column
  const col = (error as { col?: number }).col;
  if (col) {
    result += `\n${" ".repeat(gutter.length - 2)}| ${" ".repeat(col - 1)}^`;
  }
  return result;
}

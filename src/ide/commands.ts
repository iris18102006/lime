export type IDECommand = {
  id: string;
  label: string;
  group: "File" | "Edit" | "Run" | "View";
  shortcut?: string;
};

export const IDE_COMMANDS: IDECommand[] = [
  { id: "new-file", label: "New File", group: "File", shortcut: "Ctrl N" },
  { id: "open-file", label: "Open File…", group: "File" },
  { id: "save-file", label: "Save Active File", group: "File", shortcut: "Ctrl S" },
  { id: "close-file", label: "Close Active File", group: "File", shortcut: "Ctrl W" },
  { id: "run", label: "Run Active File", group: "Run", shortcut: "Ctrl Enter" },
  { id: "debug", label: "Debug Active File", group: "Run", shortcut: "F9" },
  { id: "stop", label: "Stop Execution", group: "Run" },
  { id: "clear-output", label: "Clear Output", group: "Run" },
  { id: "toggle-explorer", label: "Toggle Explorer", group: "View" },
  { id: "focus-search", label: "Search Workspace", group: "Edit", shortcut: "Ctrl Shift F" },
  { id: "go-to-line", label: "Go to Line…", group: "Edit", shortcut: "Ctrl G" },
];

export function filterCommands(query: string): IDECommand[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return IDE_COMMANDS;
  return IDE_COMMANDS.filter((command) =>
    `${command.label} ${command.group} ${command.id}`.toLowerCase().includes(normalized),
  );
}

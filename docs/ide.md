# Lime IDE

The browser IDE is part of the Lime Vite app. It uses the same lexer, parser and interpreter as the CLI, so editor diagnostics and execution follow the language implementation rather than a separate approximation.

## Working in the IDE

- **Explorer:** switch between open files and load a built-in example.
- **Tabs:** keep multiple files open; the dot marks unsaved changes.
- **Editor:** syntax colours, line numbers, automatic indentation and Lime completions.
- **Problems:** parser and lexer diagnostics update as you type. Select a problem to move the caret to its location.
- **Run:** execute the active file in a dedicated Web Worker. The worker has an instruction budget; Stop terminates it immediately.
- **Search:** find text across open files, jump to matches, and replace all literal matches across the workspace.
- **Output:** copy program output or clear the panel without changing the source.

## Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| Ctrl/Cmd + Enter | Run active file |
| Ctrl/Cmd + S | Save workspace |
| Ctrl/Cmd + N | Create a file |
| Ctrl/Cmd + P | Switch to an open file |
| Ctrl/Cmd + W | Close the active file |
| Ctrl/Cmd + G | Go to a line |
| Ctrl/Cmd + Shift + P | Open the command palette |
| Ctrl/Cmd + Shift + F | Focus workspace search |
| Tab | Accept a completion, or indent by two spaces |
| Enter | Accept a selected completion, or insert an indented newline |
| Escape | Close the completion list |

## Command palette

Use the command palette to run file, editor, run and view actions without leaving the keyboard. Search by command name or group, then use the arrow keys and Enter to choose an action. Open it with Ctrl/Cmd + Shift + P.

## Workspace storage

The editor automatically pairs brackets and quotes, skips over an existing closing character, and removes an empty pair with Backspace. Workspace search is case-insensitive and literal; Replace All asks for confirmation before changing open files.\n\nThe browser workspace is stored in local storage for the current browser profile and origin. Use **Save** to mark the active file as saved. Use **Open** to import a local `.lime` or text file. The IDE does not upload local files to a server.

## Development

Run `npm install`, then `npm run dev`. Run `npm test` for the language and editor-service tests, and `npm run build` to type-check and build the production app.

The IDE language helpers live in `src/ide/language.ts`. They call Lime's lexer and parser directly; keep the keyword and built-in completion lists aligned with the interpreter's actual language surface.

## Code navigation

Hover a builtin for its docs and type `(` for parameter hints. F12 goes to a definition, Shift+F12 lists references and F2 renames. Rename and references match by name within one file, so two variables with the same name in different scopes change together.

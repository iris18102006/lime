# Debugger core

`record(source)` runs a program once and saves every step: line, call depth, visible variables and output so far.
Because the run is recorded, you can step backwards as well as forwards.

A debug run stops after 5,000 statements, because every step keeps a snapshot of the variables.

## In the IDE

Click the gutter to set a breakpoint and press F9 to start. The session opens on the first breakpoint the run reaches. The panel has Continue, Over, Into, Out, Back and Stop. The editor is read-only until you stop.

The output includes everything printed before the highlighted line runs, so the last line's own output is not shown.

Shortcuts: F8 continue, F10 over, F11 into, Shift+F11 out, Shift+F10 back.

Drag the timeline to jump to any step. Changed variables are underlined, and breakpoints are saved in the browser.

Reverse (Shift+F8) runs back to the previous breakpoint. Start and End jump to either side of the run.

Click a variable to jump to its next change, hover it to see past values, or filter the list by name.

Breakpoints move with your edits. Escape ends a session, and Copy output copies what has printed so far.

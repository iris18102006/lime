# Debugger core

`record(source)` runs a program once and saves every step: line, call depth, visible variables and output so far.
Because the run is recorded, you can step backwards as well as forwards. The IDE controls are not built yet.

Runs are limited to 2,000,000 statements. Snapshotting every step is memory hungry, so long loops need a lower cap.

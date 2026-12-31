# Debugger core

`record(source)` runs a program once and saves every step: line, call depth, visible variables and output so far.
Because the run is recorded, you can step backwards as well as forwards. The IDE controls are not built yet.

A debug run stops after 5,000 statements, because every step keeps a snapshot of the variables.

# Boolfuck Search

## Equivalence Rules

Rules that identify **structurally different programs** that behave the same.

### Tree Normal Form

When a root while loop closes, run the program. Stop generator iff the program times out.

The program can either generate a string of moves and toggles, or start a while loop. Append a null instruction at the end of the program. When a pair of brackets is generated, a null instruction to its body. The code simulates the program at each iteration. If the program pauses at an null instruction, extend it. Remove null instructions when completed. **TODO**

Two rules fix how a program starts:

- **First Toggle** — Every program starts with `*`. A program starting with a loop never runs it, since the first cell holds `0`, so that loop is dead code in front of the run. A program starting with a move spends one step shifting the head onto a cell that is `0` anyway, and that step can be traded: `>Q` runs one step more than `Q`, and so does `Q*`, of the same size. Applying that trade until the leading moves are gone, a program starting with `<` is matched by a same-size program starting with `>`.
- **First Move** — The first move of a program is `>` and never `<`. Reflecting a program, swapping `<` and `>`, leaves its run unchanged, since the tape extends in both directions and starts blank. A program that never moves is its own reflection and is kept.

### Cancelling Moves

`><` and `<>` bring the head back to the cell it left and touch no cell on the way, so the pair leaves the tape, the head and the state exactly as they were: it does nothing and only costs 2 steps. The search never writes a move right after the opposite one, and the rule holds inside a loop too, where the pair cancels on every pass.

Only adjacent moves cancel. `>*<` is kept, because the head does end one cell further right and the `*` in between has already changed the tape.

### Cancelling Toggles

`**` toggles the same cell twice, which puts it back to the value it had, so the pair does nothing and only costs 2 steps: `****` burns 4 steps to reach the same empty tape `**` reaches in 2. The search never writes a toggle right after a toggle.

### Stacked Brackets

A loop that holds nothing but a loop, `[[X]]`, is never enumerated. The outer `[` and the inner `[` read the same cell, since nothing moves the head in between, and the inner `]` falls through only on a `0` that the outer `]` then reads too, so the outer loop can never repeat its body, and the pair only costs an instruction: `*[[>]]` and `*[>]` both halt in 2 steps leaving the same tape.

The search applies the rule to the general case, dropping the `]` of any loop whose body starts with a `[` and ends with a `]`: `*[[>]*[<]]` and `*[[>]*[>]]` give way to `*[>]*[<]` and `*[>]*[>]`, which run the same 5 and 4 steps.

### Empty Brackets

`[]` is a loop with an empty body. On a `0` the `[` skips it, and on a `1` the `]` jumps straight back to its `[` forever, without touching the tape, so `[]` either does nothing or never ends. The search never writes an empty loop.

### Unused Brackets

When a while loop is completed, the pointed value stay at zero so a new while loop cannot start immediately after.

## Deciders

A **decider** proves a program **does not halt**.

### Cycler

A **cycler** comes back to the same **configuration** (same state, same head position and same tape), so it repeats that configuration forever.

The decider (`decide` in `cycler.js`) simulates the program and saves one snapshot of the state, the head and the tape per phase, at doubling step counts (4, 8, 16, …), so it detects cycles of any period and preperiod while keeping a single configuration in memory. After every step it compares the current configuration with that snapshot, and a match proves that the run is repeating, so the program is nonhalting. A program that halts before its first match is decided as halting.

Example: `*[>*<]` toggles the first cell, moves right, toggles the cell in front and moves back onto the first cell, which stays at 1, so the run reaches the same state, head and tape every 6 steps (`results.md`).

### Translated Cycler

A **translated cycler** repeats the same cycle while its tape keeps growing, so the tape as a whole never repeats and the cycler decider cannot see a match.

The decider (`decide` in `translatedCycler.js`) watches the head **break a record**, that is, step outside the part of the tape the run has written. On a record it saves the state and the tape, then measures the **distance** the head travels back towards the interior before it breaks a record again. When the head breaks a new record on the same side, in the same state, and the cells within that distance of the record match the saved ones, the run is repeating the same cycle one record further out, so the program is nonhalting. The snapshot is refreshed when the head switches sides and at doubling step counts (4, 8, 16, …), and a program that halts before a match is decided as halting.

Example: `*[>*]` toggles the first cell, then moves right and toggles the cell it lands on, over and over: every pass is the previous one shifted one cell right and the tape grows without bound (`results.md`).

### Bouncer

TODO: the holdouts of BlF(7) and BlF(8) are all bouncers, which grow their tape at one or both edges while the head alternates between those edges, so neither decider sees a repetition (`results.md`).

## Accelerated Simulation

Rules used to **speed up** halting (or not) programs execution.

Not implemented yet.

## See Also

- [Cycler](https://wiki.bbchallenge.org/wiki/Cycler)
- [Translated cycler](https://wiki.bbchallenge.org/wiki/Translated_cycler)
- [Bouncer](https://wiki.bbchallenge.org/wiki/Bouncer)
- [Tree Normal Form](https://wiki.bbchallenge.org/wiki/Tree_Normal_Form)

# Boolfuck Specification

## Composition

- **Tape:** a tape of cells that extends infinitely in both directions. Every cell holds one bit and starts at 0.
- **Head:** the pointer to the cell the run is on.
- **Program:** a list of instructions, run from first to last.
- **Instructions:** there are only four kinds: **toggle**, **move left**, **move right** and **while-loops**.

### Program Format

Write the instructions in the order they run, with no separator. Spaces do not matter. Any other character is not an instruction: the run walks past it without doing anything.

Examples:

- `*` toggles the first cell.
- `*[*<]` toggles the first cell, then, while the cell under the head is 1, toggles that cell and moves left.

A program with an unmatched bracket is stuck: the run never finds the other end of the loop and never walks past the last instruction.

## Execution

A run starts on the first cell, with every cell at 0, and executes the instructions in order:

- **Toggle** (`*`): flips the bit of the cell under the head.
- **Move left** (`<`): moves the head one cell left.
- **Move right** (`>`): moves the head one cell right.
- **While-loop** (`[instructions]`): on `[`, reads the cell under the head: when it is 0, the run jumps to the instruction after the matching `]`, and when it is 1, it runs the instructions inside. On `]`, reads the cell under the head: when it is 1, the run jumps back to the instruction after the matching `[`, and when it is 0, it runs on after the `]`. Loops may be nested.
- **Halting:** the run halts when it walks past the last instruction, which is the only way to halt.

Example: `*>*[*<]` takes 7 steps:

```txt
// Simulation
start 0>00 → 0>10 → 01>00 → 01>10 → 01>00 → 0>100 → 0>000 → 0>0000 → halt
```

Each frame is the tape with one empty cell on each side of the written cells, and `>` marks the cell under the head.

## Function

`BlF(n)` is the largest number of steps a halting program of size `n` can take.

- **Size:** `*`, `>`, `<` and `[` count as one instruction each, and `]` counts as none.
- **Steps:** every toggle and every move counts as one step, and reading a loop bracket, `[` or `]`, is free.
- **Halting:** the step that walks past the last instruction does not count, so every halting program of the search takes at least 1 step.

The [Boolfuck](https://wiki.bbchallenge.org/wiki/Boolfuck) page of the Busy Beaver Wiki instead defines its Busy Beaver function as the largest number of `1`s a halt leaves on the tape.

## See Also

- [Boolfuck](https://wiki.bbchallenge.org/wiki/Boolfuck)
- [CounterScript](https://wiki.bbchallenge.org/wiki/CounterScript)

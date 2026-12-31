# Boolfuck Results

## Champions

| Domain | Runtime | Champion |
| - | - | - |
| BlF(1) | = 1 | `*` |
| BlF(2) | = 2 | `**` |
| BlF(3) | = 3 | `***` |
| BlF(4) | = 4 | `****` |
| BlF(5) | = 5 | `*****` |
| BlF(6) | = 7 | `*>*[*<]` |
| BlF(7) | = 11 | `*[>*>*<]` |
| BlF(8) | = 18 | `*[>*[<]>>]` |
| BlF(9) | ≥ 22 | `*[>*>>*<<]` |
| BlF(10) | ≥ 49 | `*[>*[<<*<]>]` |
| BlF(11) | ≥ 87 | `*[>*>*[<*<]>]` |
| BlF(12) | ≥ 175 | `*[[>*[<<<]>]>>]` |

## Holdouts

| Domain | Holdouts |
| - | - |
| BlF(7) | 1 |
| BlF(8) | 6 |
| BlF(9) | 26 |
| BlF(10) | 138 |
| BlF(11) | 697 |
| BlF(12) | 3,477 |

## BlF(4)

### Translated Cycler — `*[>*]`

The only nonhalting program of the domain, and the reason the translated cycler decider is needed. It toggles the first cell, then moves right and toggles the cell it lands on, over and over: the head walks right forever, the tape grows with it, so no configuration ever repeats, but every pass is the previous one shifted one cell right.

```txt
// Simulation
start >000 → >100 → 1>00 → 1>10 → 11>0 → 11>1
```

## BlF(5)

### Champion — `*>*>*`

Toggles the first three cells, moving right between them, for a runtime of 5, the largest of the domain, which is decided exactly.

### Cycler — `*[>*<]`

Toggles the first cell, then loops moving right, toggling the cell in front and moving back onto the first cell, which stays at 1, so the loop never exits. The state, the head and the tape come back to the same values every 6 steps, which the cycler decider detects; the head never leaves the written cells, so the translated cycler decider never breaks a record.

```txt
// Simulation
start >00 → >10 → 1>0 → 1>1 → >11 → 1>1 → 1>0 → >10
```

## BlF(6)

### Busy Beaver — `*>*[*<]`

Toggles the first two cells, then loops while the cell under the head is 1, toggling that cell and moving one cell left: it clears both 1s and leaves the loop on the empty cell to their left. It takes 7 steps, the largest runtime of the domain, and the domain is the first to need both deciders: 33 of its 323 programs are decided only by the translated cycler decider and 7 only by the cycler decider.

```txt
// Simulation
start 0>00 → 0>10 → 01>0 → 01>1 →
01>0 → 0>10 → 0>00 → >000 halt
```

### Multi-Period Translated Cycler — `*[[>]*<]`

Sets the first cell, then every pass walks the head right across the block of 1s with `[>]` to the first empty cell, sets a 1 there and steps one cell back. The block grows one cell per pass and the head starts one cell further right, so every pass is the previous one shifted one cell right.

```txt
// Trajectory
>110 → 1>10 → 11>0 → 11>1 → 1>11
```

## BlF(7)

### Busy Beaver — `*[>*>*<]`

Sets the first cell, then every pass toggles the cell one step right of the head and the cell two steps right, and steps back one, so the head ends each pass one cell further right. The second pass walks onto the cell the first pass set, toggles it back to 0 and the loop exits there, for a runtime of 11 steps.

```txt
// Trajectory
start >1000 → 1>110 → 11>01 halt
```

### Bouncer — `*[>*[<]*]`

The only holdout of the domain. Every pass toggles the cell one step right of the head, then the inner `[<]` loop walks the head left across the block of 1s to the first empty cell, where the outer `*` sets a new 1 that the `]` reads, so the loop repeats. The block grows on the right whenever the head steps outside it and on the left whenever the sweep leaves it, so the head bounces between two edges that keep moving outwards and nothing ever repeats.

```txt
// Trajectory
01…>10 → 01…1>0 → 01…1>1 → >01…11
>11 → 1>1 → 1>0 → 1>1
```

## BlF(8)

### Busy Beaver — `*[>*[<]>>]`

Sets the first cell, then every pass toggles the cell one step right of the head, sweeps the head left across the block of 1s with `[<]` and steps right twice, which brings it back onto the second cell of the block, still a 1. On the third pass it toggles a 1 back to 0, the sweep is skipped and the two steps land the head on an empty cell, so the loop exits after 18 steps.

```txt
// Trajectory
start 0>10000 → 01>1000 → >011000 → 01>1000 → 011>100 →
>011100 → 01>1100 → 011>000 → 01100>0 halt
```

### Uni-Sided Bouncer — `*[[>]*[<]>]`

The inner `[>]` loop walks the head right across the block of 1s to the first empty cell, the `*` sets a 1 there and the inner `[<]` loop sweeps the head back across the whole block to one cell left of it, where the last `>` puts the head back on the first cell. Every pass sets one more cell on the right edge and the sweep gets one cell longer, so each pass costs two steps more than the last (6, 13, 22, 33, 46, …) and the tape only grows to the right.

```txt
// Trajectory
01…1>00 → 01…1>10 → >01…110 → >11…110 → 11…11>0
```

## BlF(9)

### Champion — `*[>*>>*<<]`

Sets the first cell, then every pass starts one cell further right, toggles the cell it lands on and the cell two steps right, and steps back two: the 1s it leaves are two cells apart. The third pass toggles the 1 of the first pass back to 0, so the `]` reads a 0 and the run halts after 22 steps.

```txt
// Trajectory
start >100000 → 1>10100 → 11>1110 → 111>011 halt
```

### Multi-Period Bouncer — `*[>>*[<<]*]`

The loop steps the head two cells right and toggles the cell it lands on, then the inner `[<<]` loop walks the head two cells at a time back while those cells are 1, and the last `*` toggles the cell it stops on. Every displacement is two cells, so the block alternates `1010…` and grows on both edges while the head bounces across it, which neither decider can see.

Other: `*[>[<]*>*<]`

## BlF(10)

### Champion — `*[>*[<<*<]>]`

Runs for at least 49 steps in 8 passes. Every pass toggles the cell one step right of the head, then the inner `[<<*<]` loop moves the head three cells left and toggles the cell in between, while the cell it lands on is 1, and the pass ends with one step right. The toggles build a pattern that alternates 1s and 0s, and the run halts when a pass lands on a 0 that the head walks away from, leaving a 1 at cell -4 and four 1s from cell 0 to cell 3.

## BlF(11)

### Champion — `*[>*>*[<*<]>]`

Runs for at least 87 steps in 10 passes. Every pass steps right twice, toggling each cell it lands on, then the inner `[<*<]` loop walks the head two cells left at a time, toggling the cell in between, while the cell it lands on is 1, and the pass ends with one step right. The passes leave groups of `100` that later passes fill in, and the run halts when the outer loop lands on a 0, with 1s left on cells 1, 4 and 7.

## BlF(12)

### Champion — `*[[>*[<<<]>]>>]`

Runs for at least 175 steps in 12 passes. The outer loop runs a loop that steps right and toggles the cell it lands on, then the inner `[<<<]` loop walks the head three cells left at a time while those cells are 1, and the pass ends with two steps right. The passes fill in and grow a pattern of 1s and 0s, and the run halts when the outer loop steps onto a 0.

## See Also

- [Boolfuck](https://wiki.bbchallenge.org/wiki/Boolfuck)
- [Cycler](https://wiki.bbchallenge.org/wiki/Cycler)
- [Translated cycler](https://wiki.bbchallenge.org/wiki/Translated_cycler)
- [Bouncer](https://wiki.bbchallenge.org/wiki/Bouncer)

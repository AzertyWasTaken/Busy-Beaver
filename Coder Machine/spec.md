# Coder Machine Specification

## Composition

- A bi-infinite **tape** (a sequence of cells, infinite in both directions). Each cell holds one **symbol**: `0`, `1`, `2`, …

- A **head** pointing at one of the tape cells.

- A **code** consisting of a table of **transitions**.

  - Each transition has sequence of **writes** and **moves** instructions.
  - A transition may be **undefined** (left empty): reaching one halts the machine.

## Execution

- The machine starts out with the **head** on a starting cell and the **tape** consisting of a sequence of all zeros.

- At each step of the computation, the machine **reads** the symbol in the cell pointed by the **head**, and based on its current **symbol** it read, it looks up the corresponding **transition** in the **code** and applies its instructions:

  - R moves the head one cell right.
  - L moves the head one cell left.
  - A number replace the symbol currently read with the number itself.

- The machine halts when the looked up transition is undefined.

## Function

The maximum step function *BBC(n)* is the largest number of steps that any *n*-instruction coder machine takes before halting.

- Machines that never reach an undefined transition run forever and are not counted.

The halting/undefined transition counts as a step.

## See Also

- [Busy Beaver Coder](https://wiki.bbchallenge.org/wiki/Busy_Beaver_Coder)

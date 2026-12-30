# Coder Machine Search

## Equivalence rules

Rules that skip **structurally different programs** that behave the same.

### TNF enumeration

### Group symbols

### Mirror

### Cancelling symbols

### Cancelling moves

### Duplicate rules

### Self writing symbols

### Single symbols

### Ending symbols

### Three left or right sections

### No writes sections

## Deciders

A **decider** proves a program **does not halt**.

### Cycler

A TM is a cycler if it visits the same **configuration** twice. The machine is deterministic, so the second visit repeats the first visit's future forever: it is stuck in a cycle of **period** *p* steps and never halts.

The decider compares the current configuration against a saved one. To catch any period, it saves a snapshot at every power-of-two step count and compares it with the configuration at every even step.

### Translated cycler

A program is a translated cycler if it repeats its behavior while shifting it across the tape: the same cycle plays again, **offset** by *d* cells and **period** *p* steps later. A cycler is the special case with offset 0.

We say a program **breaks a record** when it visits a tape cell that was never visited before. The decider compares record configurations:

- If two records on the same side happen in the same state, and the tape content within distance *L* of the record position is the same in both configurations, then the machine cannot tell them apart.
- *L* is the farthest distance the head reached away from the record position between the two records: between two records the head never strays farther, so the cycle repeats shifted forever, breaking a new record each period. The machine never halts.

As in the cycler decider, records are saved at power-of-two step counts.

## Accelerated simulation

Rules used to **speed up** halting (or not) programs execution.

Not implemented yet.

## See Also

N/A

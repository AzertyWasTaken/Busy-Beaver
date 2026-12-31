# TODO

## Update log

- Base template
- No empty brackets
- Cycler decider
- No self-canceling moves
- No self-canceling bit
- Translated cycler decider
- Enumerate BlF(12)
- Update format
- First move must be `>`
- No stacked brackets
- Display top bracket id
- Unused brackets pruning

## Enumeration

- [ ] Fix unmatched loop runner.js
- [ ] Bouncer decider

### TNF enumeration

Loop can have undefined body.

### Revamp while-loops

When an open loop is appended, add the closed loop to the stack.
Push the closed loop when the loop is completed.
Open loop with no closed loop goto the program end. (TNF)
Runner supports stack. (TNF)

## Documentation

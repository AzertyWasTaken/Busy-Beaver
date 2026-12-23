"use strict";
export function newProgram(code, maxSteps) {
    let lTape = [];
    let rTape = [];
    let head = 0;

    let steps = 0;
    let status = "running";

    function readCell() {
        return (head < 0 ? lTape[-head - 1] : rTape[head]) ?? 0;
    }

    function setCell(symbol) {
        if (head < 0) {
            lTape[-head - 1] = symbol;
        } else {
            rTape[head] = symbol;
        }
    }

    function step() {
        if (status !== "running") return;

        // Increment steps count
        steps++;
        if (steps > maxSteps) {
            status = "timed out";
            return;
        }

        // Get current instruction
        const symbol = readCell();
        const instruction = code?.[symbol];

        // Check if the machine halted
        if (!instruction || instruction.length === 0) {
            status = "halted";
            return;
        }

        // Update the machine
        for (const instr of instruction) {
            switch (instr) {
                case "R": head++; break;
                case "L": head--; break;
                default: setCell(instr); break;
            }
        }
        return;
    }

    return {
        step,
        get steps() {return steps;},
        get status() {return status;},
        get head() {return head;},
        get tape() {return [...lTape.toReversed(), ...rTape];},
        get offset() {return lTape.length;},
    };
}

export function decide(code, maxSteps) {
    const prog = newProgram(code, maxSteps);
    while (prog.status === "running") prog.step();

    return prog.status === "halted"
    ? ["halted", prog.steps]
    : ["undecided"];
}

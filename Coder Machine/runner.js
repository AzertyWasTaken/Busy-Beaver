"use strict";
export function newProgram(code, maxSteps) {
    let lTape = [];
    let rTape = [];
    let head = 0;

    let steps = 0;
    let status = "running";
    let isRecord = true;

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
        if (steps > maxSteps) return status = "timed out";

        // Get current instruction
        const symbol = readCell();
        if (typeof symbol !== "number") return status = "paused";

        // Check if the machine halted
        const rule = code?.[symbol];
        if (!rule || rule.length === 0) return status = "halted";

        // Update the machine
        isRecord = false;
        for (let index = 0; index < rule.length; index++) {
            const instr = rule[index];
            switch (instr) {
                case "R": head++; break;
                case "L": head--; break;
                default: setCell(
                    instr === null
                    ? [symbol, index]
                    : instr
                ); break;
            }
            if (
                head < 0
                ? head <= -lTape.length - 1
                : head >= rTape.length
            ) isRecord = true;
        }
        return;
    }

    return {
        step,
        get status() {return status;},
        get steps() {return steps;},
        get symbol() {return readCell();},
        get head() {return head;},
        get tape() {return [...lTape.toReversed(), ...rTape];},
        get offset() {return lTape.length;},
        get isRecord() {return isRecord},
    };
}

export function decide(code, maxSteps) {
    const prog = newProgram(code, maxSteps);
    while (prog.status === "running") prog.step();

    return prog.status === "halted"
    ? ["halted", prog.steps]
    : ["undecided"];
}

"use strict";
import {newProgram} from "../runner.js";

function toValue(symbol) {
    return Array.isArray(symbol) ? null : (symbol ?? 0);
}

function compare(a, b) {
    if (a.length !== b.length) return false;

    for (let i = 0; i < a.length; i++) {
        if (toValue(a[i]) !== toValue(b[i])) return false;
    }
    return true;
}

export function decide(code, maxSteps) {
    const program = newProgram(code, maxSteps);
    let prev;
    let phase = 2;

    while (true) {
        program.step();
        const status = program.status;
        if (status === "halted") return ["halted", program.steps];
        if (status !== "running") return ["undecided"];

        const tape = program.tape;
        const head = program.head;

        if (
            prev
            && compare(prev.tape, tape)
            && prev.head === head
        ) return ["nonhalting"];

        if (program.steps >= 2**phase) {
            prev = {tape, head};
            phase++;
        }
    }
}

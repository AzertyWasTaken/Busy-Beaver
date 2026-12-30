"use strict";
import {newProgram} from "../runner.js";

export function enumerate(maxSize, maxSteps) {
    const code = [[]];

    function* nextInstruction(currSize, currSymbol, firstMove) {
        if (currSize > maxSize) return;

        const rule = code[currSymbol];
        const prevRule = rule.at(-1);

        // Extend the current production rule
        if (typeof prevRule !== "number" && prevRule !== null) {
            rule.push(null);
            yield* nextInstruction(currSize + 1, currSymbol, firstMove);
            rule.pop();
        }

        if (prevRule !== "L") {
            rule.push("R");
            yield* nextInstruction(currSize + 1, currSymbol, false);
            rule.pop();
        }

        if (prevRule !== "R" && !firstMove) {
            rule.push("L");
            yield* nextInstruction(currSize + 1, currSymbol, firstMove);
            rule.pop();
        }

        // Start a new rule if it is reachable
        if (
            rule.length > 0
            && code.some((r) => r.length === 0 || r.includes(null))
        ) {
            yield* nextRule(currSize, firstMove);
        }
    }

    function* nextRule(currSize, firstMove) {
        // Run the program until an halting symbol
        const prog = newProgram(code, maxSteps);
        while (prog.status === "running") prog.step();

        // Check if the machine is nonhalting
        if (prog.status === "timed out") {
            const haltCount = code.filter((r) => r.length === 0).length;
            if (haltCount === 1 || code.some((r) => r.includes(null))) yield [code];
            return;
        }

        if (prog.status === "paused") {
            const [symbol, index] = prog.symbol;
            const rule = code[symbol];

            // Extend the current production rule
            const maxSymbol = code.length - 1;
            for (let sym = 0; sym <= maxSymbol + 1; sym++) {
                const newSymbol = sym > maxSymbol;
                if (newSymbol) code.push([]);

                rule[index] = sym;
                yield* nextRule(currSize, firstMove);
                rule[index] = null;

                if (newSymbol) code.pop();
            }
            return;
        }

        // Check if the code is full
        if (currSize >= maxSize) {
            const haltCount = code.filter((r) => r.length === 0).length;
            if (haltCount === 1) yield [code, prog.steps];
            return;
        }

        yield* nextInstruction(currSize, prog.symbol, firstMove);
    }

    return nextInstruction(0, 0, true);
}

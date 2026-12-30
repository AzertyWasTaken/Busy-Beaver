"use strict";
import {newProgram} from "./runner.js";

function compare(a, b) {
    if (a.length !== b.length) return false;

    for (let i = 0; i < a.length; i++) {
        if (a[i] !== b[i]) return false;
    }
    return true;
}

export function enumerate(maxSize, maxSteps) {
    const code = [[]];

    function getMoveOffset(rule, index) {
        let move = 0;
        for (let i = 0; i < index; i++) {
            const element = rule[i];
            if (element === "R") move++
            else if (element === "L") move--;
        }
        return move;
    }

    function hasDuplicate(symbol) {
        const currRule = code[symbol];
        if (currRule.includes(null)) return false;

        for (let index = 0; index < code.length; index++) {
            if (index === symbol) continue;
            if (compare(currRule, code[index])) return true;
        }
        return false;
    }

    function* nextInstruction(currSize, currSymbol, firstMove, direction, dirCount, moveOffset) {
        if (currSize > maxSize) return;
        const cannotWrite = direction === "R" && moveOffset <= 0
        || direction === "L" && moveOffset >= 0
        if (
            dirCount >= 3
            && (
                !cannotWrite
                || direction === "L" && moveOffset === 0
            )
        ) return;

        const rule = code[currSymbol];
        const prevRule = rule.at(-1);

        // Extend the current production rule
        if (
            typeof prevRule !== "number"
            && prevRule !== null
            && !cannotWrite
        ) {
            rule.push(null);
            yield* nextInstruction(currSize + 1, currSymbol, firstMove, direction, dirCount, moveOffset);
            rule.pop();
        }

        if (prevRule !== "L") {
            rule.push("R");
            const dirCountInc = direction !== "R" ? 1 : 0;
            yield* nextInstruction(currSize + 1, currSymbol, false, "R", dirCount + dirCountInc, moveOffset + 1);
            rule.pop();
        }

        if (prevRule !== "R" && !firstMove) {
            rule.push("L");
            const dirCountInc = direction !== "L" ? 1 : 0;
            yield* nextInstruction(currSize + 1, currSymbol, firstMove, "L", dirCount + dirCountInc, moveOffset - 1);
            rule.pop();
        }

        // Start a new rule if it is reachable
        if (
            rule.length > 0
            && code.some((r) => r.length === 0 || r.includes(null))
        ) {
            // Might disqualify small busy beavers
            if (rule.length === 1 && rule[0] === null) return;
            if (hasDuplicate(currSymbol)) return;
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
            const moveOffset = getMoveOffset(rule, index);

            // Extend the current production rule
            const maxSymbol = code.length - 1;
            for (let sym = 0; sym <= maxSymbol + 1; sym++) {
                if (moveOffset === 0 || index === rule.length - 1)
                    if (sym === symbol) continue;

                const newSymbol = sym > maxSymbol;
                if (newSymbol) code.push([]);

                rule[index] = sym;
                if (!hasDuplicate(symbol))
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

        yield* nextInstruction(currSize, prog.symbol, firstMove, null, 0, 0);
    }

    return nextRule(0, true);
}

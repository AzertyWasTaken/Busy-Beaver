"use strict";
const FLIP = 0;
const LOOP_OPEN = 3;
const LOOP_CLOSE = 4;

export function enumerate(maxSize) {
    const code = [FLIP];

    function* nextInstruction(currSize, stack) {
        // Check if the code is full
        if (currSize >= maxSize && stack === 0) {
            yield [code];
            return;
        }

        // Enumerate every possible decrements
        for (let instr = 0; instr < 5; instr++) {
            if (instr === LOOP_CLOSE) {
                // Mismatched brackets
                if (stack === 0) continue;

                // Empty brackets
                if (code.at(-1) === LOOP_OPEN) continue;
            }

            // Program length limit
            if (instr !== LOOP_CLOSE && currSize >= maxSize) continue;

            const instrSize = instr === LOOP_CLOSE ? 0 : 1;
            const nextStack = instr === LOOP_OPEN ? 1
            : instr === LOOP_CLOSE ? -1 : 0

            code.push(instr);
            yield* nextInstruction(currSize + instrSize, stack + nextStack);
            code.pop();
        }
    }

    return nextInstruction(1, 0);
}

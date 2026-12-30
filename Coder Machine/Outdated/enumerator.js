"use strict";
export function enumerate(maxSize) {
    const code = [[]];

    function* nextRule(currSize, currSymbol, firstMove) {
        const rule = code[currSymbol];
        const maxSymbol = code.length - 1;
        const prevRule = rule.at(-1);

        // Check if the code is full
        if (currSize >= maxSize) {
            const haltCount = code.filter((r) => r.length === 0).length;
            if (haltCount === 1) yield [code];
            return;
        }

        // Extend the current production rule
        if (typeof prevRule !== "number") {
            for (let symbol = 0; symbol <= maxSymbol + 1; symbol++) {
                const newSymbol = symbol > maxSymbol;
                if (newSymbol) code.push([]);

                rule.push(symbol);
                yield* nextRule(currSize + 1, currSymbol, firstMove);
                rule.pop();

                if (newSymbol) code.pop();
            }
        }

        if (prevRule !== "L") {
            rule.push("R");
            yield* nextRule(currSize + 1, currSymbol, false);
            rule.pop();
        }

        if (prevRule !== "R" && !firstMove) {
            rule.push("L");
            yield* nextRule(currSize + 1, currSymbol, firstMove);
            rule.pop();
        }

        // Start a new rule if it is reachable
        if (currSymbol + 1 < code.length) {
            yield* nextRule(currSize, currSymbol + 1, firstMove);
        }
    }

    return nextRule(0, 0, true);
}

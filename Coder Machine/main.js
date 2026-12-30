"use strict";
import path from "path";
import url from "url";
import {enumerate} from "./tnfPruning.js";
import {newProgram} from "./runner.js";
import {unparse, parse} from "./parser.js";
import {fileWriter} from "../writer2.js";

// Deciders
import {decide as C} from "./Deciders/cycler.js";
import {decide as TC} from "./Deciders/translatedCycler.js";

const value = fileWriter(
    path.dirname(url.fileURLToPath(import.meta.url)),
    (size) => `BBC(${size}).txt`,
    enumerate,
    newProgram,
    parse,
    unparse
);

// Enum -- 8: 2.3s -- 9: 14.5s
// TNF -- 8: 3.3s -- 9: 16.8s
// TNFS -- 8: 1.9s -- 9: 6.3s
// TNFP -- 9: 2.3s -- 10: 7.5s
// TNFP2 -- 9: 1.7s -- 10: 5.8s
// TNFP3 -- 9: 1.4s -- 10: 4s

await value.newList(100_000, 100, false, [[TC, 100], [C, 100]], 14);

// await value.decideList(true, [[TC, 1_000]], 8);

// value.reviewDecider(1_000, [C, 1_000], 7);

// console.log(TC(parse("1RR1_2L_RR2LLL3L_2R4R_"), 1_000));

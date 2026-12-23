"use strict";
import path from "path";
import url from "url";
import {enumerate} from "./enumerator.js";
import {newProgram} from "./runner.js";
import {unparse, parse} from "./parser.js";
import {fileWriter} from "../writer2.js";

// Deciders
import {decide as R} from "./runner.js";

const value = fileWriter(
    path.dirname(url.fileURLToPath(import.meta.url)),
    (size) => `BBC(${size}).txt`,
    enumerate,
    newProgram,
    parse,
    unparse
);

await value.newList(100_000, 1_000, true, [[R, 1_000]], 2);

// await value.decideList(true, [[C, 100_000]], 9);

// value.reviewDecider(1_000, [C, 1_000], 7);

// console.log(IS(parse("101_20_1"), 1_000, 100, 20, 50));

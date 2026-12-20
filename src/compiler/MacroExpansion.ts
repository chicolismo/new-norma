import type { Block, Indexing, Inst, Label, Macro, Program, RegArg, RegParam } from "./Ast";

import { zip } from "./Utils";

const clone = structuredClone;

// let macroExpansionErrors: string[] = [];

function isMatch(macro: Macro, inst: Inst): boolean {
    return ((macro.type === "macroOp" && inst.type === "callOp")
        || (macro.type === "macroTest" && inst.type === "callTest"))
        && (macro.name === inst.name)
        && (macro.params.length === inst.args.length);
}

/*
export function reduce(program: Program): Inst[] {
    const block = combineProg(program);
    return block.instructions;
}
*/

function isMember(x: string, xs: string[]): boolean {
    return xs.includes(x);
    // return xs.some(y => y.isEqual(x));
}

function isEmpty(xs: any[]): boolean {
    return xs.length === 0;
}

function instLabel(inst: Inst): Label {
    return inst.label;
}

function instOutLabel1(inst: Inst): Label {
    switch (inst.type) {
        case "zero":
        case "callTest":
            return inst.ifTrue;
        default:
            return inst.next;
    }
}

function instOutLabel2(inst: Inst): Label {
    switch (inst.type) {
        case "zero":
        case "callTest":
            return inst.ifFalse;
        default:
            return inst.next;
    }
}

function mapLabels(f: (label: Label) => Label, list: Inst[]): Inst[] {
    const mappedInstructions: Inst[] = [];
    for (const inst of list) {
        const newInst = clone(inst);
        newInst.label = f(newInst.label);
        switch (newInst.type) {
            case "zero":
            case "callTest": {
                newInst.ifTrue = f(newInst.ifTrue);
                newInst.ifFalse = f(newInst.ifFalse);
                break;
            }
            default:
                newInst.next = f(newInst.next);
        }
        mappedInstructions.push(newInst);
        //     switch (inst.type) {
        //         case 'zero': {
        //             const newInst : Inst = {
        //                 label: f(inst.label),
        //                 type: 'zero',
        //                 regArg: clone(inst.regArg),
        //                 ifTrue: f(inst.ifTrue),
        //                 ifFalse: f(inst.ifFalse),
        //             };
        //             mappedInstructions.push(newInst);
        //             break;
        //         }
        //         case 'callTest': {
        //             const newInst : Inst = {
        //                 label: f(inst.label),
        //                 type: 'callTest',
        //                 name: inst.name,
        //                 args: clone(inst.args),
        //                 ifTrue: f(inst.ifTrue),
        //                 ifFalse: f(inst.ifFalse),
        //             };
        //             mappedInstructions.push(newInst);
        //             break;
        //         }
        //         case 'inc': {
        //             const newInst : Inst = {
        //                 label: f(inst.label),
        //                 type: 'inc',
        //                 regArg: clone(inst.regArg),
        //                 next: f(inst.next),
        //             };
        //             mappedInstructions.push(newInst);
        //             break;
        //         }
        //         case 'dec': {
        //             const newInst : Inst = {
        //                 label: f(inst.label),
        //                 type: 'dec',
        //                 regArg: clone(inst.regArg),
        //                 next: f(inst.next),
        //             };
        //             mappedInstructions.push(newInst);
        //             break;
        //         }
        //         case 'add': {
        //             const newInst : Inst = {
        //                 label: f(inst.label),
        //                 type: 'add',
        //                 regArg: clone(inst.regArg),
        //                 num: clone(inst.num),
        //                 next: f(inst.next),
        //             };
        //             mappedInstructions.push(newInst);
        //             break;
        //         }
        //         case 'sub': {
        //             const newInst : Inst = {
        //                 label: f(inst.label),
        //                 type: 'sub',
        //                 regArg: clone(inst.regArg),
        //                 num: clone(inst.num),
        //                 next: f(inst.next),
        //             };
        //             mappedInstructions.push(newInst);
        //             break;
        //         }
        //         case 'setArray': {
        //             const newInst: Inst = {
        //                 label: f(inst.label),
        //                 type: 'setArray',
        //                 regArg: clone(inst.regArg),
        //                 value: clone(inst.value),
        //                 next: f(inst.next),
        //             }
        //             mappedInstructions.push(newInst);
        //             break;
        //         }
        //         case 'setRegister': {
        //             const newInst: Inst = {
        //                 label: f(inst.label),
        //                 type: 'setRegister',
        //                 regArg: clone(inst.regArg),
        //                 value: clone(inst.value),
        //                 next: f(inst.next),
        //             }
        //             mappedInstructions.push(newInst);
        //             break;
        //         }
        //         case 'setNumber': {
        //             const newInst: Inst = {
        //                 label: f(inst.label),
        //                 type: 'setNumber',
        //                 regArg: clone(inst.regArg),
        //                 value: clone(inst.value),
        //                 next: f(inst.next),
        //             }
        //             mappedInstructions.push(newInst);
        //             break;
        //         }
        //         case 'callOp': {
        //             const newInst: Inst = {
        //                 label: f(inst.label),
        //                 type: 'callOp',
        //                 name: inst.name,
        //                 args: clone(inst.args),
        //                 next: f(inst.next),
        //             }
        //             mappedInstructions.push(newInst);
        //             break;
        //         }
        //     }
    }
    return mappedInstructions;
}

// TODO: Este é o problema
function mapRegs(f: (reg: RegArg) => RegArg, list: Inst[]): Inst[] {
    // console.log("before", list);
    const instructions: Inst[] = [];

    for (const inst of list) {
        switch (inst.type) {
            case "setRegister": {
                const newInst: Inst = {
                    type: "setRegister",
                    label: inst.label,
                    regArg: f(inst.regArg),
                    value: f(inst.value),
                    next: inst.next,
                };
                instructions.push(newInst);
                break;
            }
            case "setRegisterLen": {
                const newInst: Inst = {
                    type: "setRegisterLen",
                    label: inst.label,
                    regArg: f(inst.regArg),
                    value: f(inst.value),
                    next: inst.next,
                };
                instructions.push(newInst);
                break;
            }
            case "setArray": {
                const newInst: Inst = {
                    type: "setArray",
                    label: inst.label,
                    regArg: f(inst.regArg),
                    value: clone(inst.value),
                    next: inst.next,
                };
                instructions.push(newInst);
                break;
            }
            case "setArrayLen": {
                const newInst: Inst = {
                    type: "setArrayLen",
                    label: inst.label,
                    regArg: f(inst.regArg),
                    value: clone(inst.value),
                    next: inst.next,
                };
                instructions.push(newInst);
                break;
            }
            case "setNumber": {
                const newInst: Inst = {
                    type: "setNumber",
                    label: inst.label,
                    regArg: f(inst.regArg),
                    value: clone(inst.value),
                    next: inst.next,
                };
                instructions.push(newInst);
                break;
            }
            case "sub":
            case "add": {
                const newInst: Inst = {
                    label: inst.label,
                    type: inst.type,
                    regArg: f(inst.regArg),
                    num: inst.num,
                    next: inst.next,
                };
                instructions.push(newInst);
                break;
            }
            case "dec":
            case "inc": {
                const newInst: Inst = {
                    label: inst.label,
                    type: inst.type,
                    regArg: f(inst.regArg),
                    next: inst.next,
                };
                instructions.push(newInst);
                break;
            }
            case "zero": {
                const newInst: Inst = {
                    label: inst.label,
                    type: "zero",
                    regArg: f(inst.regArg),
                    ifTrue: inst.ifTrue,
                    ifFalse: inst.ifFalse,
                };
                instructions.push(newInst);
                break;
            }

            case "callOp": {
                const newInst: Inst = {
                    type: "callOp",
                    name: inst.name,
                    label: inst.label,
                    args: inst.args.map(f),
                    next: inst.next,
                };
                instructions.push(newInst);
                break;
            }
            case "callTest": {
                const newInst: Inst = {
                    type: "callTest",
                    name: inst.name,
                    label: inst.label,
                    args: inst.args.map(f),
                    ifTrue: inst.ifTrue,
                    ifFalse: inst.ifFalse,
                };
                instructions.push(newInst);
                break;
            }
            default: {
                throw new Error("Instruction type not treated: ");
            }
        }
    }
    // console.log("after", instructions);
    return instructions;

    // return list.map((inst: Inst) => {
    //     switch (inst.type) {
    //         case 'setRegister': {
    //             const newInst = {
    //                 type: 'setRegister',
    //                 regArg: f(inst.regArg),
    //                 value: f(inst.value),
    //             };
    //             return newInst;
    //             // newInst.type = 'setRegister';
    //             // newInst.regArg = f(newInst.regArg);
    //             // newInst.value = f(newInst.value);
    //         }
    //
    //         case 'dec':
    //         case 'zero':
    //         case 'inc':
    //         case 'sub':
    //         case 'add': {
    //             const newInst  = {
    //                 label: inst.label,
    //                 type: inst.type,
    //                 regArg : f(inst.regArg),
    //             }
    //             return newInst;
    //         }
    //
    //         case 'callTest':
    //             const newInst: Inst = {
    //                 type: 'callTest',
    //                 args: inst.args.map(f),
    //                 label: inst.label
    //             };
    //             return newInst;
    //         case 'callOp':
    //             // console.log("NewInst Pre", newInst.args);
    //             newInst.args = newInst.args.map(f);
    //             // console.log("NewInst After", newInst.args);
    //             break;
    //
    //         default:
    //             throw new Error("Nem todos os casos são tratados!!");
    //     }
    //     return newInst;
    // });
}

function inLabels(list: Inst[]): Label[] {
    return list.map(instLabel);
}

function outLabels(list: Inst[]): Label[] {
    const labels: Label[] = [];
    for (const inst of list) {
        switch (inst.type) {
            case "callTest":
            case "zero": {
                labels.push(inst.ifTrue);
                labels.push(inst.ifFalse);
                break;
            }
            default:
                labels.push(inst.next);
        }
        // for (const label of instOutLabels(inst)) {
        //     labels.push(label);
        // }
    }
    return labels;
}

function finalLabels(list: Inst[]): Label[] {
    const inl = new Set<Label>(inLabels(list));
    const out = outLabels(list);
    const res = new Set<Label>();
    for (const v of out) {
        if (!inl.has(v)) {
            res.add(v);
        }
    }
    return [...res.values()];
}

type Matches = [RegParam, RegArg][];

function tryMatch(p: RegParam[], a: RegArg[]): Matches | null {
    if (p.length === a.length) {
        const matches: Matches = [];
        for (let i = 0, len = p.length; i < len; ++i) {
            matches.push([p[i], a[i]]);
        }
        return matches;
    }
    return null;

    // const matches: [RegParam, RegArg][] = [];
    // if (p.length === a.length) {
    //     for (let i = 0; i < p.length; ++i) {
    //         const param = p[i];
    //         const arg = a[i];
    //         matches.push([param, arg]);
    //     }
    //     return matches;
    // }
    // return null;
    // if (p.length === a.length) {
    //     return zip(p, a);
    // }
    // else {
    //     return null;
    // }
}

function matchedInsts(macro: Macro, insts: Inst[]): [Inst, Matches][] {
    if (insts.length == 0) {
        return [];
    }
    const res: [Inst, Matches][] = [];
    for (const inst of insts) {
        switch (inst.type) {
            case "callTest":
            case "callOp": {
                if (isMatch(macro, inst)) {
                    // if (macro.name === 'sum') {
                    // console.log("MatchedInsts Macro", macro.params)
                    // console.log("MatchedInsts Insts", inst.args);
                    // }
                    const m = tryMatch(macro.params, inst.args);
                    if (m) {
                        res.push([inst, m]);
                    }
                }
            }
        }
    }
    return res;
}
// function combineMacro(macro: Macro, b: Block, startLabel: string): [Block, string] {
//     const macroLabel: Label = macro.block.label;
//     const { label: blockLabel, instructions: instList } = b;
//
//     const ms: [Inst, Match][] = matchedInsts(macro, instList);
//     const newInstructions: Inst[] = ms.reduceRight((acc, [inst, match]) => insertExpansion(macro, inst, match, acc), instList);
//
//     const labels: Label[] = ms.map(y => instLabel(y[0]));
//     const newLabel: Label = isMember(blockLabel, labels) ? blockLabel + "." + macroLabel : blockLabel;
//     const newStartLabel = (startLabel === blockLabel) ? newLabel : startLabel;
//     return [{ label: newLabel, instructions: newInstructions }, newStartLabel];
// }

// TODO: Problema: indexing desaparecendo
function combineMacro(macro: Macro, b: Block): Block {
    const macroLabel: Label = macro.block.label;
    const { label: blockLabel, instructions: instList } = b;

    const ms: [Inst, Matches][] = matchedInsts(macro, instList);

    // let newInstructions = instList;
    // for (const [instruction, matches] of ms.reverse()) {
    //     newInstructions = insertExpansion(macro, instruction, matches, newInstructions);
    // }

    const newInstructions: Inst[] = ms.reduceRight(
        (acc, [inst, match]) => insertExpansion(macro, inst, match, acc),
        instList,
    );
    const labels: Label[] = ms.map(y => instLabel(y[0]));
    const newLabel: Label = isMember(blockLabel, labels) ? blockLabel + "." + macroLabel : blockLabel;

    return { label: newLabel, instructions: newInstructions };
}

export function expandMacros(prog: Program): Block {
    if (prog.main) {
        let monoBlock = prog.main.block;
        const macros = prog.macros;
        for (let i = macros.length - 1; i >= 0; --i) {
            monoBlock = combineMacro(macros[i], monoBlock);
        }
        return monoBlock;
    }
    else {
        return { label: "<no-label>", instructions: [] };
    }
}

const identity = (x: any): any => x;

// function mapIndexing(indexing: Indexing[], matches: Matches): Indexing[] {
//     const result : Indexing[] = [];
//     for (const idx of indexing) {
//         const newIndexing: Indexing = clone(idx);
//         if (newIndexing.type === 'regArg') {
//             for (const [p, a] of matches) {
//                 if (newIndexing.registerName === p.registerName) {
//                     if (newIndexing.indexing) {
//                         newIndexing.indexing = mapIndexing(newIndexing.indexing, matches);
//                     }
//                     newIndexing.registerName = a.registerName;
//                 }
//             }
//             if (newIndexing.indexing) {
//             }
//         }
//         result.push(newIndexing);
//     }
//     return result;
// }

// TODO: Refatorar isto para resolver problemas de registradores com indexação
function buildRegFun(matches: Matches): (reg: RegArg) => RegArg {
    if (isEmpty(matches)) {
        return identity;
    }

    const [[param, arg], ...rest] = matches;

    // NOTE: Tem que retornar arg
    const f = (x: RegArg): RegArg => {
        if (x.indexing) {
            // x.indexing = mapIndexing(x.indexing, matches);
            x.indexing = x.indexing.map(idx => {
                if (idx.type === "regArg") {
                    return buildRegFun(matches)(idx);
                }
                else {
                    return idx;
                }
            });
        }
        if (x.registerName === param.registerName) {
            if (x.indexing) {
                // x.indexing = mapIndexing(x.indexing, matches);
                if (arg.indexing) {
                    const newArg = clone(arg);
                    newArg.indexing = arg.indexing.concat(x.indexing);
                    return newArg;
                }
                else {
                    const newArg = clone(arg);
                    newArg.indexing = x.indexing;
                    return newArg;
                }
            }
            return arg;
        }
        // else if (x.indexing) {
        //     x.indexing = mapIndexing(x.indexing, matches);
        // }
        return buildRegFun(rest)(x);
    };
    return f;
}

// function mapIndexing(indexing: Indexing[], matches: Matches) : Indexing[] {
//     return indexing.map(idx => {
//         if (idx.type === 'regArg') {
//             for (const [param, arg] of matches) {
//                 if (idx.registerName === param.registerName) {
//                     if (idx.indexing) {
//                         idx.indexing = mapIndexing(idx.indexing, matches);
//                         idx.registerName = arg.registerName;
//                         if (arg.indexing) {
//                             idx.indexing = arg.indexing.concat(idx.indexing);
//                         }
//                     }
//                 }
//             }
//             return idx;
//         }
//         else {
//             return idx;
//         }
//     });
// }

function queryOut1(inl: Label, list: Inst[]): Label {
    const inst = list.find(i => instLabel(i) === inl);
    return inst ? instOutLabel1(inst) : inl;
}

function queryOut2(inl: Label, list: Inst[]): Label {
    const inst = list.find(i => instLabel(i) === inl);
    return inst ? instOutLabel2(inst) : inl;
}

function insertExpansion(macro: Macro, i: Inst, m: Matches, l: Inst[]): Inst[] {
    const { type: tp, block: { label: mr, instructions: ml } } = macro;
    const inl = instLabel(i);
    const out1 = queryOut1(inl, l);
    const out2 = queryOut2(inl, l);
    const ldel = l.filter(a => instLabel(a) !== inl);

    const lnew = mapLabels((s: Label) => {
        return s === inl ? inl + "." + mr : s;
    }, ldel);

    const finals = finalLabels(ml);

    let mlnew: Inst[] = [];

    if (tp === "macroOp") {
        mlnew = mapLabels(s => {
            if (isMember(s, finals)) {
                return out1;
            }
            else {
                return inl + "." + s;
            }
        }, ml);
    }
    else if (tp === "macroTest") {
        mlnew = mapLabels(s => {
            if (isMember(s, finals)) {
                if (s === "true") {
                    return out1;
                }
                else if (s === "false") {
                    return out2;
                }
                else {
                    // (NOTE): Não pode acontecer
                    const errorMessage = `Erro na macro ${macro.name}: Terminais devem ser 'true' ou 'false'`;
                    // macroExpansionErrors.push(errorMessage);
                    // alert(errorMessage);
                    throw new Error(errorMessage);
                }
            }
            else {
                return inl + "." + s;
            }
        }, ml);
    }
    // console.log("match", m);
    const mlsubs = mapRegs(buildRegFun(m), mlnew);

    // const mlsubs: Inst[] = [];
    // for (const inst of mlnew) {
    //     const newInst = replaceMatches(inst, m);
    //     mlsubs.push(newInst);
    // }

    const result = lnew.concat(...mlsubs);
    result.sort((a, b) => labelCompare(instLabel(a), instLabel(b)));
    return result;
}

function labelCompare(a: Label, b: Label): number {
    const xs = a.split(".").map(tryConvertToInt);
    const ys = b.split(".").map(tryConvertToInt);
    const res = zip(xs, ys).map(([x, y]) => {
        if (typeof x === "number" && typeof y === "number") {
            return x - y;
        }
        else {
            return String(x).localeCompare(String(y));
        }
    });
    return res.find(x => x !== 0) || 0;
}

function tryConvertToInt(s: string): number | string {
    const n = parseInt(s);
    if (Number.isNaN(n)) {
        return s;
    }
    else {
        return n;
    }
}

import type { Arg, Block, Indexing, Inst, Macro, Main, Program } from "./Ast";
import type { RegVal } from "./NormaMono";

export function zip<T, U>(a: T[], b: U[]): Array<[T, U]> {
    const len = Math.min(a.length, b.length);
    const res: Array<[T, U]> = [];
    for (let i = 0; i < len; ++i) {
        res.push([a[i], b[i]]);
    }
    return res;
}

export function zipMap<T, U>(a: T[], b: U[]): Map<T, U> {
    return new Map(zip(a, b));
}

// export function clone<T>(obj: T): T {
//     return structuredClone(obj);
//     // return Object.assign(Object.create(Object.getPrototypeOf(obj)), obj)
// }

export interface Comparable {
    isEqual(other: Comparable): boolean;
}

function arrayToString(array: RegVal[]): string {
    return "[" + array.map(x => {
        if (Array.isArray(x)) {
            return arrayToString(x);
        }
        else {
            return x.toString();
        }
    }).join(", ") + "]";
}

export function instToHtml(inst: Inst): string {
    switch (inst.type) {
        case "setRegister": {
            let { label, regArg, value, next } = inst;
            const reg = argToString(regArg);
            const val = argToString(value);
            return `<span class="label">${label}</span>: `
                + "<span class=\"keyword\">do</span> "
                + `<span class="reg-name">${reg}</span> <- `
                + `<span class="reg-name">${val}</span> `
                + "<span class=\"keyword\">goto</span> "
                + `<span class="label">${next}</span>`;
        }
        case "setRegisterLen": {
            let { label, regArg, value, next } = inst;
            const reg = argToString(regArg);
            const val = argToString(value);
            return `<span class="label">${label}</span>: `
                + "<span class=\"keyword\">do</span> "
                + `<span class="reg-name">${reg}</span> <- `
                + `<span class="reg-name">#${val}</span> `
                + "<span class=\"keyword\">goto</span> "
                + `<span class="label">${next}</span>`;
        }
        case "setNumber": {
            let { label, regArg, value, next } = inst;
            const reg = argToString(regArg);
            const val = argToString(value);
            return `<span class="label">${label}</span>: `
                + "<span class=\"keyword\">do</span> "
                + `<span class="reg-name">${reg}</span> <- `
                + `<span class="reg-name">${val}</span> `
                + "<span class=\"keyword\">goto</span> "
                + `<span class="label">${next}</span>`;
        }
        case "setArray": {
            let { label, regArg, value, next } = inst;
            const reg = argToString(regArg);
            const val = argToString(value);
            return `<span class="label">${label}</span>: `
                + "<span class=\"keyword\">do</span> "
                + `<span class="reg-name">${reg}</span> <- `
                + `<span class="reg-name">${val}</span> `
                + "<span class=\"keyword\">goto</span> "
                + `<span class="label">${next}</span>`;
        }
        case "setArray": {
            let { label, regArg, value, next } = inst;
            const reg = argToString(regArg);
            const val = argToString(value);
            return `<span class="label">${label}</span>: `
                + "<span class=\"keyword\">do</span> "
                + `<span class="reg-name">${reg}</span> <- `
                + `<span class="reg-name">#${val}</span> `
                + "<span class=\"keyword\">goto</span> "
                + `<span class="label">${next}</span>`;
        }
        case "inc":
        case "dec": {
            let { label, type, regArg, next } = inst;
            const reg = argToString(regArg);
            return `<span class="label">${label}</span>: `
                + "<span class=\"keyword\">do</span> "
                + `<span class="macro-name">${type}</span> `
                + `<span class="reg-name">${reg}</span> `
                + "<span class=\"keyword\">goto</span> "
                + `<span class="label">${next}</span>`;
        }
        case "sub":
        case "add": {
            let { label, type, regArg, num, next } = inst;
            const reg = argToString(regArg);
            return `<span class="label">${label}</span>: `
                + "<span class=\"keyword\">do</span> "
                + `<span class="macro-name">${type}</span> `
                + `<span class="reg-name">${reg}</span> `
                + `<span class="constant">${num.constant}</span> `
                + "<span class=\"keyword\">goto</span> "
                + `<span class="label">${next}</span>`;
        }
        case "zero": {
            let { label, regArg, ifTrue, ifFalse } = inst;
            const reg = argToString(regArg);
            return `<span class="label">${label}</span>: `
                + "<span class=\"keyword\">if</span> "
                + `<span class="macro-name">zero</span> `
                + `<span class="reg-name">${reg}</span> `
                + "<span class=\"keyword\">then</span> "
                + "<span class=\"keyword\">goto</span> "
                + `<span class="label">${ifTrue}</span> `
                + "<span class=\"keyword\">else</span> "
                + "<span class=\"keyword\">goto</span> "
                + `<span class="label">${ifFalse}</span>`;
        }
        case "callTest": {
            let { label, name, args, ifTrue, ifFalse } = inst;
            const argsStr = args.map(a => {
                return `<span class="reg-name">${argToString(a)}</span>`;
            }).join(", ");
            return `<span class="label">${label}</span>: `
                + "<span class=\"keyword\">if</span> "
                + `<span class="macro-name">${name}</span>(${argsStr}) `
                + "<span class=\"keyword\">then</span> "
                + "<span class=\"keyword\">goto</span> "
                + `<span class="label">${ifTrue}</span> `
                + "<span class=\"keyword\">else</span> "
                + "<span class=\"keyword\">goto</span> "
                + `<span class="label">${ifFalse}</span>`;
        }
        case "callOp": {
            let { label, name, args, next } = inst;
            const argsStr = args.map(a => {
                return `<span class="reg-name">${argToString(a)}</span>`;
            }).join(", ");
            return `<span class="label">${label}</span>: `
                + "<span class=\"keyword\">do</span> "
                + `<span class="macro-name">${name}</span>(${argsStr}) `
                + "<span class=\"keyword\">goto</span> "
                + `<span class="label">${next}</span>`;
        }
        case 'setArrayLen': {
            let { label, regArg, value, next } = inst;
            return `<span class="label">${label}</span>: `
                + "<span class=\"keyword\">do</span> "
                + `<span class="macro-name">${argToString(regArg)}</span> <- (${arrayToString(value.constant)}) `
                + "<span class=\"keyword\">goto</span> "
                + `<span class="label">${next}</span>`;
        }
    }
}

export function programToHtml(program: Program): string {
    const result: string[] = [];
    const indentation = "&nbsp;".repeat(4);
    for (const macro of program.macros) {
        const strings = [];
        const params = macro.params.map(p => `<span class="reg-name">${p.registerName}</span>`);
        const macroType = macro.type === "macroTest" ? "test" : "operation";
        strings.push(`${macroType} <span class="macro-name">${macro.name}</span>(${params.join(", ")}) {`);
        for (const inst of macro.block.instructions) {
            strings.push(indentation + instToHtml(inst));
        }
        strings.push("}");
        result.push(strings.join("<br />"));
    }
    const strings: string[] = ["<span class=\"macro-name\">main</span> {"];
    if (program.main) {
        for (const inst of program.main.block.instructions) {
            strings.push(indentation + instToHtml(inst));
        }
    }
    strings.push("}");
    result.push(strings.join("<br />"));
    return result.join("<br /><br />");
}

export function isTest(inst: Inst): boolean {
    switch (inst.type) {
        case "zero":
        case "callTest":
            return true;
        default:
            return false;
    }
}

function indexingToString(indexing: Indexing[]): string {
    const strings: string[] = [];
    for (const idx of indexing) {
        switch (idx.type) {
            case "regArg":
                strings.push(argToString(idx));
                break;
            case "constArg":
                strings.push(idx.constant.toString());
        }
    }
    return strings.map(idx => `[${idx}]`).join("");
}

export function argToString(arg: Arg): string {
    switch (arg.type) {
        case "regArg": {
            const regName = arg.registerName;
            if (arg.indexing === null) {
                return regName;
            }
            else {
                // return regName + '[' + arg.indexing.map(argToString).join(', ') + ']';
                return regName + indexingToString(arg.indexing);
            }
        }

        case "constArg":
            return arg.constant.toString();

        case "arrayArg":
            return arrayToString(arg.constant);
    }
}

export function instToString(inst: Inst): string {
    switch (inst.type) {
        case "setRegister":
            return `${inst.label}: do ${argToString(inst.regArg)} <- ${argToString(inst.value)} goto ${inst.next}`;

        case "setRegisterLen":
            return `${inst.label}: do ${argToString(inst.regArg)} <- #${argToString(inst.value)} goto ${inst.next}`;

        case "setNumber":
            return `${inst.label}: do ${argToString(inst.regArg)} <- ${argToString(inst.value)} goto ${inst.next}`;

        case "setArray":
            return `${inst.label}: do ${argToString(inst.regArg)} <- ${argToString(inst.value)} goto ${inst.next}`;

        case "setArrayLen":
            return `${inst.label}: do ${argToString(inst.regArg)} <- #${argToString(inst.value)} goto ${inst.next}`;

        case "inc":
        case "dec":
            return `${inst.label}: do ${inst.type} ${argToString(inst.regArg)} goto ${inst.next}`;

        case "add":
        case "sub":
            return `${inst.label}: do ${inst.type} ${argToString(inst.regArg)} ${inst.num.constant} goto ${inst.next}`;

        case "zero": {
            const { label, regArg, ifTrue, ifFalse } = inst;
            return `${label}: if zero ${argToString(regArg)} then goto ${ifTrue} else goto ${ifFalse}`;
        }

        case "callTest": {
            const { label, name, args, ifTrue, ifFalse } = inst;
            const argStr = args.map(argToString);
            return `${label}: if ${name}(${argStr.join(", ")}) then goto ${ifTrue} else goto ${ifFalse}`;
        }

        case "callOp": {
            const { label, name, args, next } = inst;
            const argStr = args.map(argToString);
            return `${label}: do ${name}(${argStr.join(", ")}) goto ${next}`;
        }
    }
}

export function instructionsToTable(instructions: Inst[]): string {
    const strings: string[] = ["<table>"];
    for (const inst of instructions) {
        let s: string | undefined;
        switch (inst.type) {
            case "setRegister":
                s = `<tr><td>${inst.label}</td><td>do ${argToString(inst.regArg)} <- ${
                    argToString(inst.value)
                } goto ${inst.next}</td></tr>`;
                break;

            case "setRegisterLen":
                s = `<tr><td>${inst.label}</td><td>do ${argToString(inst.regArg)} <- #${
                    argToString(inst.value)
                } goto ${inst.next}</td></tr>`;
                break;

            case "setNumber":
                s = `<tr><td>${inst.label}</td><td>do ${argToString(inst.regArg)} <- ${
                    argToString(inst.value)
                } goto ${inst.next}</td></tr>`;
                break;

            case "setArray":
                s = `<tr><td>${inst.label}</td><td>do ${argToString(inst.regArg)} <- ${
                    argToString(inst.value)
                } goto ${inst.next}</td></tr>`;
                break;

            case "setArrayLen":
                s = `<tr><td>${inst.label}</td><td>do ${argToString(inst.regArg)} <- #${
                    argToString(inst.value)
                } goto ${inst.next}</td></tr>`;
                break;

            case "inc":
                s = `<tr><td>${inst.label}</td><td>do ${argToString(inst.regArg)} := ${
                    argToString(inst.regArg)
                } + 1 goto ${inst.next}</td></tr>`;
                break;

            case "dec":
                s = `<tr><td>${inst.label}</td><td>do ${argToString(inst.regArg)} := ${
                    argToString(inst.regArg)
                } - 1 goto ${inst.next}</td></tr>`;
                break;

            case "add":
                s = `<tr><td>${inst.label}</td><td>do ${argToString(inst.regArg)} := ${
                    argToString(inst.regArg)
                } + ${inst.num.constant} goto ${inst.next}</td></tr>`;
                break;

            case "sub":
                s = `<tr><td>${inst.label}</td><td>do ${argToString(inst.regArg)} := ${
                    argToString(inst.regArg)
                } - ${inst.num.constant} goto ${inst.next}</td></tr>`;
                break;

            case "callOp": {
                const { label, name, args, next } = inst;
                const argStr = args.map(argToString);
                s = `<tr><td>${label}</td><td>do ${name}(${argStr.join(", ")}) goto ${next}</td></tr>`;
                break;
            }

            case "callTest": {
                const { label, name, args, ifTrue, ifFalse } = inst;
                const argStr = args.map(argToString);
                s = `<tr><td>${label}</td><td>if ${name}(${
                    argStr.join(", ")
                }) then goto ${ifTrue} else goto ${ifFalse}</td></tr>`;
                break;
            }

            case "zero": {
                const { label, regArg, ifTrue, ifFalse } = inst;
                s = `<tr><td>${label}</td><td>if ${
                    argToString(regArg)
                } = 0 then goto ${ifTrue} else goto ${ifFalse}</td></tr>`;
                break;
            }
        }
        if (s !== undefined) {
            strings.push(s);
        }
    }
    strings.push("</table>");
    return strings.join("\n");
}

function blockToString(block: Block): string {
    const strings: string[] = [];
    for (const inst of block.instructions) {
        strings.push("    " + instToString(inst));
    }
    return strings.join("\n");
}

export function macroToString(macro: Macro): string {
    const macroType: string = macro.type === "macroOp" ? "operation" : "test";
    const params: string = macro.params.map(p => p.registerName).join(", ");
    const strings: string[] = [`${macroType} ${macro.name}(${params}) {`];
    strings.push(blockToString(macro.block));
    strings.push("}");
    return strings.join("\n");
}

export function mainToString(main: Main): string {
    return ["main {", blockToString(main.block), "}"].join("\n");
}

export function programToString(program: Program): string {
    const strings: string[] = program.macros.map(macroToString);
    if (program.main) {
        strings.push(mainToString(program.main));
    }
    return strings.join("\n\n");
}

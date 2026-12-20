import { primes } from "../utils/Primes";
import type { ArrayArg, Block, ConstArg, Inst, Label, RegArg, RegisterName } from "./Ast";

export type Nat = bigint;
export type RegVal = Nat | RegVal[];
type Index = number | Nat;

const clone = globalThis.structuredClone;
const max = (a: Nat, b: Nat) => a > b ? a : b;

export const ONE: Nat = 1n;
export const ZERO: Nat = 0n;

const DEBUG = false;
function debug(...args: any): void {
    if (DEBUG) {
        console.log(...args);
    }
}

export class NormaMono {
    registerNames: Set<string>;
    isRunning = false;
    step: number = 0;
    nextLabel: Label = "";
    instructionMap: Map<Label, Inst>;
    memory: Map<RegisterName, RegVal>;
    main: Block;
    isHalted = false;

    instructionCounter: bigint = ZERO;

    constructor(mainBlock: Block) {
        this.main = mainBlock;
        this.nextLabel = this.main.label; // Starting label

        this.instructionMap = new Map();
        for (const inst of this.main.instructions) {
            this.instructionMap.set(inst.label, inst);
        }

        this.memory = new Map();

        this.registerNames = NormaMono.buildRegisterNames(this.main.instructions);
        for (const regName of this.registerNames.values()) {
            this.memory.set(regName, ZERO);
        }
    }

    public setX(text: string): void {
        let value = NormaMono.parseInput(text);
        // console.log(value);
        if (NormaMono.isRegValue(value)) {
            this.memory.set("X", value);
        }
        else {
            alert("Valor inválido");
            // this.memory.set('X', ZERO);
        }
    }

    private static isRegValue(n: any): boolean {
        if (typeof n === "bigint") {
            return true;
        }
        else if (Array.isArray(n)) {
            return n.every(x => NormaMono.isRegValue(x));
        }
        else {
            return false;
        }
    }

    public reset(): void {
        this.instructionCounter = ZERO;
        this.isHalted = false;
        this.nextLabel = this.main.label;
        this.memory = new Map();
        for (const regName of this.registerNames.values()) {
            this.memory.set(regName, ZERO);
        }
    }

    private inc(regArg: RegArg): void {
        const name = regArg.registerName;
        const indices = this.getIndices(regArg);
        const newValue = regSet(this.memory.get(name) ?? 0n, indices, x => succ(x));
        this.memory.set(name, newValue);
    }

    private dec(regArg: RegArg): void {
        const name = regArg.registerName;
        const indices = this.getIndices(regArg);
        const newValue = regSet(this.memory.get(name) ?? 0n, indices, x => pred(x));
        this.memory.set(name, newValue);
    }

    private add(regArg: RegArg, v: Nat): void {
        const name = regArg.registerName;
        const indices = this.getIndices(regArg);
        const newValue = regSet(this.memory.get(name) ?? 0n, indices, x => regToNat(x) + v);
        this.memory.set(name, newValue);
    }

    private sub(regArg: RegArg, v: Nat): void {
        const indices = this.getIndices(regArg);
        const name = regArg.registerName;
        const newValue = regSet(this.memory.get(name) ?? 0n, indices, x => {
            const y = regToNat(x) - v;
            if (y < 0n) {
                return 0n;
            }
            return y;
        });
        this.memory.set(name, newValue);
    }

    private isZero(regArg: RegArg): boolean {
        const indices = this.getIndices(regArg);
        const register = this.memory.get(regArg.registerName) ?? 0n;
        const [value, r] = regGet(register, indices);
        const zero = isZero(value);
        this.memory.set(regArg.registerName, r);
        return zero;
    }

    private setRegister(dst: RegArg, src: RegArg): void {
        const srcValue = this.memory.get(src.registerName) ?? 0n;
        const [v, _] = regGet(srcValue, this.getIndices(src));
        const dstValue = this.memory.get(dst.registerName) ?? 0n;
        const newValue = regSet(dstValue, this.getIndices(dst), _ => v);
        this.memory.set(dst.registerName, newValue);
    }

    private setRegisterLen(dst: RegArg, src: RegArg): void {
        const srcValue = this.memory.get(src.registerName) ?? 0n;
        const [v, _] = regGet(srcValue, this.getIndices(src));
        const dstValue = this.memory.get(dst.registerName) ?? 0n;
        const newValue = regSet(dstValue, this.getIndices(dst), _ => this.getLength(v));
        this.memory.set(dst.registerName, newValue);
    }

    private setNumber(reg: RegArg, value: ConstArg): void {
        const dstValue = this.memory.get(reg.registerName) ?? 0n;
        const newValue = regSet(dstValue, this.getIndices(reg), _ => value.constant);
        this.memory.set(reg.registerName, newValue);
    }

    private setArray(reg: RegArg, value: ArrayArg): void {
        const dstValue = this.memory.get(reg.registerName) ?? 0n;
        const newValue = regSet(dstValue, this.getIndices(reg), _ => value.constant);
        this.memory.set(reg.registerName, newValue);
    }

    private setArrayLen(reg: RegArg, value: ArrayArg): void {
        const dstValue = this.memory.get(reg.registerName) ?? 0n;
        const newValue = regSet(dstValue, this.getIndices(reg), _ => this.getLength(value.constant));
        this.memory.set(reg.registerName, newValue);
    }

    private getIndices(regArg: RegArg): Index[] {
        if (regArg.indexing !== null) {
            return regArg.indexing.map(i => {
                switch (i.type) {
                    case "constArg":
                        return i.constant;
                    case "regArg":
                        const value = this.memory.get(i.registerName) ?? 0n;
                        const [v, _] = regGet(value, this.getIndices(i));
                        return regToNat(v);
                }
            });
        }
        else {
            return [];
        }
    }

    private getLength(val: RegVal): Nat {
        if (val === ZERO) {
            throw new LengthOfZeroError(`Valor '${val}' não tem tamanho`);
        }
        if (Array.isArray(val)) {
            return BigInt(val.length);
        }
        else {
            return BigInt(factors(val).length);
        }
    }

    public executeNextInstruction(): void {
        const inst = this.instructionMap.get(this.nextLabel);

        if (inst) {
            switch (inst.type) {
                case "setRegister": {
                    this.setRegister(inst.regArg, inst.value);
                    this.nextLabel = inst.next;
                    break;
                }
                case "setRegisterLen": {
                    this.setRegisterLen(inst.regArg, inst.value);
                    this.nextLabel = inst.next;
                    break;
                }
                case "setNumber": {
                    this.setNumber(inst.regArg, inst.value);
                    this.nextLabel = inst.next;
                    break;
                }
                case "setArray": {
                    this.setArray(inst.regArg, inst.value);
                    this.nextLabel = inst.next;
                    break;
                }
                case "setArrayLen": {
                    this.setArrayLen(inst.regArg, inst.value);
                    this.nextLabel = inst.next;
                    break;
                }
                case "inc": {
                    this.inc(inst.regArg);
                    this.nextLabel = inst.next;
                    break;
                }
                case "dec": {
                    this.dec(inst.regArg);
                    this.nextLabel = inst.next;
                    break;
                }
                case "add": {
                    this.add(inst.regArg, inst.num.constant);
                    this.nextLabel = inst.next;
                    break;
                }
                case "sub": {
                    this.sub(inst.regArg, inst.num.constant);
                    this.nextLabel = inst.next;
                    break;
                }
                case "zero": {
                    this.nextLabel = this.isZero(inst.regArg) ? inst.ifTrue : inst.ifFalse;
                    break;
                }
            }
            ++this.instructionCounter;
        }
        else {
            this.isHalted = true;
            debug("HALT");
        }
    }

    /**
     * Tenta executar a próxima instrução, caso haja exceção, exibir
     * diálogo com a mensagem do erro.
     */
    public tryExecuteNextInstruction(): void {
        try {
            this.executeNextInstruction();
        }
        catch (e) {
            this.isHalted = true;
            // Estado inválido, resetar
            this.reset();
            alert("Erro: " + (e as Error).message);
            // TODO: Exibir diálogo.
            // this.errors.push((e as Error).message);
            throw e;
        }
    }

    private jsonToRegVal(text: string): RegVal {
        try {
            const value: any = JSON.parse(text);
            if (typeof value === "string") {
                return BigInt(value);
            }
            else if (Array.isArray(value)) {
                return value.map(BigInt);
            }
            else {
                return ZERO;
            }
        }
        catch (e) {
            if (e instanceof SyntaxError) {
                alert(e.message);
            }
            else {
                throw e;
            }
            return ZERO;
        }
    }

    private static buildRegisterNames(instructions: Inst[]): Set<Label> {
        const s: Set<Label> = new Set();
        s.add("X");
        s.add("Y");
        for (const inst of instructions) {
            switch (inst.type) {
                case "setRegister":
                case "setRegisterLen":
                case "setNumber":
                case "setArray":
                case "setArrayLen":
                case "inc":
                case "dec":
                case "add":
                case "sub":
                case "zero":
                    s.add(inst.regArg.registerName); // TODO: Confirmar se está certo
                    break;
                default: {
                    throw new Error("Cannot have non primitive instructions " + inst.type);
                }
            }
        }
        return s;
    }

    private static parseInput(text: string): any {
        return parseWithBigInt(text, isBigNumber);
    }
}

function isBigNumber(num: string | number): boolean {
    return !Number.isSafeInteger(+num);
}

type BigNumChecker = typeof isBigNumber;

function enquoteBigNumber(jsonString: string, bigNumChecker: BigNumChecker): string {
    return jsonString
        .replaceAll(
            /([:\s\[,]*)(\d+)([\s,\]]*)/g,
            (matchingSubstr, prefix, bigNum, suffix) =>
                bigNumChecker(bigNum)
                    ? `${prefix}"${bigNum}"${suffix}`
                    : matchingSubstr,
        );
}

function parseWithBigInt(jsonString: string, bigNumChecker: BigNumChecker) {
    return JSON.parse(
        enquoteBigNumber(jsonString, bigNumChecker),
        (_, value) =>
            !isNaN(value) && bigNumChecker(value) || (typeof value === "number")
                ? BigInt(value)
                : value,
    );
}

export class IndexingZeroError extends Error {
}

export class LengthOfZeroError extends Error {
}

function isZero(x: RegVal): boolean {
    // Se for um vetor, não tem como ser zero, isso evita ter que converter
    // para um natural
    if (Array.isArray(x)) {
        return false;
    }
    else {
        return x === ZERO;
    }
}

function arraySet(xs: RegVal[], index: Index, x: RegVal): void {
    const i = Number(index);
    const lendiff = Number(i) - xs.length;
    if (lendiff <= 0) {
        xs[i] = x;
    }
    else {
        for (let j = i - lendiff; j < i; ++j) {
            xs[j] = ZERO;
        }
        xs[i] = x;
    }
}

function arrayGet(xs: RegVal[], index: Index): RegVal {
    if (xs.length === 0) {
        return ZERO;
    }

    const i = Number(index);
    if (i >= 0 && i < xs.length) {
        return xs[i];
    }
    else if (i < 0) {
        return arrayGet(xs, xs.length + i);
    }
    else {
        return ZERO;
    }
}

function succ(x: RegVal): Nat {
    return regToNat(x) + ONE;
}

function pred(x: RegVal): Nat {
    return max(regToNat(x) - ONE, ZERO);
}

function nthPrimeExp(x: Nat, prime: Nat): [Nat, Nat] {
    let m = ZERO;
    let rem = x;
    while ((rem % prime) === ZERO) {
        ++m;
        rem /= prime;
    }
    return [m, rem];
}

function factors(x: RegVal): RegVal[] {
    if (Array.isArray(x)) {
        return factors(regToNat(x));
    }
    let n = x as Nat;
    const fs: RegVal[] = [];
    for (let i = 0; n > 1n; ++i) {
        const [m, rem] = nthPrimeExp(n, primes.get(i));
        n = rem;
        fs.push(m);
    }
    return fs;
}

export function regToNat(xs: RegVal): Nat {
    if (!Array.isArray(xs)) {
        return xs as Nat;
    }

    let val = ONE;
    for (let i = 0, len = xs.length; i < len; ++i) {
        if (Array.isArray(xs[i])) {
            val *= primes.get(i) ** (regToNat(xs[i]) as Nat);
        }
        else {
            val *= primes.get(i) ** (xs[i] as Nat);
        }
    }
    return val;
}

function indicesToArray(xs: RegVal, indices: Index[], i: number = 0): RegVal {
    if (i === indices.length) {
        return xs;
    }
    else {
        if (xs === ZERO) {
            const errorMessage = "Zero cannot be converted to a vector";
            // showErrorDialog(errorMessage);
            throw new IndexingZeroError(errorMessage);
        }

        if (!Array.isArray(xs)) {
            if (xs === ONE) {
                return indicesToArray([], indices, ++i); // TODO: testar
            }
            else {
                return indicesToArray(factors(xs), indices);
            }
        }
        else {
            const index = indices[i];
            arraySet(xs, index, indicesToArray(arrayGet(xs, index), indices, ++i));
            return xs;
        }
    }
}

/**
 * @return - A pair containing the indexed value, and the possibly mutated register
 */
export function regGet(xs: RegVal, indices: Index[]): [RegVal, RegVal] {
    const ys = indicesToArray(xs, indices);
    return [indices.reduce((acc, i) => arrayGet(acc as RegVal[], i), ys), ys];
}

/**
 * @return - The new value of the register. The original value is preserved.
 */
export function regSet(x: RegVal, indices: Index[], f: (n: RegVal) => RegVal): RegVal {
    function _regSet(xs: RegVal, indices: Index[], i: number): RegVal {
        if (i === indices.length) {
            return f(xs);
        }
        else {
            if (Array.isArray(xs)) {
                const index = indices[i];
                arraySet(xs, index, _regSet(arrayGet(xs, index), indices, ++i));
            }
            return xs;
        }
    }

    return _regSet(indicesToArray(clone(x), indices), indices, 0);
}

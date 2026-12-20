import { regGet, regSet, regToNat } from "../compiler/NormaMono";
// import { primes } from "../utils/Primes";

type Nat = bigint;
type RegVal = Nat | RegVal[];
type Index = number | Nat;
type GetResult = { reg: Register; value: RegVal };
// const ONE: Nat = 1n;
const ZERO: Nat = 0n;

function toNat(n: number | bigint): Nat {
    return BigInt(n);
}

const registers: Map<string, RegVal> = new Map();

for (const c of "ABCDXY".split("")) {
    registers.set(c, ZERO);
}

function makeArray(str: string): RegVal[] {
    if (/;/.test(str)) {
        return str.split(/;\s*/).map(s => s.split(/\s+/).map(x => toNat(+x)));
    }
    else {
        return str.split(/\s+/).map(c => toNat(+c));
    }
}

class Register {
    value: RegVal;

    constructor(value: RegVal | string) {
        if (typeof value === "string") {
            this.value = makeArray(value);
        }
        else {
            this.value = value;
        }
    }

    toNatural(): Nat {
        return regToNat(this.value);
    }

    get(indices: Array<Index>): GetResult {
        const [value, newReg] = regGet(this.value, indices);
        return { reg: new Register(newReg), value: value };
    }

    set(indices: Array<Index>, f: (n: RegVal) => RegVal): Register {
        return new Register(regSet(this.value, indices, f));
    }
}

// class Memory {
//     private data: Map<string, Register> = new Map();
//
//     getRegister(regName: string): Register {
//         const x = this.data.get(regName);
//         if (x === undefined) {
//             const reg = new Register(ZERO);
//             this.data.set(regName, reg);
//             return reg;
//         }
//         else {
//             return x;
//         }
//     }
//
//     setRegister(regName: string, value: Register): void {
//         this.data.set(regName, value);
//     }
// }

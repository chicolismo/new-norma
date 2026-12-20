import type { RegVal } from "../compiler/NormaMono";

export type Id = string;
export type RegisterName = string;
export type Label = string;
export type Const = bigint;
export type Indexing = ConstArg | RegArg;
export type RegArg = { type: "regArg"; registerName: RegisterName; indexing: Indexing[] | null };
export type ConstArg = { type: "constArg"; constant: Const };
export type ArrayArg = { type: "arrayArg"; constant: RegVal[] };
export type Arg = RegArg | ConstArg | ArrayArg;
export type RegParam = { type: "regParam"; registerName: RegisterName };
export type Inst =
    | { type: "setRegister"; label: Label; regArg: RegArg; value: RegArg; next: Label }
    | { type: "setRegisterLen"; label: Label; regArg: RegArg; value: RegArg; next: Label }
    | { type: "setNumber"; label: Label; regArg: RegArg; value: ConstArg; next: Label }
    | { type: "setArray"; label: Label; regArg: RegArg; value: ArrayArg; next: Label }
    | { type: "setArrayLen"; label: Label; regArg: RegArg; value: ArrayArg; next: Label }
    | { type: "inc"; label: Label; regArg: RegArg; next: Label }
    | { type: "dec"; label: Label; regArg: RegArg; next: Label }
    | { type: "add"; label: Label; regArg: RegArg; num: ConstArg; next: Label }
    | { type: "sub"; label: Label; regArg: RegArg; num: ConstArg; next: Label }
    | { type: "zero"; label: Label; regArg: RegArg; ifTrue: Label; ifFalse: Label }
    | { type: "callOp"; label: Label; name: Id; args: RegArg[]; next: Label }
    | { type: "callTest"; label: Label; name: Id; args: RegArg[]; ifTrue: Label; ifFalse: Label };

export type MacroType = "macroOp" | "macroTest";
export type Block = { label: Label; instructions: Inst[] };
export type Macro = { type: MacroType; name: Id; params: RegParam[]; block: Block };
export type Main = { block: Block };
export type Program = { main: Main | undefined; macros: Macro[] };

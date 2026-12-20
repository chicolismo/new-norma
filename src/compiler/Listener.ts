// Imports {{{
import type { ParserRuleContext } from "antlr4ng";
import type { ArrayArg, Block, ConstArg, Indexing, Inst, Label, Macro, Main, Program, RegArg, RegParam } from "./Ast";
import { type ParserError } from "./ErrorListener";
import { NormaListener } from "./NormaListener";
import type { RegVal } from "./NormaMono";
import type {
    ArgsContext,
    DefMainContext,
    DefOperationContext,
    DefTestContext,
    SetArrayLenContext,
    SetRegisterLenContext,
} from "./NormaParser";
import {
    AddRegisterContext,
    ArrayLiteralContext,
    CallCommandContext,
    CallTestContext,
    DecRegisterContext,
    DefinitionsContext,
    IfZeroContext,
    IncRegisterContext,
    LabelContext,
    RegisterContext,
    SetArrayContext,
    SetNumberContext,
    SetRegisterContext,
    SubRegisterContext,
    TargetContext,
} from "./NormaParser";
// }}}

export class Listener extends NormaListener {
    public program?: Program;
    public hasMain: boolean = false;
    private main?: Main = undefined;
    private macros: Macro[] = [];
    // private macros: Map<string, Macro> = new Map();
    private instructions: Inst[] = [];
    private instructionsPositions: [number, number][] = [];
    public errors: ParserError[] = [];
    public newInstructionsAllowed: boolean = true;

    public allowNewInstructions(value: boolean): void {
        this.newInstructionsAllowed = value;
    }

    public override exitDefMain = (ctx: DefMainContext): void => {
        if (this.instructions.length === 0) {
            const token = ctx.start;
            if (token) {
                this.errors.push({
                    line: token.line,
                    column: token.column,
                    message: "A 'main' não pode ser vazia",
                });
            }
            this.hasMain = false;
            this.main = undefined;
            // this.main = { block: this.getBlock() };
        }
        else {
            this.hasMain = false;
            this.main = { block: this.getBlock() };
        }
    };

    public override exitDefOperation = (ctx: DefOperationContext): void => {
        const name = ctx.Id().getText();
        const params: RegParam[] = ctx.params().paramName().map(n => {
            return { type: "regParam", registerName: n.getText() };
        });
        const block: Block = this.getBlock();
        const macro: Macro = { type: "macroOp", name: name, params: params, block: block };
        this.addMacro(macro, ctx);
    };

    public override exitDefTest = (ctx: DefTestContext): void => {
        const name = ctx.Id().getText();
        const params: RegParam[] = ctx.params().paramName().map(n => {
            return { type: "regParam", registerName: n.getText() };
        });

        // ================================================================================
        // NOTE: Tem que ver se os rótulos finais são válidos antes de criar o bloco
        // Deve ser chamado antes de `this.getBlock()`, porque esse método limpa a lista
        // de instruções e a de suas posições.
        // ================================================================================
        this.checkFinalLabels();

        const macro: Macro = { type: "macroTest", name: name, params: params, block: this.getBlock() };
        this.addMacro(macro, ctx);
    };

    public override exitSetRegister = (ctx: SetRegisterContext): void => {
        if (!this.newInstructionsAllowed) {
            const token = ctx.Arrow().symbol;
            if (token) {
                const registers = ctx.register();
                const r1 = registers[0].getText();
                const r2 = registers[1].getText();
                const message = `Instrução ${r1} <- ${r2} está desabilitada`;
                this.errors.push({
                    line: token.line,
                    column: token.column,
                    message: message,
                });
            }
        }

        const registers = ctx.register();
        const label = this.getLabelText(ctx.label());
        const nextLabel = this.getTargetText(ctx.target());
        const regArg = this.getRegArg(registers[0]);
        const value = this.getRegArg(registers[1]);
        const inst: Inst = {
            type: "setRegister",
            label: label,
            regArg: regArg,
            value: value,
            next: nextLabel,
        };
        this.pushInstruction(inst, ctx);
        // this.instructions.push(inst);
    };

    public override exitSetRegisterLen = (ctx: SetRegisterLenContext): void => {
        if (!this.newInstructionsAllowed) {
            const token = ctx.Len().symbol;
            if (token) {
                const registers = ctx.register();
                const r1 = registers[0].getText();
                const r2 = registers[1].getText();
                const message = `Instrução ${r1} <- #${r2} está desabilitada`;
                this.errors.push({
                    line: token.line,
                    column: token.column,
                    message: message,
                });
            }
        }

        const registers = ctx.register();
        const label = this.getLabelText(ctx.label());
        const nextLabel = this.getTargetText(ctx.target());
        const regArg = this.getRegArg(registers[0]);
        const value = this.getRegArg(registers[1]);
        const inst: Inst = {
            type: "setRegisterLen",
            label: label,
            regArg: regArg,
            value: value,
            next: nextLabel,
        };
        this.pushInstruction(inst, ctx);
    };

    public override exitSetNumber = (ctx: SetNumberContext): void => {
        if (!this.newInstructionsAllowed) {
            const token = ctx.Arrow().symbol;
            if (token) {
                const r1 = ctx.register().getText();
                const n = ctx.Number().getText();
                const message = `Instrução ${r1} <- ${n} está desabilitada`;
                this.errors.push({
                    line: token.line,
                    column: token.column,
                    message: message,
                });
            }
        }
        const regArg = this.getRegArg(ctx.register());
        const label = this.getLabelText(ctx.label());
        const nextLabel = this.getTargetText(ctx.target());
        const num = BigInt(ctx.Number().getText());
        const constArg: ConstArg = { type: "constArg", constant: BigInt(num) };
        const inst: Inst = {
            type: "setNumber",
            label: label,
            regArg: regArg,
            value: constArg,
            next: nextLabel,
        };
        this.pushInstruction(inst, ctx);
        // this.instructions.push(inst);
    };

    public override exitSetArray = (ctx: SetArrayContext): void => {
        if (!this.newInstructionsAllowed) {
            const token = ctx.Arrow().symbol;
            if (token) {
                const r1 = ctx.register().getText();
                const array = ctx.arrayLiteral().getText();
                const message = `Instrução ${r1} <- ${array} está desabilitada`;
                this.errors.push({
                    line: token.line,
                    column: token.column,
                    message: message,
                });
            }
        }
        const regArg = this.getRegArg(ctx.register());
        const label = this.getLabelText(ctx.label());
        const nextLabel = this.getTargetText(ctx.target());
        const arrayValue: RegVal[] = this.getArrayArg(ctx.arrayLiteral());
        const arrayArg: ArrayArg = { type: "arrayArg", constant: arrayValue };
        const inst: Inst = {
            type: "setArray",
            label: label,
            regArg: regArg,
            value: arrayArg,
            next: nextLabel,
        };
        this.pushInstruction(inst, ctx);
        // this.instructions.push(inst);
    };

    public override exitSetArrayLen = (ctx: SetArrayLenContext): void => {
        if (!this.newInstructionsAllowed) {
            const token = ctx.Len().symbol;
            if (token) {
                const r1 = ctx.register().toString();
                const array = ctx.arrayLiteral().getText();
                const message = `Instrução ${r1} <- #${array} está desabilitada`;
                this.errors.push({
                    line: token.line,
                    column: token.column,
                    message: message,
                });
            }
        }
        const regArg = this.getRegArg(ctx.register());
        const label = this.getLabelText(ctx.label());
        const nextLabel = this.getTargetText(ctx.target());
        const arrayValue: RegVal[] = this.getArrayArg(ctx.arrayLiteral());
        const arrayArg: ArrayArg = { type: "arrayArg", constant: arrayValue };
        const inst: Inst = {
            type: "setArrayLen",
            label: label,
            regArg: regArg,
            value: arrayArg,
            next: nextLabel,
        };
        this.pushInstruction(inst, ctx);
    };

    public override exitCallCommand = (ctx: CallCommandContext): void => {
        const label = this.getLabelText(ctx.label());
        const nextLabel = this.getTargetText(ctx.target());
        const name = ctx.Id().getText();
        const argsContext: ArgsContext = ctx.args();
        const args = argsContext.argName().map(argName => {
            return this.getRegArg(argName.register());
        });
        const inst: Inst = { type: "callOp", label: label, name: name, args: args, next: nextLabel };

        // Testa se a instrução contém erros
        this.isValidInstruction(inst, ctx);

        // Mesmo com erros, continuar.
        this.pushInstruction(inst, ctx);
    };

    public override exitCallTest = (ctx: CallTestContext): void => {
        const label = this.getLabelText(ctx.label());
        const name = ctx.Id().getText();
        const args: RegArg[] = ctx.args().argName().map(n => {
            return this.getRegArg(n.register());
        });
        const ifTrue = this.getTargetText(ctx.target()[0]);
        const ifFalse = this.getTargetText(ctx.target()[1]);
        const inst: Inst = { type: "callTest", label: label, name: name, args: args, ifTrue: ifTrue, ifFalse: ifFalse };

        if (this.isValidInstruction(inst, ctx)) {
            this.pushInstruction(inst, ctx);
        }
    };

    public override exitIfZero = (ctx: IfZeroContext): void => {
        const label = this.getLabelText(ctx.label());
        const regArg = this.getRegArg(ctx.register());
        const targets: TargetContext[] = ctx.target();
        const ifTrue = this.getTargetText(targets[0]);
        const ifFalse = this.getTargetText(targets[1]);
        const inst: Inst = { type: "zero", label: label, regArg: regArg, ifTrue: ifTrue, ifFalse: ifFalse };
        this.pushInstruction(inst, ctx);
    };

    public override exitIncRegister = (ctx: IncRegisterContext): void => {
        const label = this.getLabelText(ctx.label());
        const regArg = this.getRegArg(ctx.register());
        const nextLabel: Label = this.getTargetText(ctx.target());
        const inst: Inst = { type: "inc", label: label, regArg: regArg, next: nextLabel };
        this.pushInstruction(inst, ctx);
    };

    public override exitDecRegister = (ctx: DecRegisterContext): void => {
        const label = this.getLabelText(ctx.label());
        const regArg: RegArg = this.getRegArg(ctx.register());
        const nextLabel: Label = this.getTargetText(ctx.target());
        const inst: Inst = { type: "dec", label: label, regArg: regArg, next: nextLabel };
        this.pushInstruction(inst, ctx);
    };

    public override exitAddRegister = (ctx: AddRegisterContext): void => {
        const label = this.getLabelText(ctx.label());
        const regArg: RegArg = this.getRegArg(ctx.register());
        const num = BigInt(ctx.Number().getText());
        const constArg: ConstArg = { type: "constArg", constant: BigInt(num) };
        const nextLabel: Label = this.getTargetText(ctx.target());
        const inst: Inst = { type: "add", label: label, regArg: regArg, num: constArg, next: nextLabel };
        this.pushInstruction(inst, ctx);
    };

    public override exitSubRegister = (ctx: SubRegisterContext): void => {
        const label = this.getLabelText(ctx.label());
        const reg = this.getRegArg(ctx.register());
        const num = BigInt(ctx.Number().getText());
        const constArg: ConstArg = { type: "constArg", constant: BigInt(num) };
        const nextLabel: Label = this.getTargetText(ctx.target());
        const inst: Inst = { type: "sub", label: label, regArg: reg, num: constArg, next: nextLabel };
        this.pushInstruction(inst, ctx);
    };

    public override exitDefinitions = (_: DefinitionsContext): void => {
        // Cria programa mesmo que a main não tenha sido definida.  Isso é
        // um erro, porém será tratado em outra parte, antes de expandir as
        // macros.
        this.program = {
            main: this.main,
            macros: this.macros,
        };
    };

    public getBlock(): Block {
        const block: Block = { label: this.instructions[0].label, instructions: this.instructions };
        this.instructions = [];
        this.instructionsPositions = [];
        return block;
    }

    private getTargetText(target: TargetContext): Label {
        if (target.True()) {
            return "true";
        }
        else if (target.False()) {
            return "false";
        }
        return this.getLabelText(target.label()!);
    }

    private getLabelText(label: LabelContext): Label {
        return label.Id()?.getText() || label.Number()!.getText();
    }

    private addMacro(macro: Macro, ctx: ParserRuleContext): void {
        const sameName = this.macros.filter(m => m.name === macro.name);

        // QUESTION: Seria incorreto duas macro de tipos diferentes mas que têm o número de parâmetros diferentes?
        // Não há nada nas regras que diga que um cachorro não pode jogar basquete...

        // Se houver mais de uma macro com o mesmo nome, temos que
        // verificar que têm o número de parâmetros **diferentes**.
        if (sameName.length > 0) {
            // É erro se já houver uma macro com o mesmo nome e número de parâmetros
            for (const m of sameName) {
                if (m.params.length === macro.params.length) {
                    // Macro já definida
                    const start = ctx.start;
                    if (start) {
                        this.errors.push({
                            line: start.line,
                            column: start.column,
                            message: `macro ${macro.name} já definida com ${macro.params.length} parâmetros`,
                        });
                    }
                    break;
                }
            }
        }
        this.macros.push(macro);
    }

    private pushInstruction(inst: Inst, ctx: ParserRuleContext): void {
        const label = inst.label;
        for (const instruction of this.instructions) {
            if (instruction.label === label) {
                // Erro, duas instruções com mesmo rótulo
                const token = ctx.start;
                if (token) {
                    const message = `rótulo "${label} repetido`;
                    this.errors.push({ line: token.line, column: token.column, message: message });
                }
            }
        }
        const token = ctx.start;
        if (token) {
            this.instructionsPositions.push([token.line, token.column]);
        }
        this.instructions.push(inst);
    }

    private isValidInstruction(inst: Inst, ctx: ParserRuleContext): boolean {
        let isValid = true;
        if (inst.type === "callOp" || inst.type === "callTest") {
            let message = "";

            // Existem macros com o mesmo nome?
            let macros = this.macros.filter(m => m.name === inst.name);

            if (macros.length === 0) {
                isValid = false;
                message = `macro ${inst.name} não definida`;
            }
            else {
                // Macros com o mesmo tipo?
                const sameType = macros.filter(m => m.type === (inst.type === "callOp" ? "macroOp" : "macroTest"));

                if (sameType.length === 0) {
                    isValid = false;
                    message = "tipo de macro é incompatível";
                }
                else {
                    // Macros com o mesmo número de parâmetros?
                    const sameArity = sameType.filter(m => m.params.length === inst.args.length);

                    if (sameArity.length === 0) {
                        isValid = false;

                        const validArities = [...new Set(macros.map(m => m.params.length))].sort();
                        if (validArities.length === 1) {
                            message = `aridade da macro ${inst.name} incorrenta: esperava ${
                                validArities[0]
                            }, recebeu ${inst.args.length}`;
                        }
                        else {
                            const init = validArities.slice(0, validArities.length - 1).join(", ");
                            message = `aridade da macro ${inst.name} incorrenta: esperava ${
                                init + " ou " + validArities.at(-1)
                            }, recebeu ${inst.args.length}`;
                        }
                    }
                }
            }

            if (!isValid) {
                const token = ctx.start;
                if (token) {
                    this.errors.push({ line: token.line, column: token.column, message: message });
                }
            }
        }
        return isValid;
    }

    private checkFinalLabels(): void {
        // Os únicos terminais válidos são true ou false;
        const inLabels = new Set<string>();
        for (const inst of this.instructions) {
            inLabels.add(inst.label);
        }
        for (let i = 0, len = this.instructions.length; i < len; ++i) {
            const inst = this.instructions[i];
            switch (inst.type) {
                case "zero":
                case "callTest": {
                    const out1 = inst.ifTrue;
                    if (!inLabels.has(out1) && (out1 !== "true" && out1 !== "false")) {
                        const message = `rótulo "${out1}" não pode ser final, apenas 'true' ou 'false'`;
                        const instPos = this.instructionsPositions[i];
                        this.errors.push({ line: instPos[0], column: instPos[1], message: message });
                    }
                    const out2 = inst.ifFalse;
                    if (!inLabels.has(out2) && (out2 !== "true" && out2 !== "false")) {
                        const message = `rótulo "${out2}" não pode ser final, apenas 'true' ou 'false'`;
                        const instPos = this.instructionsPositions[i];
                        this.errors.push({ line: instPos[0], column: instPos[1], message: message });
                    }
                    break;
                }
                default: {
                    const next = inst.next;
                    if (!inLabels.has(next) && (next !== "true" && next !== "false")) {
                        const message = `rótulo "${next}" não pode ser final, apenas 'true' ou 'false'`;
                        const instPos = this.instructionsPositions[i];
                        this.errors.push({ line: instPos[0], column: instPos[1], message: message });
                    }
                    break;
                }
            }
        }
    }

    private getRegArg(ctx: RegisterContext): RegArg {
        const name = ctx.registerName().Register().getText();
        const regArg: RegArg = { type: "regArg", registerName: name, indexing: null }; // TODO: Indexing
        const indexingList = ctx.indexing();
        if (indexingList.length > 0) {
            regArg.indexing = [];
            for (const indexing of indexingList) {
                const number = indexing.Number();
                if (number) {
                    const idx: Indexing = { type: "constArg", constant: BigInt(number.getText()) };
                    regArg.indexing.push(idx);
                }
                else {
                    const reg = indexing.register();
                    if (reg) {
                        regArg.indexing.push(this.getRegArg(reg));
                    }
                }
                // console.log(indexing.register()?.indexing());
            }
        }
        // console.log(regArg);
        // console.log(ctx.getText(), regArg);
        // console.log(regArg);
        return regArg;
    }

    private getArrayArg(ctx: ArrayLiteralContext): RegVal[] {
        const array: RegVal[] = [];
        for (const lv of ctx.arrayLiteralValue()) {
            const n = lv.Number();
            if (n !== null) {
                array.push(BigInt(n.getText()) as RegVal);
            }
            else {
                const ns = lv.arrayLiteral();
                if (ns != null) {
                    array.push(this.getArrayArg(ns));
                }
                else {
                    throw new Error("bad-formed array literal");
                }
            }
        }
        return array;
    }
}

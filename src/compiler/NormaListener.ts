
import { ErrorNode, type ParseTreeListener, ParserRuleContext, TerminalNode } from "antlr4ng";


import { DefinitionsContext } from "./NormaParser.js";
import { DefinitionContext } from "./NormaParser.js";
import { DefMainContext } from "./NormaParser.js";
import { DefTestContext } from "./NormaParser.js";
import { DefOperationContext } from "./NormaParser.js";
import { BlockContext } from "./NormaParser.js";
import { IfZeroContext } from "./NormaParser.js";
import { IncRegisterContext } from "./NormaParser.js";
import { DecRegisterContext } from "./NormaParser.js";
import { AddRegisterContext } from "./NormaParser.js";
import { SubRegisterContext } from "./NormaParser.js";
import { CallCommandContext } from "./NormaParser.js";
import { CallTestContext } from "./NormaParser.js";
import { SetRegisterContext } from "./NormaParser.js";
import { SetNumberContext } from "./NormaParser.js";
import { SetArrayContext } from "./NormaParser.js";
import { SetRegisterLenContext } from "./NormaParser.js";
import { SetArrayLenContext } from "./NormaParser.js";
import { ArrayLiteralContext } from "./NormaParser.js";
import { ArrayLiteralValueContext } from "./NormaParser.js";
import { ArgsContext } from "./NormaParser.js";
import { ArgNameContext } from "./NormaParser.js";
import { ParamsContext } from "./NormaParser.js";
import { ParamNameContext } from "./NormaParser.js";
import { LabelContext } from "./NormaParser.js";
import { RegisterNameContext } from "./NormaParser.js";
import { RegisterContext } from "./NormaParser.js";
import { IndexingContext } from "./NormaParser.js";
import { TargetContext } from "./NormaParser.js";


/**
 * This interface defines a complete listener for a parse tree produced by
 * `NormaParser`.
 */
export class NormaListener implements ParseTreeListener {
    /**
     * Enter a parse tree produced by `NormaParser.definitions`.
     * @param ctx the parse tree
     */
    enterDefinitions?: (ctx: DefinitionsContext) => void;
    /**
     * Exit a parse tree produced by `NormaParser.definitions`.
     * @param ctx the parse tree
     */
    exitDefinitions?: (ctx: DefinitionsContext) => void;
    /**
     * Enter a parse tree produced by `NormaParser.definition`.
     * @param ctx the parse tree
     */
    enterDefinition?: (ctx: DefinitionContext) => void;
    /**
     * Exit a parse tree produced by `NormaParser.definition`.
     * @param ctx the parse tree
     */
    exitDefinition?: (ctx: DefinitionContext) => void;
    /**
     * Enter a parse tree produced by `NormaParser.defMain`.
     * @param ctx the parse tree
     */
    enterDefMain?: (ctx: DefMainContext) => void;
    /**
     * Exit a parse tree produced by `NormaParser.defMain`.
     * @param ctx the parse tree
     */
    exitDefMain?: (ctx: DefMainContext) => void;
    /**
     * Enter a parse tree produced by `NormaParser.defTest`.
     * @param ctx the parse tree
     */
    enterDefTest?: (ctx: DefTestContext) => void;
    /**
     * Exit a parse tree produced by `NormaParser.defTest`.
     * @param ctx the parse tree
     */
    exitDefTest?: (ctx: DefTestContext) => void;
    /**
     * Enter a parse tree produced by `NormaParser.defOperation`.
     * @param ctx the parse tree
     */
    enterDefOperation?: (ctx: DefOperationContext) => void;
    /**
     * Exit a parse tree produced by `NormaParser.defOperation`.
     * @param ctx the parse tree
     */
    exitDefOperation?: (ctx: DefOperationContext) => void;
    /**
     * Enter a parse tree produced by `NormaParser.block`.
     * @param ctx the parse tree
     */
    enterBlock?: (ctx: BlockContext) => void;
    /**
     * Exit a parse tree produced by `NormaParser.block`.
     * @param ctx the parse tree
     */
    exitBlock?: (ctx: BlockContext) => void;
    /**
     * Enter a parse tree produced by the `ifZero`
     * labeled alternative in `NormaParser.instruction`.
     * @param ctx the parse tree
     */
    enterIfZero?: (ctx: IfZeroContext) => void;
    /**
     * Exit a parse tree produced by the `ifZero`
     * labeled alternative in `NormaParser.instruction`.
     * @param ctx the parse tree
     */
    exitIfZero?: (ctx: IfZeroContext) => void;
    /**
     * Enter a parse tree produced by the `incRegister`
     * labeled alternative in `NormaParser.instruction`.
     * @param ctx the parse tree
     */
    enterIncRegister?: (ctx: IncRegisterContext) => void;
    /**
     * Exit a parse tree produced by the `incRegister`
     * labeled alternative in `NormaParser.instruction`.
     * @param ctx the parse tree
     */
    exitIncRegister?: (ctx: IncRegisterContext) => void;
    /**
     * Enter a parse tree produced by the `decRegister`
     * labeled alternative in `NormaParser.instruction`.
     * @param ctx the parse tree
     */
    enterDecRegister?: (ctx: DecRegisterContext) => void;
    /**
     * Exit a parse tree produced by the `decRegister`
     * labeled alternative in `NormaParser.instruction`.
     * @param ctx the parse tree
     */
    exitDecRegister?: (ctx: DecRegisterContext) => void;
    /**
     * Enter a parse tree produced by the `addRegister`
     * labeled alternative in `NormaParser.instruction`.
     * @param ctx the parse tree
     */
    enterAddRegister?: (ctx: AddRegisterContext) => void;
    /**
     * Exit a parse tree produced by the `addRegister`
     * labeled alternative in `NormaParser.instruction`.
     * @param ctx the parse tree
     */
    exitAddRegister?: (ctx: AddRegisterContext) => void;
    /**
     * Enter a parse tree produced by the `subRegister`
     * labeled alternative in `NormaParser.instruction`.
     * @param ctx the parse tree
     */
    enterSubRegister?: (ctx: SubRegisterContext) => void;
    /**
     * Exit a parse tree produced by the `subRegister`
     * labeled alternative in `NormaParser.instruction`.
     * @param ctx the parse tree
     */
    exitSubRegister?: (ctx: SubRegisterContext) => void;
    /**
     * Enter a parse tree produced by the `callCommand`
     * labeled alternative in `NormaParser.instruction`.
     * @param ctx the parse tree
     */
    enterCallCommand?: (ctx: CallCommandContext) => void;
    /**
     * Exit a parse tree produced by the `callCommand`
     * labeled alternative in `NormaParser.instruction`.
     * @param ctx the parse tree
     */
    exitCallCommand?: (ctx: CallCommandContext) => void;
    /**
     * Enter a parse tree produced by the `callTest`
     * labeled alternative in `NormaParser.instruction`.
     * @param ctx the parse tree
     */
    enterCallTest?: (ctx: CallTestContext) => void;
    /**
     * Exit a parse tree produced by the `callTest`
     * labeled alternative in `NormaParser.instruction`.
     * @param ctx the parse tree
     */
    exitCallTest?: (ctx: CallTestContext) => void;
    /**
     * Enter a parse tree produced by the `setRegister`
     * labeled alternative in `NormaParser.instruction`.
     * @param ctx the parse tree
     */
    enterSetRegister?: (ctx: SetRegisterContext) => void;
    /**
     * Exit a parse tree produced by the `setRegister`
     * labeled alternative in `NormaParser.instruction`.
     * @param ctx the parse tree
     */
    exitSetRegister?: (ctx: SetRegisterContext) => void;
    /**
     * Enter a parse tree produced by the `setNumber`
     * labeled alternative in `NormaParser.instruction`.
     * @param ctx the parse tree
     */
    enterSetNumber?: (ctx: SetNumberContext) => void;
    /**
     * Exit a parse tree produced by the `setNumber`
     * labeled alternative in `NormaParser.instruction`.
     * @param ctx the parse tree
     */
    exitSetNumber?: (ctx: SetNumberContext) => void;
    /**
     * Enter a parse tree produced by the `setArray`
     * labeled alternative in `NormaParser.instruction`.
     * @param ctx the parse tree
     */
    enterSetArray?: (ctx: SetArrayContext) => void;
    /**
     * Exit a parse tree produced by the `setArray`
     * labeled alternative in `NormaParser.instruction`.
     * @param ctx the parse tree
     */
    exitSetArray?: (ctx: SetArrayContext) => void;
    /**
     * Enter a parse tree produced by the `setRegisterLen`
     * labeled alternative in `NormaParser.instruction`.
     * @param ctx the parse tree
     */
    enterSetRegisterLen?: (ctx: SetRegisterLenContext) => void;
    /**
     * Exit a parse tree produced by the `setRegisterLen`
     * labeled alternative in `NormaParser.instruction`.
     * @param ctx the parse tree
     */
    exitSetRegisterLen?: (ctx: SetRegisterLenContext) => void;
    /**
     * Enter a parse tree produced by the `setArrayLen`
     * labeled alternative in `NormaParser.instruction`.
     * @param ctx the parse tree
     */
    enterSetArrayLen?: (ctx: SetArrayLenContext) => void;
    /**
     * Exit a parse tree produced by the `setArrayLen`
     * labeled alternative in `NormaParser.instruction`.
     * @param ctx the parse tree
     */
    exitSetArrayLen?: (ctx: SetArrayLenContext) => void;
    /**
     * Enter a parse tree produced by `NormaParser.arrayLiteral`.
     * @param ctx the parse tree
     */
    enterArrayLiteral?: (ctx: ArrayLiteralContext) => void;
    /**
     * Exit a parse tree produced by `NormaParser.arrayLiteral`.
     * @param ctx the parse tree
     */
    exitArrayLiteral?: (ctx: ArrayLiteralContext) => void;
    /**
     * Enter a parse tree produced by `NormaParser.arrayLiteralValue`.
     * @param ctx the parse tree
     */
    enterArrayLiteralValue?: (ctx: ArrayLiteralValueContext) => void;
    /**
     * Exit a parse tree produced by `NormaParser.arrayLiteralValue`.
     * @param ctx the parse tree
     */
    exitArrayLiteralValue?: (ctx: ArrayLiteralValueContext) => void;
    /**
     * Enter a parse tree produced by `NormaParser.args`.
     * @param ctx the parse tree
     */
    enterArgs?: (ctx: ArgsContext) => void;
    /**
     * Exit a parse tree produced by `NormaParser.args`.
     * @param ctx the parse tree
     */
    exitArgs?: (ctx: ArgsContext) => void;
    /**
     * Enter a parse tree produced by `NormaParser.argName`.
     * @param ctx the parse tree
     */
    enterArgName?: (ctx: ArgNameContext) => void;
    /**
     * Exit a parse tree produced by `NormaParser.argName`.
     * @param ctx the parse tree
     */
    exitArgName?: (ctx: ArgNameContext) => void;
    /**
     * Enter a parse tree produced by `NormaParser.params`.
     * @param ctx the parse tree
     */
    enterParams?: (ctx: ParamsContext) => void;
    /**
     * Exit a parse tree produced by `NormaParser.params`.
     * @param ctx the parse tree
     */
    exitParams?: (ctx: ParamsContext) => void;
    /**
     * Enter a parse tree produced by `NormaParser.paramName`.
     * @param ctx the parse tree
     */
    enterParamName?: (ctx: ParamNameContext) => void;
    /**
     * Exit a parse tree produced by `NormaParser.paramName`.
     * @param ctx the parse tree
     */
    exitParamName?: (ctx: ParamNameContext) => void;
    /**
     * Enter a parse tree produced by `NormaParser.label`.
     * @param ctx the parse tree
     */
    enterLabel?: (ctx: LabelContext) => void;
    /**
     * Exit a parse tree produced by `NormaParser.label`.
     * @param ctx the parse tree
     */
    exitLabel?: (ctx: LabelContext) => void;
    /**
     * Enter a parse tree produced by `NormaParser.registerName`.
     * @param ctx the parse tree
     */
    enterRegisterName?: (ctx: RegisterNameContext) => void;
    /**
     * Exit a parse tree produced by `NormaParser.registerName`.
     * @param ctx the parse tree
     */
    exitRegisterName?: (ctx: RegisterNameContext) => void;
    /**
     * Enter a parse tree produced by `NormaParser.register`.
     * @param ctx the parse tree
     */
    enterRegister?: (ctx: RegisterContext) => void;
    /**
     * Exit a parse tree produced by `NormaParser.register`.
     * @param ctx the parse tree
     */
    exitRegister?: (ctx: RegisterContext) => void;
    /**
     * Enter a parse tree produced by `NormaParser.indexing`.
     * @param ctx the parse tree
     */
    enterIndexing?: (ctx: IndexingContext) => void;
    /**
     * Exit a parse tree produced by `NormaParser.indexing`.
     * @param ctx the parse tree
     */
    exitIndexing?: (ctx: IndexingContext) => void;
    /**
     * Enter a parse tree produced by `NormaParser.target`.
     * @param ctx the parse tree
     */
    enterTarget?: (ctx: TargetContext) => void;
    /**
     * Exit a parse tree produced by `NormaParser.target`.
     * @param ctx the parse tree
     */
    exitTarget?: (ctx: TargetContext) => void;

    visitTerminal(_node: TerminalNode): void {}
    visitErrorNode(_node: ErrorNode): void {}
    enterEveryRule(_node: ParserRuleContext): void {}
    exitEveryRule(_node: ParserRuleContext): void {}
}


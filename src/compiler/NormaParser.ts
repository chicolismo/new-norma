import * as antlr from "antlr4ng";
// import { Token } from "antlr4ng";

import { NormaListener } from "./NormaListener.js";
// for running tests with parameters, TODO: discuss strategy for typed parameters in CI
// eslint-disable-next-line no-unused-vars
// type int = number;

export class NormaParser extends antlr.Parser {
    public static readonly Len = 1;
    public static readonly Arrow = 2;
    public static readonly Do = 3;
    public static readonly Goto = 4;
    public static readonly If = 5;
    public static readonly Then = 6;
    public static readonly Else = 7;
    public static readonly True = 8;
    public static readonly False = 9;
    public static readonly Inc = 10;
    public static readonly Dec = 11;
    public static readonly Add = 12;
    public static readonly Sub = 13;
    public static readonly Zero = 14;
    public static readonly Main = 15;
    public static readonly Operation = 16;
    public static readonly Test = 17;
    public static readonly LBrace = 18;
    public static readonly RBrace = 19;
    public static readonly LParen = 20;
    public static readonly RParen = 21;
    public static readonly LBracket = 22;
    public static readonly RBracket = 23;
    public static readonly Comma = 24;
    public static readonly Colon = 25;
    public static readonly Register = 26;
    public static readonly Number = 27;
    public static readonly Id = 28;
    public static readonly Comment = 29;
    public static readonly WhiteSpace = 30;
    public static readonly RULE_definitions = 0;
    public static readonly RULE_definition = 1;
    public static readonly RULE_defMain = 2;
    public static readonly RULE_defTest = 3;
    public static readonly RULE_defOperation = 4;
    public static readonly RULE_block = 5;
    public static readonly RULE_instruction = 6;
    public static readonly RULE_arrayLiteral = 7;
    public static readonly RULE_arrayLiteralValue = 8;
    public static readonly RULE_args = 9;
    public static readonly RULE_argName = 10;
    public static readonly RULE_params = 11;
    public static readonly RULE_paramName = 12;
    public static readonly RULE_label = 13;
    public static readonly RULE_registerName = 14;
    public static readonly RULE_register = 15;
    public static readonly RULE_indexing = 16;
    public static readonly RULE_target = 17;

    public static readonly literalNames = [
        null,
        "'#'",
        "'<-'",
        "'do'",
        "'goto'",
        "'if'",
        "'then'",
        "'else'",
        "'true'",
        "'false'",
        "'inc'",
        "'dec'",
        "'add'",
        "'sub'",
        "'zero'",
        "'main'",
        "'operation'",
        "'test'",
        "'{'",
        "'}'",
        "'('",
        "')'",
        "'['",
        "']'",
        "','",
        "':'",
    ];

    public static readonly symbolicNames = [
        null,
        "Len",
        "Arrow",
        "Do",
        "Goto",
        "If",
        "Then",
        "Else",
        "True",
        "False",
        "Inc",
        "Dec",
        "Add",
        "Sub",
        "Zero",
        "Main",
        "Operation",
        "Test",
        "LBrace",
        "RBrace",
        "LParen",
        "RParen",
        "LBracket",
        "RBracket",
        "Comma",
        "Colon",
        "Register",
        "Number",
        "Id",
        "Comment",
        "WhiteSpace",
    ];
    public static readonly ruleNames = [
        "definitions",
        "definition",
        "defMain",
        "defTest",
        "defOperation",
        "block",
        "instruction",
        "arrayLiteral",
        "arrayLiteralValue",
        "args",
        "argName",
        "params",
        "paramName",
        "label",
        "registerName",
        "register",
        "indexing",
        "target",
    ];

    public get grammarFileName(): string {
        return "Norma.g4";
    }
    public get literalNames(): (string | null)[] {
        return NormaParser.literalNames;
    }
    public get symbolicNames(): (string | null)[] {
        return NormaParser.symbolicNames;
    }
    public get ruleNames(): string[] {
        return NormaParser.ruleNames;
    }
    public get serializedATN(): number[] {
        return NormaParser._serializedATN;
    }

    protected createFailedPredicateException(predicate?: string, message?: string): antlr.FailedPredicateException {
        return new antlr.FailedPredicateException(this, predicate, message);
    }

    public constructor(input: antlr.TokenStream) {
        super(input);
        this.interpreter = new antlr.ParserATNSimulator(
            this,
            NormaParser._ATN,
            NormaParser.decisionsToDFA,
            new antlr.PredictionContextCache(),
        );
    }
    public definitions(): DefinitionsContext {
        let localContext = new DefinitionsContext(this.context, this.state);
        this.enterRule(localContext, 0, NormaParser.RULE_definitions);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
                this.state = 39;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
                while (((_la & ~0x1F) === 0 && ((1 << _la) & 229376) !== 0)) {
                    {
                        {
                            this.state = 36;
                            this.definition();
                        }
                    }
                    this.state = 41;
                    this.errorHandler.sync(this);
                    _la = this.tokenStream.LA(1);
                }
                this.state = 42;
                this.match(NormaParser.EOF);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public definition(): DefinitionContext {
        let localContext = new DefinitionContext(this.context, this.state);
        this.enterRule(localContext, 2, NormaParser.RULE_definition);
        try {
            this.state = 47;
            this.errorHandler.sync(this);
            switch (this.tokenStream.LA(1)) {
                case NormaParser.Main:
                    this.enterOuterAlt(localContext, 1);
                    {
                        this.state = 44;
                        this.defMain();
                    }
                    break;
                case NormaParser.Test:
                    this.enterOuterAlt(localContext, 2);
                    {
                        this.state = 45;
                        this.defTest();
                    }
                    break;
                case NormaParser.Operation:
                    this.enterOuterAlt(localContext, 3);
                    {
                        this.state = 46;
                        this.defOperation();
                    }
                    break;
                default:
                    throw new antlr.NoViableAltException(this);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public defMain(): DefMainContext {
        let localContext = new DefMainContext(this.context, this.state);
        this.enterRule(localContext, 4, NormaParser.RULE_defMain);
        try {
            this.enterOuterAlt(localContext, 1);
            {
                this.state = 49;
                this.match(NormaParser.Main);
                this.state = 50;
                this.block();
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public defTest(): DefTestContext {
        let localContext = new DefTestContext(this.context, this.state);
        this.enterRule(localContext, 6, NormaParser.RULE_defTest);
        try {
            this.enterOuterAlt(localContext, 1);
            {
                this.state = 52;
                this.match(NormaParser.Test);
                this.state = 53;
                this.match(NormaParser.Id);
                this.state = 54;
                this.match(NormaParser.LParen);
                this.state = 55;
                this.params();
                this.state = 56;
                this.match(NormaParser.RParen);
                this.state = 57;
                this.block();
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public defOperation(): DefOperationContext {
        let localContext = new DefOperationContext(this.context, this.state);
        this.enterRule(localContext, 8, NormaParser.RULE_defOperation);
        try {
            this.enterOuterAlt(localContext, 1);
            {
                this.state = 59;
                this.match(NormaParser.Operation);
                this.state = 60;
                this.match(NormaParser.Id);
                this.state = 61;
                this.match(NormaParser.LParen);
                this.state = 62;
                this.params();
                this.state = 63;
                this.match(NormaParser.RParen);
                this.state = 64;
                this.block();
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public block(): BlockContext {
        let localContext = new BlockContext(this.context, this.state);
        this.enterRule(localContext, 10, NormaParser.RULE_block);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
                this.state = 66;
                this.match(NormaParser.LBrace);
                this.state = 70;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
                while (_la === 27 || _la === 28) {
                    {
                        {
                            this.state = 67;
                            this.instruction();
                        }
                    }
                    this.state = 72;
                    this.errorHandler.sync(this);
                    _la = this.tokenStream.LA(1);
                }
                this.state = 73;
                this.match(NormaParser.RBrace);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public instruction(): InstructionContext {
        let localContext = new InstructionContext(this.context, this.state);
        this.enterRule(localContext, 12, NormaParser.RULE_instruction);
        try {
            this.state = 192;
            this.errorHandler.sync(this);
            switch (this.interpreter.adaptivePredict(this.tokenStream, 3, this.context)) {
                case 1:
                    localContext = new IfZeroContext(localContext);
                    this.enterOuterAlt(localContext, 1);
                    {
                        this.state = 75;
                        this.label();
                        this.state = 76;
                        this.match(NormaParser.Colon);
                        this.state = 77;
                        this.match(NormaParser.If);
                        this.state = 78;
                        this.match(NormaParser.Zero);
                        this.state = 79;
                        this.register();
                        this.state = 80;
                        this.match(NormaParser.Then);
                        this.state = 81;
                        this.match(NormaParser.Goto);
                        this.state = 82;
                        this.target();
                        this.state = 83;
                        this.match(NormaParser.Else);
                        this.state = 84;
                        this.match(NormaParser.Goto);
                        this.state = 85;
                        this.target();
                    }
                    break;
                case 2:
                    localContext = new IncRegisterContext(localContext);
                    this.enterOuterAlt(localContext, 2);
                    {
                        this.state = 87;
                        this.label();
                        this.state = 88;
                        this.match(NormaParser.Colon);
                        this.state = 89;
                        this.match(NormaParser.Do);
                        this.state = 90;
                        this.match(NormaParser.Inc);
                        this.state = 91;
                        this.register();
                        this.state = 92;
                        this.match(NormaParser.Goto);
                        this.state = 93;
                        this.target();
                    }
                    break;
                case 3:
                    localContext = new DecRegisterContext(localContext);
                    this.enterOuterAlt(localContext, 3);
                    {
                        this.state = 95;
                        this.label();
                        this.state = 96;
                        this.match(NormaParser.Colon);
                        this.state = 97;
                        this.match(NormaParser.Do);
                        this.state = 98;
                        this.match(NormaParser.Dec);
                        this.state = 99;
                        this.register();
                        this.state = 100;
                        this.match(NormaParser.Goto);
                        this.state = 101;
                        this.target();
                    }
                    break;
                case 4:
                    localContext = new AddRegisterContext(localContext);
                    this.enterOuterAlt(localContext, 4);
                    {
                        this.state = 103;
                        this.label();
                        this.state = 104;
                        this.match(NormaParser.Colon);
                        this.state = 105;
                        this.match(NormaParser.Do);
                        this.state = 106;
                        this.match(NormaParser.Add);
                        this.state = 107;
                        this.register();
                        this.state = 108;
                        this.match(NormaParser.Number);
                        this.state = 109;
                        this.match(NormaParser.Goto);
                        this.state = 110;
                        this.target();
                    }
                    break;
                case 5:
                    localContext = new SubRegisterContext(localContext);
                    this.enterOuterAlt(localContext, 5);
                    {
                        this.state = 112;
                        this.label();
                        this.state = 113;
                        this.match(NormaParser.Colon);
                        this.state = 114;
                        this.match(NormaParser.Do);
                        this.state = 115;
                        this.match(NormaParser.Sub);
                        this.state = 116;
                        this.register();
                        this.state = 117;
                        this.match(NormaParser.Number);
                        this.state = 118;
                        this.match(NormaParser.Goto);
                        this.state = 119;
                        this.target();
                    }
                    break;
                case 6:
                    localContext = new CallCommandContext(localContext);
                    this.enterOuterAlt(localContext, 6);
                    {
                        this.state = 121;
                        this.label();
                        this.state = 122;
                        this.match(NormaParser.Colon);
                        this.state = 123;
                        this.match(NormaParser.Do);
                        this.state = 124;
                        this.match(NormaParser.Id);
                        this.state = 125;
                        this.match(NormaParser.LParen);
                        this.state = 126;
                        this.args();
                        this.state = 127;
                        this.match(NormaParser.RParen);
                        this.state = 128;
                        this.match(NormaParser.Goto);
                        this.state = 129;
                        this.target();
                    }
                    break;
                case 7:
                    localContext = new CallTestContext(localContext);
                    this.enterOuterAlt(localContext, 7);
                    {
                        this.state = 131;
                        this.label();
                        this.state = 132;
                        this.match(NormaParser.Colon);
                        this.state = 133;
                        this.match(NormaParser.If);
                        this.state = 134;
                        this.match(NormaParser.Id);
                        this.state = 135;
                        this.match(NormaParser.LParen);
                        this.state = 136;
                        this.args();
                        this.state = 137;
                        this.match(NormaParser.RParen);
                        this.state = 138;
                        this.match(NormaParser.Then);
                        this.state = 139;
                        this.match(NormaParser.Goto);
                        this.state = 140;
                        this.target();
                        this.state = 141;
                        this.match(NormaParser.Else);
                        this.state = 142;
                        this.match(NormaParser.Goto);
                        this.state = 143;
                        this.target();
                    }
                    break;
                case 8:
                    localContext = new SetRegisterContext(localContext);
                    this.enterOuterAlt(localContext, 8);
                    {
                        this.state = 145;
                        this.label();
                        this.state = 146;
                        this.match(NormaParser.Colon);
                        this.state = 147;
                        this.match(NormaParser.Do);
                        this.state = 148;
                        this.register();
                        this.state = 149;
                        this.match(NormaParser.Arrow);
                        this.state = 150;
                        this.register();
                        this.state = 151;
                        this.match(NormaParser.Goto);
                        this.state = 152;
                        this.target();
                    }
                    break;
                case 9:
                    localContext = new SetNumberContext(localContext);
                    this.enterOuterAlt(localContext, 9);
                    {
                        this.state = 154;
                        this.label();
                        this.state = 155;
                        this.match(NormaParser.Colon);
                        this.state = 156;
                        this.match(NormaParser.Do);
                        this.state = 157;
                        this.register();
                        this.state = 158;
                        this.match(NormaParser.Arrow);
                        this.state = 159;
                        this.match(NormaParser.Number);
                        this.state = 160;
                        this.match(NormaParser.Goto);
                        this.state = 161;
                        this.target();
                    }
                    break;
                case 10:
                    localContext = new SetArrayContext(localContext);
                    this.enterOuterAlt(localContext, 10);
                    {
                        this.state = 163;
                        this.label();
                        this.state = 164;
                        this.match(NormaParser.Colon);
                        this.state = 165;
                        this.match(NormaParser.Do);
                        this.state = 166;
                        this.register();
                        this.state = 167;
                        this.match(NormaParser.Arrow);
                        this.state = 168;
                        this.arrayLiteral();
                        this.state = 169;
                        this.match(NormaParser.Goto);
                        this.state = 170;
                        this.target();
                    }
                    break;
                case 11:
                    localContext = new SetRegisterLenContext(localContext);
                    this.enterOuterAlt(localContext, 11);
                    {
                        this.state = 172;
                        this.label();
                        this.state = 173;
                        this.match(NormaParser.Colon);
                        this.state = 174;
                        this.match(NormaParser.Do);
                        this.state = 175;
                        this.register();
                        this.state = 176;
                        this.match(NormaParser.Arrow);
                        this.state = 177;
                        this.match(NormaParser.Len);
                        this.state = 178;
                        this.register();
                        this.state = 179;
                        this.match(NormaParser.Goto);
                        this.state = 180;
                        this.target();
                    }
                    break;
                case 12:
                    localContext = new SetArrayLenContext(localContext);
                    this.enterOuterAlt(localContext, 12);
                    {
                        this.state = 182;
                        this.label();
                        this.state = 183;
                        this.match(NormaParser.Colon);
                        this.state = 184;
                        this.match(NormaParser.Do);
                        this.state = 185;
                        this.register();
                        this.state = 186;
                        this.match(NormaParser.Arrow);
                        this.state = 187;
                        this.match(NormaParser.Len);
                        this.state = 188;
                        this.arrayLiteral();
                        this.state = 189;
                        this.match(NormaParser.Goto);
                        this.state = 190;
                        this.target();
                    }
                    break;
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public arrayLiteral(): ArrayLiteralContext {
        let localContext = new ArrayLiteralContext(this.context, this.state);
        this.enterRule(localContext, 14, NormaParser.RULE_arrayLiteral);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
                this.state = 194;
                this.match(NormaParser.LBracket);
                this.state = 203;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
                if (_la === 22 || _la === 27) {
                    {
                        this.state = 195;
                        this.arrayLiteralValue();
                        this.state = 200;
                        this.errorHandler.sync(this);
                        _la = this.tokenStream.LA(1);
                        while (_la === 24) {
                            {
                                {
                                    this.state = 196;
                                    this.match(NormaParser.Comma);
                                    this.state = 197;
                                    this.arrayLiteralValue();
                                }
                            }
                            this.state = 202;
                            this.errorHandler.sync(this);
                            _la = this.tokenStream.LA(1);
                        }
                    }
                }

                this.state = 205;
                this.match(NormaParser.RBracket);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public arrayLiteralValue(): ArrayLiteralValueContext {
        let localContext = new ArrayLiteralValueContext(this.context, this.state);
        this.enterRule(localContext, 16, NormaParser.RULE_arrayLiteralValue);
        try {
            this.state = 209;
            this.errorHandler.sync(this);
            switch (this.tokenStream.LA(1)) {
                case NormaParser.Number:
                    this.enterOuterAlt(localContext, 1);
                    {
                        this.state = 207;
                        this.match(NormaParser.Number);
                    }
                    break;
                case NormaParser.LBracket:
                    this.enterOuterAlt(localContext, 2);
                    {
                        this.state = 208;
                        this.arrayLiteral();
                    }
                    break;
                default:
                    throw new antlr.NoViableAltException(this);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public args(): ArgsContext {
        let localContext = new ArgsContext(this.context, this.state);
        this.enterRule(localContext, 18, NormaParser.RULE_args);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
                this.state = 219;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
                if (_la === 26) {
                    {
                        this.state = 211;
                        this.argName();
                        this.state = 216;
                        this.errorHandler.sync(this);
                        _la = this.tokenStream.LA(1);
                        while (_la === 24) {
                            {
                                {
                                    this.state = 212;
                                    this.match(NormaParser.Comma);
                                    this.state = 213;
                                    this.argName();
                                }
                            }
                            this.state = 218;
                            this.errorHandler.sync(this);
                            _la = this.tokenStream.LA(1);
                        }
                    }
                }
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public argName(): ArgNameContext {
        let localContext = new ArgNameContext(this.context, this.state);
        this.enterRule(localContext, 20, NormaParser.RULE_argName);
        try {
            this.enterOuterAlt(localContext, 1);
            {
                this.state = 221;
                this.register();
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public params(): ParamsContext {
        let localContext = new ParamsContext(this.context, this.state);
        this.enterRule(localContext, 22, NormaParser.RULE_params);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
                this.state = 231;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
                if (_la === 26) {
                    {
                        this.state = 223;
                        this.paramName();
                        this.state = 228;
                        this.errorHandler.sync(this);
                        _la = this.tokenStream.LA(1);
                        while (_la === 24) {
                            {
                                {
                                    this.state = 224;
                                    this.match(NormaParser.Comma);
                                    this.state = 225;
                                    this.paramName();
                                }
                            }
                            this.state = 230;
                            this.errorHandler.sync(this);
                            _la = this.tokenStream.LA(1);
                        }
                    }
                }
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public paramName(): ParamNameContext {
        let localContext = new ParamNameContext(this.context, this.state);
        this.enterRule(localContext, 24, NormaParser.RULE_paramName);
        try {
            this.enterOuterAlt(localContext, 1);
            {
                this.state = 233;
                this.registerName();
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public label(): LabelContext {
        let localContext = new LabelContext(this.context, this.state);
        this.enterRule(localContext, 26, NormaParser.RULE_label);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
                this.state = 235;
                _la = this.tokenStream.LA(1);
                if (!(_la === 27 || _la === 28)) {
                    this.errorHandler.recoverInline(this);
                }
                else {
                    this.errorHandler.reportMatch(this);
                    this.consume();
                }
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public registerName(): RegisterNameContext {
        let localContext = new RegisterNameContext(this.context, this.state);
        this.enterRule(localContext, 28, NormaParser.RULE_registerName);
        try {
            this.enterOuterAlt(localContext, 1);
            {
                this.state = 237;
                this.match(NormaParser.Register);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public register(): RegisterContext {
        let localContext = new RegisterContext(this.context, this.state);
        this.enterRule(localContext, 30, NormaParser.RULE_register);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
                this.state = 239;
                this.registerName();
                this.state = 246;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
                while (_la === 22) {
                    {
                        {
                            this.state = 240;
                            this.match(NormaParser.LBracket);
                            this.state = 241;
                            this.indexing();
                            this.state = 242;
                            this.match(NormaParser.RBracket);
                        }
                    }
                    this.state = 248;
                    this.errorHandler.sync(this);
                    _la = this.tokenStream.LA(1);
                }
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public indexing(): IndexingContext {
        let localContext = new IndexingContext(this.context, this.state);
        this.enterRule(localContext, 32, NormaParser.RULE_indexing);
        try {
            this.state = 251;
            this.errorHandler.sync(this);
            switch (this.tokenStream.LA(1)) {
                case NormaParser.Number:
                    this.enterOuterAlt(localContext, 1);
                    {
                        this.state = 249;
                        this.match(NormaParser.Number);
                    }
                    break;
                case NormaParser.Register:
                    this.enterOuterAlt(localContext, 2);
                    {
                        this.state = 250;
                        this.register();
                    }
                    break;
                default:
                    throw new antlr.NoViableAltException(this);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public target(): TargetContext {
        let localContext = new TargetContext(this.context, this.state);
        this.enterRule(localContext, 34, NormaParser.RULE_target);
        try {
            this.state = 256;
            this.errorHandler.sync(this);
            switch (this.tokenStream.LA(1)) {
                case NormaParser.Number:
                case NormaParser.Id:
                    this.enterOuterAlt(localContext, 1);
                    {
                        this.state = 253;
                        this.label();
                    }
                    break;
                case NormaParser.True:
                    this.enterOuterAlt(localContext, 2);
                    {
                        this.state = 254;
                        this.match(NormaParser.True);
                    }
                    break;
                case NormaParser.False:
                    this.enterOuterAlt(localContext, 3);
                    {
                        this.state = 255;
                        this.match(NormaParser.False);
                    }
                    break;
                default:
                    throw new antlr.NoViableAltException(this);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }

    public static readonly _serializedATN: number[] = [
        4,
        1,
        30,
        259,
        2,
        0,
        7,
        0,
        2,
        1,
        7,
        1,
        2,
        2,
        7,
        2,
        2,
        3,
        7,
        3,
        2,
        4,
        7,
        4,
        2,
        5,
        7,
        5,
        2,
        6,
        7,
        6,
        2,
        7,
        7,
        7,
        2,
        8,
        7,
        8,
        2,
        9,
        7,
        9,
        2,
        10,
        7,
        10,
        2,
        11,
        7,
        11,
        2,
        12,
        7,
        12,
        2,
        13,
        7,
        13,
        2,
        14,
        7,
        14,
        2,
        15,
        7,
        15,
        2,
        16,
        7,
        16,
        2,
        17,
        7,
        17,
        1,
        0,
        5,
        0,
        38,
        8,
        0,
        10,
        0,
        12,
        0,
        41,
        9,
        0,
        1,
        0,
        1,
        0,
        1,
        1,
        1,
        1,
        1,
        1,
        3,
        1,
        48,
        8,
        1,
        1,
        2,
        1,
        2,
        1,
        2,
        1,
        3,
        1,
        3,
        1,
        3,
        1,
        3,
        1,
        3,
        1,
        3,
        1,
        3,
        1,
        4,
        1,
        4,
        1,
        4,
        1,
        4,
        1,
        4,
        1,
        4,
        1,
        4,
        1,
        5,
        1,
        5,
        5,
        5,
        69,
        8,
        5,
        10,
        5,
        12,
        5,
        72,
        9,
        5,
        1,
        5,
        1,
        5,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        1,
        6,
        3,
        6,
        193,
        8,
        6,
        1,
        7,
        1,
        7,
        1,
        7,
        1,
        7,
        5,
        7,
        199,
        8,
        7,
        10,
        7,
        12,
        7,
        202,
        9,
        7,
        3,
        7,
        204,
        8,
        7,
        1,
        7,
        1,
        7,
        1,
        8,
        1,
        8,
        3,
        8,
        210,
        8,
        8,
        1,
        9,
        1,
        9,
        1,
        9,
        5,
        9,
        215,
        8,
        9,
        10,
        9,
        12,
        9,
        218,
        9,
        9,
        3,
        9,
        220,
        8,
        9,
        1,
        10,
        1,
        10,
        1,
        11,
        1,
        11,
        1,
        11,
        5,
        11,
        227,
        8,
        11,
        10,
        11,
        12,
        11,
        230,
        9,
        11,
        3,
        11,
        232,
        8,
        11,
        1,
        12,
        1,
        12,
        1,
        13,
        1,
        13,
        1,
        14,
        1,
        14,
        1,
        15,
        1,
        15,
        1,
        15,
        1,
        15,
        1,
        15,
        5,
        15,
        245,
        8,
        15,
        10,
        15,
        12,
        15,
        248,
        9,
        15,
        1,
        16,
        1,
        16,
        3,
        16,
        252,
        8,
        16,
        1,
        17,
        1,
        17,
        1,
        17,
        3,
        17,
        257,
        8,
        17,
        1,
        17,
        0,
        0,
        18,
        0,
        2,
        4,
        6,
        8,
        10,
        12,
        14,
        16,
        18,
        20,
        22,
        24,
        26,
        28,
        30,
        32,
        34,
        0,
        1,
        1,
        0,
        27,
        28,
        266,
        0,
        39,
        1,
        0,
        0,
        0,
        2,
        47,
        1,
        0,
        0,
        0,
        4,
        49,
        1,
        0,
        0,
        0,
        6,
        52,
        1,
        0,
        0,
        0,
        8,
        59,
        1,
        0,
        0,
        0,
        10,
        66,
        1,
        0,
        0,
        0,
        12,
        192,
        1,
        0,
        0,
        0,
        14,
        194,
        1,
        0,
        0,
        0,
        16,
        209,
        1,
        0,
        0,
        0,
        18,
        219,
        1,
        0,
        0,
        0,
        20,
        221,
        1,
        0,
        0,
        0,
        22,
        231,
        1,
        0,
        0,
        0,
        24,
        233,
        1,
        0,
        0,
        0,
        26,
        235,
        1,
        0,
        0,
        0,
        28,
        237,
        1,
        0,
        0,
        0,
        30,
        239,
        1,
        0,
        0,
        0,
        32,
        251,
        1,
        0,
        0,
        0,
        34,
        256,
        1,
        0,
        0,
        0,
        36,
        38,
        3,
        2,
        1,
        0,
        37,
        36,
        1,
        0,
        0,
        0,
        38,
        41,
        1,
        0,
        0,
        0,
        39,
        37,
        1,
        0,
        0,
        0,
        39,
        40,
        1,
        0,
        0,
        0,
        40,
        42,
        1,
        0,
        0,
        0,
        41,
        39,
        1,
        0,
        0,
        0,
        42,
        43,
        5,
        0,
        0,
        1,
        43,
        1,
        1,
        0,
        0,
        0,
        44,
        48,
        3,
        4,
        2,
        0,
        45,
        48,
        3,
        6,
        3,
        0,
        46,
        48,
        3,
        8,
        4,
        0,
        47,
        44,
        1,
        0,
        0,
        0,
        47,
        45,
        1,
        0,
        0,
        0,
        47,
        46,
        1,
        0,
        0,
        0,
        48,
        3,
        1,
        0,
        0,
        0,
        49,
        50,
        5,
        15,
        0,
        0,
        50,
        51,
        3,
        10,
        5,
        0,
        51,
        5,
        1,
        0,
        0,
        0,
        52,
        53,
        5,
        17,
        0,
        0,
        53,
        54,
        5,
        28,
        0,
        0,
        54,
        55,
        5,
        20,
        0,
        0,
        55,
        56,
        3,
        22,
        11,
        0,
        56,
        57,
        5,
        21,
        0,
        0,
        57,
        58,
        3,
        10,
        5,
        0,
        58,
        7,
        1,
        0,
        0,
        0,
        59,
        60,
        5,
        16,
        0,
        0,
        60,
        61,
        5,
        28,
        0,
        0,
        61,
        62,
        5,
        20,
        0,
        0,
        62,
        63,
        3,
        22,
        11,
        0,
        63,
        64,
        5,
        21,
        0,
        0,
        64,
        65,
        3,
        10,
        5,
        0,
        65,
        9,
        1,
        0,
        0,
        0,
        66,
        70,
        5,
        18,
        0,
        0,
        67,
        69,
        3,
        12,
        6,
        0,
        68,
        67,
        1,
        0,
        0,
        0,
        69,
        72,
        1,
        0,
        0,
        0,
        70,
        68,
        1,
        0,
        0,
        0,
        70,
        71,
        1,
        0,
        0,
        0,
        71,
        73,
        1,
        0,
        0,
        0,
        72,
        70,
        1,
        0,
        0,
        0,
        73,
        74,
        5,
        19,
        0,
        0,
        74,
        11,
        1,
        0,
        0,
        0,
        75,
        76,
        3,
        26,
        13,
        0,
        76,
        77,
        5,
        25,
        0,
        0,
        77,
        78,
        5,
        5,
        0,
        0,
        78,
        79,
        5,
        14,
        0,
        0,
        79,
        80,
        3,
        30,
        15,
        0,
        80,
        81,
        5,
        6,
        0,
        0,
        81,
        82,
        5,
        4,
        0,
        0,
        82,
        83,
        3,
        34,
        17,
        0,
        83,
        84,
        5,
        7,
        0,
        0,
        84,
        85,
        5,
        4,
        0,
        0,
        85,
        86,
        3,
        34,
        17,
        0,
        86,
        193,
        1,
        0,
        0,
        0,
        87,
        88,
        3,
        26,
        13,
        0,
        88,
        89,
        5,
        25,
        0,
        0,
        89,
        90,
        5,
        3,
        0,
        0,
        90,
        91,
        5,
        10,
        0,
        0,
        91,
        92,
        3,
        30,
        15,
        0,
        92,
        93,
        5,
        4,
        0,
        0,
        93,
        94,
        3,
        34,
        17,
        0,
        94,
        193,
        1,
        0,
        0,
        0,
        95,
        96,
        3,
        26,
        13,
        0,
        96,
        97,
        5,
        25,
        0,
        0,
        97,
        98,
        5,
        3,
        0,
        0,
        98,
        99,
        5,
        11,
        0,
        0,
        99,
        100,
        3,
        30,
        15,
        0,
        100,
        101,
        5,
        4,
        0,
        0,
        101,
        102,
        3,
        34,
        17,
        0,
        102,
        193,
        1,
        0,
        0,
        0,
        103,
        104,
        3,
        26,
        13,
        0,
        104,
        105,
        5,
        25,
        0,
        0,
        105,
        106,
        5,
        3,
        0,
        0,
        106,
        107,
        5,
        12,
        0,
        0,
        107,
        108,
        3,
        30,
        15,
        0,
        108,
        109,
        5,
        27,
        0,
        0,
        109,
        110,
        5,
        4,
        0,
        0,
        110,
        111,
        3,
        34,
        17,
        0,
        111,
        193,
        1,
        0,
        0,
        0,
        112,
        113,
        3,
        26,
        13,
        0,
        113,
        114,
        5,
        25,
        0,
        0,
        114,
        115,
        5,
        3,
        0,
        0,
        115,
        116,
        5,
        13,
        0,
        0,
        116,
        117,
        3,
        30,
        15,
        0,
        117,
        118,
        5,
        27,
        0,
        0,
        118,
        119,
        5,
        4,
        0,
        0,
        119,
        120,
        3,
        34,
        17,
        0,
        120,
        193,
        1,
        0,
        0,
        0,
        121,
        122,
        3,
        26,
        13,
        0,
        122,
        123,
        5,
        25,
        0,
        0,
        123,
        124,
        5,
        3,
        0,
        0,
        124,
        125,
        5,
        28,
        0,
        0,
        125,
        126,
        5,
        20,
        0,
        0,
        126,
        127,
        3,
        18,
        9,
        0,
        127,
        128,
        5,
        21,
        0,
        0,
        128,
        129,
        5,
        4,
        0,
        0,
        129,
        130,
        3,
        34,
        17,
        0,
        130,
        193,
        1,
        0,
        0,
        0,
        131,
        132,
        3,
        26,
        13,
        0,
        132,
        133,
        5,
        25,
        0,
        0,
        133,
        134,
        5,
        5,
        0,
        0,
        134,
        135,
        5,
        28,
        0,
        0,
        135,
        136,
        5,
        20,
        0,
        0,
        136,
        137,
        3,
        18,
        9,
        0,
        137,
        138,
        5,
        21,
        0,
        0,
        138,
        139,
        5,
        6,
        0,
        0,
        139,
        140,
        5,
        4,
        0,
        0,
        140,
        141,
        3,
        34,
        17,
        0,
        141,
        142,
        5,
        7,
        0,
        0,
        142,
        143,
        5,
        4,
        0,
        0,
        143,
        144,
        3,
        34,
        17,
        0,
        144,
        193,
        1,
        0,
        0,
        0,
        145,
        146,
        3,
        26,
        13,
        0,
        146,
        147,
        5,
        25,
        0,
        0,
        147,
        148,
        5,
        3,
        0,
        0,
        148,
        149,
        3,
        30,
        15,
        0,
        149,
        150,
        5,
        2,
        0,
        0,
        150,
        151,
        3,
        30,
        15,
        0,
        151,
        152,
        5,
        4,
        0,
        0,
        152,
        153,
        3,
        34,
        17,
        0,
        153,
        193,
        1,
        0,
        0,
        0,
        154,
        155,
        3,
        26,
        13,
        0,
        155,
        156,
        5,
        25,
        0,
        0,
        156,
        157,
        5,
        3,
        0,
        0,
        157,
        158,
        3,
        30,
        15,
        0,
        158,
        159,
        5,
        2,
        0,
        0,
        159,
        160,
        5,
        27,
        0,
        0,
        160,
        161,
        5,
        4,
        0,
        0,
        161,
        162,
        3,
        34,
        17,
        0,
        162,
        193,
        1,
        0,
        0,
        0,
        163,
        164,
        3,
        26,
        13,
        0,
        164,
        165,
        5,
        25,
        0,
        0,
        165,
        166,
        5,
        3,
        0,
        0,
        166,
        167,
        3,
        30,
        15,
        0,
        167,
        168,
        5,
        2,
        0,
        0,
        168,
        169,
        3,
        14,
        7,
        0,
        169,
        170,
        5,
        4,
        0,
        0,
        170,
        171,
        3,
        34,
        17,
        0,
        171,
        193,
        1,
        0,
        0,
        0,
        172,
        173,
        3,
        26,
        13,
        0,
        173,
        174,
        5,
        25,
        0,
        0,
        174,
        175,
        5,
        3,
        0,
        0,
        175,
        176,
        3,
        30,
        15,
        0,
        176,
        177,
        5,
        2,
        0,
        0,
        177,
        178,
        5,
        1,
        0,
        0,
        178,
        179,
        3,
        30,
        15,
        0,
        179,
        180,
        5,
        4,
        0,
        0,
        180,
        181,
        3,
        34,
        17,
        0,
        181,
        193,
        1,
        0,
        0,
        0,
        182,
        183,
        3,
        26,
        13,
        0,
        183,
        184,
        5,
        25,
        0,
        0,
        184,
        185,
        5,
        3,
        0,
        0,
        185,
        186,
        3,
        30,
        15,
        0,
        186,
        187,
        5,
        2,
        0,
        0,
        187,
        188,
        5,
        1,
        0,
        0,
        188,
        189,
        3,
        14,
        7,
        0,
        189,
        190,
        5,
        4,
        0,
        0,
        190,
        191,
        3,
        34,
        17,
        0,
        191,
        193,
        1,
        0,
        0,
        0,
        192,
        75,
        1,
        0,
        0,
        0,
        192,
        87,
        1,
        0,
        0,
        0,
        192,
        95,
        1,
        0,
        0,
        0,
        192,
        103,
        1,
        0,
        0,
        0,
        192,
        112,
        1,
        0,
        0,
        0,
        192,
        121,
        1,
        0,
        0,
        0,
        192,
        131,
        1,
        0,
        0,
        0,
        192,
        145,
        1,
        0,
        0,
        0,
        192,
        154,
        1,
        0,
        0,
        0,
        192,
        163,
        1,
        0,
        0,
        0,
        192,
        172,
        1,
        0,
        0,
        0,
        192,
        182,
        1,
        0,
        0,
        0,
        193,
        13,
        1,
        0,
        0,
        0,
        194,
        203,
        5,
        22,
        0,
        0,
        195,
        200,
        3,
        16,
        8,
        0,
        196,
        197,
        5,
        24,
        0,
        0,
        197,
        199,
        3,
        16,
        8,
        0,
        198,
        196,
        1,
        0,
        0,
        0,
        199,
        202,
        1,
        0,
        0,
        0,
        200,
        198,
        1,
        0,
        0,
        0,
        200,
        201,
        1,
        0,
        0,
        0,
        201,
        204,
        1,
        0,
        0,
        0,
        202,
        200,
        1,
        0,
        0,
        0,
        203,
        195,
        1,
        0,
        0,
        0,
        203,
        204,
        1,
        0,
        0,
        0,
        204,
        205,
        1,
        0,
        0,
        0,
        205,
        206,
        5,
        23,
        0,
        0,
        206,
        15,
        1,
        0,
        0,
        0,
        207,
        210,
        5,
        27,
        0,
        0,
        208,
        210,
        3,
        14,
        7,
        0,
        209,
        207,
        1,
        0,
        0,
        0,
        209,
        208,
        1,
        0,
        0,
        0,
        210,
        17,
        1,
        0,
        0,
        0,
        211,
        216,
        3,
        20,
        10,
        0,
        212,
        213,
        5,
        24,
        0,
        0,
        213,
        215,
        3,
        20,
        10,
        0,
        214,
        212,
        1,
        0,
        0,
        0,
        215,
        218,
        1,
        0,
        0,
        0,
        216,
        214,
        1,
        0,
        0,
        0,
        216,
        217,
        1,
        0,
        0,
        0,
        217,
        220,
        1,
        0,
        0,
        0,
        218,
        216,
        1,
        0,
        0,
        0,
        219,
        211,
        1,
        0,
        0,
        0,
        219,
        220,
        1,
        0,
        0,
        0,
        220,
        19,
        1,
        0,
        0,
        0,
        221,
        222,
        3,
        30,
        15,
        0,
        222,
        21,
        1,
        0,
        0,
        0,
        223,
        228,
        3,
        24,
        12,
        0,
        224,
        225,
        5,
        24,
        0,
        0,
        225,
        227,
        3,
        24,
        12,
        0,
        226,
        224,
        1,
        0,
        0,
        0,
        227,
        230,
        1,
        0,
        0,
        0,
        228,
        226,
        1,
        0,
        0,
        0,
        228,
        229,
        1,
        0,
        0,
        0,
        229,
        232,
        1,
        0,
        0,
        0,
        230,
        228,
        1,
        0,
        0,
        0,
        231,
        223,
        1,
        0,
        0,
        0,
        231,
        232,
        1,
        0,
        0,
        0,
        232,
        23,
        1,
        0,
        0,
        0,
        233,
        234,
        3,
        28,
        14,
        0,
        234,
        25,
        1,
        0,
        0,
        0,
        235,
        236,
        7,
        0,
        0,
        0,
        236,
        27,
        1,
        0,
        0,
        0,
        237,
        238,
        5,
        26,
        0,
        0,
        238,
        29,
        1,
        0,
        0,
        0,
        239,
        246,
        3,
        28,
        14,
        0,
        240,
        241,
        5,
        22,
        0,
        0,
        241,
        242,
        3,
        32,
        16,
        0,
        242,
        243,
        5,
        23,
        0,
        0,
        243,
        245,
        1,
        0,
        0,
        0,
        244,
        240,
        1,
        0,
        0,
        0,
        245,
        248,
        1,
        0,
        0,
        0,
        246,
        244,
        1,
        0,
        0,
        0,
        246,
        247,
        1,
        0,
        0,
        0,
        247,
        31,
        1,
        0,
        0,
        0,
        248,
        246,
        1,
        0,
        0,
        0,
        249,
        252,
        5,
        27,
        0,
        0,
        250,
        252,
        3,
        30,
        15,
        0,
        251,
        249,
        1,
        0,
        0,
        0,
        251,
        250,
        1,
        0,
        0,
        0,
        252,
        33,
        1,
        0,
        0,
        0,
        253,
        257,
        3,
        26,
        13,
        0,
        254,
        257,
        5,
        8,
        0,
        0,
        255,
        257,
        5,
        9,
        0,
        0,
        256,
        253,
        1,
        0,
        0,
        0,
        256,
        254,
        1,
        0,
        0,
        0,
        256,
        255,
        1,
        0,
        0,
        0,
        257,
        35,
        1,
        0,
        0,
        0,
        14,
        39,
        47,
        70,
        192,
        200,
        203,
        209,
        216,
        219,
        228,
        231,
        246,
        251,
        256,
    ];

    private static __ATN: antlr.ATN;
    public static get _ATN(): antlr.ATN {
        if (!NormaParser.__ATN) {
            NormaParser.__ATN = new antlr.ATNDeserializer().deserialize(NormaParser._serializedATN);
        }

        return NormaParser.__ATN;
    }

    private static readonly vocabulary = new antlr.Vocabulary(NormaParser.literalNames, NormaParser.symbolicNames, []);

    public override get vocabulary(): antlr.Vocabulary {
        return NormaParser.vocabulary;
    }

    private static readonly decisionsToDFA = NormaParser._ATN.decisionToState.map((
        ds: antlr.DecisionState,
        index: number,
    ) => new antlr.DFA(ds, index));
}

export class DefinitionsContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public EOF(): antlr.TerminalNode {
        return this.getToken(NormaParser.EOF, 0)!;
    }
    public definition(): DefinitionContext[];
    public definition(i: number): DefinitionContext | null;
    public definition(i?: number): DefinitionContext[] | DefinitionContext | null {
        if (i === undefined) {
            return this.getRuleContexts(DefinitionContext);
        }

        return this.getRuleContext(i, DefinitionContext);
    }
    public override get ruleIndex(): number {
        return NormaParser.RULE_definitions;
    }
    public override enterRule(listener: NormaListener): void {
        if (listener.enterDefinitions) {
            listener.enterDefinitions(this);
        }
    }
    public override exitRule(listener: NormaListener): void {
        if (listener.exitDefinitions) {
            listener.exitDefinitions(this);
        }
    }
}

export class DefinitionContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public defMain(): DefMainContext | null {
        return this.getRuleContext(0, DefMainContext);
    }
    public defTest(): DefTestContext | null {
        return this.getRuleContext(0, DefTestContext);
    }
    public defOperation(): DefOperationContext | null {
        return this.getRuleContext(0, DefOperationContext);
    }
    public override get ruleIndex(): number {
        return NormaParser.RULE_definition;
    }
    public override enterRule(listener: NormaListener): void {
        if (listener.enterDefinition) {
            listener.enterDefinition(this);
        }
    }
    public override exitRule(listener: NormaListener): void {
        if (listener.exitDefinition) {
            listener.exitDefinition(this);
        }
    }
}

export class DefMainContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public Main(): antlr.TerminalNode {
        return this.getToken(NormaParser.Main, 0)!;
    }
    public block(): BlockContext {
        return this.getRuleContext(0, BlockContext)!;
    }
    public override get ruleIndex(): number {
        return NormaParser.RULE_defMain;
    }
    public override enterRule(listener: NormaListener): void {
        if (listener.enterDefMain) {
            listener.enterDefMain(this);
        }
    }
    public override exitRule(listener: NormaListener): void {
        if (listener.exitDefMain) {
            listener.exitDefMain(this);
        }
    }
}

export class DefTestContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public Test(): antlr.TerminalNode {
        return this.getToken(NormaParser.Test, 0)!;
    }
    public Id(): antlr.TerminalNode {
        return this.getToken(NormaParser.Id, 0)!;
    }
    public LParen(): antlr.TerminalNode {
        return this.getToken(NormaParser.LParen, 0)!;
    }
    public params(): ParamsContext {
        return this.getRuleContext(0, ParamsContext)!;
    }
    public RParen(): antlr.TerminalNode {
        return this.getToken(NormaParser.RParen, 0)!;
    }
    public block(): BlockContext {
        return this.getRuleContext(0, BlockContext)!;
    }
    public override get ruleIndex(): number {
        return NormaParser.RULE_defTest;
    }
    public override enterRule(listener: NormaListener): void {
        if (listener.enterDefTest) {
            listener.enterDefTest(this);
        }
    }
    public override exitRule(listener: NormaListener): void {
        if (listener.exitDefTest) {
            listener.exitDefTest(this);
        }
    }
}

export class DefOperationContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public Operation(): antlr.TerminalNode {
        return this.getToken(NormaParser.Operation, 0)!;
    }
    public Id(): antlr.TerminalNode {
        return this.getToken(NormaParser.Id, 0)!;
    }
    public LParen(): antlr.TerminalNode {
        return this.getToken(NormaParser.LParen, 0)!;
    }
    public params(): ParamsContext {
        return this.getRuleContext(0, ParamsContext)!;
    }
    public RParen(): antlr.TerminalNode {
        return this.getToken(NormaParser.RParen, 0)!;
    }
    public block(): BlockContext {
        return this.getRuleContext(0, BlockContext)!;
    }
    public override get ruleIndex(): number {
        return NormaParser.RULE_defOperation;
    }
    public override enterRule(listener: NormaListener): void {
        if (listener.enterDefOperation) {
            listener.enterDefOperation(this);
        }
    }
    public override exitRule(listener: NormaListener): void {
        if (listener.exitDefOperation) {
            listener.exitDefOperation(this);
        }
    }
}

export class BlockContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public LBrace(): antlr.TerminalNode {
        return this.getToken(NormaParser.LBrace, 0)!;
    }
    public RBrace(): antlr.TerminalNode {
        return this.getToken(NormaParser.RBrace, 0)!;
    }
    public instruction(): InstructionContext[];
    public instruction(i: number): InstructionContext | null;
    public instruction(i?: number): InstructionContext[] | InstructionContext | null {
        if (i === undefined) {
            return this.getRuleContexts(InstructionContext);
        }

        return this.getRuleContext(i, InstructionContext);
    }
    public override get ruleIndex(): number {
        return NormaParser.RULE_block;
    }
    public override enterRule(listener: NormaListener): void {
        if (listener.enterBlock) {
            listener.enterBlock(this);
        }
    }
    public override exitRule(listener: NormaListener): void {
        if (listener.exitBlock) {
            listener.exitBlock(this);
        }
    }
}

export class InstructionContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public override get ruleIndex(): number {
        return NormaParser.RULE_instruction;
    }
    public override copyFrom(ctx: InstructionContext): void {
        super.copyFrom(ctx);
    }
}
export class IfZeroContext extends InstructionContext {
    public constructor(ctx: InstructionContext) {
        super(ctx.parent, ctx.invokingState);
        super.copyFrom(ctx);
    }
    public label(): LabelContext {
        return this.getRuleContext(0, LabelContext)!;
    }
    public Colon(): antlr.TerminalNode {
        return this.getToken(NormaParser.Colon, 0)!;
    }
    public If(): antlr.TerminalNode {
        return this.getToken(NormaParser.If, 0)!;
    }
    public Zero(): antlr.TerminalNode {
        return this.getToken(NormaParser.Zero, 0)!;
    }
    public register(): RegisterContext {
        return this.getRuleContext(0, RegisterContext)!;
    }
    public Then(): antlr.TerminalNode {
        return this.getToken(NormaParser.Then, 0)!;
    }
    public Goto(): antlr.TerminalNode[];
    public Goto(i: number): antlr.TerminalNode | null;
    public Goto(i?: number): antlr.TerminalNode | null | antlr.TerminalNode[] {
        if (i === undefined) {
            return this.getTokens(NormaParser.Goto);
        }
        else {
            return this.getToken(NormaParser.Goto, i);
        }
    }
    public target(): TargetContext[];
    public target(i: number): TargetContext | null;
    public target(i?: number): TargetContext[] | TargetContext | null {
        if (i === undefined) {
            return this.getRuleContexts(TargetContext);
        }

        return this.getRuleContext(i, TargetContext);
    }
    public Else(): antlr.TerminalNode {
        return this.getToken(NormaParser.Else, 0)!;
    }
    public override enterRule(listener: NormaListener): void {
        if (listener.enterIfZero) {
            listener.enterIfZero(this);
        }
    }
    public override exitRule(listener: NormaListener): void {
        if (listener.exitIfZero) {
            listener.exitIfZero(this);
        }
    }
}
export class IncRegisterContext extends InstructionContext {
    public constructor(ctx: InstructionContext) {
        super(ctx.parent, ctx.invokingState);
        super.copyFrom(ctx);
    }
    public label(): LabelContext {
        return this.getRuleContext(0, LabelContext)!;
    }
    public Colon(): antlr.TerminalNode {
        return this.getToken(NormaParser.Colon, 0)!;
    }
    public Do(): antlr.TerminalNode {
        return this.getToken(NormaParser.Do, 0)!;
    }
    public Inc(): antlr.TerminalNode {
        return this.getToken(NormaParser.Inc, 0)!;
    }
    public register(): RegisterContext {
        return this.getRuleContext(0, RegisterContext)!;
    }
    public Goto(): antlr.TerminalNode {
        return this.getToken(NormaParser.Goto, 0)!;
    }
    public target(): TargetContext {
        return this.getRuleContext(0, TargetContext)!;
    }
    public override enterRule(listener: NormaListener): void {
        if (listener.enterIncRegister) {
            listener.enterIncRegister(this);
        }
    }
    public override exitRule(listener: NormaListener): void {
        if (listener.exitIncRegister) {
            listener.exitIncRegister(this);
        }
    }
}
export class DecRegisterContext extends InstructionContext {
    public constructor(ctx: InstructionContext) {
        super(ctx.parent, ctx.invokingState);
        super.copyFrom(ctx);
    }
    public label(): LabelContext {
        return this.getRuleContext(0, LabelContext)!;
    }
    public Colon(): antlr.TerminalNode {
        return this.getToken(NormaParser.Colon, 0)!;
    }
    public Do(): antlr.TerminalNode {
        return this.getToken(NormaParser.Do, 0)!;
    }
    public Dec(): antlr.TerminalNode {
        return this.getToken(NormaParser.Dec, 0)!;
    }
    public register(): RegisterContext {
        return this.getRuleContext(0, RegisterContext)!;
    }
    public Goto(): antlr.TerminalNode {
        return this.getToken(NormaParser.Goto, 0)!;
    }
    public target(): TargetContext {
        return this.getRuleContext(0, TargetContext)!;
    }
    public override enterRule(listener: NormaListener): void {
        if (listener.enterDecRegister) {
            listener.enterDecRegister(this);
        }
    }
    public override exitRule(listener: NormaListener): void {
        if (listener.exitDecRegister) {
            listener.exitDecRegister(this);
        }
    }
}
export class AddRegisterContext extends InstructionContext {
    public constructor(ctx: InstructionContext) {
        super(ctx.parent, ctx.invokingState);
        super.copyFrom(ctx);
    }
    public label(): LabelContext {
        return this.getRuleContext(0, LabelContext)!;
    }
    public Colon(): antlr.TerminalNode {
        return this.getToken(NormaParser.Colon, 0)!;
    }
    public Do(): antlr.TerminalNode {
        return this.getToken(NormaParser.Do, 0)!;
    }
    public Add(): antlr.TerminalNode {
        return this.getToken(NormaParser.Add, 0)!;
    }
    public register(): RegisterContext {
        return this.getRuleContext(0, RegisterContext)!;
    }
    public Number(): antlr.TerminalNode {
        return this.getToken(NormaParser.Number, 0)!;
    }
    public Goto(): antlr.TerminalNode {
        return this.getToken(NormaParser.Goto, 0)!;
    }
    public target(): TargetContext {
        return this.getRuleContext(0, TargetContext)!;
    }
    public override enterRule(listener: NormaListener): void {
        if (listener.enterAddRegister) {
            listener.enterAddRegister(this);
        }
    }
    public override exitRule(listener: NormaListener): void {
        if (listener.exitAddRegister) {
            listener.exitAddRegister(this);
        }
    }
}
export class SubRegisterContext extends InstructionContext {
    public constructor(ctx: InstructionContext) {
        super(ctx.parent, ctx.invokingState);
        super.copyFrom(ctx);
    }
    public label(): LabelContext {
        return this.getRuleContext(0, LabelContext)!;
    }
    public Colon(): antlr.TerminalNode {
        return this.getToken(NormaParser.Colon, 0)!;
    }
    public Do(): antlr.TerminalNode {
        return this.getToken(NormaParser.Do, 0)!;
    }
    public Sub(): antlr.TerminalNode {
        return this.getToken(NormaParser.Sub, 0)!;
    }
    public register(): RegisterContext {
        return this.getRuleContext(0, RegisterContext)!;
    }
    public Number(): antlr.TerminalNode {
        return this.getToken(NormaParser.Number, 0)!;
    }
    public Goto(): antlr.TerminalNode {
        return this.getToken(NormaParser.Goto, 0)!;
    }
    public target(): TargetContext {
        return this.getRuleContext(0, TargetContext)!;
    }
    public override enterRule(listener: NormaListener): void {
        if (listener.enterSubRegister) {
            listener.enterSubRegister(this);
        }
    }
    public override exitRule(listener: NormaListener): void {
        if (listener.exitSubRegister) {
            listener.exitSubRegister(this);
        }
    }
}
export class CallCommandContext extends InstructionContext {
    public constructor(ctx: InstructionContext) {
        super(ctx.parent, ctx.invokingState);
        super.copyFrom(ctx);
    }
    public label(): LabelContext {
        return this.getRuleContext(0, LabelContext)!;
    }
    public Colon(): antlr.TerminalNode {
        return this.getToken(NormaParser.Colon, 0)!;
    }
    public Do(): antlr.TerminalNode {
        return this.getToken(NormaParser.Do, 0)!;
    }
    public Id(): antlr.TerminalNode {
        return this.getToken(NormaParser.Id, 0)!;
    }
    public LParen(): antlr.TerminalNode {
        return this.getToken(NormaParser.LParen, 0)!;
    }
    public args(): ArgsContext {
        return this.getRuleContext(0, ArgsContext)!;
    }
    public RParen(): antlr.TerminalNode {
        return this.getToken(NormaParser.RParen, 0)!;
    }
    public Goto(): antlr.TerminalNode {
        return this.getToken(NormaParser.Goto, 0)!;
    }
    public target(): TargetContext {
        return this.getRuleContext(0, TargetContext)!;
    }
    public override enterRule(listener: NormaListener): void {
        if (listener.enterCallCommand) {
            listener.enterCallCommand(this);
        }
    }
    public override exitRule(listener: NormaListener): void {
        if (listener.exitCallCommand) {
            listener.exitCallCommand(this);
        }
    }
}
export class CallTestContext extends InstructionContext {
    public constructor(ctx: InstructionContext) {
        super(ctx.parent, ctx.invokingState);
        super.copyFrom(ctx);
    }
    public label(): LabelContext {
        return this.getRuleContext(0, LabelContext)!;
    }
    public Colon(): antlr.TerminalNode {
        return this.getToken(NormaParser.Colon, 0)!;
    }
    public If(): antlr.TerminalNode {
        return this.getToken(NormaParser.If, 0)!;
    }
    public Id(): antlr.TerminalNode {
        return this.getToken(NormaParser.Id, 0)!;
    }
    public LParen(): antlr.TerminalNode {
        return this.getToken(NormaParser.LParen, 0)!;
    }
    public args(): ArgsContext {
        return this.getRuleContext(0, ArgsContext)!;
    }
    public RParen(): antlr.TerminalNode {
        return this.getToken(NormaParser.RParen, 0)!;
    }
    public Then(): antlr.TerminalNode {
        return this.getToken(NormaParser.Then, 0)!;
    }
    public Goto(): antlr.TerminalNode[];
    public Goto(i: number): antlr.TerminalNode | null;
    public Goto(i?: number): antlr.TerminalNode | null | antlr.TerminalNode[] {
        if (i === undefined) {
            return this.getTokens(NormaParser.Goto);
        }
        else {
            return this.getToken(NormaParser.Goto, i);
        }
    }
    public target(): TargetContext[];
    public target(i: number): TargetContext | null;
    public target(i?: number): TargetContext[] | TargetContext | null {
        if (i === undefined) {
            return this.getRuleContexts(TargetContext);
        }

        return this.getRuleContext(i, TargetContext);
    }
    public Else(): antlr.TerminalNode {
        return this.getToken(NormaParser.Else, 0)!;
    }
    public override enterRule(listener: NormaListener): void {
        if (listener.enterCallTest) {
            listener.enterCallTest(this);
        }
    }
    public override exitRule(listener: NormaListener): void {
        if (listener.exitCallTest) {
            listener.exitCallTest(this);
        }
    }
}
export class SetRegisterContext extends InstructionContext {
    public constructor(ctx: InstructionContext) {
        super(ctx.parent, ctx.invokingState);
        super.copyFrom(ctx);
    }
    public label(): LabelContext {
        return this.getRuleContext(0, LabelContext)!;
    }
    public Colon(): antlr.TerminalNode {
        return this.getToken(NormaParser.Colon, 0)!;
    }
    public Do(): antlr.TerminalNode {
        return this.getToken(NormaParser.Do, 0)!;
    }
    public register(): RegisterContext[];
    public register(i: number): RegisterContext | null;
    public register(i?: number): RegisterContext[] | RegisterContext | null {
        if (i === undefined) {
            return this.getRuleContexts(RegisterContext);
        }

        return this.getRuleContext(i, RegisterContext);
    }
    public Arrow(): antlr.TerminalNode {
        return this.getToken(NormaParser.Arrow, 0)!;
    }
    public Goto(): antlr.TerminalNode {
        return this.getToken(NormaParser.Goto, 0)!;
    }
    public target(): TargetContext {
        return this.getRuleContext(0, TargetContext)!;
    }
    public override enterRule(listener: NormaListener): void {
        if (listener.enterSetRegister) {
            listener.enterSetRegister(this);
        }
    }
    public override exitRule(listener: NormaListener): void {
        if (listener.exitSetRegister) {
            listener.exitSetRegister(this);
        }
    }
}
export class SetNumberContext extends InstructionContext {
    public constructor(ctx: InstructionContext) {
        super(ctx.parent, ctx.invokingState);
        super.copyFrom(ctx);
    }
    public label(): LabelContext {
        return this.getRuleContext(0, LabelContext)!;
    }
    public Colon(): antlr.TerminalNode {
        return this.getToken(NormaParser.Colon, 0)!;
    }
    public Do(): antlr.TerminalNode {
        return this.getToken(NormaParser.Do, 0)!;
    }
    public register(): RegisterContext {
        return this.getRuleContext(0, RegisterContext)!;
    }
    public Arrow(): antlr.TerminalNode {
        return this.getToken(NormaParser.Arrow, 0)!;
    }
    public Number(): antlr.TerminalNode {
        return this.getToken(NormaParser.Number, 0)!;
    }
    public Goto(): antlr.TerminalNode {
        return this.getToken(NormaParser.Goto, 0)!;
    }
    public target(): TargetContext {
        return this.getRuleContext(0, TargetContext)!;
    }
    public override enterRule(listener: NormaListener): void {
        if (listener.enterSetNumber) {
            listener.enterSetNumber(this);
        }
    }
    public override exitRule(listener: NormaListener): void {
        if (listener.exitSetNumber) {
            listener.exitSetNumber(this);
        }
    }
}
export class SetArrayContext extends InstructionContext {
    public constructor(ctx: InstructionContext) {
        super(ctx.parent, ctx.invokingState);
        super.copyFrom(ctx);
    }
    public label(): LabelContext {
        return this.getRuleContext(0, LabelContext)!;
    }
    public Colon(): antlr.TerminalNode {
        return this.getToken(NormaParser.Colon, 0)!;
    }
    public Do(): antlr.TerminalNode {
        return this.getToken(NormaParser.Do, 0)!;
    }
    public register(): RegisterContext {
        return this.getRuleContext(0, RegisterContext)!;
    }
    public Arrow(): antlr.TerminalNode {
        return this.getToken(NormaParser.Arrow, 0)!;
    }
    public arrayLiteral(): ArrayLiteralContext {
        return this.getRuleContext(0, ArrayLiteralContext)!;
    }
    public Goto(): antlr.TerminalNode {
        return this.getToken(NormaParser.Goto, 0)!;
    }
    public target(): TargetContext {
        return this.getRuleContext(0, TargetContext)!;
    }
    public override enterRule(listener: NormaListener): void {
        if (listener.enterSetArray) {
            listener.enterSetArray(this);
        }
    }
    public override exitRule(listener: NormaListener): void {
        if (listener.exitSetArray) {
            listener.exitSetArray(this);
        }
    }
}
export class SetRegisterLenContext extends InstructionContext {
    public constructor(ctx: InstructionContext) {
        super(ctx.parent, ctx.invokingState);
        super.copyFrom(ctx);
    }
    public label(): LabelContext {
        return this.getRuleContext(0, LabelContext)!;
    }
    public Colon(): antlr.TerminalNode {
        return this.getToken(NormaParser.Colon, 0)!;
    }
    public Do(): antlr.TerminalNode {
        return this.getToken(NormaParser.Do, 0)!;
    }
    public register(): RegisterContext[];
    public register(i: number): RegisterContext | null;
    public register(i?: number): RegisterContext[] | RegisterContext | null {
        if (i === undefined) {
            return this.getRuleContexts(RegisterContext);
        }

        return this.getRuleContext(i, RegisterContext);
    }
    public Arrow(): antlr.TerminalNode {
        return this.getToken(NormaParser.Arrow, 0)!;
    }
    public Len(): antlr.TerminalNode {
        return this.getToken(NormaParser.Len, 0)!;
    }
    public Goto(): antlr.TerminalNode {
        return this.getToken(NormaParser.Goto, 0)!;
    }
    public target(): TargetContext {
        return this.getRuleContext(0, TargetContext)!;
    }
    public override enterRule(listener: NormaListener): void {
        if (listener.enterSetRegisterLen) {
            listener.enterSetRegisterLen(this);
        }
    }
    public override exitRule(listener: NormaListener): void {
        if (listener.exitSetRegisterLen) {
            listener.exitSetRegisterLen(this);
        }
    }
}
export class SetArrayLenContext extends InstructionContext {
    public constructor(ctx: InstructionContext) {
        super(ctx.parent, ctx.invokingState);
        super.copyFrom(ctx);
    }
    public label(): LabelContext {
        return this.getRuleContext(0, LabelContext)!;
    }
    public Colon(): antlr.TerminalNode {
        return this.getToken(NormaParser.Colon, 0)!;
    }
    public Do(): antlr.TerminalNode {
        return this.getToken(NormaParser.Do, 0)!;
    }
    public register(): RegisterContext {
        return this.getRuleContext(0, RegisterContext)!;
    }
    public Arrow(): antlr.TerminalNode {
        return this.getToken(NormaParser.Arrow, 0)!;
    }
    public Len(): antlr.TerminalNode {
        return this.getToken(NormaParser.Len, 0)!;
    }
    public arrayLiteral(): ArrayLiteralContext {
        return this.getRuleContext(0, ArrayLiteralContext)!;
    }
    public Goto(): antlr.TerminalNode {
        return this.getToken(NormaParser.Goto, 0)!;
    }
    public target(): TargetContext {
        return this.getRuleContext(0, TargetContext)!;
    }
    public override enterRule(listener: NormaListener): void {
        if (listener.enterSetArrayLen) {
            listener.enterSetArrayLen(this);
        }
    }
    public override exitRule(listener: NormaListener): void {
        if (listener.exitSetArrayLen) {
            listener.exitSetArrayLen(this);
        }
    }
}

export class ArrayLiteralContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public LBracket(): antlr.TerminalNode {
        return this.getToken(NormaParser.LBracket, 0)!;
    }
    public RBracket(): antlr.TerminalNode {
        return this.getToken(NormaParser.RBracket, 0)!;
    }
    public arrayLiteralValue(): ArrayLiteralValueContext[];
    public arrayLiteralValue(i: number): ArrayLiteralValueContext | null;
    public arrayLiteralValue(i?: number): ArrayLiteralValueContext[] | ArrayLiteralValueContext | null {
        if (i === undefined) {
            return this.getRuleContexts(ArrayLiteralValueContext);
        }

        return this.getRuleContext(i, ArrayLiteralValueContext);
    }
    public Comma(): antlr.TerminalNode[];
    public Comma(i: number): antlr.TerminalNode | null;
    public Comma(i?: number): antlr.TerminalNode | null | antlr.TerminalNode[] {
        if (i === undefined) {
            return this.getTokens(NormaParser.Comma);
        }
        else {
            return this.getToken(NormaParser.Comma, i);
        }
    }
    public override get ruleIndex(): number {
        return NormaParser.RULE_arrayLiteral;
    }
    public override enterRule(listener: NormaListener): void {
        if (listener.enterArrayLiteral) {
            listener.enterArrayLiteral(this);
        }
    }
    public override exitRule(listener: NormaListener): void {
        if (listener.exitArrayLiteral) {
            listener.exitArrayLiteral(this);
        }
    }
}

export class ArrayLiteralValueContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public Number(): antlr.TerminalNode | null {
        return this.getToken(NormaParser.Number, 0);
    }
    public arrayLiteral(): ArrayLiteralContext | null {
        return this.getRuleContext(0, ArrayLiteralContext);
    }
    public override get ruleIndex(): number {
        return NormaParser.RULE_arrayLiteralValue;
    }
    public override enterRule(listener: NormaListener): void {
        if (listener.enterArrayLiteralValue) {
            listener.enterArrayLiteralValue(this);
        }
    }
    public override exitRule(listener: NormaListener): void {
        if (listener.exitArrayLiteralValue) {
            listener.exitArrayLiteralValue(this);
        }
    }
}

export class ArgsContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public argName(): ArgNameContext[];
    public argName(i: number): ArgNameContext | null;
    public argName(i?: number): ArgNameContext[] | ArgNameContext | null {
        if (i === undefined) {
            return this.getRuleContexts(ArgNameContext);
        }

        return this.getRuleContext(i, ArgNameContext);
    }
    public Comma(): antlr.TerminalNode[];
    public Comma(i: number): antlr.TerminalNode | null;
    public Comma(i?: number): antlr.TerminalNode | null | antlr.TerminalNode[] {
        if (i === undefined) {
            return this.getTokens(NormaParser.Comma);
        }
        else {
            return this.getToken(NormaParser.Comma, i);
        }
    }
    public override get ruleIndex(): number {
        return NormaParser.RULE_args;
    }
    public override enterRule(listener: NormaListener): void {
        if (listener.enterArgs) {
            listener.enterArgs(this);
        }
    }
    public override exitRule(listener: NormaListener): void {
        if (listener.exitArgs) {
            listener.exitArgs(this);
        }
    }
}

export class ArgNameContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public register(): RegisterContext {
        return this.getRuleContext(0, RegisterContext)!;
    }
    public override get ruleIndex(): number {
        return NormaParser.RULE_argName;
    }
    public override enterRule(listener: NormaListener): void {
        if (listener.enterArgName) {
            listener.enterArgName(this);
        }
    }
    public override exitRule(listener: NormaListener): void {
        if (listener.exitArgName) {
            listener.exitArgName(this);
        }
    }
}

export class ParamsContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public paramName(): ParamNameContext[];
    public paramName(i: number): ParamNameContext | null;
    public paramName(i?: number): ParamNameContext[] | ParamNameContext | null {
        if (i === undefined) {
            return this.getRuleContexts(ParamNameContext);
        }

        return this.getRuleContext(i, ParamNameContext);
    }
    public Comma(): antlr.TerminalNode[];
    public Comma(i: number): antlr.TerminalNode | null;
    public Comma(i?: number): antlr.TerminalNode | null | antlr.TerminalNode[] {
        if (i === undefined) {
            return this.getTokens(NormaParser.Comma);
        }
        else {
            return this.getToken(NormaParser.Comma, i);
        }
    }
    public override get ruleIndex(): number {
        return NormaParser.RULE_params;
    }
    public override enterRule(listener: NormaListener): void {
        if (listener.enterParams) {
            listener.enterParams(this);
        }
    }
    public override exitRule(listener: NormaListener): void {
        if (listener.exitParams) {
            listener.exitParams(this);
        }
    }
}

export class ParamNameContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public registerName(): RegisterNameContext {
        return this.getRuleContext(0, RegisterNameContext)!;
    }
    public override get ruleIndex(): number {
        return NormaParser.RULE_paramName;
    }
    public override enterRule(listener: NormaListener): void {
        if (listener.enterParamName) {
            listener.enterParamName(this);
        }
    }
    public override exitRule(listener: NormaListener): void {
        if (listener.exitParamName) {
            listener.exitParamName(this);
        }
    }
}

export class LabelContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public Id(): antlr.TerminalNode | null {
        return this.getToken(NormaParser.Id, 0);
    }
    public Number(): antlr.TerminalNode | null {
        return this.getToken(NormaParser.Number, 0);
    }
    public override get ruleIndex(): number {
        return NormaParser.RULE_label;
    }
    public override enterRule(listener: NormaListener): void {
        if (listener.enterLabel) {
            listener.enterLabel(this);
        }
    }
    public override exitRule(listener: NormaListener): void {
        if (listener.exitLabel) {
            listener.exitLabel(this);
        }
    }
}

export class RegisterNameContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public Register(): antlr.TerminalNode {
        return this.getToken(NormaParser.Register, 0)!;
    }
    public override get ruleIndex(): number {
        return NormaParser.RULE_registerName;
    }
    public override enterRule(listener: NormaListener): void {
        if (listener.enterRegisterName) {
            listener.enterRegisterName(this);
        }
    }
    public override exitRule(listener: NormaListener): void {
        if (listener.exitRegisterName) {
            listener.exitRegisterName(this);
        }
    }
}

export class RegisterContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public registerName(): RegisterNameContext {
        return this.getRuleContext(0, RegisterNameContext)!;
    }
    public LBracket(): antlr.TerminalNode[];
    public LBracket(i: number): antlr.TerminalNode | null;
    public LBracket(i?: number): antlr.TerminalNode | null | antlr.TerminalNode[] {
        if (i === undefined) {
            return this.getTokens(NormaParser.LBracket);
        }
        else {
            return this.getToken(NormaParser.LBracket, i);
        }
    }
    public indexing(): IndexingContext[];
    public indexing(i: number): IndexingContext | null;
    public indexing(i?: number): IndexingContext[] | IndexingContext | null {
        if (i === undefined) {
            return this.getRuleContexts(IndexingContext);
        }

        return this.getRuleContext(i, IndexingContext);
    }
    public RBracket(): antlr.TerminalNode[];
    public RBracket(i: number): antlr.TerminalNode | null;
    public RBracket(i?: number): antlr.TerminalNode | null | antlr.TerminalNode[] {
        if (i === undefined) {
            return this.getTokens(NormaParser.RBracket);
        }
        else {
            return this.getToken(NormaParser.RBracket, i);
        }
    }
    public override get ruleIndex(): number {
        return NormaParser.RULE_register;
    }
    public override enterRule(listener: NormaListener): void {
        if (listener.enterRegister) {
            listener.enterRegister(this);
        }
    }
    public override exitRule(listener: NormaListener): void {
        if (listener.exitRegister) {
            listener.exitRegister(this);
        }
    }
}

export class IndexingContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public Number(): antlr.TerminalNode | null {
        return this.getToken(NormaParser.Number, 0);
    }
    public register(): RegisterContext | null {
        return this.getRuleContext(0, RegisterContext);
    }
    public override get ruleIndex(): number {
        return NormaParser.RULE_indexing;
    }
    public override enterRule(listener: NormaListener): void {
        if (listener.enterIndexing) {
            listener.enterIndexing(this);
        }
    }
    public override exitRule(listener: NormaListener): void {
        if (listener.exitIndexing) {
            listener.exitIndexing(this);
        }
    }
}

export class TargetContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public label(): LabelContext | null {
        return this.getRuleContext(0, LabelContext);
    }
    public True(): antlr.TerminalNode | null {
        return this.getToken(NormaParser.True, 0);
    }
    public False(): antlr.TerminalNode | null {
        return this.getToken(NormaParser.False, 0);
    }
    public override get ruleIndex(): number {
        return NormaParser.RULE_target;
    }
    public override enterRule(listener: NormaListener): void {
        if (listener.enterTarget) {
            listener.enterTarget(this);
        }
    }
    public override exitRule(listener: NormaListener): void {
        if (listener.exitTarget) {
            listener.exitTarget(this);
        }
    }
}

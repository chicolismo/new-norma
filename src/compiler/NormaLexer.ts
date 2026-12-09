
import * as antlr from "antlr4ng";
// import { Token } from "antlr4ng";


export class NormaLexer extends antlr.Lexer {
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

    public static readonly channelNames = [
        "DEFAULT_TOKEN_CHANNEL", "HIDDEN"
    ];

    public static readonly literalNames = [
        null, "'#'", "'<-'", "'do'", "'goto'", "'if'", "'then'", "'else'", 
        "'true'", "'false'", "'inc'", "'dec'", "'add'", "'sub'", "'zero'", 
        "'main'", "'operation'", "'test'", "'{'", "'}'", "'('", "')'", "'['", 
        "']'", "','", "':'"
    ];

    public static readonly symbolicNames = [
        null, "Len", "Arrow", "Do", "Goto", "If", "Then", "Else", "True", 
        "False", "Inc", "Dec", "Add", "Sub", "Zero", "Main", "Operation", 
        "Test", "LBrace", "RBrace", "LParen", "RParen", "LBracket", "RBracket", 
        "Comma", "Colon", "Register", "Number", "Id", "Comment", "WhiteSpace"
    ];

    public static readonly modeNames = [
        "DEFAULT_MODE",
    ];

    public static readonly ruleNames = [
        "Len", "Arrow", "Do", "Goto", "If", "Then", "Else", "True", "False", 
        "Inc", "Dec", "Add", "Sub", "Zero", "Main", "Operation", "Test", 
        "LBrace", "RBrace", "LParen", "RParen", "LBracket", "RBracket", 
        "Comma", "Colon", "Register", "Number", "Id", "Comment", "WhiteSpace",
    ];


    public constructor(input: antlr.CharStream) {
        super(input);
        this.interpreter = new antlr.LexerATNSimulator(this, NormaLexer._ATN, NormaLexer.decisionsToDFA, new antlr.PredictionContextCache());
    }

    public get grammarFileName(): string { return "Norma.g4"; }

    public get literalNames(): (string | null)[] { return NormaLexer.literalNames; }
    public get symbolicNames(): (string | null)[] { return NormaLexer.symbolicNames; }
    public get ruleNames(): string[] { return NormaLexer.ruleNames; }

    public get serializedATN(): number[] { return NormaLexer._serializedATN; }

    public get channelNames(): string[] { return NormaLexer.channelNames; }

    public get modeNames(): string[] { return NormaLexer.modeNames; }

    public static readonly _serializedATN: number[] = [
        4,0,30,203,6,-1,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,4,7,4,2,5,7,5,
        2,6,7,6,2,7,7,7,2,8,7,8,2,9,7,9,2,10,7,10,2,11,7,11,2,12,7,12,2,
        13,7,13,2,14,7,14,2,15,7,15,2,16,7,16,2,17,7,17,2,18,7,18,2,19,7,
        19,2,20,7,20,2,21,7,21,2,22,7,22,2,23,7,23,2,24,7,24,2,25,7,25,2,
        26,7,26,2,27,7,27,2,28,7,28,2,29,7,29,1,0,1,0,1,1,1,1,1,1,1,2,1,
        2,1,2,1,3,1,3,1,3,1,3,1,3,1,4,1,4,1,4,1,5,1,5,1,5,1,5,1,5,1,6,1,
        6,1,6,1,6,1,6,1,7,1,7,1,7,1,7,1,7,1,8,1,8,1,8,1,8,1,8,1,8,1,9,1,
        9,1,9,1,9,1,10,1,10,1,10,1,10,1,11,1,11,1,11,1,11,1,12,1,12,1,12,
        1,12,1,13,1,13,1,13,1,13,1,13,1,14,1,14,1,14,1,14,1,14,1,15,1,15,
        1,15,1,15,1,15,1,15,1,15,1,15,1,15,1,15,1,16,1,16,1,16,1,16,1,16,
        1,17,1,17,1,18,1,18,1,19,1,19,1,20,1,20,1,21,1,21,1,22,1,22,1,23,
        1,23,1,24,1,24,1,25,4,25,157,8,25,11,25,12,25,158,1,25,5,25,162,
        8,25,10,25,12,25,165,9,25,1,26,4,26,168,8,26,11,26,12,26,169,1,27,
        4,27,173,8,27,11,27,12,27,174,1,27,5,27,178,8,27,10,27,12,27,181,
        9,27,1,27,3,27,184,8,27,1,28,1,28,1,28,1,28,5,28,190,8,28,10,28,
        12,28,193,9,28,1,28,1,28,1,29,4,29,198,8,29,11,29,12,29,199,1,29,
        1,29,0,0,30,1,1,3,2,5,3,7,4,9,5,11,6,13,7,15,8,17,9,19,10,21,11,
        23,12,25,13,27,14,29,15,31,16,33,17,35,18,37,19,39,20,41,21,43,22,
        45,23,47,24,49,25,51,26,53,27,55,28,57,29,59,30,1,0,6,1,0,65,90,
        5,0,45,45,48,57,65,90,95,95,97,122,1,0,48,57,3,0,48,57,95,95,97,
        122,2,0,10,10,13,13,3,0,9,10,13,13,32,32,210,0,1,1,0,0,0,0,3,1,0,
        0,0,0,5,1,0,0,0,0,7,1,0,0,0,0,9,1,0,0,0,0,11,1,0,0,0,0,13,1,0,0,
        0,0,15,1,0,0,0,0,17,1,0,0,0,0,19,1,0,0,0,0,21,1,0,0,0,0,23,1,0,0,
        0,0,25,1,0,0,0,0,27,1,0,0,0,0,29,1,0,0,0,0,31,1,0,0,0,0,33,1,0,0,
        0,0,35,1,0,0,0,0,37,1,0,0,0,0,39,1,0,0,0,0,41,1,0,0,0,0,43,1,0,0,
        0,0,45,1,0,0,0,0,47,1,0,0,0,0,49,1,0,0,0,0,51,1,0,0,0,0,53,1,0,0,
        0,0,55,1,0,0,0,0,57,1,0,0,0,0,59,1,0,0,0,1,61,1,0,0,0,3,63,1,0,0,
        0,5,66,1,0,0,0,7,69,1,0,0,0,9,74,1,0,0,0,11,77,1,0,0,0,13,82,1,0,
        0,0,15,87,1,0,0,0,17,92,1,0,0,0,19,98,1,0,0,0,21,102,1,0,0,0,23,
        106,1,0,0,0,25,110,1,0,0,0,27,114,1,0,0,0,29,119,1,0,0,0,31,124,
        1,0,0,0,33,134,1,0,0,0,35,139,1,0,0,0,37,141,1,0,0,0,39,143,1,0,
        0,0,41,145,1,0,0,0,43,147,1,0,0,0,45,149,1,0,0,0,47,151,1,0,0,0,
        49,153,1,0,0,0,51,156,1,0,0,0,53,167,1,0,0,0,55,172,1,0,0,0,57,185,
        1,0,0,0,59,197,1,0,0,0,61,62,5,35,0,0,62,2,1,0,0,0,63,64,5,60,0,
        0,64,65,5,45,0,0,65,4,1,0,0,0,66,67,5,100,0,0,67,68,5,111,0,0,68,
        6,1,0,0,0,69,70,5,103,0,0,70,71,5,111,0,0,71,72,5,116,0,0,72,73,
        5,111,0,0,73,8,1,0,0,0,74,75,5,105,0,0,75,76,5,102,0,0,76,10,1,0,
        0,0,77,78,5,116,0,0,78,79,5,104,0,0,79,80,5,101,0,0,80,81,5,110,
        0,0,81,12,1,0,0,0,82,83,5,101,0,0,83,84,5,108,0,0,84,85,5,115,0,
        0,85,86,5,101,0,0,86,14,1,0,0,0,87,88,5,116,0,0,88,89,5,114,0,0,
        89,90,5,117,0,0,90,91,5,101,0,0,91,16,1,0,0,0,92,93,5,102,0,0,93,
        94,5,97,0,0,94,95,5,108,0,0,95,96,5,115,0,0,96,97,5,101,0,0,97,18,
        1,0,0,0,98,99,5,105,0,0,99,100,5,110,0,0,100,101,5,99,0,0,101,20,
        1,0,0,0,102,103,5,100,0,0,103,104,5,101,0,0,104,105,5,99,0,0,105,
        22,1,0,0,0,106,107,5,97,0,0,107,108,5,100,0,0,108,109,5,100,0,0,
        109,24,1,0,0,0,110,111,5,115,0,0,111,112,5,117,0,0,112,113,5,98,
        0,0,113,26,1,0,0,0,114,115,5,122,0,0,115,116,5,101,0,0,116,117,5,
        114,0,0,117,118,5,111,0,0,118,28,1,0,0,0,119,120,5,109,0,0,120,121,
        5,97,0,0,121,122,5,105,0,0,122,123,5,110,0,0,123,30,1,0,0,0,124,
        125,5,111,0,0,125,126,5,112,0,0,126,127,5,101,0,0,127,128,5,114,
        0,0,128,129,5,97,0,0,129,130,5,116,0,0,130,131,5,105,0,0,131,132,
        5,111,0,0,132,133,5,110,0,0,133,32,1,0,0,0,134,135,5,116,0,0,135,
        136,5,101,0,0,136,137,5,115,0,0,137,138,5,116,0,0,138,34,1,0,0,0,
        139,140,5,123,0,0,140,36,1,0,0,0,141,142,5,125,0,0,142,38,1,0,0,
        0,143,144,5,40,0,0,144,40,1,0,0,0,145,146,5,41,0,0,146,42,1,0,0,
        0,147,148,5,91,0,0,148,44,1,0,0,0,149,150,5,93,0,0,150,46,1,0,0,
        0,151,152,5,44,0,0,152,48,1,0,0,0,153,154,5,58,0,0,154,50,1,0,0,
        0,155,157,7,0,0,0,156,155,1,0,0,0,157,158,1,0,0,0,158,156,1,0,0,
        0,158,159,1,0,0,0,159,163,1,0,0,0,160,162,7,1,0,0,161,160,1,0,0,
        0,162,165,1,0,0,0,163,161,1,0,0,0,163,164,1,0,0,0,164,52,1,0,0,0,
        165,163,1,0,0,0,166,168,7,2,0,0,167,166,1,0,0,0,168,169,1,0,0,0,
        169,167,1,0,0,0,169,170,1,0,0,0,170,54,1,0,0,0,171,173,7,3,0,0,172,
        171,1,0,0,0,173,174,1,0,0,0,174,172,1,0,0,0,174,175,1,0,0,0,175,
        179,1,0,0,0,176,178,7,1,0,0,177,176,1,0,0,0,178,181,1,0,0,0,179,
        177,1,0,0,0,179,180,1,0,0,0,180,183,1,0,0,0,181,179,1,0,0,0,182,
        184,5,63,0,0,183,182,1,0,0,0,183,184,1,0,0,0,184,56,1,0,0,0,185,
        186,5,47,0,0,186,187,5,47,0,0,187,191,1,0,0,0,188,190,8,4,0,0,189,
        188,1,0,0,0,190,193,1,0,0,0,191,189,1,0,0,0,191,192,1,0,0,0,192,
        194,1,0,0,0,193,191,1,0,0,0,194,195,6,28,0,0,195,58,1,0,0,0,196,
        198,7,5,0,0,197,196,1,0,0,0,198,199,1,0,0,0,199,197,1,0,0,0,199,
        200,1,0,0,0,200,201,1,0,0,0,201,202,6,29,1,0,202,60,1,0,0,0,9,0,
        158,163,169,174,179,183,191,199,2,0,1,0,6,0,0
    ];

    private static __ATN: antlr.ATN;
    public static get _ATN(): antlr.ATN {
        if (!NormaLexer.__ATN) {
            NormaLexer.__ATN = new antlr.ATNDeserializer().deserialize(NormaLexer._serializedATN);
        }

        return NormaLexer.__ATN;
    }


    private static readonly vocabulary = new antlr.Vocabulary(NormaLexer.literalNames, NormaLexer.symbolicNames, []);

    public override get vocabulary(): antlr.Vocabulary {
        return NormaLexer.vocabulary;
    }

    private static readonly decisionsToDFA = NormaLexer._ATN.decisionToState.map( (ds: antlr.DecisionState, index: number) => new antlr.DFA(ds, index) );
}

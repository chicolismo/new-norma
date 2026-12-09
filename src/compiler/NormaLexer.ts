
import * as antlr from "antlr4ng";
import { Token } from "antlr4ng";


export class NormaLexer extends antlr.Lexer {
    public static readonly Arrow = 1;
    public static readonly Do = 2;
    public static readonly Goto = 3;
    public static readonly If = 4;
    public static readonly Then = 5;
    public static readonly Else = 6;
    public static readonly True = 7;
    public static readonly False = 8;
    public static readonly Inc = 9;
    public static readonly Dec = 10;
    public static readonly Add = 11;
    public static readonly Sub = 12;
    public static readonly Zero = 13;
    public static readonly Main = 14;
    public static readonly Operation = 15;
    public static readonly Test = 16;
    public static readonly LBrace = 17;
    public static readonly RBrace = 18;
    public static readonly LParen = 19;
    public static readonly RParen = 20;
    public static readonly LBracket = 21;
    public static readonly RBracket = 22;
    public static readonly Comma = 23;
    public static readonly Colon = 24;
    public static readonly Register = 25;
    public static readonly Number = 26;
    public static readonly Id = 27;
    public static readonly Comment = 28;
    public static readonly WhiteSpace = 29;

    public static readonly channelNames = [
        "DEFAULT_TOKEN_CHANNEL", "HIDDEN"
    ];

    public static readonly literalNames = [
        null, "'<-'", "'do'", "'goto'", "'if'", "'then'", "'else'", "'true'", 
        "'false'", "'inc'", "'dec'", "'add'", "'sub'", "'zero'", "'main'", 
        "'operation'", "'test'", "'{'", "'}'", "'('", "')'", "'['", "']'", 
        "','", "':'"
    ];

    public static readonly symbolicNames = [
        null, "Arrow", "Do", "Goto", "If", "Then", "Else", "True", "False", 
        "Inc", "Dec", "Add", "Sub", "Zero", "Main", "Operation", "Test", 
        "LBrace", "RBrace", "LParen", "RParen", "LBracket", "RBracket", 
        "Comma", "Colon", "Register", "Number", "Id", "Comment", "WhiteSpace"
    ];

    public static readonly modeNames = [
        "DEFAULT_MODE",
    ];

    public static readonly ruleNames = [
        "Arrow", "Do", "Goto", "If", "Then", "Else", "True", "False", "Inc", 
        "Dec", "Add", "Sub", "Zero", "Main", "Operation", "Test", "LBrace", 
        "RBrace", "LParen", "RParen", "LBracket", "RBracket", "Comma", "Colon", 
        "Register", "Number", "Id", "Comment", "WhiteSpace",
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
        4,0,29,199,6,-1,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,4,7,4,2,5,7,5,
        2,6,7,6,2,7,7,7,2,8,7,8,2,9,7,9,2,10,7,10,2,11,7,11,2,12,7,12,2,
        13,7,13,2,14,7,14,2,15,7,15,2,16,7,16,2,17,7,17,2,18,7,18,2,19,7,
        19,2,20,7,20,2,21,7,21,2,22,7,22,2,23,7,23,2,24,7,24,2,25,7,25,2,
        26,7,26,2,27,7,27,2,28,7,28,1,0,1,0,1,0,1,1,1,1,1,1,1,2,1,2,1,2,
        1,2,1,2,1,3,1,3,1,3,1,4,1,4,1,4,1,4,1,4,1,5,1,5,1,5,1,5,1,5,1,6,
        1,6,1,6,1,6,1,6,1,7,1,7,1,7,1,7,1,7,1,7,1,8,1,8,1,8,1,8,1,9,1,9,
        1,9,1,9,1,10,1,10,1,10,1,10,1,11,1,11,1,11,1,11,1,12,1,12,1,12,1,
        12,1,12,1,13,1,13,1,13,1,13,1,13,1,14,1,14,1,14,1,14,1,14,1,14,1,
        14,1,14,1,14,1,14,1,15,1,15,1,15,1,15,1,15,1,16,1,16,1,17,1,17,1,
        18,1,18,1,19,1,19,1,20,1,20,1,21,1,21,1,22,1,22,1,23,1,23,1,24,4,
        24,153,8,24,11,24,12,24,154,1,24,5,24,158,8,24,10,24,12,24,161,9,
        24,1,25,4,25,164,8,25,11,25,12,25,165,1,26,4,26,169,8,26,11,26,12,
        26,170,1,26,5,26,174,8,26,10,26,12,26,177,9,26,1,26,3,26,180,8,26,
        1,27,1,27,1,27,1,27,5,27,186,8,27,10,27,12,27,189,9,27,1,27,1,27,
        1,28,4,28,194,8,28,11,28,12,28,195,1,28,1,28,0,0,29,1,1,3,2,5,3,
        7,4,9,5,11,6,13,7,15,8,17,9,19,10,21,11,23,12,25,13,27,14,29,15,
        31,16,33,17,35,18,37,19,39,20,41,21,43,22,45,23,47,24,49,25,51,26,
        53,27,55,28,57,29,1,0,6,1,0,65,90,5,0,45,45,48,57,65,90,95,95,97,
        122,1,0,48,57,3,0,48,57,95,95,97,122,2,0,10,10,13,13,3,0,9,10,13,
        13,32,32,206,0,1,1,0,0,0,0,3,1,0,0,0,0,5,1,0,0,0,0,7,1,0,0,0,0,9,
        1,0,0,0,0,11,1,0,0,0,0,13,1,0,0,0,0,15,1,0,0,0,0,17,1,0,0,0,0,19,
        1,0,0,0,0,21,1,0,0,0,0,23,1,0,0,0,0,25,1,0,0,0,0,27,1,0,0,0,0,29,
        1,0,0,0,0,31,1,0,0,0,0,33,1,0,0,0,0,35,1,0,0,0,0,37,1,0,0,0,0,39,
        1,0,0,0,0,41,1,0,0,0,0,43,1,0,0,0,0,45,1,0,0,0,0,47,1,0,0,0,0,49,
        1,0,0,0,0,51,1,0,0,0,0,53,1,0,0,0,0,55,1,0,0,0,0,57,1,0,0,0,1,59,
        1,0,0,0,3,62,1,0,0,0,5,65,1,0,0,0,7,70,1,0,0,0,9,73,1,0,0,0,11,78,
        1,0,0,0,13,83,1,0,0,0,15,88,1,0,0,0,17,94,1,0,0,0,19,98,1,0,0,0,
        21,102,1,0,0,0,23,106,1,0,0,0,25,110,1,0,0,0,27,115,1,0,0,0,29,120,
        1,0,0,0,31,130,1,0,0,0,33,135,1,0,0,0,35,137,1,0,0,0,37,139,1,0,
        0,0,39,141,1,0,0,0,41,143,1,0,0,0,43,145,1,0,0,0,45,147,1,0,0,0,
        47,149,1,0,0,0,49,152,1,0,0,0,51,163,1,0,0,0,53,168,1,0,0,0,55,181,
        1,0,0,0,57,193,1,0,0,0,59,60,5,60,0,0,60,61,5,45,0,0,61,2,1,0,0,
        0,62,63,5,100,0,0,63,64,5,111,0,0,64,4,1,0,0,0,65,66,5,103,0,0,66,
        67,5,111,0,0,67,68,5,116,0,0,68,69,5,111,0,0,69,6,1,0,0,0,70,71,
        5,105,0,0,71,72,5,102,0,0,72,8,1,0,0,0,73,74,5,116,0,0,74,75,5,104,
        0,0,75,76,5,101,0,0,76,77,5,110,0,0,77,10,1,0,0,0,78,79,5,101,0,
        0,79,80,5,108,0,0,80,81,5,115,0,0,81,82,5,101,0,0,82,12,1,0,0,0,
        83,84,5,116,0,0,84,85,5,114,0,0,85,86,5,117,0,0,86,87,5,101,0,0,
        87,14,1,0,0,0,88,89,5,102,0,0,89,90,5,97,0,0,90,91,5,108,0,0,91,
        92,5,115,0,0,92,93,5,101,0,0,93,16,1,0,0,0,94,95,5,105,0,0,95,96,
        5,110,0,0,96,97,5,99,0,0,97,18,1,0,0,0,98,99,5,100,0,0,99,100,5,
        101,0,0,100,101,5,99,0,0,101,20,1,0,0,0,102,103,5,97,0,0,103,104,
        5,100,0,0,104,105,5,100,0,0,105,22,1,0,0,0,106,107,5,115,0,0,107,
        108,5,117,0,0,108,109,5,98,0,0,109,24,1,0,0,0,110,111,5,122,0,0,
        111,112,5,101,0,0,112,113,5,114,0,0,113,114,5,111,0,0,114,26,1,0,
        0,0,115,116,5,109,0,0,116,117,5,97,0,0,117,118,5,105,0,0,118,119,
        5,110,0,0,119,28,1,0,0,0,120,121,5,111,0,0,121,122,5,112,0,0,122,
        123,5,101,0,0,123,124,5,114,0,0,124,125,5,97,0,0,125,126,5,116,0,
        0,126,127,5,105,0,0,127,128,5,111,0,0,128,129,5,110,0,0,129,30,1,
        0,0,0,130,131,5,116,0,0,131,132,5,101,0,0,132,133,5,115,0,0,133,
        134,5,116,0,0,134,32,1,0,0,0,135,136,5,123,0,0,136,34,1,0,0,0,137,
        138,5,125,0,0,138,36,1,0,0,0,139,140,5,40,0,0,140,38,1,0,0,0,141,
        142,5,41,0,0,142,40,1,0,0,0,143,144,5,91,0,0,144,42,1,0,0,0,145,
        146,5,93,0,0,146,44,1,0,0,0,147,148,5,44,0,0,148,46,1,0,0,0,149,
        150,5,58,0,0,150,48,1,0,0,0,151,153,7,0,0,0,152,151,1,0,0,0,153,
        154,1,0,0,0,154,152,1,0,0,0,154,155,1,0,0,0,155,159,1,0,0,0,156,
        158,7,1,0,0,157,156,1,0,0,0,158,161,1,0,0,0,159,157,1,0,0,0,159,
        160,1,0,0,0,160,50,1,0,0,0,161,159,1,0,0,0,162,164,7,2,0,0,163,162,
        1,0,0,0,164,165,1,0,0,0,165,163,1,0,0,0,165,166,1,0,0,0,166,52,1,
        0,0,0,167,169,7,3,0,0,168,167,1,0,0,0,169,170,1,0,0,0,170,168,1,
        0,0,0,170,171,1,0,0,0,171,175,1,0,0,0,172,174,7,1,0,0,173,172,1,
        0,0,0,174,177,1,0,0,0,175,173,1,0,0,0,175,176,1,0,0,0,176,179,1,
        0,0,0,177,175,1,0,0,0,178,180,5,63,0,0,179,178,1,0,0,0,179,180,1,
        0,0,0,180,54,1,0,0,0,181,182,5,47,0,0,182,183,5,47,0,0,183,187,1,
        0,0,0,184,186,8,4,0,0,185,184,1,0,0,0,186,189,1,0,0,0,187,185,1,
        0,0,0,187,188,1,0,0,0,188,190,1,0,0,0,189,187,1,0,0,0,190,191,6,
        27,0,0,191,56,1,0,0,0,192,194,7,5,0,0,193,192,1,0,0,0,194,195,1,
        0,0,0,195,193,1,0,0,0,195,196,1,0,0,0,196,197,1,0,0,0,197,198,6,
        28,1,0,198,58,1,0,0,0,9,0,154,159,165,170,175,179,187,195,2,0,1,
        0,6,0,0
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
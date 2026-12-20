import { BaseErrorListener, DefaultErrorStrategy, Parser, RecognitionException, Recognizer, Token } from "antlr4ng";
import { NormaLexer } from "./NormaLexer";
import { DefOperationContext, DefTestContext } from "./NormaParser";

export interface ParserError {
    line: number;
    column: number;
    message: string;
}

export class ErrorListener extends BaseErrorListener {
    public errors: ParserError[] = [];

    public override syntaxError(
        recognizer: Recognizer<any>,
        offendingSymbol: Token | null,
        line: number,
        charPositionInLine: number,
        msg: string,
        _e: RecognitionException | null,
    ): void {
        const parserError: ParserError = { line: line, column: charPositionInLine, message: msg };

        // Caso o erro seja o uso de uma palavra reservada para o nome de uma
        // macro, enviar uma mensagem mais informativa.
        if (recognizer instanceof Parser) {
            const parser: Parser = recognizer as Parser;
            const ruleContext = parser.context;
            if (
                ruleContext && (ruleContext instanceof DefTestContext)
                || (ruleContext instanceof DefOperationContext)
            ) {
                const text = offendingSymbol?.text;
                if (text) {
                    if (text[0].toUpperCase() === text[0]) {
                        parserError.message = "Apenas registradores podem começar com letra maiúscula";
                    }
                }
            }
            // else if (ruleContext && (ruleContext instanceof ParamsContext)) {
            //     const text = offendingSymbol?.text;
            //     if (text && text[0].toLowerCase() == text[0]) {
            //         parserError.message = `${text} é um nome inválido para registradores; devem começar com letras maíusculas`;
            //     }
            // }
        }
        this.errors.push(parserError);
    }
}

export class PortugueseErrorStrategy extends DefaultErrorStrategy {
    private static TOKEN_DISPLAY_NAME: Record<number, string> = {
        [NormaLexer.Do]: "'do'",
        [NormaLexer.Goto]: "'goto'",
        [NormaLexer.If]: "'if'",
        [NormaLexer.Then]: "'then'",
        [NormaLexer.Else]: "'else'",
        [NormaLexer.True]: "'true'",
        [NormaLexer.False]: "'false'",
        [NormaLexer.Inc]: "instrução de incremento",
        [NormaLexer.Dec]: "instrucção de decremento",
        [NormaLexer.Add]: "instrução de adição",
        [NormaLexer.Sub]: "instrução de subtração",
        [NormaLexer.Zero]: "teste zero",
        [NormaLexer.Main]: "'main'",
        [NormaLexer.Operation]: "macro de operação",
        [NormaLexer.Test]: "macro de teste",
        [NormaLexer.LBrace]: "'{'",
        [NormaLexer.RBrace]: "'}'",
        [NormaLexer.LParen]: "'('",
        [NormaLexer.RParen]: "')'",
        [NormaLexer.LBracket]: "'['",
        [NormaLexer.RBracket]: "']'",
        [NormaLexer.Comma]: "','",
        [NormaLexer.Colon]: "':'",
        // [NormaLexer.Register]: "nome de registrador",
        [NormaLexer.Id]: "identificador",
        // [NormaLexer.Number]: "número",
        [NormaLexer.Comment]: "comentário",
        [NormaLexer.WhiteSpace]: "espaço em branco",
    };

    public override getTokenErrorDisplay(t: Token | null): string {
        if (!t) {
            return "<sem token>";
        }
        const result = PortugueseErrorStrategy.TOKEN_DISPLAY_NAME[t.type];
        if (result) {
            return result;
        }
        return super.getTokenErrorDisplay(t);
    }
}

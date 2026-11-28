import { BaseErrorListener, Parser, RecognitionException, Recognizer, Token } from "antlr4ng";
import { DefinitionContext, DefOperationContext, DefTestContext } from "./NormaParser";

export interface ParserError {
    line: number,
    column: number,
    message: string,
};

export class ErrorListener extends BaseErrorListener {
    public errors: ParserError[] = [];

    public override syntaxError(
        recognizer: Recognizer<any>,
        offendingSymbol: Token | null,
        line: number,
        charPositionInLine: number,
        msg: string,
        _e: RecognitionException | null
    ): void {
        const parserError: ParserError = { line: line, column: charPositionInLine, message: msg };

        // Caso o erro seja o uso de uma palavra reservada para o nome de uma
        // macro, enviar uma mensagem mais informativa.
        if (recognizer instanceof Parser) {
            const parser: Parser = recognizer as Parser;
            const ruleContext = parser.context;
            if (ruleContext && (ruleContext instanceof DefTestContext) || (ruleContext instanceof DefOperationContext)) {
                const operationName = offendingSymbol?.text;
                if (operationName) {
                    parserError.message = `"${operationName}" é uma instrução já definida, e não pode ser nome de macro`;
                }
            }
        }
        this.errors.push(parserError);
    }
}

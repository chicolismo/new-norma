// vim: set foldmethod=marker :
import { CharStream, CommonTokenStream, ParseTreeWalker } from "antlr4ng";
import { NormaParser } from "./compiler/NormaParser";
import { ErrorListener, type ParserError } from "./compiler/ErrorListener";
import { Listener } from "./compiler/Listener";
import { NormaLexer } from "./compiler/NormaLexer";
import { NormaMono, XValueError, type RegVal } from "./compiler/NormaMono";
import { arrayToString, trimArray } from "./compiler/Utils";
import { expandMacros } from "./compiler/MacroExpansion";
import { parseArgs } from "node:util";
import * as path from "node:path";
import * as fs from "node:fs"; // Don't care for promises and async

function main() {
    const helpText = `
Usage: ./norma [options]

Options:
  -f, --file   <string>            The file with the code to be run.
  -x, --xValue <string>            The initial value of the register X.
  -y, --yValue <string>            The expected value of the register Y.
  -r, --restrictedNewInstructions  Restricts the program to only the basic instructions.
  -h, --help                       Show this help message
`;

    let values;
    try {
        values = parseArgs({
            options: {
                file: { type: "string", short: "f" },
                xValue: { type: "string", short: "x" },
                yValue: { type: "string", short: "y" },
                restrictedNewInstructions: { type: "boolean", short: "r", default: false },
            }
        }).values;
    } catch (_) {
        console.log(helpText);
        process.exit(0);
    }

    if (!values.file) {
        console.error("O caminho do arquivo é obrigatório");
        console.log(helpText);
        process.exit(1);
    }

    if (!values.xValue) {
        console.error("Valor inicial de X é obrigatório");
        console.log(helpText);
        process.exit(1);
    }

    if (!values.yValue) {
        console.error("Valor esperado de Y é obrigatório");
        console.log(helpText);
        process.exit(1);
    }

    if (!fs.existsSync(values.file)) {
        console.log("ERRO:", `Arquivo ${values.file} não existe!`);
        process.exit(1);
    }
    try {
        // Testa se o arquivo pode ser lido.
        fs.accessSync(values.file, fs.constants.R_OK);
    }
    catch (err) {
        console.error((err as Error).message);
        process.exit(1);
    }

    const code = fs.readFileSync(values.file, 'utf-8');
    const x = values.xValue.trim();
    let y = values.yValue.trim().replaceAll(' ', '').replaceAll(',', ', ');
    if (y.matchAll(/^\d+$/g)) {
        y = formatNumber(BigInt(y));
    }
    const normaMono = runProgram(code, x, values.restrictedNewInstructions);
    if (errors.length > 0) {
        showErrors();
    }
    else if (normaMono) {
        const memY = normaMono.get('Y');
        const strValue = valueToString(memY);
        const filePath = fs.realpathSync(values.file);
        const message = `
    Arquivo:          ${path.basename(filePath)}
    X:                ${x}
    Y esperado:       ${y}
    Y recebido:       ${strValue}
    Y está correto?   ${strValue === y ? "Sim" : "Não"}
    Nº de instruções: ${formatNumber(normaMono.instructionCounter)}
        `;
        console.log(message);
    }
    else {
        console.error("Programa não definido");
    }
}

function runProgram(code: string, x: string, restrictNewInstructions: boolean) {
    clearErrorMessages();

    const stream: CharStream = CharStream.fromString(code);
    const lexer = new NormaLexer(stream);

    const errorListener = new ErrorListener();

    lexer.removeErrorListeners();           // remove o error listener padrão que usa `console.error()`
    lexer.addErrorListener(errorListener);  // usa meu próprio errorListener

    const tokenStream = new CommonTokenStream(lexer);
    const parser = new NormaParser(tokenStream);

    parser.removeErrorListeners();          // remove o error listener padrão que usa `console.error()`
    parser.addErrorListener(errorListener); // usa meu próprio errorListener

    const parseTree = parser.definitions();

    // Remove o errorListener do lexer e do parser.
    lexer.removeErrorListeners();
    parser.removeErrorListeners();

    if (errorListener.errors.length > 0) {
        addError(errorListener.errors);
    }
    else {
        const listener = new Listener();
        listener.allowNewInstructions(!restrictNewInstructions);

        ParseTreeWalker.DEFAULT.walk(listener, parseTree);

        if (listener.errors.length > 0) {
            addError(listener.errors);
        }
        else if (listener.program) {
            const mainBlock = expandMacros(listener.program);
            const normaMono = new NormaMono(mainBlock);

            try {
                normaMono.setX(x);
                normaMono.run();
            }
            catch (err) {
                if (err instanceof SyntaxError) {
                    addError("Valor de X com erro de sintaxe: " + (err as SyntaxError).message);
                }
                else if (err instanceof XValueError) {
                    addError("Valor de X inválido: " + (err as XValueError).message);
                }
                else {
                    addError((err as Error).message);
                }
            }

            return normaMono;
        }
    }
}


function valueToString(value: RegVal | RegVal[]): string {
    if (Array.isArray(value)) {
        return arrayToString(trimArray(value));
    }
    else {
        return formatNumber(value);
    }
}

let errors: (ParserError | string)[] = [];

function clearErrorMessages() {
    errors = [];
}

function addError(message: (ParserError | string)[] | string): void {
    if (Array.isArray(message)) {
        for (const err of message) {
            errors.push(err);
        }
    }
    else {
        errors.push(message);
    }
}

function showErrors(): void {
    // const boldRed = '\x1b[1m\x1b[31m%s\x1b[0m';
    const red = '\x1b[31m%s\x1b[0m';

    for (const err of errors) {
        if (typeof err === 'string') {
            console.error(red, err);
        }
        else {
            const errorMessage = `${err.line}:${err.column} ${err.message}`;
            console.error(red, errorMessage);
        }
    }
}

function formatNumber(n: bigint | number | Intl.StringNumericLiteral): string {
    return Intl.NumberFormat('pt-Br').format(n);
}

main();

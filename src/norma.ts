// vim: set foldmethod=marker :
import { CharStream, CommonTokenStream, ParseTreeWalker } from "antlr4ng";
import { DefinitionsContext, NormaParser } from "./compiler/NormaParser";
import { ErrorListener, type ParserError } from "./compiler/ErrorListener";
import { Listener } from "./compiler/Listener";
import { NormaLexer } from "./compiler/NormaLexer";
import { NormaMono, XValueError, type RegVal } from "./compiler/NormaMono";
import { arrayToString, trimArray } from "./compiler/Utils";
import { expandMacros } from "./compiler/MacroExpansion";
import { parseArgs } from "node:util";
import * as fs from "node:fs/promises";

async function main() {
    const helpText = `
Usage: norma [options]

Options:
  -f, --file   <string>            The file with the code to be run.
  -x, --xValue <string>            The initial value of the register X.
  -y, --yValue <string>            The expected value of the register Y.
  -r, --restrictedNewInstructions  Restricts the program to only the basic instructions.
  -h, --help                       Show this help message
`;

    let values
    try {
        values = parseArgs({
            options: {
                file: {
                    type: "string",
                    short: "f",
                },
                xValue: {
                    type: "string",
                    short: "x",
                },
                yValue: {
                    type: "string",
                    short: "y",
                },
                restrictedNewInstructions: {
                    type: "boolean",
                    short: "r",
                    default: false,
                }
            }
        }).values;
    } catch (e) {
        console.log(helpText);
        process.exit(0);
    }

    if (!values.file) {
        console.error("Arquivo é obrigatório");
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

    const code = await readFile(values.file);

    clearErrorMessages();

    const x = values.xValue.trim();
    const y = values.yValue.trim().replaceAll(' ', '').replaceAll(',', ', ');
    const normaMono = runProgram(code, values.xValue, values.restrictedNewInstructions);
    if (errors.length > 0) {
        showErrors();
    }
    else if (normaMono) {
        const memY = normaMono.get('Y');
        const strValue = valueToString(memY);
        console.log("X:", x);
        console.log("Y esperado:", y);
        console.log("Y recebido:", strValue);
        console.log("Valor de Y está correto?", strValue === y);
        console.log("Número de instruções:", normaMono?.instructionCounter);
    }
    else {
        console.error("Programa não definido");
    }
}

function runProgram(code: string, x: string, restrictNewInstructions: boolean) {
    clearErrorMessages();

    // const code: string = editor.session.getValue();
    const stream: CharStream = CharStream.fromString(code);

    // const errorStrategy = new PortugueseErrorStrategy();
    const errorListener = new ErrorListener();
    const lexer = new NormaLexer(stream);
    lexer.removeErrorListeners(); // remove o error listener padrão que usa `console.error()`
    lexer.addErrorListener(errorListener); // usa meu próprio errorListener

    const tokenStream = new CommonTokenStream(lexer);
    const parser = new NormaParser(tokenStream);
    parser.removeErrorListeners(); // remove o error listener padrão que usa `console.error()`
    parser.addErrorListener(errorListener); // usa meu próprio errorListener

    const tree: DefinitionsContext = parser.definitions();

    lexer.removeErrorListeners();
    parser.removeErrorListeners();

    if (errorListener.errors.length > 0) {
        addError(errorListener.errors);
    }
    else {
        const walker = new Listener();
        walker.allowNewInstructions(!restrictNewInstructions);
        ParseTreeWalker.DEFAULT.walk(walker, tree);
        if (walker.errors.length > 0) {
            addError(walker.errors);
        }
        else if (walker.program) {
            const mainBlock = expandMacros(walker.program);
            const normaMono = new NormaMono(mainBlock);
            try {
                normaMono.setX(x);
                normaMono.run();
            }
            catch (e) {
                if (e instanceof SyntaxError) {
                    addError("Valor de X com erro de sintaxe: " + (e as SyntaxError).message);
                }
                else if (e instanceof XValueError) {
                    addError("Valor de X inválido: " + (e as XValueError).message);
                }
                else {
                    addError((e as Error).message);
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
        return value.toString();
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

async function readFile(path: string): Promise<string> {
    const code = await fs.readFile(path, 'utf-8');
    return code;
}

main();

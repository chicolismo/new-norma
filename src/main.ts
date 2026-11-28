import "./editor"; // Necessário para importar o resto
import "ace-builds";
import "ace-builds/src-noconflict/keybinding-vim";
// import * as vim from "ace-builds/src-noconflict/keybinding-vim";
import "ace-builds/src-noconflict/ext-searchbox";
import { instToString } from "./compiler/Utils";
import { Ace } from "ace-builds";
import './style.css';
import { openFileDialog, saveFileDialog } from "./filedialogs";
import { createEditor } from "./editor";
import { CharStream, CommonTokenStream, ParseTreeWalker } from "antlr4ng";
import { NormaLexer } from "./compiler/NormaLexer";
import { DefinitionsContext, NormaParser } from './compiler/NormaParser';
import { Listener } from './compiler/Listener';
import { NormaMono, type RegVal } from './compiler/NormaMono';
import { ErrorListener, type ParserError } from "./compiler/ErrorListener";
import { expandMacros } from "./compiler/MacroExpansion";
import type { Program } from "./compiler/Ast";

// {{{
const p = `
operation foo(XY, R) {
    1: do W <- XY goto 2
    2: do W2 <- X[R] goto end
}

main {
    1: do X <- [1, 2, 3] goto 2
    2: do Y <- 2 goto 3
    3: do foo(X[Y], Y) goto end
}
`;

const program1 = `
// Sums the content of R2 to R1
operation sum(R1, R2) {
    1: do SumTemp <- R2 goto 2 // Preserves the content of R2
    2: if zero SumTemp then goto end else goto 3 // End is the "terminal" label
    3: do inc R1 goto 4
    4: do dec SumTemp goto 2
}

// Sums the contents of array R1 with length L to R2
operation sumArray(R1, L, R2) {
    bullshit: do W <- [] goto nextBullShit
    nextBullShit: do W[L] <- R1 goto start

    start: do dec L goto 2
    2: if zero L then goto 5 else goto 3 // if SumArrayI is zero, go to last sum and finish.
            3: do sum(R2, R1[L]) goto 4
        4: do dec L goto 2
    5: do sum(R2, R1[L]) goto end // goto "final" label
}

main {
    1: do X <- [1, 2, 3, 4, 5, 6] goto 2
    2: do W <- X[4] goto 3
    3: do Len <- 6 goto 4
    4: do Y <- 0 goto 5
    5: do sumArray(X, Len, Y) goto end
}
`;
const testProgram = `
// f(x) = x^3 + 2x

operation clear(R1) {
    1: if zero R1 then goto return else goto 2
    2: do dec R1 goto 1
}

operation clear(R1, R2) {
    1: do clear(R1) goto 2
    2: do clear(R2) goto return
}

test isGreaterThanZero(R1) {
    1: if zero R1 then goto true else goto false
}

operation copy(R1, R2) {
    1: do clear(R2) goto 2
    2: do clear(COPY1) goto 3

    3: if zero R1 then goto 7 else goto 4
    4: do inc R2 goto 5
    5: do inc COPY1 goto 6
    6: do dec R1 goto 3

    7: if zero COPY1 then goto return else goto 8
    8: do inc R1 goto 9
    9: do dec COPY1 goto 7
}

operation sum(R1, R2) {
    1: do copy(R1, C) goto 2
    2: if zero C then goto return else goto 3
    3: do dec C goto 4
    4: do inc R2 goto 2
}

operation multiply(R1, R2) {
    1: do clear(MUL) goto 2
    2: if zero R2 then goto 5 else goto 3
    3: do sum(R1, MUL) goto 4
    4: do dec R2 goto 2
    5: do copy(MUL, R2) goto return
}

operation cube(R1, R2) {
    1: do copy(R1, CUBE1) goto 2
    2: do multiply(R1, CUBE1) goto 3
    3: do multiply(R1, CUBE1) goto 4
    4: do copy(CUBE1, R2) goto return
}

main {
    0: do X[0] <- 1 goto 1
    1: do copy(X, A) goto 2
    2: do copy(X, B) goto 3
    3: do multiply(B, A) goto 4
    4: do Z <- X goto end
}
`;
// }}}

function main() {
    const editor = createEditor("editor");
    editor.setOptions({ scrollPastEnd: 1 });
    editor.setValue(program1, 1);
    editor.clearSelection();
    editor.focus();

    const compileButton = document.getElementById("compile") as HTMLButtonElement;
    const loadFileButton = document.getElementById("load-file") as HTMLButtonElement;
    const saveFileButton = document.getElementById("save-file") as HTMLButtonElement;
    const messageArea = document.getElementById("messages") as HTMLDivElement;
    const registerArea = document.getElementById("registers") as HTMLDivElement;
    const editProgramButton = document.getElementById("edit-program") as HTMLButtonElement;
    const stepProgramButton = document.getElementById("step-program") as HTMLButtonElement;
    const runProgramButton = document.getElementById("run-program") as HTMLButtonElement;
    const stopProgramButton = document.getElementById("stop-program") as HTMLButtonElement;
    const resetProgramButton = document.getElementById("reset-program") as HTMLButtonElement;
    const toggleVimModeCheckBox = document.getElementById("toggle-vim-mode") as HTMLInputElement;
    const toggleVimModeButton = document.getElementById("toggle-vim-mode-button") as HTMLButtonElement;

    const monoEditor = createEditor("result");
    monoEditor.setOptions({
        enableAutoIndent: true,
        fontSize: "18px",
        highlightActiveLine: true,
        highlightGutterLine: false,
        highlightSelectedWord: true,
        readOnly: true,
        scrollPastEnd: 1,
        selectionStyle: "text",
        showLineNumbers: false,
        showPrintMargin: false,
    });
    monoEditor.container.classList.add("noselection");
    messageArea.style.backgroundColor = window.getComputedStyle(editor.container).backgroundColor;

    addScrollToErrorBehaviour(editor, messageArea);

    toggleVimModeCheckBox.addEventListener('click', (e: Event) => {
        const t = e.target! as HTMLInputElement;
        console.log(t.value);
        if (t.value === 'off') {
            editor.setKeyboardHandler('ace/keyboard/vim');
        }
        else {
            editor.setKeyboardHandler(null);
        }
        t.value = t.value === 'on' ? 'off' : 'on';
    });

    toggleVimModeButton.onclick = () => toggleVimModeCheckBox.click();

    const editorContainer = document.querySelector(".editor-container") as HTMLDivElement;
    const resultContainer = document.querySelector(".result-area") as HTMLDivElement;
    const result = document.getElementById("result") as HTMLDivElement;

    let isProgramCopiled = false;

    const timeToCheck = 1000;
    const handleEditorChange = debounce(() => {
        createProgram();
    }, timeToCheck);

    editor.session.on('change', handleEditorChange);

    // const editorContainerDisplay = editorContainer.style.display;
    // const resultAreaDisplay = resultContainer.style.display;

    function arrayToString(xs: RegVal[]): String {
        return '[' + xs.map(x => Array.isArray(x) ? arrayToString(x) : x.toString()).join(', ') + ']';
    }


    compileButton.onclick = () => {
        const result = compile();
        if (Array.isArray(result)) {
            showErrors(editor, messageArea, result);
        }
        else {
            const norma = result;
            const lines = new Map<string, number>
            monoEditor.setValue(norma.main.instructions.map(instToString).join("\n"), -1);

            let i = 1;
            for (const inst of norma.main.instructions) {
                lines.set(inst.label, i++);
            }

            function scrollToInstruction(norma: NormaMono) {
                const line = lines.get(norma.nextLabel);
                if (line) {
                    monoEditor.moveCursorTo(line, 0);
                    monoEditor.scrollToLine(line, true, true, () => {});
                }
            }

            stepProgramButton.onclick = () => {
                norma.tryExecuteNextInstruction();
                scrollToInstruction(norma);
                updateRegiterAreas(norma);
            };

            let isRunning = false;
            function runTimeout(milliseconds: number): void {
                setTimeout(() => {
                    if (isRunning) {
                        for (let i = 0; i < 100 && !norma.isHalted; ++i) {
                            norma.tryExecuteNextInstruction();
                        }
                        scrollToInstruction(norma);
                        updateRegiterAreas(norma);
                    }
                    runTimeout(milliseconds);
                }, milliseconds);
            }

            runProgramButton.onclick = () => {
                isRunning = true;
                runTimeout(0);
            };

            stopProgramButton.onclick = () => isRunning = false;

            resetProgramButton.onclick = () => {
                isRunning = false;
                norma.reset();
                updateRegiterAreas(norma);
            };

            updateRegiterAreas(norma);
        }
    };

    function updateRegiterAreas(norma: NormaMono) {
        const memory = norma.memory;
        registerArea.innerHTML = '';
        const paragraphs = [];
        for (const [k, v] of memory.entries()) {
            const str = Array.isArray(v) ? arrayToString(v) : v.toString();
            paragraphs.push(`<p class="register message success">${k}: ${str}</p>`);
        }
        registerArea.innerHTML = paragraphs.join("\n");
    }

    editProgramButton.onclick = () => {
        toggleVisibility();
        editor.focus();
    };

    function toggleVisibility() {
        compileButton.toggleAttribute('hidden');

        editorContainer.classList.toggle('hide');
        resultContainer.classList.toggle('hide');

        loadFileButton.toggleAttribute('hidden');

        saveFileButton.toggleAttribute('hidden');
        editProgramButton.toggleAttribute('hidden');
        stepProgramButton.toggleAttribute('hidden');
        runProgramButton.toggleAttribute('hidden');
        stopProgramButton.toggleAttribute('hidden');
        resetProgramButton.toggleAttribute('hidden');
    }

    loadFileButton.addEventListener('click', async _ => {
        const result = await openFileDialog({accept: "*", multiple: false});
        if (result) {
            let file: File = Array.isArray(result) ? result[0] : result;
            const contents = await file.text();
            editor.setValue(contents, 1);
            editor.clearSelection();
            editor.focus();
        }
    });

    saveFileButton.addEventListener('click', async _ => {
        const content = editor.getValue();
        await saveFileDialog(content, "program", "text/plain", ".nm");
    });

    function clearErrorMessages() {
        messageArea.classList.remove('visible');
        messageArea.innerHTML = '';
        editor.getSession().clearAnnotations();
    }

    function createProgram(): Program | undefined {
        clearErrorMessages();

        const code: string = editor.getValue();
        const stream: CharStream = CharStream.fromString(code);

        const errorListener = new ErrorListener();
        const lexer = new NormaLexer(stream);
        lexer.addErrorListener(errorListener);

        const tokenStream = new CommonTokenStream(lexer);
        const parser = new NormaParser(tokenStream);
        parser.addErrorListener(errorListener);

        const tree: DefinitionsContext = parser.definitions();

        lexer.removeErrorListeners();
        parser.removeErrorListeners();

        if (errorListener.errors.length > 0) {
            showErrors(editor, messageArea, errorListener.errors);
        }
        else {
            const walker = new Listener();
            ParseTreeWalker.DEFAULT.walk(walker, tree);
            if (walker.errors.length > 0) {
                showErrors(editor, messageArea, walker.errors);
            }
            else {
                return walker.program;
            }
        }
    }

    function compile(): NormaMono | string[] {
        isProgramCopiled = false;
        const program = createProgram();
        if (program) {
            if (!program.main) {
                return ["Programa não contém &ldquo;<code>main</code>&rdquo;"];
            }
            else {
                const mainBlock = expandMacros(program)
                const normaMono = new NormaMono(mainBlock);
                isProgramCopiled = true;
                toggleVisibility();
                return normaMono;
            }
        }
        return ["Programa não definido"];
    };

}

function showErrors(editor: Ace.Editor, messageArea: HTMLDivElement, errors: ParserError[] | string[]) {
    const annotations: Ace.Annotation[] = [];
    const paragraphs: HTMLParagraphElement[] = [];
    for (const error of errors) {
        if (typeof error === 'string') {
            const p = document.createElement("p") as HTMLParagraphElement;
            p.classList.add('message', 'error');
            p.innerHTML = error;
            paragraphs.push(p);
        }
        else {
            const p = document.createElement("p") as HTMLParagraphElement;
            p.classList.add('message', 'error');
            p.dataset.errorLine = error.line.toString();
            p.dataset.errorColumn = error.column.toString();
            p.innerHTML = `<strong>${error.line}:${error.column}</strong> ${error.message}`;
            paragraphs.push(p);
            annotations.push({
                text: error.message,
                row: error.line - 1,
                column: error.column,
                type: "error",
            });
        }
    }
    messageArea.append(...paragraphs);
    messageArea.classList.add("visible");
    editor.getSession().setAnnotations(annotations);
}

function debounce(fn: (delta: number) => void, delay: number) {
    let timer: number;
    return function (...args: any) {
        clearTimeout(timer);
        timer = setTimeout(() => fn.apply(fn, args), delay);
    };
}

function addScrollToErrorBehaviour(editor: Ace.Editor, messageArea: HTMLDivElement) {
    ['pointerdonw', 'click'].forEach((eventType) => {
        messageArea.addEventListener(eventType, (e: Event) => {
            const target = e.target;
            if (target && target instanceof HTMLElement) {
                const clicked = target.closest('.message') as HTMLParagraphElement;
                console.log(clicked);
                const lineNumber = clicked.dataset.errorLine;
                const columnNumber = clicked.dataset.errorColumn;
                if (lineNumber && columnNumber) {
                    const row = parseInt(lineNumber) - 1;
                    const column = parseInt(columnNumber);
                    editor.scrollToLine(row, true, true, () => {});
                    editor.moveCursorTo(row, column);
                    editor.clearSelection();
                    editor.focus();
                }
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', main);

// import 'ace-builds/esm-resolver';
import { ace, Ace } from "./editor";
import "ace-builds/src-noconflict/ext-searchbox";
import "ace-builds/src-noconflict/theme-cloud_editor_dark";
import "ace-builds/src-noconflict/keybinding-vim";
// import "ace-builds/src-noconflict/theme-gruvbox";
import "ace-builds/src-noconflict/theme-textmate";
import "./editor";
import { instToString } from "./compiler/Utils";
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

export { ace };

/**
 * 1 hora de localStorage depois de cada alteração.  Isso serve para o
 * usuário poder reabrir o editor, caso tenha fechado a aba por engano.
 */
const localStorageTTL = 3_600_000; // ms

function clamp(value: number, min: number, max: number) {
    return value < min ? min : value > max ? max : value;
}

function main() {
    const testProgram = `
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
        0: do X <- 8 goto 1
        1: do copy(X, A) goto 2
        2: do copy(X, B) goto 3
        3: do multiply(B, A) goto 4
        4: do Z <- X goto end
    }`;
    const editor: Ace.Editor = createEditor("editor");
    editor.setOptions({ scrollPastEnd: 0.5 });

    editor.focus();

    const doc: Document = document;
    const getById = doc.getElementById.bind(doc);
    const compileButton = getById("compile") as HTMLButtonElement;
    const loadFileButton = getById("load-file") as HTMLButtonElement;
    const saveFileButton = getById("save-file") as HTMLButtonElement;
    const messageArea = getById("messages") as HTMLDivElement;
    const registerArea = getById("registers") as HTMLDivElement;
    const editingGroup = getById("editing-group") as HTMLDivElement;
    const runningGroup = getById("running-group") as HTMLDivElement;
    const stepCountInput = getById("step-count-input") as HTMLInputElement
    const setXInput = getById("set-x-input") as HTMLInputElement;
    const setXButton = getById("set-x") as HTMLButtonElement;
    const editProgramButton = getById("edit-program") as HTMLButtonElement;
    const stepProgramButton = getById("step-program") as HTMLButtonElement;
    const stepCountRange = getById("step-count-range") as HTMLInputElement;
    const runProgramButton = getById("run-program") as HTMLButtonElement;
    const stopProgramButton = getById("stop-program") as HTMLButtonElement;
    const resetProgramButton = getById("reset-program") as HTMLButtonElement;
    const toggleVimModeCheckBox = getById("toggle-vim-mode") as HTMLInputElement;
    const toggleVimModeButton = getById("toggle-vim-mode-button") as HTMLButtonElement;
    const toggleThemeButton = getById('toggle-theme-button') as HTMLButtonElement;
    const toggleNewInstructionsButton = getById('toggle-new-instructions-button') as HTMLButtonElement;
    const editorContainer = doc.querySelector(".editor-container") as HTMLDivElement;
    const resultContainer = doc.querySelector(".result-area") as HTMLDivElement;

    const bodyElement = document.body as HTMLBodyElement;

    let allowNewInstructions = true;

    /**
      Ao reabrir a página do editor, tentar carregar o código que estava
      sendo editado.  O usuário pode ter fechado a aba sem querer, e não
      queremos que ele perca o seu trabalho.
     */
    function loadedLocalStorage(): void {
        const value = getLocalStorage("code");
        if (value !== null) {
            // Restaura o código
            editor.setValue(value);

            // Deseleciona o texto recém inserido de localStorage
            editor.clearSelection();

            // Tenta colocar o cursor na posição em que estava.
            const cursor = getLocalStorage("cursorPosition");
            if (cursor) {
                editor.moveCursorTo(cursor.row, cursor.column);
            }

            // Se estava usando vim-mode, devemos abilitar a funcionalidade.
            const vimMode = getLocalStorage("vim");
            if (vimMode && vimMode.value) {
                toggleVimModeCheckBox.click();
            }
        }
    }
    loadedLocalStorage();

    function applyTheme(editor: Ace.Editor, theme: 'dark' | 'light') {
        bodyElement.setAttribute('data-theme', theme);
        toggleThemeButton.setAttribute('aria-pressed', String(theme === 'dark'));
        localStorage.setItem('norma-theme', theme);

        const aceTheme = theme === 'dark' ? 'cloud_editor_dark' : 'textmate';
        setTheme(editor, aceTheme);
    }

    const savedTheme = (localStorage.getItem('norma-theme') as 'dark' | 'light') || 'dark';
    applyTheme(editor, savedTheme);

    toggleThemeButton.addEventListener('click', () => {
        const current = bodyElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
        applyTheme(editor, current === 'dark' ? 'light' : 'dark');
    });

    function applyNewInstructions(value: "true" | "false") {
        bodyElement.setAttribute('data-new-instructions', value);
        toggleThemeButton.setAttribute('aria-pressed', String(value === 'true'));
        allowNewInstructions = value === 'true' ? true : false;
        createProgram(allowNewInstructions);
        localStorage.setItem('norma-new-instructions', value);
    }

    toggleNewInstructionsButton.addEventListener('click', () => {
        const current = bodyElement.getAttribute('data-new-instructions') === "true" ? "false" : "true";
        applyNewInstructions(current);
    });

    stepCountInput.value = stepCountRange.value;

    addScrollToErrorBehaviour(editor, messageArea);

    toggleVimModeCheckBox.addEventListener('click', (e: Event) => {
        const t = e.target! as HTMLInputElement;
        setVimModeIfChecked(editor, t);
    });
    setVimModeIfChecked(editor, toggleVimModeCheckBox);

    toggleVimModeButton.onclick = () => toggleVimModeCheckBox.click();

    const timeToCheck = 1000;

    /**
      Depois de 1 segundo após o usuário parar de escrever, verifica se há
      erros de compilação.  Se houver, exibe as mensagens e indica quais linhas
      contém os erros.  Caso o usuário comece a escrever antes do segundo
      terminar, a contagem de tempo recomeça, ou seja, há um debounce de
      1000ms antes de verificar erros.

      Isso é feito para que o usuário tenha tempo de terminar de escrever o que queria, sem que
      mensagens de erro comecem a aparecer.
     */
    const handleEditorChange = debounce(() => {
        setLocalStorageWithTTL("code", editor.getValue(), localStorageTTL);
        createProgram(allowNewInstructions);
    }, timeToCheck);
    editor.session.on('change', handleEditorChange);

    // Preserva a posição do cursor, caso a aba seja fechada por engano.
    editor.selection.on('changeCursor', () => {
        setLocalStorageWithTTL("cursorPosition", editor.getCursorPosition(), localStorageTTL);
    });


    compileButton.onclick = () => {
        const result = compile();
        if (Array.isArray(result)) {
            showErrors(editor, messageArea, result);
        }
        else {
            (document.getElementById("result") as HTMLDivElement).innerHTML = "";
            (document.getElementById("registers") as HTMLDivElement).innerHTML = "";
            const norma: NormaMono = result;
            const lines = new Map<string, number>
            const instructions = norma.main.instructions;
            let i = 1;
            for (const inst of instructions) {
                lines.set(inst.label, i++);
            }
            const stringValue = instructions.map(instToString).join("\n");


            const monoEditor = createEditor("result");
            monoEditor.resize();
            monoEditor.setOptions({
                theme: editor.renderer.getTheme(),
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
            monoEditor.setValue(stringValue);

            editor.renderer.on('themeChange', () => {
                monoEditor.setTheme(editor.renderer.getTheme());
            });

            function scrollToInstruction(norma: NormaMono) {
                const line = lines.get(norma.nextLabel);
                if (line && monoEditor) {
                    monoEditor.moveCursorTo(line - 1, 0);
                    monoEditor.scrollToLine(line - 1, true, true, () => { });
                }
            }

            editProgramButton.onclick = () => {
                monoEditor.destroy();
                toggleVisibility();
                editor.focus();
            };

            setXButton.onclick = () => {
                const value = setXInput.value;
                norma.setX(value);
                updateRegiterAreas(norma);
            };

            setXInput.onkeydown = (e: KeyboardEvent) => {
                if (e.key === 'Enter') {
                    setXButton.click();
                    e.preventDefault();
                }
            };

            stepProgramButton.onclick = () => {
                norma.tryExecuteNextInstruction();
                scrollToInstruction(norma);
                updateRegiterAreas(norma);
            };

            let isRunning = false;
            let n = parseInt(stepCountRange.value, 10);
            function runTimeout(milliseconds: number): void {
                const m = n === 0 ? 1 : n;
                setTimeout(() => {
                    for (let i = 0; i < m; ++i) {
                        norma.tryExecuteNextInstruction();
                        if (norma.isHalted) {
                            isRunning = false;
                            break;
                        }
                    }
                    scrollToInstruction(norma);
                    updateRegiterAreas(norma);
                    if (isRunning) {
                        runTimeout(milliseconds);
                    }
                }, milliseconds);
            }

            stepCountRange.oninput = () => {
                stepCountInput.value = stepCountRange.value;
                n = parseInt(stepCountRange.value);
            };

            for (const eventType of ['change', 'blur']) {
                stepCountInput.addEventListener(eventType, () => {
                    const min = parseInt(stepCountRange.min, 10);
                    const max = parseInt(stepCountRange.max, 10);
                    const value = clamp(parseInt(stepCountInput.value, 10), min, max)
                    const strValue = value.toString();
                    stepCountRange.value = strValue;
                    stepCountInput.value = strValue;
                    n = value;
                });
            }

            runProgramButton.onclick = () => {
                if (isRunning) {
                    return;
                }
                isRunning = true;
                if (n === 0) {
                    runTimeout(100);
                }
                else {
                    runTimeout(0);
                }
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
        paragraphs.push(`<p class="register message success">Número de instruções: ${norma.instructionCounter}</p>`);
        registerArea.innerHTML = paragraphs.join("\n");
    }

    function toggleVisibility() {

        editorContainer.classList.toggle('hide');
        resultContainer.classList.toggle('hide');

        editingGroup.classList.toggle("hide");
        runningGroup.classList.toggle("hide");
    }

    //================================================
    // Carrega um arquivo salvo em disco
    //================================================
    loadFileButton.addEventListener('click', async _ => {
        const result = await openFileDialog({ accept: "*", multiple: false });
        if (result) {
            let file: File = Array.isArray(result) ? result[0] : result;
            const contents = await file.text();
            editor.setValue(contents, 1);
            editor.clearSelection();
            editor.focus();
        }
    });

    //================================================
    // Salva o programa em disco
    //================================================
    saveFileButton.addEventListener('click', async _ => {
        const content = editor.getValue();
        let programName = "program";
        /// Verifica se o programa começa com um comentário, e usa
        // a primeira linha do comentário como sugestão para o nome do arquivo.
        const pattern = /^\s*\/\/\s*(.*)\n/;
        const matches = pattern.exec(content);
        if (matches && matches.length > 0) {
            programName = matches[1].trim();
        }
        await saveFileDialog(content, programName, "text/plain", ".mn");
    });

    /**
     * Limpa a lista de mensagens à direita do editor, e remove as marcações nas linhas contendo os erros.
     */
    function clearErrorMessages() {
        messageArea.classList.remove('visible');
        messageArea.innerHTML = '';
        editor.getSession().clearAnnotations();
    }

    /**
     * Cria um novo programa com o código presente no editor. Se houver mensagens de erro, elas serão
     * exibidas e o programa não será retornado.
     *
     * @param allowNewInstructions Determina se o programa poderá usar as novas instruções primitivas.
     * @returns O programa compilado, caso não haja erros.
     */
    function createProgram(allowNewInstructions: boolean): Program | undefined {
        clearErrorMessages();

        const code: string = editor.session.getValue();
        const stream: CharStream = CharStream.fromString(code);

        // const errorStrategy = new PortugueseErrorStrategy();
        const errorListener = new ErrorListener();
        const lexer = new NormaLexer(stream);
        lexer.removeErrorListeners();           // remove o error listener padrão que usa `console.error()`
        lexer.addErrorListener(errorListener);  // usa meu próprio errorListener

        const tokenStream = new CommonTokenStream(lexer);
        const parser = new NormaParser(tokenStream);
        parser.removeErrorListeners();          // remove o error listener padrão que usa `console.error()`
        parser.addErrorListener(errorListener); // usa meu próprio errorListener

        const tree: DefinitionsContext = parser.definitions();

        lexer.removeErrorListeners();
        parser.removeErrorListeners();

        if (errorListener.errors.length > 0) {
            showErrors(editor, messageArea, errorListener.errors);
        }
        else {
            const walker = new Listener();
            walker.allowNewInstructions(allowNewInstructions);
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
        const program = createProgram(allowNewInstructions);
        if (program) {
            // Todo programa precisa de uma 'main'.
            if (program.main !== undefined) {
                if (program.main.block.instructions.length === 0) {
                    return ["A &ldquo;main&rdquo; não pode ser vazia"];
                }
                const mainBlock = expandMacros(program);
                const normaMono = new NormaMono(mainBlock);
                toggleVisibility();
                return normaMono;
            }
            else {
                return ["Programa não contém &ldquo;<code>main</code>&rdquo;"];
            }
        }
        return ["Programa não definido"];
    };

    function setTheme(editor: Ace.Editor, theme: string = "cloud_editor_dark") {
        const fullPath = "ace/theme/" + theme;
        const selectedTheme = fullPath;
        editor.setTheme(selectedTheme);
    }
}

/**
 * @param editor O editor onde serão anotadas as mensagens de erro
 * @param messageArea Elemento em que serão listadas todas as mensagens de erros.
 * @param errors Uma lista contendo todas as mensagens de error, podendo ou não, conter a linha e coluna onde o erro ocorre.
 */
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

/**
 * Cria um intervalo de tempo para que 'fn' seja de fato invocada.
 *
 * Pode ser usada quando um novo evento ocorre antes do 'delay' ter
 * transcorrido, forçando o reinício da contagem de tempo.
 *
 * @param fn Função a ser chamada
 * @param delay Tempo de espera até que 'fn' seja chamada.
 */
function debounce(fn: (delta: number) => void, delay: number) {
    let timer: number;
    return function(...args: any) {
        clearTimeout(timer);
        timer = setTimeout(() => fn.apply(fn, args), delay);
    };
}

function addScrollToErrorBehaviour(editor: Ace.Editor, messageArea: HTMLDivElement) {
    ['pointerdonw', 'click'].forEach((eventType) => {
        messageArea.addEventListener(eventType, (e: Event) => {
            const target = e.target;
            if (target && target instanceof HTMLElement) {
                const clicked = target.closest('.message') as HTMLParagraphElement;
                const lineNumber = clicked.dataset.errorLine;
                const columnNumber = clicked.dataset.errorColumn;
                if (lineNumber && columnNumber) {
                    const row = parseInt(lineNumber) - 1;
                    const column = parseInt(columnNumber);
                    editor.scrollToLine(row, true, true, () => { });
                    editor.moveCursorTo(row, column);
                    editor.clearSelection();
                    editor.focus();
                }
            }
        });
    });
}

function arrayToString(xs: RegVal[]): String {
    return '[' + xs.map(x => Array.isArray(x) ? arrayToString(x) : x.toString()).join(', ') + ']';
}

function setVimModeIfChecked(editor: Ace.Editor, input: HTMLInputElement) {
    if (input.checked) {
        editor.setKeyboardHandler('ace/keyboard/vim');
        setLocalStorageWithTTL("vim", { value: "true" }, localStorageTTL);
    }
    else {
        editor.setKeyboardHandler(null);
        setLocalStorageWithTTL("vim", { value: "false" }, localStorageTTL);
    }
}

function setLocalStorageWithTTL(key: string, value: any, ttlMs: number) {
    const item = {
        value: value,
        expiry: Date.now() + ttlMs,
    };
    localStorage.setItem(key, JSON.stringify(item));
}

function getLocalStorage(key: string) {
    const itemStr = localStorage.getItem(key);
    if (!itemStr) {
        return null;
    }

    try {
        const item = JSON.parse(itemStr);
        if (Date.now() > item.expiry) {
            localStorage.removeItem(item);
            return null;
        }
        return item.value;
    }
    catch (e) {
        return null;
    }
}


document.addEventListener('DOMContentLoaded', main);

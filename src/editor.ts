import "ace-builds/ace-modules.d.ts";
import { Ace } from "ace-builds";
import * as ace from "ace-builds/src-noconflict/ace";

export { Ace, ace };

/**@type {Ace} */

export function createEditor(htmlElementId: string): Ace.Editor {
    ace.define("ace/mode/custom_highlight_rules", [
        "require",
        "exports",
        "module",
        "ace/lib/oop",
        "ace/mode/text_highlight_rules",
    ], function(require, exports, module) {
        "use strict";

        const oop = require("../lib/oop");
        const TextHighlightRules = require("./text_highlight_rules").TextHighlightRules;

        function CustomHighlightRules() {
            // Create a keyword mapper for fast lookups
            // const keywordMapper = this.createKeywordMapper({
            //     "keyword": "do|operation|test|zero|main|add|sub|inc|dec",
            //     "keyword.control": "if|then|else|goto",
            //     "constant.language": "true|false"
            // }, "identifier");

            this.$rules = {
                "start": [
                    {
                        token: "comment",
                        regex: "//.*$",
                    },
                    {
                        token: "keyword",
                        regex: "\\b(do|operation|test|main)\\b",
                    },
                    {
                        token: "keyword.control",
                        regex: "\\b(if|then|else|goto)\\b",
                    },
                    {
                        token: "constant.language",
                        regex: "\\b(true|false|zero|add|sub|inc|dec)\\b",
                    },
                    {
                        token: "entity.name.function",
                        regex: "[a-zA-Z_$][a-zA-Z0-9_$]*\\??\\s*(?=\\()",
                    },
                    {
                        token: "variable.language",
                        regex: "\\b[A-Z][a-zA-Z0-9_$]*\\b",
                    },
                    {
                        token: "constant.character",
                        regex: "\\b[a-z0-9][-_a-zA-Z0-9.]*\\??\\s*:?\\b",
                    },
                    {
                        token: "paren.lparen",
                        regex: "\\(|\\{|\\[",
                    },
                    {
                        token: "paren.rparen",
                        regex: "\\]|\\)|\\}",
                    },
                    {
                        token: "keyword.operator",
                        regex: "<-",
                    },
                    {
                        token: "constant.numeric",
                        regex: "\\b\\d+\\b",
                    },
                    {
                        token: "identifier",
                        regex: "[a-zA-Z_$][a-zA-Z0-9_$]*\\??\\b",
                    },
                    {
                        token: "string",
                        regex: "\".*?\"",
                    },
                    {
                        token: "comment",
                        regex: "/\\*",
                        next: "comment_block",
                    },
                ],
            };
        }

        oop.inherits(CustomHighlightRules, TextHighlightRules);
        exports.CustomHighlightRules = CustomHighlightRules;
    });

    ace.define("ace/mode/norma", [
        "require",
        "exports",
        "module",
        "ace/lib/oop",
        "ace/mode/text",
        "ace/mode/custom_highlight_rules",
    ], function(require, exports, module) {
        "use strict";

        const oop = require("../lib/oop");
        const TextMode = require("./text").Mode;
        const CstyleBehaviour = require("ace/mode/behaviour/cstyle").CstyleBehaviour;
        const CustomHighlightRules = require("./custom_highlight_rules").CustomHighlightRules;

        const Mode = function() {
            this.HighlightRules = CustomHighlightRules;
            this.$behaviour = new CstyleBehaviour();
        };
        oop.inherits(Mode, TextMode);

        (function() {
            this.$id = "ace/mode/norma";
            this.getNextLineIndent = function(state, line, tab) {
                var indent = this.$getIndent(line);
                // Add an extra indent level if the line ends with an opening curly brace
                if (line.trim().endsWith("{")) {
                    indent += tab;
                }
                return indent;
            };

            this.checkOutdent = function(state, line, input) {
                // Automatically outdent when typing a closing brace
                return /^\s+$/.test(line) && input === "}";
            };

            this.autoOutdent = function(state, doc, row) {
                var line = doc.getLine(row);
                var match = line.match(/^(\s*\})/);
                if (!match) return 0;

                var column = match[1].length;
                var openBracePos = doc.findMatchingBracket({
                    row: row,
                    column: column,
                });
                if (!openBracePos || openBracePos.row == row) return 0;

                var indent = this.$getIndent(doc.getLine(openBracePos.row));
                doc.replace(new Range(row, 0, row, column - 1), indent);
            };
        }).call(Mode.prototype);

        exports.Mode = Mode;
    });

    const editor: Ace.Editor = ace.edit(htmlElementId);
    // editor.setTheme("ace/theme/gruvbox");
    // editor.setTheme(gruvbox);
    editor.session.setMode("ace/mode/norma");
    // editor.setShowPrintMargin(false);

    const monospaceFont = window.getComputedStyle(document.documentElement).getPropertyValue("--font-mono");
    // const monospaceFontSize = window.getComputedStyle(document.documentElement).getPropertyValue('--font-mono-size');

    editor.setOptions({
        fontFamily: monospaceFont,
        scrollPastEnd: 0.5,
        firstLineNumber: 1,
        showLineNumbers: true,
        enableAutoIndent: true,
        selectionStyle: "text",
        highlightActiveLine: true,
        highlightSelectedWord: true,
        showPrintMargin: false,
        // fontSize: monospaceFontSize,
    });

    return editor;
}

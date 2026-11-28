grammar Norma;

// Parser rules

definitions: definition* EOF;

definition: defMain | defTest | defOperation;

defMain: Main block;
defTest: Test Id LParen params RParen block;
defOperation: Operation Id LParen params RParen block;


block: LBrace instruction* RBrace;  // Permite um bloco vazio.

instruction
    : label Colon If Zero register Then Goto target Else Goto target         # ifZero
    | label Colon Do Inc register Goto target                                # incRegister
    | label Colon Do Dec register Goto target                                # decRegister
    | label Colon Do Add register Number Goto target                         # addRegister
    | label Colon Do Sub register Number Goto target                         # subRegister
    | label Colon Do Id LParen args RParen Goto target                       # callCommand
    | label Colon If Id LParen args RParen Then Goto target Else Goto target # callTest
    | label Colon Do register '<-' register Goto target                      # setRegister
    | label Colon Do register '<-' Number Goto target                        # setNumber
    | label Colon Do register '<-' arrayLiteral Goto target                  # setArray
    ;

arrayLiteral: '[' (arrayLiteralValue (Comma arrayLiteralValue)*)? ']';

arrayLiteralValue: Number | arrayLiteral;

args: (argName (Comma argName)*)?;

argName: register;

params: (paramName (Comma paramName)*)?;

paramName: registerName;

label: Id | Number;

registerName: Register;

register
    : registerName ('[' indexing ']')*
    ;

indexing
    : Number
    | register
    ;

target: label | True | False;

// Tokens

Do: 'do';
Goto: 'goto';
If: 'if';
Then: 'then';
Else: 'else';
True: 'true';
False: 'false';
Inc: 'inc';
Dec: 'dec';
Add: 'add';
Sub: 'sub';
Zero: 'zero';
Main: 'main';
Operation: 'operation';
Test: 'test';
LBrace: '{';
RBrace: '}';
LParen: '(';
RParen: ')';
LBracket: '[';
RBracket: ']';
Comma: ',';
Colon: ':';
Register: [\p{UpperCase}]+[-_\p{Alphabetic}\p{Number}]*;
Id: [\p{LowerCase}]+[\p{Alphabetic}\p{Number}_?-]*;
Number: [0-9]+;
Comment: '//' ~[\r\n]* -> channel(HIDDEN);
WhiteSpace: [ \t\r\n]+ -> skip;

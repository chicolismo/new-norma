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
    | label Colon Do register Arrow register Goto target                     # setRegister
    | label Colon Do register Arrow Number Goto target                       # setNumber
    | label Colon Do register Arrow arrayLiteral Goto target                 # setArray
    | label Colon Do register Arrow Len register Goto target                 # setRegisterLen
    | label Colon Do register Arrow Len arrayLiteral Goto target             # setArrayLen
    ;

arrayLiteral: LBracket (arrayLiteralValue (Comma arrayLiteralValue)*)? RBracket;

arrayLiteralValue: Number | arrayLiteral;

args: (argName (Comma argName)*)?;

argName: register;

params: (paramName (Comma paramName)*)?;

paramName: registerName;

label: Id | Number;

registerName: Register;

register
    : registerName (LBracket indexing RBracket)*
    ;

indexing
    : Number
    | register
    ;

target: label | True | False;

// Tokens

Len: '#';
Arrow: '<-';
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
Register: [A-Z]+[-_a-zA-Z0-9]*;
Number: [0-9]+;
Id: [a-z_0-9]+[-_a-zA-Z0-9]*'?'?;
Comment: '//' ~[\r\n]* -> channel(HIDDEN);
WhiteSpace: [ \t\r\n]+ -> skip;

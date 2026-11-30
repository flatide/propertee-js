grammar ProperTee ;

root : importStmt* statement* EOF ;

importStmt
    : K_IMPORT modulePath ('.' version=INTEGER)? K_AS alias=ID
    ;

modulePath
    : ID ('.' ID)*
    ;

statement
    : assignment otherwiseClause?   # AssignStmt
    | ifStatement                   # IfStmt
    | iterationStmt                 # iterStmt
    | functionDef                   # FuncDefStmt
    | parallelStmt                  # ParallelExecStmt
    | spawnStmt                     # SpawnExecStmt
    | errorHandler                  # ErrorHandlerStmt
    | stopHandler                   # StopHandlerStmt
    | flowControl                   # FlowStmt
    | expression otherwiseClause?   # ExprStmt
    ;

// `onerror name do ... end` (spec v0.37.0; one word since v0.40.0): what to do when the run stops
// on an error. The name, if given, receives the error. At most once, right after the imports —
// checked at load.
errorHandler
    : K_ONERROR name=ID? K_DO block K_END
    ;

// `onstop name do ... end` (spec v0.39.0; one word since v0.40.0): a thread's cleanup when
// STOP_THREAD ends it. The name, if given, receives the stop. The last statement of a function
// body, once — checked at load.
stopHandler
    : K_ONSTOP name=ID? K_DO block K_END
    ;

// `otherwise` (spec v0.37.0) ends a statement: what to use or do when the Result on its left failed.
otherwiseClause
    : K_OTHERWISE fallback
    ;

fallback
    : K_CONTINUE                                 # FallbackContinue
    | K_BREAK                                    # FallbackBreak
    | K_RETURN (expression otherwiseClause?)?    # FallbackReturn
    | name=ID? K_DO block K_END                  # FallbackBlock
    | expression otherwiseClause?                # FallbackValue
    ;

assignment
    : lvalue '=' expression
    ;

lvalue
    : ID                                     # VarLValue
    | GLOBAL_PREFIX ID                       # GlobalVarLValue
    | lvalue '.' access                      # PropLValue
    ;

block : statement* ;

ifStatement
    : K_IF condition=expression K_THEN thenBody=block
      (K_ELSEIF elseifConds+=expression K_THEN elseifBodies+=block)*
      (K_ELSE elseBody=block)? K_END
    ;

functionDef
    : K_FUNCTION funcName=ID '(' parameterList? ')' K_DO block K_END
    ;

parameterList
    : ID (',' ID)*
    ;

parallelStmt
    : K_MULTI resultVar=ID? (K_LIMIT limitExpr=expression)? K_DO block monitorClause? K_END
    ;

monitorClause
    : K_MONITOR INTEGER block
    ;

spawnStmt
    : K_SPAWN access? ':' functionCall                   # SpawnKeyStmt
    ;

iterationStmt
    : K_LOOP expression K_INFINITE? K_DO block K_END                          # ConditionLoop
    | K_LOOP value=ID K_IN expression K_INFINITE? K_DO block K_END            # ValueLoop
    | K_LOOP key=ID ',' value=ID K_IN expression K_INFINITE? K_DO block K_END # KeyValueLoop
    ;

flowControl
    : K_BREAK              # BreakStmt
    | K_CONTINUE           # ContinueStmt
    | K_RETURN (expression otherwiseClause?)? # ReturnStmt
    | K_DEBUG              # DebugStmt
    ;

expression
    : atom                                  # AtomExpr
    | expression '.' access                 # MemberAccessExpr
    | '-' expression                        # UnaryMinusExpr
    | K_NOT expression                      # NotExpr
    | expression ('*' | '/' | '%') expression     # MultiplicativeExpr
    | expression ('+' | '-') expression     # AdditiveExpr
    | expression op=comparisonOp expression # ComparisonExpr
    | expression K_AND expression           # AndExpr
    | expression K_OR expression            # OrExpr
    ;


access
    : ID                                    # StaticAccess
    | INTEGER                               # ArrayAccess
    | STRING                                # StringKeyAccess
    | '$' GLOBAL_PREFIX? ID                 # VarEvalAccess
    | '$' '(' expression ')'                # EvalAccess
    ;

atom
    : functionCall           # FuncAtom
    | GLOBAL_PREFIX ID       # GlobalVarReference
    | ID                     # VarReference
    | INTEGER '.' INTEGER    # DecimalAtom
    | INTEGER                # IntegerAtom
    | STRING                 # StringAtom
    | (K_TRUE | K_FALSE)     # BooleanAtom
    | K_NULL                 # NullAtom
    | objectLiteral          # ObjectAtom
    | arrayLiteral           # ArrayAtom
    | '(' expression ')'     # ParenAtom
    ;

functionCall
    : (moduleAlias=ID GLOBAL_PREFIX)? funcName=ID '(' (expression (',' expression)*)? ')'
    ;

objectLiteral
    : '{' (objectEntry (',' objectEntry)*)? '}'
    ;

objectEntry
    : objectKey ':' expression
    ;

objectKey
    : STRING
    | INTEGER
    ;

arrayLiteral
    : '[' rangeStart=expression '..' rangeEnd=expression (',' rangeStep=expression)? ']'  # RangeArray
    | '[' (expression (',' expression)*)? ']'                                              # ListArray
    ;

comparisonOp : '>' | '<' | '==' | '>=' | '<=' | '!=' ;

// Lexer Rules

K_IF        : 'if';
K_THEN      : 'then';
K_ELSEIF    : 'elseif';
K_ELSE      : 'else';
K_END       : 'end';
K_LOOP      : 'loop';
K_IN        : 'in';
K_DO        : 'do';
K_BREAK     : 'break';
K_CONTINUE  : 'continue';
K_FUNCTION  : 'function';
K_SPAWN     : 'thread';
K_RETURN    : 'return';
K_NOT       : 'not';
K_AND       : 'and';
K_OR        : 'or';
K_TRUE      : 'true';
K_FALSE     : 'false';
K_NULL      : 'null';
K_INFINITE  : 'infinite';
K_LIMIT     : 'limit';
K_MULTI     : 'multi';
K_MONITOR   : 'monitor';
K_DEBUG     : 'debug';
K_IMPORT    : 'import';
K_AS        : 'as';
K_ONERROR   : 'onerror';
K_ONSTOP    : 'onstop';
K_OTHERWISE : 'otherwise';

GLOBAL_PREFIX : '::' ;
ID : [a-zA-Z_][a-zA-Z0-9_]* ;
INTEGER : [0-9]+ ;
STRING : '"' ( '\\' . | ~["\\] )* '"' ;

COMMENT : '//' ~[\r\n]* -> skip ;
BLOCK_COMMENT : '/*' .*? '*/' -> skip ;
WS : [ \t\r\n;]+ -> skip ;

// Generated from ProperTee.g4 by ANTLR 4.13.2
// jshint ignore: start
import antlr4 from 'antlr4';
import ProperTeeVisitor from './ProperTeeVisitor.js';

const serializedATN = [4,1,59,412,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,4,7,
4,2,5,7,5,2,6,7,6,2,7,7,7,2,8,7,8,2,9,7,9,2,10,7,10,2,11,7,11,2,12,7,12,
2,13,7,13,2,14,7,14,2,15,7,15,2,16,7,16,2,17,7,17,2,18,7,18,2,19,7,19,2,
20,7,20,2,21,7,21,2,22,7,22,2,23,7,23,2,24,7,24,2,25,7,25,2,26,7,26,2,27,
7,27,1,0,5,0,58,8,0,10,0,12,0,61,9,0,1,0,5,0,64,8,0,10,0,12,0,67,9,0,1,0,
1,0,1,1,1,1,1,1,1,1,3,1,75,8,1,1,1,1,1,1,1,1,2,1,2,1,2,5,2,83,8,2,10,2,12,
2,86,9,2,1,3,1,3,3,3,90,8,3,1,3,1,3,1,3,1,3,1,3,1,3,1,3,1,3,1,3,1,3,3,3,
102,8,3,3,3,104,8,3,1,4,1,4,3,4,108,8,4,1,4,1,4,1,4,1,4,1,5,1,5,3,5,116,
8,5,1,5,1,5,1,5,1,5,1,6,1,6,1,6,1,7,1,7,1,7,1,7,1,7,3,7,130,8,7,3,7,132,
8,7,1,7,3,7,135,8,7,1,7,1,7,1,7,1,7,1,7,1,7,3,7,143,8,7,3,7,145,8,7,1,8,
1,8,1,8,1,8,1,9,1,9,1,9,1,9,3,9,155,8,9,1,9,1,9,1,9,5,9,160,8,9,10,9,12,
9,163,9,9,1,10,5,10,166,8,10,10,10,12,10,169,9,10,1,11,1,11,1,11,1,11,1,
11,1,11,1,11,1,11,1,11,5,11,180,8,11,10,11,12,11,183,9,11,1,11,1,11,3,11,
187,8,11,1,11,1,11,1,12,1,12,1,12,1,12,3,12,195,8,12,1,12,1,12,1,12,1,12,
1,12,1,13,1,13,1,13,5,13,205,8,13,10,13,12,13,208,9,13,1,14,1,14,3,14,212,
8,14,1,14,1,14,3,14,216,8,14,1,14,1,14,1,14,3,14,221,8,14,1,14,1,14,1,15,
1,15,1,15,1,15,1,16,1,16,3,16,231,8,16,1,16,1,16,1,16,1,17,1,17,1,17,3,17,
239,8,17,1,17,1,17,1,17,1,17,1,17,1,17,1,17,1,17,1,17,3,17,250,8,17,1,17,
1,17,1,17,1,17,1,17,1,17,1,17,1,17,1,17,1,17,1,17,3,17,263,8,17,1,17,1,17,
1,17,1,17,3,17,269,8,17,1,18,1,18,1,18,1,18,1,18,3,18,276,8,18,3,18,278,
8,18,1,18,3,18,281,8,18,1,19,1,19,1,19,1,19,1,19,1,19,3,19,289,8,19,1,19,
1,19,1,19,1,19,1,19,1,19,1,19,1,19,1,19,1,19,1,19,1,19,1,19,1,19,1,19,1,
19,1,19,1,19,1,19,5,19,310,8,19,10,19,12,19,313,9,19,1,20,1,20,1,20,1,20,
1,20,3,20,320,8,20,1,20,1,20,1,20,1,20,1,20,1,20,3,20,328,8,20,1,21,1,21,
1,21,1,21,1,21,1,21,1,21,1,21,1,21,1,21,1,21,1,21,1,21,1,21,1,21,1,21,1,
21,3,21,347,8,21,1,22,1,22,3,22,351,8,22,1,22,1,22,1,22,1,22,1,22,5,22,358,
8,22,10,22,12,22,361,9,22,3,22,363,8,22,1,22,1,22,1,23,1,23,1,23,1,23,5,
23,371,8,23,10,23,12,23,374,9,23,3,23,376,8,23,1,23,1,23,1,24,1,24,1,24,
1,24,1,25,1,25,1,26,1,26,1,26,1,26,1,26,1,26,3,26,392,8,26,1,26,1,26,1,26,
1,26,1,26,1,26,5,26,400,8,26,10,26,12,26,403,9,26,3,26,405,8,26,1,26,3,26,
408,8,26,1,27,1,27,1,27,0,2,18,38,28,0,2,4,6,8,10,12,14,16,18,20,22,24,26,
28,30,32,34,36,38,40,42,44,46,48,50,52,54,0,5,1,0,8,10,2,0,7,7,11,11,1,0,
40,41,1,0,55,56,1,0,18,23,461,0,59,1,0,0,0,2,70,1,0,0,0,4,79,1,0,0,0,6,103,
1,0,0,0,8,105,1,0,0,0,10,113,1,0,0,0,12,121,1,0,0,0,14,144,1,0,0,0,16,146,
1,0,0,0,18,154,1,0,0,0,20,167,1,0,0,0,22,170,1,0,0,0,24,190,1,0,0,0,26,201,
1,0,0,0,28,209,1,0,0,0,30,224,1,0,0,0,32,228,1,0,0,0,34,268,1,0,0,0,36,280,
1,0,0,0,38,288,1,0,0,0,40,327,1,0,0,0,42,346,1,0,0,0,44,350,1,0,0,0,46,366,
1,0,0,0,48,379,1,0,0,0,50,383,1,0,0,0,52,407,1,0,0,0,54,409,1,0,0,0,56,58,
3,2,1,0,57,56,1,0,0,0,58,61,1,0,0,0,59,57,1,0,0,0,59,60,1,0,0,0,60,65,1,
0,0,0,61,59,1,0,0,0,62,64,3,6,3,0,63,62,1,0,0,0,64,67,1,0,0,0,65,63,1,0,
0,0,65,66,1,0,0,0,66,68,1,0,0,0,67,65,1,0,0,0,68,69,5,0,0,1,69,1,1,0,0,0,
70,71,5,48,0,0,71,74,3,4,2,0,72,73,5,1,0,0,73,75,5,55,0,0,74,72,1,0,0,0,
74,75,1,0,0,0,75,76,1,0,0,0,76,77,5,49,0,0,77,78,5,54,0,0,78,3,1,0,0,0,79,
84,5,54,0,0,80,81,5,1,0,0,81,83,5,54,0,0,82,80,1,0,0,0,83,86,1,0,0,0,84,
82,1,0,0,0,84,85,1,0,0,0,85,5,1,0,0,0,86,84,1,0,0,0,87,89,3,16,8,0,88,90,
3,12,6,0,89,88,1,0,0,0,89,90,1,0,0,0,90,104,1,0,0,0,91,104,3,22,11,0,92,
104,3,34,17,0,93,104,3,24,12,0,94,104,3,28,14,0,95,104,3,32,16,0,96,104,
3,8,4,0,97,104,3,10,5,0,98,104,3,36,18,0,99,101,3,38,19,0,100,102,3,12,6,
0,101,100,1,0,0,0,101,102,1,0,0,0,102,104,1,0,0,0,103,87,1,0,0,0,103,91,
1,0,0,0,103,92,1,0,0,0,103,93,1,0,0,0,103,94,1,0,0,0,103,95,1,0,0,0,103,
96,1,0,0,0,103,97,1,0,0,0,103,98,1,0,0,0,103,99,1,0,0,0,104,7,1,0,0,0,105,
107,5,50,0,0,106,108,5,54,0,0,107,106,1,0,0,0,107,108,1,0,0,0,108,109,1,
0,0,0,109,110,5,31,0,0,110,111,3,20,10,0,111,112,5,28,0,0,112,9,1,0,0,0,
113,115,5,51,0,0,114,116,5,54,0,0,115,114,1,0,0,0,115,116,1,0,0,0,116,117,
1,0,0,0,117,118,5,31,0,0,118,119,3,20,10,0,119,120,5,28,0,0,120,11,1,0,0,
0,121,122,5,52,0,0,122,123,3,14,7,0,123,13,1,0,0,0,124,145,5,33,0,0,125,
145,5,32,0,0,126,131,5,36,0,0,127,129,3,38,19,0,128,130,3,12,6,0,129,128,
1,0,0,0,129,130,1,0,0,0,130,132,1,0,0,0,131,127,1,0,0,0,131,132,1,0,0,0,
132,145,1,0,0,0,133,135,5,54,0,0,134,133,1,0,0,0,134,135,1,0,0,0,135,136,
1,0,0,0,136,137,5,31,0,0,137,138,3,20,10,0,138,139,5,28,0,0,139,145,1,0,
0,0,140,142,3,38,19,0,141,143,3,12,6,0,142,141,1,0,0,0,142,143,1,0,0,0,143,
145,1,0,0,0,144,124,1,0,0,0,144,125,1,0,0,0,144,126,1,0,0,0,144,134,1,0,
0,0,144,140,1,0,0,0,145,15,1,0,0,0,146,147,3,18,9,0,147,148,5,2,0,0,148,
149,3,38,19,0,149,17,1,0,0,0,150,151,6,9,-1,0,151,155,5,54,0,0,152,153,5,
53,0,0,153,155,5,54,0,0,154,150,1,0,0,0,154,152,1,0,0,0,155,161,1,0,0,0,
156,157,10,1,0,0,157,158,5,1,0,0,158,160,3,40,20,0,159,156,1,0,0,0,160,163,
1,0,0,0,161,159,1,0,0,0,161,162,1,0,0,0,162,19,1,0,0,0,163,161,1,0,0,0,164,
166,3,6,3,0,165,164,1,0,0,0,166,169,1,0,0,0,167,165,1,0,0,0,167,168,1,0,
0,0,168,21,1,0,0,0,169,167,1,0,0,0,170,171,5,24,0,0,171,172,3,38,19,0,172,
173,5,25,0,0,173,181,3,20,10,0,174,175,5,26,0,0,175,176,3,38,19,0,176,177,
5,25,0,0,177,178,3,20,10,0,178,180,1,0,0,0,179,174,1,0,0,0,180,183,1,0,0,
0,181,179,1,0,0,0,181,182,1,0,0,0,182,186,1,0,0,0,183,181,1,0,0,0,184,185,
5,27,0,0,185,187,3,20,10,0,186,184,1,0,0,0,186,187,1,0,0,0,187,188,1,0,0,
0,188,189,5,28,0,0,189,23,1,0,0,0,190,191,5,34,0,0,191,192,5,54,0,0,192,
194,5,3,0,0,193,195,3,26,13,0,194,193,1,0,0,0,194,195,1,0,0,0,195,196,1,
0,0,0,196,197,5,4,0,0,197,198,5,31,0,0,198,199,3,20,10,0,199,200,5,28,0,
0,200,25,1,0,0,0,201,206,5,54,0,0,202,203,5,5,0,0,203,205,5,54,0,0,204,202,
1,0,0,0,205,208,1,0,0,0,206,204,1,0,0,0,206,207,1,0,0,0,207,27,1,0,0,0,208,
206,1,0,0,0,209,211,5,45,0,0,210,212,5,54,0,0,211,210,1,0,0,0,211,212,1,
0,0,0,212,215,1,0,0,0,213,214,5,44,0,0,214,216,3,38,19,0,215,213,1,0,0,0,
215,216,1,0,0,0,216,217,1,0,0,0,217,218,5,31,0,0,218,220,3,20,10,0,219,221,
3,30,15,0,220,219,1,0,0,0,220,221,1,0,0,0,221,222,1,0,0,0,222,223,5,28,0,
0,223,29,1,0,0,0,224,225,5,46,0,0,225,226,5,55,0,0,226,227,3,20,10,0,227,
31,1,0,0,0,228,230,5,35,0,0,229,231,3,40,20,0,230,229,1,0,0,0,230,231,1,
0,0,0,231,232,1,0,0,0,232,233,5,6,0,0,233,234,3,44,22,0,234,33,1,0,0,0,235,
236,5,29,0,0,236,238,3,38,19,0,237,239,5,43,0,0,238,237,1,0,0,0,238,239,
1,0,0,0,239,240,1,0,0,0,240,241,5,31,0,0,241,242,3,20,10,0,242,243,5,28,
0,0,243,269,1,0,0,0,244,245,5,29,0,0,245,246,5,54,0,0,246,247,5,30,0,0,247,
249,3,38,19,0,248,250,5,43,0,0,249,248,1,0,0,0,249,250,1,0,0,0,250,251,1,
0,0,0,251,252,5,31,0,0,252,253,3,20,10,0,253,254,5,28,0,0,254,269,1,0,0,
0,255,256,5,29,0,0,256,257,5,54,0,0,257,258,5,5,0,0,258,259,5,54,0,0,259,
260,5,30,0,0,260,262,3,38,19,0,261,263,5,43,0,0,262,261,1,0,0,0,262,263,
1,0,0,0,263,264,1,0,0,0,264,265,5,31,0,0,265,266,3,20,10,0,266,267,5,28,
0,0,267,269,1,0,0,0,268,235,1,0,0,0,268,244,1,0,0,0,268,255,1,0,0,0,269,
35,1,0,0,0,270,281,5,32,0,0,271,281,5,33,0,0,272,277,5,36,0,0,273,275,3,
38,19,0,274,276,3,12,6,0,275,274,1,0,0,0,275,276,1,0,0,0,276,278,1,0,0,0,
277,273,1,0,0,0,277,278,1,0,0,0,278,281,1,0,0,0,279,281,5,47,0,0,280,270,
1,0,0,0,280,271,1,0,0,0,280,272,1,0,0,0,280,279,1,0,0,0,281,37,1,0,0,0,282,
283,6,19,-1,0,283,289,3,42,21,0,284,285,5,7,0,0,285,289,3,38,19,7,286,287,
5,37,0,0,287,289,3,38,19,6,288,282,1,0,0,0,288,284,1,0,0,0,288,286,1,0,0,
0,289,311,1,0,0,0,290,291,10,5,0,0,291,292,7,0,0,0,292,310,3,38,19,6,293,
294,10,4,0,0,294,295,7,1,0,0,295,310,3,38,19,5,296,297,10,3,0,0,297,298,
3,54,27,0,298,299,3,38,19,4,299,310,1,0,0,0,300,301,10,2,0,0,301,302,5,38,
0,0,302,310,3,38,19,3,303,304,10,1,0,0,304,305,5,39,0,0,305,310,3,38,19,
2,306,307,10,8,0,0,307,308,5,1,0,0,308,310,3,40,20,0,309,290,1,0,0,0,309,
293,1,0,0,0,309,296,1,0,0,0,309,300,1,0,0,0,309,303,1,0,0,0,309,306,1,0,
0,0,310,313,1,0,0,0,311,309,1,0,0,0,311,312,1,0,0,0,312,39,1,0,0,0,313,311,
1,0,0,0,314,328,5,54,0,0,315,328,5,55,0,0,316,328,5,56,0,0,317,319,5,12,
0,0,318,320,5,53,0,0,319,318,1,0,0,0,319,320,1,0,0,0,320,321,1,0,0,0,321,
328,5,54,0,0,322,323,5,12,0,0,323,324,5,3,0,0,324,325,3,38,19,0,325,326,
5,4,0,0,326,328,1,0,0,0,327,314,1,0,0,0,327,315,1,0,0,0,327,316,1,0,0,0,
327,317,1,0,0,0,327,322,1,0,0,0,328,41,1,0,0,0,329,347,3,44,22,0,330,331,
5,53,0,0,331,347,5,54,0,0,332,347,5,54,0,0,333,334,5,55,0,0,334,335,5,1,
0,0,335,347,5,55,0,0,336,347,5,55,0,0,337,347,5,56,0,0,338,347,7,2,0,0,339,
347,5,42,0,0,340,347,3,46,23,0,341,347,3,52,26,0,342,343,5,3,0,0,343,344,
3,38,19,0,344,345,5,4,0,0,345,347,1,0,0,0,346,329,1,0,0,0,346,330,1,0,0,
0,346,332,1,0,0,0,346,333,1,0,0,0,346,336,1,0,0,0,346,337,1,0,0,0,346,338,
1,0,0,0,346,339,1,0,0,0,346,340,1,0,0,0,346,341,1,0,0,0,346,342,1,0,0,0,
347,43,1,0,0,0,348,349,5,54,0,0,349,351,5,53,0,0,350,348,1,0,0,0,350,351,
1,0,0,0,351,352,1,0,0,0,352,353,5,54,0,0,353,362,5,3,0,0,354,359,3,38,19,
0,355,356,5,5,0,0,356,358,3,38,19,0,357,355,1,0,0,0,358,361,1,0,0,0,359,
357,1,0,0,0,359,360,1,0,0,0,360,363,1,0,0,0,361,359,1,0,0,0,362,354,1,0,
0,0,362,363,1,0,0,0,363,364,1,0,0,0,364,365,5,4,0,0,365,45,1,0,0,0,366,375,
5,13,0,0,367,372,3,48,24,0,368,369,5,5,0,0,369,371,3,48,24,0,370,368,1,0,
0,0,371,374,1,0,0,0,372,370,1,0,0,0,372,373,1,0,0,0,373,376,1,0,0,0,374,
372,1,0,0,0,375,367,1,0,0,0,375,376,1,0,0,0,376,377,1,0,0,0,377,378,5,14,
0,0,378,47,1,0,0,0,379,380,3,50,25,0,380,381,5,6,0,0,381,382,3,38,19,0,382,
49,1,0,0,0,383,384,7,3,0,0,384,51,1,0,0,0,385,386,5,15,0,0,386,387,3,38,
19,0,387,388,5,16,0,0,388,391,3,38,19,0,389,390,5,5,0,0,390,392,3,38,19,
0,391,389,1,0,0,0,391,392,1,0,0,0,392,393,1,0,0,0,393,394,5,17,0,0,394,408,
1,0,0,0,395,404,5,15,0,0,396,401,3,38,19,0,397,398,5,5,0,0,398,400,3,38,
19,0,399,397,1,0,0,0,400,403,1,0,0,0,401,399,1,0,0,0,401,402,1,0,0,0,402,
405,1,0,0,0,403,401,1,0,0,0,404,396,1,0,0,0,404,405,1,0,0,0,405,406,1,0,
0,0,406,408,5,17,0,0,407,385,1,0,0,0,407,395,1,0,0,0,408,53,1,0,0,0,409,
410,7,4,0,0,410,55,1,0,0,0,47,59,65,74,84,89,101,103,107,115,129,131,134,
142,144,154,161,167,181,186,194,206,211,215,220,230,238,249,262,268,275,
277,280,288,309,311,319,327,346,350,359,362,372,375,391,401,404,407];


const atn = new antlr4.atn.ATNDeserializer().deserialize(serializedATN);

const decisionsToDFA = atn.decisionToState.map( (ds, index) => new antlr4.dfa.DFA(ds, index) );

const sharedContextCache = new antlr4.atn.PredictionContextCache();

export default class ProperTeeParser extends antlr4.Parser {

    static grammarFileName = "ProperTee.g4";
    static literalNames = [ null, "'.'", "'='", "'('", "')'", "','", "':'",
                            "'-'", "'*'", "'/'", "'%'", "'+'", "'$'", "'{'",
                            "'}'", "'['", "'..'", "']'", "'>'", "'<'", "'=='",
                            "'>='", "'<='", "'!='", "'if'", "'then'", "'elseif'",
                            "'else'", "'end'", "'loop'", "'in'", "'do'",
                            "'break'", "'continue'", "'function'", "'thread'",
                            "'return'", "'not'", "'and'", "'or'", "'true'",
                            "'false'", "'null'", "'infinite'", "'limit'",
                            "'multi'", "'monitor'", "'debug'", "'import'",
                            "'as'", "'onerror'", "'onstop'", "'otherwise'",
                            "'::'" ];
    static symbolicNames = [ null, null, null, null, null, null, null, null,
                             null, null, null, null, null, null, null, null,
                             null, null, null, null, null, null, null, null,
                             "K_IF", "K_THEN", "K_ELSEIF", "K_ELSE", "K_END",
                             "K_LOOP", "K_IN", "K_DO", "K_BREAK", "K_CONTINUE",
                             "K_FUNCTION", "K_SPAWN", "K_RETURN", "K_NOT",
                             "K_AND", "K_OR", "K_TRUE", "K_FALSE", "K_NULL",
                             "K_INFINITE", "K_LIMIT", "K_MULTI", "K_MONITOR",
                             "K_DEBUG", "K_IMPORT", "K_AS", "K_ONERROR",
                             "K_ONSTOP", "K_OTHERWISE", "GLOBAL_PREFIX",
                             "ID", "INTEGER", "STRING", "COMMENT", "BLOCK_COMMENT",
                             "WS" ];
    static ruleNames = [ "root", "importStmt", "modulePath", "statement",
                         "errorHandler", "stopHandler", "otherwiseClause",
                         "fallback", "assignment", "lvalue", "block", "ifStatement",
                         "functionDef", "parameterList", "parallelStmt",
                         "monitorClause", "spawnStmt", "iterationStmt",
                         "flowControl", "expression", "access", "atom",
                         "functionCall", "objectLiteral", "objectEntry",
                         "objectKey", "arrayLiteral", "comparisonOp" ];

    constructor(input) {
        super(input);
        this._interp = new antlr4.atn.ParserATNSimulator(this, atn, decisionsToDFA, sharedContextCache);
        this.ruleNames = ProperTeeParser.ruleNames;
        this.literalNames = ProperTeeParser.literalNames;
        this.symbolicNames = ProperTeeParser.symbolicNames;
    }

    sempred(localctx, ruleIndex, predIndex) {
        switch(ruleIndex) {
        case 9:
                    return this.lvalue_sempred(localctx, predIndex);
        case 19:
                    return this.expression_sempred(localctx, predIndex);
        default:
            throw "No predicate with index:" + ruleIndex;
       }
    }

    lvalue_sempred(localctx, predIndex) {
        switch(predIndex) {
            case 0:
                return this.precpred(this._ctx, 1);
            default:
                throw "No predicate with index:" + predIndex;
        }
    };

    expression_sempred(localctx, predIndex) {
        switch(predIndex) {
            case 1:
                return this.precpred(this._ctx, 5);
            case 2:
                return this.precpred(this._ctx, 4);
            case 3:
                return this.precpred(this._ctx, 3);
            case 4:
                return this.precpred(this._ctx, 2);
            case 5:
                return this.precpred(this._ctx, 1);
            case 6:
                return this.precpred(this._ctx, 8);
            default:
                throw "No predicate with index:" + predIndex;
        }
    };




    root() {
        let localctx = new RootContext(this, this._ctx, this.state);
        this.enterRule(localctx, 0, ProperTeeParser.RULE_root);
        var _la = 0;
        try {
            this.enterOuterAlt(localctx, 1);
            this.state = 59;
            this._errHandler.sync(this);
            _la = this._input.LA(1);
            while(_la===48) {
                this.state = 56;
                this.importStmt();
                this.state = 61;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
            }
            this.state = 65;
            this._errHandler.sync(this);
            _la = this._input.LA(1);
            while((((_la) & ~0x1f) === 0 && ((1 << _la) & 553689224) !== 0) || ((((_la - 32)) & ~0x1f) === 0 && ((1 << (_la - 32)) & 32286527) !== 0)) {
                this.state = 62;
                this.statement();
                this.state = 67;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
            }
            this.state = 68;
            this.match(ProperTeeParser.EOF);
        } catch (re) {
            if(re instanceof antlr4.error.RecognitionException) {
                localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            } else {
                throw re;
            }
        } finally {
            this.exitRule();
        }
        return localctx;
    }



    importStmt() {
        let localctx = new ImportStmtContext(this, this._ctx, this.state);
        this.enterRule(localctx, 2, ProperTeeParser.RULE_importStmt);
        var _la = 0;
        try {
            this.enterOuterAlt(localctx, 1);
            this.state = 70;
            this.match(ProperTeeParser.K_IMPORT);
            this.state = 71;
            this.modulePath();
            this.state = 74;
            this._errHandler.sync(this);
            _la = this._input.LA(1);
            if(_la===1) {
                this.state = 72;
                this.match(ProperTeeParser.T__0);
                this.state = 73;
                localctx.version = this.match(ProperTeeParser.INTEGER);
            }

            this.state = 76;
            this.match(ProperTeeParser.K_AS);
            this.state = 77;
            localctx.alias = this.match(ProperTeeParser.ID);
        } catch (re) {
            if(re instanceof antlr4.error.RecognitionException) {
                localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            } else {
                throw re;
            }
        } finally {
            this.exitRule();
        }
        return localctx;
    }



    modulePath() {
        let localctx = new ModulePathContext(this, this._ctx, this.state);
        this.enterRule(localctx, 4, ProperTeeParser.RULE_modulePath);
        try {
            this.enterOuterAlt(localctx, 1);
            this.state = 79;
            this.match(ProperTeeParser.ID);
            this.state = 84;
            this._errHandler.sync(this);
            var _alt = this._interp.adaptivePredict(this._input,3,this._ctx)
            while(_alt!=2 && _alt!=antlr4.atn.ATN.INVALID_ALT_NUMBER) {
                if(_alt===1) {
                    this.state = 80;
                    this.match(ProperTeeParser.T__0);
                    this.state = 81;
                    this.match(ProperTeeParser.ID);
                }
                this.state = 86;
                this._errHandler.sync(this);
                _alt = this._interp.adaptivePredict(this._input,3,this._ctx);
            }

        } catch (re) {
            if(re instanceof antlr4.error.RecognitionException) {
                localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            } else {
                throw re;
            }
        } finally {
            this.exitRule();
        }
        return localctx;
    }



    statement() {
        let localctx = new StatementContext(this, this._ctx, this.state);
        this.enterRule(localctx, 6, ProperTeeParser.RULE_statement);
        var _la = 0;
        try {
            this.state = 103;
            this._errHandler.sync(this);
            var la_ = this._interp.adaptivePredict(this._input,6,this._ctx);
            switch(la_) {
            case 1:
                localctx = new AssignStmtContext(this, localctx);
                this.enterOuterAlt(localctx, 1);
                this.state = 87;
                this.assignment();
                this.state = 89;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                if(_la===52) {
                    this.state = 88;
                    this.otherwiseClause();
                }

                break;

            case 2:
                localctx = new IfStmtContext(this, localctx);
                this.enterOuterAlt(localctx, 2);
                this.state = 91;
                this.ifStatement();
                break;

            case 3:
                localctx = new IterStmtContext(this, localctx);
                this.enterOuterAlt(localctx, 3);
                this.state = 92;
                this.iterationStmt();
                break;

            case 4:
                localctx = new FuncDefStmtContext(this, localctx);
                this.enterOuterAlt(localctx, 4);
                this.state = 93;
                this.functionDef();
                break;

            case 5:
                localctx = new ParallelExecStmtContext(this, localctx);
                this.enterOuterAlt(localctx, 5);
                this.state = 94;
                this.parallelStmt();
                break;

            case 6:
                localctx = new SpawnExecStmtContext(this, localctx);
                this.enterOuterAlt(localctx, 6);
                this.state = 95;
                this.spawnStmt();
                break;

            case 7:
                localctx = new ErrorHandlerStmtContext(this, localctx);
                this.enterOuterAlt(localctx, 7);
                this.state = 96;
                this.errorHandler();
                break;

            case 8:
                localctx = new StopHandlerStmtContext(this, localctx);
                this.enterOuterAlt(localctx, 8);
                this.state = 97;
                this.stopHandler();
                break;

            case 9:
                localctx = new FlowStmtContext(this, localctx);
                this.enterOuterAlt(localctx, 9);
                this.state = 98;
                this.flowControl();
                break;

            case 10:
                localctx = new ExprStmtContext(this, localctx);
                this.enterOuterAlt(localctx, 10);
                this.state = 99;
                this.expression(0);
                this.state = 101;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                if(_la===52) {
                    this.state = 100;
                    this.otherwiseClause();
                }

                break;

            }
        } catch (re) {
            if(re instanceof antlr4.error.RecognitionException) {
                localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            } else {
                throw re;
            }
        } finally {
            this.exitRule();
        }
        return localctx;
    }



    errorHandler() {
        let localctx = new ErrorHandlerContext(this, this._ctx, this.state);
        this.enterRule(localctx, 8, ProperTeeParser.RULE_errorHandler);
        var _la = 0;
        try {
            this.enterOuterAlt(localctx, 1);
            this.state = 105;
            this.match(ProperTeeParser.K_ONERROR);
            this.state = 107;
            this._errHandler.sync(this);
            _la = this._input.LA(1);
            if(_la===54) {
                this.state = 106;
                localctx.name = this.match(ProperTeeParser.ID);
            }

            this.state = 109;
            this.match(ProperTeeParser.K_DO);
            this.state = 110;
            this.block();
            this.state = 111;
            this.match(ProperTeeParser.K_END);
        } catch (re) {
            if(re instanceof antlr4.error.RecognitionException) {
                localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            } else {
                throw re;
            }
        } finally {
            this.exitRule();
        }
        return localctx;
    }



    stopHandler() {
        let localctx = new StopHandlerContext(this, this._ctx, this.state);
        this.enterRule(localctx, 10, ProperTeeParser.RULE_stopHandler);
        var _la = 0;
        try {
            this.enterOuterAlt(localctx, 1);
            this.state = 113;
            this.match(ProperTeeParser.K_ONSTOP);
            this.state = 115;
            this._errHandler.sync(this);
            _la = this._input.LA(1);
            if(_la===54) {
                this.state = 114;
                localctx.name = this.match(ProperTeeParser.ID);
            }

            this.state = 117;
            this.match(ProperTeeParser.K_DO);
            this.state = 118;
            this.block();
            this.state = 119;
            this.match(ProperTeeParser.K_END);
        } catch (re) {
            if(re instanceof antlr4.error.RecognitionException) {
                localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            } else {
                throw re;
            }
        } finally {
            this.exitRule();
        }
        return localctx;
    }



    otherwiseClause() {
        let localctx = new OtherwiseClauseContext(this, this._ctx, this.state);
        this.enterRule(localctx, 12, ProperTeeParser.RULE_otherwiseClause);
        try {
            this.enterOuterAlt(localctx, 1);
            this.state = 121;
            this.match(ProperTeeParser.K_OTHERWISE);
            this.state = 122;
            this.fallback();
        } catch (re) {
            if(re instanceof antlr4.error.RecognitionException) {
                localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            } else {
                throw re;
            }
        } finally {
            this.exitRule();
        }
        return localctx;
    }



    fallback() {
        let localctx = new FallbackContext(this, this._ctx, this.state);
        this.enterRule(localctx, 14, ProperTeeParser.RULE_fallback);
        var _la = 0;
        try {
            this.state = 144;
            this._errHandler.sync(this);
            var la_ = this._interp.adaptivePredict(this._input,13,this._ctx);
            switch(la_) {
            case 1:
                localctx = new FallbackContinueContext(this, localctx);
                this.enterOuterAlt(localctx, 1);
                this.state = 124;
                this.match(ProperTeeParser.K_CONTINUE);
                break;

            case 2:
                localctx = new FallbackBreakContext(this, localctx);
                this.enterOuterAlt(localctx, 2);
                this.state = 125;
                this.match(ProperTeeParser.K_BREAK);
                break;

            case 3:
                localctx = new FallbackReturnContext(this, localctx);
                this.enterOuterAlt(localctx, 3);
                this.state = 126;
                this.match(ProperTeeParser.K_RETURN);
                this.state = 131;
                this._errHandler.sync(this);
                var la_ = this._interp.adaptivePredict(this._input,10,this._ctx);
                if(la_===1) {
                    this.state = 127;
                    this.expression(0);
                    this.state = 129;
                    this._errHandler.sync(this);
                    _la = this._input.LA(1);
                    if(_la===52) {
                        this.state = 128;
                        this.otherwiseClause();
                    }


                }
                break;

            case 4:
                localctx = new FallbackBlockContext(this, localctx);
                this.enterOuterAlt(localctx, 4);
                this.state = 134;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                if(_la===54) {
                    this.state = 133;
                    localctx.name = this.match(ProperTeeParser.ID);
                }

                this.state = 136;
                this.match(ProperTeeParser.K_DO);
                this.state = 137;
                this.block();
                this.state = 138;
                this.match(ProperTeeParser.K_END);
                break;

            case 5:
                localctx = new FallbackValueContext(this, localctx);
                this.enterOuterAlt(localctx, 5);
                this.state = 140;
                this.expression(0);
                this.state = 142;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                if(_la===52) {
                    this.state = 141;
                    this.otherwiseClause();
                }

                break;

            }
        } catch (re) {
            if(re instanceof antlr4.error.RecognitionException) {
                localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            } else {
                throw re;
            }
        } finally {
            this.exitRule();
        }
        return localctx;
    }



    assignment() {
        let localctx = new AssignmentContext(this, this._ctx, this.state);
        this.enterRule(localctx, 16, ProperTeeParser.RULE_assignment);
        try {
            this.enterOuterAlt(localctx, 1);
            this.state = 146;
            this.lvalue(0);
            this.state = 147;
            this.match(ProperTeeParser.T__1);
            this.state = 148;
            this.expression(0);
        } catch (re) {
            if(re instanceof antlr4.error.RecognitionException) {
                localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            } else {
                throw re;
            }
        } finally {
            this.exitRule();
        }
        return localctx;
    }


    lvalue(_p) {
        if(_p===undefined) {
            _p = 0;
        }
        const _parentctx = this._ctx;
        const _parentState = this.state;
        let localctx = new LvalueContext(this, this._ctx, _parentState);
        let _prevctx = localctx;
        const _startState = 18;
        this.enterRecursionRule(localctx, 18, ProperTeeParser.RULE_lvalue, _p);
        try {
            this.enterOuterAlt(localctx, 1);
            this.state = 154;
            this._errHandler.sync(this);
            switch(this._input.LA(1)) {
            case 54:
                localctx = new VarLValueContext(this, localctx);
                this._ctx = localctx;
                _prevctx = localctx;

                this.state = 151;
                this.match(ProperTeeParser.ID);
                break;
            case 53:
                localctx = new GlobalVarLValueContext(this, localctx);
                this._ctx = localctx;
                _prevctx = localctx;
                this.state = 152;
                this.match(ProperTeeParser.GLOBAL_PREFIX);
                this.state = 153;
                this.match(ProperTeeParser.ID);
                break;
            default:
                throw new antlr4.error.NoViableAltException(this);
            }
            this._ctx.stop = this._input.LT(-1);
            this.state = 161;
            this._errHandler.sync(this);
            var _alt = this._interp.adaptivePredict(this._input,15,this._ctx)
            while(_alt!=2 && _alt!=antlr4.atn.ATN.INVALID_ALT_NUMBER) {
                if(_alt===1) {
                    if(this._parseListeners!==null) {
                        this.triggerExitRuleEvent();
                    }
                    _prevctx = localctx;
                    localctx = new PropLValueContext(this, new LvalueContext(this, _parentctx, _parentState));
                    this.pushNewRecursionContext(localctx, _startState, ProperTeeParser.RULE_lvalue);
                    this.state = 156;
                    if (!( this.precpred(this._ctx, 1))) {
                        throw new antlr4.error.FailedPredicateException(this, "this.precpred(this._ctx, 1)");
                    }
                    this.state = 157;
                    this.match(ProperTeeParser.T__0);
                    this.state = 158;
                    this.access();
                }
                this.state = 163;
                this._errHandler.sync(this);
                _alt = this._interp.adaptivePredict(this._input,15,this._ctx);
            }

        } catch( error) {
            if(error instanceof antlr4.error.RecognitionException) {
                localctx.exception = error;
                this._errHandler.reportError(this, error);
                this._errHandler.recover(this, error);
            } else {
                throw error;
            }
        } finally {
            this.unrollRecursionContexts(_parentctx)
        }
        return localctx;
    }



    block() {
        let localctx = new BlockContext(this, this._ctx, this.state);
        this.enterRule(localctx, 20, ProperTeeParser.RULE_block);
        var _la = 0;
        try {
            this.enterOuterAlt(localctx, 1);
            this.state = 167;
            this._errHandler.sync(this);
            _la = this._input.LA(1);
            while((((_la) & ~0x1f) === 0 && ((1 << _la) & 553689224) !== 0) || ((((_la - 32)) & ~0x1f) === 0 && ((1 << (_la - 32)) & 32286527) !== 0)) {
                this.state = 164;
                this.statement();
                this.state = 169;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
            }
        } catch (re) {
            if(re instanceof antlr4.error.RecognitionException) {
                localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            } else {
                throw re;
            }
        } finally {
            this.exitRule();
        }
        return localctx;
    }



    ifStatement() {
        let localctx = new IfStatementContext(this, this._ctx, this.state);
        this.enterRule(localctx, 22, ProperTeeParser.RULE_ifStatement);
        var _la = 0;
        try {
            this.enterOuterAlt(localctx, 1);
            this.state = 170;
            this.match(ProperTeeParser.K_IF);
            this.state = 171;
            localctx.condition = this.expression(0);
            this.state = 172;
            this.match(ProperTeeParser.K_THEN);
            this.state = 173;
            localctx.thenBody = this.block();
            this.state = 181;
            this._errHandler.sync(this);
            _la = this._input.LA(1);
            while(_la===26) {
                this.state = 174;
                this.match(ProperTeeParser.K_ELSEIF);
                this.state = 175;
                localctx._expression = this.expression(0);
                localctx.elseifConds.push(localctx._expression);
                this.state = 176;
                this.match(ProperTeeParser.K_THEN);
                this.state = 177;
                localctx._block = this.block();
                localctx.elseifBodies.push(localctx._block);
                this.state = 183;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
            }
            this.state = 186;
            this._errHandler.sync(this);
            _la = this._input.LA(1);
            if(_la===27) {
                this.state = 184;
                this.match(ProperTeeParser.K_ELSE);
                this.state = 185;
                localctx.elseBody = this.block();
            }

            this.state = 188;
            this.match(ProperTeeParser.K_END);
        } catch (re) {
            if(re instanceof antlr4.error.RecognitionException) {
                localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            } else {
                throw re;
            }
        } finally {
            this.exitRule();
        }
        return localctx;
    }



    functionDef() {
        let localctx = new FunctionDefContext(this, this._ctx, this.state);
        this.enterRule(localctx, 24, ProperTeeParser.RULE_functionDef);
        var _la = 0;
        try {
            this.enterOuterAlt(localctx, 1);
            this.state = 190;
            this.match(ProperTeeParser.K_FUNCTION);
            this.state = 191;
            localctx.funcName = this.match(ProperTeeParser.ID);
            this.state = 192;
            this.match(ProperTeeParser.T__2);
            this.state = 194;
            this._errHandler.sync(this);
            _la = this._input.LA(1);
            if(_la===54) {
                this.state = 193;
                this.parameterList();
            }

            this.state = 196;
            this.match(ProperTeeParser.T__3);
            this.state = 197;
            this.match(ProperTeeParser.K_DO);
            this.state = 198;
            this.block();
            this.state = 199;
            this.match(ProperTeeParser.K_END);
        } catch (re) {
            if(re instanceof antlr4.error.RecognitionException) {
                localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            } else {
                throw re;
            }
        } finally {
            this.exitRule();
        }
        return localctx;
    }



    parameterList() {
        let localctx = new ParameterListContext(this, this._ctx, this.state);
        this.enterRule(localctx, 26, ProperTeeParser.RULE_parameterList);
        var _la = 0;
        try {
            this.enterOuterAlt(localctx, 1);
            this.state = 201;
            this.match(ProperTeeParser.ID);
            this.state = 206;
            this._errHandler.sync(this);
            _la = this._input.LA(1);
            while(_la===5) {
                this.state = 202;
                this.match(ProperTeeParser.T__4);
                this.state = 203;
                this.match(ProperTeeParser.ID);
                this.state = 208;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
            }
        } catch (re) {
            if(re instanceof antlr4.error.RecognitionException) {
                localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            } else {
                throw re;
            }
        } finally {
            this.exitRule();
        }
        return localctx;
    }



    parallelStmt() {
        let localctx = new ParallelStmtContext(this, this._ctx, this.state);
        this.enterRule(localctx, 28, ProperTeeParser.RULE_parallelStmt);
        var _la = 0;
        try {
            this.enterOuterAlt(localctx, 1);
            this.state = 209;
            this.match(ProperTeeParser.K_MULTI);
            this.state = 211;
            this._errHandler.sync(this);
            _la = this._input.LA(1);
            if(_la===54) {
                this.state = 210;
                localctx.resultVar = this.match(ProperTeeParser.ID);
            }

            this.state = 215;
            this._errHandler.sync(this);
            _la = this._input.LA(1);
            if(_la===44) {
                this.state = 213;
                this.match(ProperTeeParser.K_LIMIT);
                this.state = 214;
                localctx.limitExpr = this.expression(0);
            }

            this.state = 217;
            this.match(ProperTeeParser.K_DO);
            this.state = 218;
            this.block();
            this.state = 220;
            this._errHandler.sync(this);
            _la = this._input.LA(1);
            if(_la===46) {
                this.state = 219;
                this.monitorClause();
            }

            this.state = 222;
            this.match(ProperTeeParser.K_END);
        } catch (re) {
            if(re instanceof antlr4.error.RecognitionException) {
                localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            } else {
                throw re;
            }
        } finally {
            this.exitRule();
        }
        return localctx;
    }



    monitorClause() {
        let localctx = new MonitorClauseContext(this, this._ctx, this.state);
        this.enterRule(localctx, 30, ProperTeeParser.RULE_monitorClause);
        try {
            this.enterOuterAlt(localctx, 1);
            this.state = 224;
            this.match(ProperTeeParser.K_MONITOR);
            this.state = 225;
            this.match(ProperTeeParser.INTEGER);
            this.state = 226;
            this.block();
        } catch (re) {
            if(re instanceof antlr4.error.RecognitionException) {
                localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            } else {
                throw re;
            }
        } finally {
            this.exitRule();
        }
        return localctx;
    }



    spawnStmt() {
        let localctx = new SpawnStmtContext(this, this._ctx, this.state);
        this.enterRule(localctx, 32, ProperTeeParser.RULE_spawnStmt);
        var _la = 0;
        try {
            localctx = new SpawnKeyStmtContext(this, localctx);
            this.enterOuterAlt(localctx, 1);
            this.state = 228;
            this.match(ProperTeeParser.K_SPAWN);
            this.state = 230;
            this._errHandler.sync(this);
            _la = this._input.LA(1);
            if(_la===12 || ((((_la - 54)) & ~0x1f) === 0 && ((1 << (_la - 54)) & 7) !== 0)) {
                this.state = 229;
                this.access();
            }

            this.state = 232;
            this.match(ProperTeeParser.T__5);
            this.state = 233;
            this.functionCall();
        } catch (re) {
            if(re instanceof antlr4.error.RecognitionException) {
                localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            } else {
                throw re;
            }
        } finally {
            this.exitRule();
        }
        return localctx;
    }



    iterationStmt() {
        let localctx = new IterationStmtContext(this, this._ctx, this.state);
        this.enterRule(localctx, 34, ProperTeeParser.RULE_iterationStmt);
        var _la = 0;
        try {
            this.state = 268;
            this._errHandler.sync(this);
            var la_ = this._interp.adaptivePredict(this._input,28,this._ctx);
            switch(la_) {
            case 1:
                localctx = new ConditionLoopContext(this, localctx);
                this.enterOuterAlt(localctx, 1);
                this.state = 235;
                this.match(ProperTeeParser.K_LOOP);
                this.state = 236;
                this.expression(0);
                this.state = 238;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                if(_la===43) {
                    this.state = 237;
                    this.match(ProperTeeParser.K_INFINITE);
                }

                this.state = 240;
                this.match(ProperTeeParser.K_DO);
                this.state = 241;
                this.block();
                this.state = 242;
                this.match(ProperTeeParser.K_END);
                break;

            case 2:
                localctx = new ValueLoopContext(this, localctx);
                this.enterOuterAlt(localctx, 2);
                this.state = 244;
                this.match(ProperTeeParser.K_LOOP);
                this.state = 245;
                localctx.value = this.match(ProperTeeParser.ID);
                this.state = 246;
                this.match(ProperTeeParser.K_IN);
                this.state = 247;
                this.expression(0);
                this.state = 249;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                if(_la===43) {
                    this.state = 248;
                    this.match(ProperTeeParser.K_INFINITE);
                }

                this.state = 251;
                this.match(ProperTeeParser.K_DO);
                this.state = 252;
                this.block();
                this.state = 253;
                this.match(ProperTeeParser.K_END);
                break;

            case 3:
                localctx = new KeyValueLoopContext(this, localctx);
                this.enterOuterAlt(localctx, 3);
                this.state = 255;
                this.match(ProperTeeParser.K_LOOP);
                this.state = 256;
                localctx.key = this.match(ProperTeeParser.ID);
                this.state = 257;
                this.match(ProperTeeParser.T__4);
                this.state = 258;
                localctx.value = this.match(ProperTeeParser.ID);
                this.state = 259;
                this.match(ProperTeeParser.K_IN);
                this.state = 260;
                this.expression(0);
                this.state = 262;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                if(_la===43) {
                    this.state = 261;
                    this.match(ProperTeeParser.K_INFINITE);
                }

                this.state = 264;
                this.match(ProperTeeParser.K_DO);
                this.state = 265;
                this.block();
                this.state = 266;
                this.match(ProperTeeParser.K_END);
                break;

            }
        } catch (re) {
            if(re instanceof antlr4.error.RecognitionException) {
                localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            } else {
                throw re;
            }
        } finally {
            this.exitRule();
        }
        return localctx;
    }



    flowControl() {
        let localctx = new FlowControlContext(this, this._ctx, this.state);
        this.enterRule(localctx, 36, ProperTeeParser.RULE_flowControl);
        var _la = 0;
        try {
            this.state = 280;
            this._errHandler.sync(this);
            switch(this._input.LA(1)) {
            case 32:
                localctx = new BreakStmtContext(this, localctx);
                this.enterOuterAlt(localctx, 1);
                this.state = 270;
                this.match(ProperTeeParser.K_BREAK);
                break;
            case 33:
                localctx = new ContinueStmtContext(this, localctx);
                this.enterOuterAlt(localctx, 2);
                this.state = 271;
                this.match(ProperTeeParser.K_CONTINUE);
                break;
            case 36:
                localctx = new ReturnStmtContext(this, localctx);
                this.enterOuterAlt(localctx, 3);
                this.state = 272;
                this.match(ProperTeeParser.K_RETURN);
                this.state = 277;
                this._errHandler.sync(this);
                var la_ = this._interp.adaptivePredict(this._input,30,this._ctx);
                if(la_===1) {
                    this.state = 273;
                    this.expression(0);
                    this.state = 275;
                    this._errHandler.sync(this);
                    _la = this._input.LA(1);
                    if(_la===52) {
                        this.state = 274;
                        this.otherwiseClause();
                    }


                }
                break;
            case 47:
                localctx = new DebugStmtContext(this, localctx);
                this.enterOuterAlt(localctx, 4);
                this.state = 279;
                this.match(ProperTeeParser.K_DEBUG);
                break;
            default:
                throw new antlr4.error.NoViableAltException(this);
            }
        } catch (re) {
            if(re instanceof antlr4.error.RecognitionException) {
                localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            } else {
                throw re;
            }
        } finally {
            this.exitRule();
        }
        return localctx;
    }


    expression(_p) {
        if(_p===undefined) {
            _p = 0;
        }
        const _parentctx = this._ctx;
        const _parentState = this.state;
        let localctx = new ExpressionContext(this, this._ctx, _parentState);
        let _prevctx = localctx;
        const _startState = 38;
        this.enterRecursionRule(localctx, 38, ProperTeeParser.RULE_expression, _p);
        var _la = 0;
        try {
            this.enterOuterAlt(localctx, 1);
            this.state = 288;
            this._errHandler.sync(this);
            switch(this._input.LA(1)) {
            case 3:
            case 13:
            case 15:
            case 40:
            case 41:
            case 42:
            case 53:
            case 54:
            case 55:
            case 56:
                localctx = new AtomExprContext(this, localctx);
                this._ctx = localctx;
                _prevctx = localctx;

                this.state = 283;
                this.atom();
                break;
            case 7:
                localctx = new UnaryMinusExprContext(this, localctx);
                this._ctx = localctx;
                _prevctx = localctx;
                this.state = 284;
                this.match(ProperTeeParser.T__6);
                this.state = 285;
                this.expression(7);
                break;
            case 37:
                localctx = new NotExprContext(this, localctx);
                this._ctx = localctx;
                _prevctx = localctx;
                this.state = 286;
                this.match(ProperTeeParser.K_NOT);
                this.state = 287;
                this.expression(6);
                break;
            default:
                throw new antlr4.error.NoViableAltException(this);
            }
            this._ctx.stop = this._input.LT(-1);
            this.state = 311;
            this._errHandler.sync(this);
            var _alt = this._interp.adaptivePredict(this._input,34,this._ctx)
            while(_alt!=2 && _alt!=antlr4.atn.ATN.INVALID_ALT_NUMBER) {
                if(_alt===1) {
                    if(this._parseListeners!==null) {
                        this.triggerExitRuleEvent();
                    }
                    _prevctx = localctx;
                    this.state = 309;
                    this._errHandler.sync(this);
                    var la_ = this._interp.adaptivePredict(this._input,33,this._ctx);
                    switch(la_) {
                    case 1:
                        localctx = new MultiplicativeExprContext(this, new ExpressionContext(this, _parentctx, _parentState));
                        this.pushNewRecursionContext(localctx, _startState, ProperTeeParser.RULE_expression);
                        this.state = 290;
                        if (!( this.precpred(this._ctx, 5))) {
                            throw new antlr4.error.FailedPredicateException(this, "this.precpred(this._ctx, 5)");
                        }
                        this.state = 291;
                        _la = this._input.LA(1);
                        if(!((((_la) & ~0x1f) === 0 && ((1 << _la) & 1792) !== 0))) {
                        this._errHandler.recoverInline(this);
                        }
                        else {
                            this._errHandler.reportMatch(this);
                            this.consume();
                        }
                        this.state = 292;
                        this.expression(6);
                        break;

                    case 2:
                        localctx = new AdditiveExprContext(this, new ExpressionContext(this, _parentctx, _parentState));
                        this.pushNewRecursionContext(localctx, _startState, ProperTeeParser.RULE_expression);
                        this.state = 293;
                        if (!( this.precpred(this._ctx, 4))) {
                            throw new antlr4.error.FailedPredicateException(this, "this.precpred(this._ctx, 4)");
                        }
                        this.state = 294;
                        _la = this._input.LA(1);
                        if(!(_la===7 || _la===11)) {
                        this._errHandler.recoverInline(this);
                        }
                        else {
                            this._errHandler.reportMatch(this);
                            this.consume();
                        }
                        this.state = 295;
                        this.expression(5);
                        break;

                    case 3:
                        localctx = new ComparisonExprContext(this, new ExpressionContext(this, _parentctx, _parentState));
                        this.pushNewRecursionContext(localctx, _startState, ProperTeeParser.RULE_expression);
                        this.state = 296;
                        if (!( this.precpred(this._ctx, 3))) {
                            throw new antlr4.error.FailedPredicateException(this, "this.precpred(this._ctx, 3)");
                        }
                        this.state = 297;
                        localctx.op = this.comparisonOp();
                        this.state = 298;
                        this.expression(4);
                        break;

                    case 4:
                        localctx = new AndExprContext(this, new ExpressionContext(this, _parentctx, _parentState));
                        this.pushNewRecursionContext(localctx, _startState, ProperTeeParser.RULE_expression);
                        this.state = 300;
                        if (!( this.precpred(this._ctx, 2))) {
                            throw new antlr4.error.FailedPredicateException(this, "this.precpred(this._ctx, 2)");
                        }
                        this.state = 301;
                        this.match(ProperTeeParser.K_AND);
                        this.state = 302;
                        this.expression(3);
                        break;

                    case 5:
                        localctx = new OrExprContext(this, new ExpressionContext(this, _parentctx, _parentState));
                        this.pushNewRecursionContext(localctx, _startState, ProperTeeParser.RULE_expression);
                        this.state = 303;
                        if (!( this.precpred(this._ctx, 1))) {
                            throw new antlr4.error.FailedPredicateException(this, "this.precpred(this._ctx, 1)");
                        }
                        this.state = 304;
                        this.match(ProperTeeParser.K_OR);
                        this.state = 305;
                        this.expression(2);
                        break;

                    case 6:
                        localctx = new MemberAccessExprContext(this, new ExpressionContext(this, _parentctx, _parentState));
                        this.pushNewRecursionContext(localctx, _startState, ProperTeeParser.RULE_expression);
                        this.state = 306;
                        if (!( this.precpred(this._ctx, 8))) {
                            throw new antlr4.error.FailedPredicateException(this, "this.precpred(this._ctx, 8)");
                        }
                        this.state = 307;
                        this.match(ProperTeeParser.T__0);
                        this.state = 308;
                        this.access();
                        break;

                    }
                }
                this.state = 313;
                this._errHandler.sync(this);
                _alt = this._interp.adaptivePredict(this._input,34,this._ctx);
            }

        } catch( error) {
            if(error instanceof antlr4.error.RecognitionException) {
                localctx.exception = error;
                this._errHandler.reportError(this, error);
                this._errHandler.recover(this, error);
            } else {
                throw error;
            }
        } finally {
            this.unrollRecursionContexts(_parentctx)
        }
        return localctx;
    }



    access() {
        let localctx = new AccessContext(this, this._ctx, this.state);
        this.enterRule(localctx, 40, ProperTeeParser.RULE_access);
        var _la = 0;
        try {
            this.state = 327;
            this._errHandler.sync(this);
            var la_ = this._interp.adaptivePredict(this._input,36,this._ctx);
            switch(la_) {
            case 1:
                localctx = new StaticAccessContext(this, localctx);
                this.enterOuterAlt(localctx, 1);
                this.state = 314;
                this.match(ProperTeeParser.ID);
                break;

            case 2:
                localctx = new ArrayAccessContext(this, localctx);
                this.enterOuterAlt(localctx, 2);
                this.state = 315;
                this.match(ProperTeeParser.INTEGER);
                break;

            case 3:
                localctx = new StringKeyAccessContext(this, localctx);
                this.enterOuterAlt(localctx, 3);
                this.state = 316;
                this.match(ProperTeeParser.STRING);
                break;

            case 4:
                localctx = new VarEvalAccessContext(this, localctx);
                this.enterOuterAlt(localctx, 4);
                this.state = 317;
                this.match(ProperTeeParser.T__11);
                this.state = 319;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                if(_la===53) {
                    this.state = 318;
                    this.match(ProperTeeParser.GLOBAL_PREFIX);
                }

                this.state = 321;
                this.match(ProperTeeParser.ID);
                break;

            case 5:
                localctx = new EvalAccessContext(this, localctx);
                this.enterOuterAlt(localctx, 5);
                this.state = 322;
                this.match(ProperTeeParser.T__11);
                this.state = 323;
                this.match(ProperTeeParser.T__2);
                this.state = 324;
                this.expression(0);
                this.state = 325;
                this.match(ProperTeeParser.T__3);
                break;

            }
        } catch (re) {
            if(re instanceof antlr4.error.RecognitionException) {
                localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            } else {
                throw re;
            }
        } finally {
            this.exitRule();
        }
        return localctx;
    }



    atom() {
        let localctx = new AtomContext(this, this._ctx, this.state);
        this.enterRule(localctx, 42, ProperTeeParser.RULE_atom);
        var _la = 0;
        try {
            this.state = 346;
            this._errHandler.sync(this);
            var la_ = this._interp.adaptivePredict(this._input,37,this._ctx);
            switch(la_) {
            case 1:
                localctx = new FuncAtomContext(this, localctx);
                this.enterOuterAlt(localctx, 1);
                this.state = 329;
                this.functionCall();
                break;

            case 2:
                localctx = new GlobalVarReferenceContext(this, localctx);
                this.enterOuterAlt(localctx, 2);
                this.state = 330;
                this.match(ProperTeeParser.GLOBAL_PREFIX);
                this.state = 331;
                this.match(ProperTeeParser.ID);
                break;

            case 3:
                localctx = new VarReferenceContext(this, localctx);
                this.enterOuterAlt(localctx, 3);
                this.state = 332;
                this.match(ProperTeeParser.ID);
                break;

            case 4:
                localctx = new DecimalAtomContext(this, localctx);
                this.enterOuterAlt(localctx, 4);
                this.state = 333;
                this.match(ProperTeeParser.INTEGER);
                this.state = 334;
                this.match(ProperTeeParser.T__0);
                this.state = 335;
                this.match(ProperTeeParser.INTEGER);
                break;

            case 5:
                localctx = new IntegerAtomContext(this, localctx);
                this.enterOuterAlt(localctx, 5);
                this.state = 336;
                this.match(ProperTeeParser.INTEGER);
                break;

            case 6:
                localctx = new StringAtomContext(this, localctx);
                this.enterOuterAlt(localctx, 6);
                this.state = 337;
                this.match(ProperTeeParser.STRING);
                break;

            case 7:
                localctx = new BooleanAtomContext(this, localctx);
                this.enterOuterAlt(localctx, 7);
                this.state = 338;
                _la = this._input.LA(1);
                if(!(_la===40 || _la===41)) {
                this._errHandler.recoverInline(this);
                }
                else {
                    this._errHandler.reportMatch(this);
                    this.consume();
                }
                break;

            case 8:
                localctx = new NullAtomContext(this, localctx);
                this.enterOuterAlt(localctx, 8);
                this.state = 339;
                this.match(ProperTeeParser.K_NULL);
                break;

            case 9:
                localctx = new ObjectAtomContext(this, localctx);
                this.enterOuterAlt(localctx, 9);
                this.state = 340;
                this.objectLiteral();
                break;

            case 10:
                localctx = new ArrayAtomContext(this, localctx);
                this.enterOuterAlt(localctx, 10);
                this.state = 341;
                this.arrayLiteral();
                break;

            case 11:
                localctx = new ParenAtomContext(this, localctx);
                this.enterOuterAlt(localctx, 11);
                this.state = 342;
                this.match(ProperTeeParser.T__2);
                this.state = 343;
                this.expression(0);
                this.state = 344;
                this.match(ProperTeeParser.T__3);
                break;

            }
        } catch (re) {
            if(re instanceof antlr4.error.RecognitionException) {
                localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            } else {
                throw re;
            }
        } finally {
            this.exitRule();
        }
        return localctx;
    }



    functionCall() {
        let localctx = new FunctionCallContext(this, this._ctx, this.state);
        this.enterRule(localctx, 44, ProperTeeParser.RULE_functionCall);
        var _la = 0;
        try {
            this.enterOuterAlt(localctx, 1);
            this.state = 350;
            this._errHandler.sync(this);
            var la_ = this._interp.adaptivePredict(this._input,38,this._ctx);
            if(la_===1) {
                this.state = 348;
                localctx.moduleAlias = this.match(ProperTeeParser.ID);
                this.state = 349;
                this.match(ProperTeeParser.GLOBAL_PREFIX);

            }
            this.state = 352;
            localctx.funcName = this.match(ProperTeeParser.ID);
            this.state = 353;
            this.match(ProperTeeParser.T__2);
            this.state = 362;
            this._errHandler.sync(this);
            _la = this._input.LA(1);
            if((((_la) & ~0x1f) === 0 && ((1 << _la) & 41096) !== 0) || ((((_la - 37)) & ~0x1f) === 0 && ((1 << (_la - 37)) & 983097) !== 0)) {
                this.state = 354;
                this.expression(0);
                this.state = 359;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                while(_la===5) {
                    this.state = 355;
                    this.match(ProperTeeParser.T__4);
                    this.state = 356;
                    this.expression(0);
                    this.state = 361;
                    this._errHandler.sync(this);
                    _la = this._input.LA(1);
                }
            }

            this.state = 364;
            this.match(ProperTeeParser.T__3);
        } catch (re) {
            if(re instanceof antlr4.error.RecognitionException) {
                localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            } else {
                throw re;
            }
        } finally {
            this.exitRule();
        }
        return localctx;
    }



    objectLiteral() {
        let localctx = new ObjectLiteralContext(this, this._ctx, this.state);
        this.enterRule(localctx, 46, ProperTeeParser.RULE_objectLiteral);
        var _la = 0;
        try {
            this.enterOuterAlt(localctx, 1);
            this.state = 366;
            this.match(ProperTeeParser.T__12);
            this.state = 375;
            this._errHandler.sync(this);
            _la = this._input.LA(1);
            if(_la===55 || _la===56) {
                this.state = 367;
                this.objectEntry();
                this.state = 372;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                while(_la===5) {
                    this.state = 368;
                    this.match(ProperTeeParser.T__4);
                    this.state = 369;
                    this.objectEntry();
                    this.state = 374;
                    this._errHandler.sync(this);
                    _la = this._input.LA(1);
                }
            }

            this.state = 377;
            this.match(ProperTeeParser.T__13);
        } catch (re) {
            if(re instanceof antlr4.error.RecognitionException) {
                localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            } else {
                throw re;
            }
        } finally {
            this.exitRule();
        }
        return localctx;
    }



    objectEntry() {
        let localctx = new ObjectEntryContext(this, this._ctx, this.state);
        this.enterRule(localctx, 48, ProperTeeParser.RULE_objectEntry);
        try {
            this.enterOuterAlt(localctx, 1);
            this.state = 379;
            this.objectKey();
            this.state = 380;
            this.match(ProperTeeParser.T__5);
            this.state = 381;
            this.expression(0);
        } catch (re) {
            if(re instanceof antlr4.error.RecognitionException) {
                localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            } else {
                throw re;
            }
        } finally {
            this.exitRule();
        }
        return localctx;
    }



    objectKey() {
        let localctx = new ObjectKeyContext(this, this._ctx, this.state);
        this.enterRule(localctx, 50, ProperTeeParser.RULE_objectKey);
        var _la = 0;
        try {
            this.enterOuterAlt(localctx, 1);
            this.state = 383;
            _la = this._input.LA(1);
            if(!(_la===55 || _la===56)) {
            this._errHandler.recoverInline(this);
            }
            else {
                this._errHandler.reportMatch(this);
                this.consume();
            }
        } catch (re) {
            if(re instanceof antlr4.error.RecognitionException) {
                localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            } else {
                throw re;
            }
        } finally {
            this.exitRule();
        }
        return localctx;
    }



    arrayLiteral() {
        let localctx = new ArrayLiteralContext(this, this._ctx, this.state);
        this.enterRule(localctx, 52, ProperTeeParser.RULE_arrayLiteral);
        var _la = 0;
        try {
            this.state = 407;
            this._errHandler.sync(this);
            var la_ = this._interp.adaptivePredict(this._input,46,this._ctx);
            switch(la_) {
            case 1:
                localctx = new RangeArrayContext(this, localctx);
                this.enterOuterAlt(localctx, 1);
                this.state = 385;
                this.match(ProperTeeParser.T__14);
                this.state = 386;
                localctx.rangeStart = this.expression(0);
                this.state = 387;
                this.match(ProperTeeParser.T__15);
                this.state = 388;
                localctx.rangeEnd = this.expression(0);
                this.state = 391;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                if(_la===5) {
                    this.state = 389;
                    this.match(ProperTeeParser.T__4);
                    this.state = 390;
                    localctx.rangeStep = this.expression(0);
                }

                this.state = 393;
                this.match(ProperTeeParser.T__16);
                break;

            case 2:
                localctx = new ListArrayContext(this, localctx);
                this.enterOuterAlt(localctx, 2);
                this.state = 395;
                this.match(ProperTeeParser.T__14);
                this.state = 404;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                if((((_la) & ~0x1f) === 0 && ((1 << _la) & 41096) !== 0) || ((((_la - 37)) & ~0x1f) === 0 && ((1 << (_la - 37)) & 983097) !== 0)) {
                    this.state = 396;
                    this.expression(0);
                    this.state = 401;
                    this._errHandler.sync(this);
                    _la = this._input.LA(1);
                    while(_la===5) {
                        this.state = 397;
                        this.match(ProperTeeParser.T__4);
                        this.state = 398;
                        this.expression(0);
                        this.state = 403;
                        this._errHandler.sync(this);
                        _la = this._input.LA(1);
                    }
                }

                this.state = 406;
                this.match(ProperTeeParser.T__16);
                break;

            }
        } catch (re) {
            if(re instanceof antlr4.error.RecognitionException) {
                localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            } else {
                throw re;
            }
        } finally {
            this.exitRule();
        }
        return localctx;
    }



    comparisonOp() {
        let localctx = new ComparisonOpContext(this, this._ctx, this.state);
        this.enterRule(localctx, 54, ProperTeeParser.RULE_comparisonOp);
        var _la = 0;
        try {
            this.enterOuterAlt(localctx, 1);
            this.state = 409;
            _la = this._input.LA(1);
            if(!((((_la) & ~0x1f) === 0 && ((1 << _la) & 16515072) !== 0))) {
            this._errHandler.recoverInline(this);
            }
            else {
                this._errHandler.reportMatch(this);
                this.consume();
            }
        } catch (re) {
            if(re instanceof antlr4.error.RecognitionException) {
                localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            } else {
                throw re;
            }
        } finally {
            this.exitRule();
        }
        return localctx;
    }


}

ProperTeeParser.EOF = antlr4.Token.EOF;
ProperTeeParser.T__0 = 1;
ProperTeeParser.T__1 = 2;
ProperTeeParser.T__2 = 3;
ProperTeeParser.T__3 = 4;
ProperTeeParser.T__4 = 5;
ProperTeeParser.T__5 = 6;
ProperTeeParser.T__6 = 7;
ProperTeeParser.T__7 = 8;
ProperTeeParser.T__8 = 9;
ProperTeeParser.T__9 = 10;
ProperTeeParser.T__10 = 11;
ProperTeeParser.T__11 = 12;
ProperTeeParser.T__12 = 13;
ProperTeeParser.T__13 = 14;
ProperTeeParser.T__14 = 15;
ProperTeeParser.T__15 = 16;
ProperTeeParser.T__16 = 17;
ProperTeeParser.T__17 = 18;
ProperTeeParser.T__18 = 19;
ProperTeeParser.T__19 = 20;
ProperTeeParser.T__20 = 21;
ProperTeeParser.T__21 = 22;
ProperTeeParser.T__22 = 23;
ProperTeeParser.K_IF = 24;
ProperTeeParser.K_THEN = 25;
ProperTeeParser.K_ELSEIF = 26;
ProperTeeParser.K_ELSE = 27;
ProperTeeParser.K_END = 28;
ProperTeeParser.K_LOOP = 29;
ProperTeeParser.K_IN = 30;
ProperTeeParser.K_DO = 31;
ProperTeeParser.K_BREAK = 32;
ProperTeeParser.K_CONTINUE = 33;
ProperTeeParser.K_FUNCTION = 34;
ProperTeeParser.K_SPAWN = 35;
ProperTeeParser.K_RETURN = 36;
ProperTeeParser.K_NOT = 37;
ProperTeeParser.K_AND = 38;
ProperTeeParser.K_OR = 39;
ProperTeeParser.K_TRUE = 40;
ProperTeeParser.K_FALSE = 41;
ProperTeeParser.K_NULL = 42;
ProperTeeParser.K_INFINITE = 43;
ProperTeeParser.K_LIMIT = 44;
ProperTeeParser.K_MULTI = 45;
ProperTeeParser.K_MONITOR = 46;
ProperTeeParser.K_DEBUG = 47;
ProperTeeParser.K_IMPORT = 48;
ProperTeeParser.K_AS = 49;
ProperTeeParser.K_ONERROR = 50;
ProperTeeParser.K_ONSTOP = 51;
ProperTeeParser.K_OTHERWISE = 52;
ProperTeeParser.GLOBAL_PREFIX = 53;
ProperTeeParser.ID = 54;
ProperTeeParser.INTEGER = 55;
ProperTeeParser.STRING = 56;
ProperTeeParser.COMMENT = 57;
ProperTeeParser.BLOCK_COMMENT = 58;
ProperTeeParser.WS = 59;

ProperTeeParser.RULE_root = 0;
ProperTeeParser.RULE_importStmt = 1;
ProperTeeParser.RULE_modulePath = 2;
ProperTeeParser.RULE_statement = 3;
ProperTeeParser.RULE_errorHandler = 4;
ProperTeeParser.RULE_stopHandler = 5;
ProperTeeParser.RULE_otherwiseClause = 6;
ProperTeeParser.RULE_fallback = 7;
ProperTeeParser.RULE_assignment = 8;
ProperTeeParser.RULE_lvalue = 9;
ProperTeeParser.RULE_block = 10;
ProperTeeParser.RULE_ifStatement = 11;
ProperTeeParser.RULE_functionDef = 12;
ProperTeeParser.RULE_parameterList = 13;
ProperTeeParser.RULE_parallelStmt = 14;
ProperTeeParser.RULE_monitorClause = 15;
ProperTeeParser.RULE_spawnStmt = 16;
ProperTeeParser.RULE_iterationStmt = 17;
ProperTeeParser.RULE_flowControl = 18;
ProperTeeParser.RULE_expression = 19;
ProperTeeParser.RULE_access = 20;
ProperTeeParser.RULE_atom = 21;
ProperTeeParser.RULE_functionCall = 22;
ProperTeeParser.RULE_objectLiteral = 23;
ProperTeeParser.RULE_objectEntry = 24;
ProperTeeParser.RULE_objectKey = 25;
ProperTeeParser.RULE_arrayLiteral = 26;
ProperTeeParser.RULE_comparisonOp = 27;

class RootContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = ProperTeeParser.RULE_root;
    }

    EOF() {
        return this.getToken(ProperTeeParser.EOF, 0);
    };

    importStmt = function(i) {
        if(i===undefined) {
            i = null;
        }
        if(i===null) {
            return this.getTypedRuleContexts(ImportStmtContext);
        } else {
            return this.getTypedRuleContext(ImportStmtContext,i);
        }
    };

    statement = function(i) {
        if(i===undefined) {
            i = null;
        }
        if(i===null) {
            return this.getTypedRuleContexts(StatementContext);
        } else {
            return this.getTypedRuleContext(StatementContext,i);
        }
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitRoot(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}



class ImportStmtContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = ProperTeeParser.RULE_importStmt;
        this.version = null;
        this.alias = null;
    }

    K_IMPORT() {
        return this.getToken(ProperTeeParser.K_IMPORT, 0);
    };

    modulePath() {
        return this.getTypedRuleContext(ModulePathContext,0);
    };

    K_AS() {
        return this.getToken(ProperTeeParser.K_AS, 0);
    };

    ID() {
        return this.getToken(ProperTeeParser.ID, 0);
    };

    INTEGER() {
        return this.getToken(ProperTeeParser.INTEGER, 0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitImportStmt(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}



class ModulePathContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = ProperTeeParser.RULE_modulePath;
    }

    ID = function(i) {
        if(i===undefined) {
            i = null;
        }
        if(i===null) {
            return this.getTokens(ProperTeeParser.ID);
        } else {
            return this.getToken(ProperTeeParser.ID, i);
        }
    };


    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitModulePath(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}



class StatementContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = ProperTeeParser.RULE_statement;
    }



        copyFrom(ctx) {
            super.copyFrom(ctx);
        }

}


class FuncDefStmtContext extends StatementContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    functionDef() {
        return this.getTypedRuleContext(FunctionDefContext,0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitFuncDefStmt(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.FuncDefStmtContext = FuncDefStmtContext;

class IfStmtContext extends StatementContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    ifStatement() {
        return this.getTypedRuleContext(IfStatementContext,0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitIfStmt(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.IfStmtContext = IfStmtContext;

class SpawnExecStmtContext extends StatementContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    spawnStmt() {
        return this.getTypedRuleContext(SpawnStmtContext,0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitSpawnExecStmt(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.SpawnExecStmtContext = SpawnExecStmtContext;

class ExprStmtContext extends StatementContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    expression() {
        return this.getTypedRuleContext(ExpressionContext,0);
    };

    otherwiseClause() {
        return this.getTypedRuleContext(OtherwiseClauseContext,0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitExprStmt(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.ExprStmtContext = ExprStmtContext;

class IterStmtContext extends StatementContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    iterationStmt() {
        return this.getTypedRuleContext(IterationStmtContext,0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitIterStmt(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.IterStmtContext = IterStmtContext;

class AssignStmtContext extends StatementContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    assignment() {
        return this.getTypedRuleContext(AssignmentContext,0);
    };

    otherwiseClause() {
        return this.getTypedRuleContext(OtherwiseClauseContext,0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitAssignStmt(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.AssignStmtContext = AssignStmtContext;

class StopHandlerStmtContext extends StatementContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    stopHandler() {
        return this.getTypedRuleContext(StopHandlerContext,0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitStopHandlerStmt(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.StopHandlerStmtContext = StopHandlerStmtContext;

class FlowStmtContext extends StatementContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    flowControl() {
        return this.getTypedRuleContext(FlowControlContext,0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitFlowStmt(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.FlowStmtContext = FlowStmtContext;

class ParallelExecStmtContext extends StatementContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    parallelStmt() {
        return this.getTypedRuleContext(ParallelStmtContext,0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitParallelExecStmt(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.ParallelExecStmtContext = ParallelExecStmtContext;

class ErrorHandlerStmtContext extends StatementContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    errorHandler() {
        return this.getTypedRuleContext(ErrorHandlerContext,0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitErrorHandlerStmt(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.ErrorHandlerStmtContext = ErrorHandlerStmtContext;

class ErrorHandlerContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = ProperTeeParser.RULE_errorHandler;
        this.name = null;
    }

    K_ONERROR() {
        return this.getToken(ProperTeeParser.K_ONERROR, 0);
    };

    K_DO() {
        return this.getToken(ProperTeeParser.K_DO, 0);
    };

    block() {
        return this.getTypedRuleContext(BlockContext,0);
    };

    K_END() {
        return this.getToken(ProperTeeParser.K_END, 0);
    };

    ID() {
        return this.getToken(ProperTeeParser.ID, 0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitErrorHandler(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}



class StopHandlerContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = ProperTeeParser.RULE_stopHandler;
        this.name = null;
    }

    K_ONSTOP() {
        return this.getToken(ProperTeeParser.K_ONSTOP, 0);
    };

    K_DO() {
        return this.getToken(ProperTeeParser.K_DO, 0);
    };

    block() {
        return this.getTypedRuleContext(BlockContext,0);
    };

    K_END() {
        return this.getToken(ProperTeeParser.K_END, 0);
    };

    ID() {
        return this.getToken(ProperTeeParser.ID, 0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitStopHandler(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}



class OtherwiseClauseContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = ProperTeeParser.RULE_otherwiseClause;
    }

    K_OTHERWISE() {
        return this.getToken(ProperTeeParser.K_OTHERWISE, 0);
    };

    fallback() {
        return this.getTypedRuleContext(FallbackContext,0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitOtherwiseClause(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}



class FallbackContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = ProperTeeParser.RULE_fallback;
    }



        copyFrom(ctx) {
            super.copyFrom(ctx);
        }

}


class FallbackReturnContext extends FallbackContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    K_RETURN() {
        return this.getToken(ProperTeeParser.K_RETURN, 0);
    };

    expression() {
        return this.getTypedRuleContext(ExpressionContext,0);
    };

    otherwiseClause() {
        return this.getTypedRuleContext(OtherwiseClauseContext,0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitFallbackReturn(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.FallbackReturnContext = FallbackReturnContext;

class FallbackValueContext extends FallbackContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    expression() {
        return this.getTypedRuleContext(ExpressionContext,0);
    };

    otherwiseClause() {
        return this.getTypedRuleContext(OtherwiseClauseContext,0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitFallbackValue(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.FallbackValueContext = FallbackValueContext;

class FallbackBreakContext extends FallbackContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    K_BREAK() {
        return this.getToken(ProperTeeParser.K_BREAK, 0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitFallbackBreak(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.FallbackBreakContext = FallbackBreakContext;

class FallbackBlockContext extends FallbackContext {

    constructor(parser, ctx) {
        super(parser);
        this.name = null;;
        super.copyFrom(ctx);
    }

    K_DO() {
        return this.getToken(ProperTeeParser.K_DO, 0);
    };

    block() {
        return this.getTypedRuleContext(BlockContext,0);
    };

    K_END() {
        return this.getToken(ProperTeeParser.K_END, 0);
    };

    ID() {
        return this.getToken(ProperTeeParser.ID, 0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitFallbackBlock(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.FallbackBlockContext = FallbackBlockContext;

class FallbackContinueContext extends FallbackContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    K_CONTINUE() {
        return this.getToken(ProperTeeParser.K_CONTINUE, 0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitFallbackContinue(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.FallbackContinueContext = FallbackContinueContext;

class AssignmentContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = ProperTeeParser.RULE_assignment;
    }

    lvalue() {
        return this.getTypedRuleContext(LvalueContext,0);
    };

    expression() {
        return this.getTypedRuleContext(ExpressionContext,0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitAssignment(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}



class LvalueContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = ProperTeeParser.RULE_lvalue;
    }



        copyFrom(ctx) {
            super.copyFrom(ctx);
        }

}


class VarLValueContext extends LvalueContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    ID() {
        return this.getToken(ProperTeeParser.ID, 0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitVarLValue(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.VarLValueContext = VarLValueContext;

class GlobalVarLValueContext extends LvalueContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    GLOBAL_PREFIX() {
        return this.getToken(ProperTeeParser.GLOBAL_PREFIX, 0);
    };

    ID() {
        return this.getToken(ProperTeeParser.ID, 0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitGlobalVarLValue(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.GlobalVarLValueContext = GlobalVarLValueContext;

class PropLValueContext extends LvalueContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    lvalue() {
        return this.getTypedRuleContext(LvalueContext,0);
    };

    access() {
        return this.getTypedRuleContext(AccessContext,0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitPropLValue(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.PropLValueContext = PropLValueContext;

class BlockContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = ProperTeeParser.RULE_block;
    }

    statement = function(i) {
        if(i===undefined) {
            i = null;
        }
        if(i===null) {
            return this.getTypedRuleContexts(StatementContext);
        } else {
            return this.getTypedRuleContext(StatementContext,i);
        }
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitBlock(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}



class IfStatementContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = ProperTeeParser.RULE_ifStatement;
        this.condition = null;
        this.thenBody = null;
        this._expression = null;
        this.elseifConds = [];
        this._block = null;
        this.elseifBodies = [];
        this.elseBody = null;
    }

    K_IF() {
        return this.getToken(ProperTeeParser.K_IF, 0);
    };

    K_THEN = function(i) {
        if(i===undefined) {
            i = null;
        }
        if(i===null) {
            return this.getTokens(ProperTeeParser.K_THEN);
        } else {
            return this.getToken(ProperTeeParser.K_THEN, i);
        }
    };


    K_END() {
        return this.getToken(ProperTeeParser.K_END, 0);
    };

    expression = function(i) {
        if(i===undefined) {
            i = null;
        }
        if(i===null) {
            return this.getTypedRuleContexts(ExpressionContext);
        } else {
            return this.getTypedRuleContext(ExpressionContext,i);
        }
    };

    block = function(i) {
        if(i===undefined) {
            i = null;
        }
        if(i===null) {
            return this.getTypedRuleContexts(BlockContext);
        } else {
            return this.getTypedRuleContext(BlockContext,i);
        }
    };

    K_ELSEIF = function(i) {
        if(i===undefined) {
            i = null;
        }
        if(i===null) {
            return this.getTokens(ProperTeeParser.K_ELSEIF);
        } else {
            return this.getToken(ProperTeeParser.K_ELSEIF, i);
        }
    };


    K_ELSE() {
        return this.getToken(ProperTeeParser.K_ELSE, 0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitIfStatement(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}



class FunctionDefContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = ProperTeeParser.RULE_functionDef;
        this.funcName = null;
    }

    K_FUNCTION() {
        return this.getToken(ProperTeeParser.K_FUNCTION, 0);
    };

    K_DO() {
        return this.getToken(ProperTeeParser.K_DO, 0);
    };

    block() {
        return this.getTypedRuleContext(BlockContext,0);
    };

    K_END() {
        return this.getToken(ProperTeeParser.K_END, 0);
    };

    ID() {
        return this.getToken(ProperTeeParser.ID, 0);
    };

    parameterList() {
        return this.getTypedRuleContext(ParameterListContext,0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitFunctionDef(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}



class ParameterListContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = ProperTeeParser.RULE_parameterList;
    }

    ID = function(i) {
        if(i===undefined) {
            i = null;
        }
        if(i===null) {
            return this.getTokens(ProperTeeParser.ID);
        } else {
            return this.getToken(ProperTeeParser.ID, i);
        }
    };


    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitParameterList(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}



class ParallelStmtContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = ProperTeeParser.RULE_parallelStmt;
        this.resultVar = null;
        this.limitExpr = null;
    }

    K_MULTI() {
        return this.getToken(ProperTeeParser.K_MULTI, 0);
    };

    K_DO() {
        return this.getToken(ProperTeeParser.K_DO, 0);
    };

    block() {
        return this.getTypedRuleContext(BlockContext,0);
    };

    K_END() {
        return this.getToken(ProperTeeParser.K_END, 0);
    };

    K_LIMIT() {
        return this.getToken(ProperTeeParser.K_LIMIT, 0);
    };

    monitorClause() {
        return this.getTypedRuleContext(MonitorClauseContext,0);
    };

    ID() {
        return this.getToken(ProperTeeParser.ID, 0);
    };

    expression() {
        return this.getTypedRuleContext(ExpressionContext,0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitParallelStmt(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}



class MonitorClauseContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = ProperTeeParser.RULE_monitorClause;
    }

    K_MONITOR() {
        return this.getToken(ProperTeeParser.K_MONITOR, 0);
    };

    INTEGER() {
        return this.getToken(ProperTeeParser.INTEGER, 0);
    };

    block() {
        return this.getTypedRuleContext(BlockContext,0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitMonitorClause(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}



class SpawnStmtContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = ProperTeeParser.RULE_spawnStmt;
    }



        copyFrom(ctx) {
            super.copyFrom(ctx);
        }

}


class SpawnKeyStmtContext extends SpawnStmtContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    K_SPAWN() {
        return this.getToken(ProperTeeParser.K_SPAWN, 0);
    };

    functionCall() {
        return this.getTypedRuleContext(FunctionCallContext,0);
    };

    access() {
        return this.getTypedRuleContext(AccessContext,0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitSpawnKeyStmt(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.SpawnKeyStmtContext = SpawnKeyStmtContext;

class IterationStmtContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = ProperTeeParser.RULE_iterationStmt;
    }



        copyFrom(ctx) {
            super.copyFrom(ctx);
        }

}


class KeyValueLoopContext extends IterationStmtContext {

    constructor(parser, ctx) {
        super(parser);
        this.key = null;;
        this.value = null;;
        super.copyFrom(ctx);
    }

    K_LOOP() {
        return this.getToken(ProperTeeParser.K_LOOP, 0);
    };

    K_IN() {
        return this.getToken(ProperTeeParser.K_IN, 0);
    };

    expression() {
        return this.getTypedRuleContext(ExpressionContext,0);
    };

    K_DO() {
        return this.getToken(ProperTeeParser.K_DO, 0);
    };

    block() {
        return this.getTypedRuleContext(BlockContext,0);
    };

    K_END() {
        return this.getToken(ProperTeeParser.K_END, 0);
    };

    ID = function(i) {
        if(i===undefined) {
            i = null;
        }
        if(i===null) {
            return this.getTokens(ProperTeeParser.ID);
        } else {
            return this.getToken(ProperTeeParser.ID, i);
        }
    };


    K_INFINITE() {
        return this.getToken(ProperTeeParser.K_INFINITE, 0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitKeyValueLoop(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.KeyValueLoopContext = KeyValueLoopContext;

class ConditionLoopContext extends IterationStmtContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    K_LOOP() {
        return this.getToken(ProperTeeParser.K_LOOP, 0);
    };

    expression() {
        return this.getTypedRuleContext(ExpressionContext,0);
    };

    K_DO() {
        return this.getToken(ProperTeeParser.K_DO, 0);
    };

    block() {
        return this.getTypedRuleContext(BlockContext,0);
    };

    K_END() {
        return this.getToken(ProperTeeParser.K_END, 0);
    };

    K_INFINITE() {
        return this.getToken(ProperTeeParser.K_INFINITE, 0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitConditionLoop(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.ConditionLoopContext = ConditionLoopContext;

class ValueLoopContext extends IterationStmtContext {

    constructor(parser, ctx) {
        super(parser);
        this.value = null;;
        super.copyFrom(ctx);
    }

    K_LOOP() {
        return this.getToken(ProperTeeParser.K_LOOP, 0);
    };

    K_IN() {
        return this.getToken(ProperTeeParser.K_IN, 0);
    };

    expression() {
        return this.getTypedRuleContext(ExpressionContext,0);
    };

    K_DO() {
        return this.getToken(ProperTeeParser.K_DO, 0);
    };

    block() {
        return this.getTypedRuleContext(BlockContext,0);
    };

    K_END() {
        return this.getToken(ProperTeeParser.K_END, 0);
    };

    ID() {
        return this.getToken(ProperTeeParser.ID, 0);
    };

    K_INFINITE() {
        return this.getToken(ProperTeeParser.K_INFINITE, 0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitValueLoop(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.ValueLoopContext = ValueLoopContext;

class FlowControlContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = ProperTeeParser.RULE_flowControl;
    }



        copyFrom(ctx) {
            super.copyFrom(ctx);
        }

}


class ContinueStmtContext extends FlowControlContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    K_CONTINUE() {
        return this.getToken(ProperTeeParser.K_CONTINUE, 0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitContinueStmt(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.ContinueStmtContext = ContinueStmtContext;

class BreakStmtContext extends FlowControlContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    K_BREAK() {
        return this.getToken(ProperTeeParser.K_BREAK, 0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitBreakStmt(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.BreakStmtContext = BreakStmtContext;

class DebugStmtContext extends FlowControlContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    K_DEBUG() {
        return this.getToken(ProperTeeParser.K_DEBUG, 0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitDebugStmt(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.DebugStmtContext = DebugStmtContext;

class ReturnStmtContext extends FlowControlContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    K_RETURN() {
        return this.getToken(ProperTeeParser.K_RETURN, 0);
    };

    expression() {
        return this.getTypedRuleContext(ExpressionContext,0);
    };

    otherwiseClause() {
        return this.getTypedRuleContext(OtherwiseClauseContext,0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitReturnStmt(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.ReturnStmtContext = ReturnStmtContext;

class ExpressionContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = ProperTeeParser.RULE_expression;
    }



        copyFrom(ctx) {
            super.copyFrom(ctx);
        }

}


class AndExprContext extends ExpressionContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    expression = function(i) {
        if(i===undefined) {
            i = null;
        }
        if(i===null) {
            return this.getTypedRuleContexts(ExpressionContext);
        } else {
            return this.getTypedRuleContext(ExpressionContext,i);
        }
    };

    K_AND() {
        return this.getToken(ProperTeeParser.K_AND, 0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitAndExpr(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.AndExprContext = AndExprContext;

class MultiplicativeExprContext extends ExpressionContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    expression = function(i) {
        if(i===undefined) {
            i = null;
        }
        if(i===null) {
            return this.getTypedRuleContexts(ExpressionContext);
        } else {
            return this.getTypedRuleContext(ExpressionContext,i);
        }
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitMultiplicativeExpr(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.MultiplicativeExprContext = MultiplicativeExprContext;

class AdditiveExprContext extends ExpressionContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    expression = function(i) {
        if(i===undefined) {
            i = null;
        }
        if(i===null) {
            return this.getTypedRuleContexts(ExpressionContext);
        } else {
            return this.getTypedRuleContext(ExpressionContext,i);
        }
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitAdditiveExpr(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.AdditiveExprContext = AdditiveExprContext;

class ComparisonExprContext extends ExpressionContext {

    constructor(parser, ctx) {
        super(parser);
        this.op = null;;
        super.copyFrom(ctx);
    }

    expression = function(i) {
        if(i===undefined) {
            i = null;
        }
        if(i===null) {
            return this.getTypedRuleContexts(ExpressionContext);
        } else {
            return this.getTypedRuleContext(ExpressionContext,i);
        }
    };

    comparisonOp() {
        return this.getTypedRuleContext(ComparisonOpContext,0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitComparisonExpr(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.ComparisonExprContext = ComparisonExprContext;

class NotExprContext extends ExpressionContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    K_NOT() {
        return this.getToken(ProperTeeParser.K_NOT, 0);
    };

    expression() {
        return this.getTypedRuleContext(ExpressionContext,0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitNotExpr(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.NotExprContext = NotExprContext;

class AtomExprContext extends ExpressionContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    atom() {
        return this.getTypedRuleContext(AtomContext,0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitAtomExpr(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.AtomExprContext = AtomExprContext;

class MemberAccessExprContext extends ExpressionContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    expression() {
        return this.getTypedRuleContext(ExpressionContext,0);
    };

    access() {
        return this.getTypedRuleContext(AccessContext,0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitMemberAccessExpr(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.MemberAccessExprContext = MemberAccessExprContext;

class OrExprContext extends ExpressionContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    expression = function(i) {
        if(i===undefined) {
            i = null;
        }
        if(i===null) {
            return this.getTypedRuleContexts(ExpressionContext);
        } else {
            return this.getTypedRuleContext(ExpressionContext,i);
        }
    };

    K_OR() {
        return this.getToken(ProperTeeParser.K_OR, 0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitOrExpr(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.OrExprContext = OrExprContext;

class UnaryMinusExprContext extends ExpressionContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    expression() {
        return this.getTypedRuleContext(ExpressionContext,0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitUnaryMinusExpr(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.UnaryMinusExprContext = UnaryMinusExprContext;

class AccessContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = ProperTeeParser.RULE_access;
    }



        copyFrom(ctx) {
            super.copyFrom(ctx);
        }

}


class StaticAccessContext extends AccessContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    ID() {
        return this.getToken(ProperTeeParser.ID, 0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitStaticAccess(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.StaticAccessContext = StaticAccessContext;

class ArrayAccessContext extends AccessContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    INTEGER() {
        return this.getToken(ProperTeeParser.INTEGER, 0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitArrayAccess(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.ArrayAccessContext = ArrayAccessContext;

class VarEvalAccessContext extends AccessContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    ID() {
        return this.getToken(ProperTeeParser.ID, 0);
    };

    GLOBAL_PREFIX() {
        return this.getToken(ProperTeeParser.GLOBAL_PREFIX, 0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitVarEvalAccess(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.VarEvalAccessContext = VarEvalAccessContext;

class EvalAccessContext extends AccessContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    expression() {
        return this.getTypedRuleContext(ExpressionContext,0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitEvalAccess(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.EvalAccessContext = EvalAccessContext;

class StringKeyAccessContext extends AccessContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    STRING() {
        return this.getToken(ProperTeeParser.STRING, 0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitStringKeyAccess(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.StringKeyAccessContext = StringKeyAccessContext;

class AtomContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = ProperTeeParser.RULE_atom;
    }



        copyFrom(ctx) {
            super.copyFrom(ctx);
        }

}


class IntegerAtomContext extends AtomContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    INTEGER() {
        return this.getToken(ProperTeeParser.INTEGER, 0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitIntegerAtom(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.IntegerAtomContext = IntegerAtomContext;

class ObjectAtomContext extends AtomContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    objectLiteral() {
        return this.getTypedRuleContext(ObjectLiteralContext,0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitObjectAtom(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.ObjectAtomContext = ObjectAtomContext;

class ArrayAtomContext extends AtomContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    arrayLiteral() {
        return this.getTypedRuleContext(ArrayLiteralContext,0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitArrayAtom(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.ArrayAtomContext = ArrayAtomContext;

class GlobalVarReferenceContext extends AtomContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    GLOBAL_PREFIX() {
        return this.getToken(ProperTeeParser.GLOBAL_PREFIX, 0);
    };

    ID() {
        return this.getToken(ProperTeeParser.ID, 0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitGlobalVarReference(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.GlobalVarReferenceContext = GlobalVarReferenceContext;

class VarReferenceContext extends AtomContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    ID() {
        return this.getToken(ProperTeeParser.ID, 0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitVarReference(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.VarReferenceContext = VarReferenceContext;

class StringAtomContext extends AtomContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    STRING() {
        return this.getToken(ProperTeeParser.STRING, 0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitStringAtom(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.StringAtomContext = StringAtomContext;

class FuncAtomContext extends AtomContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    functionCall() {
        return this.getTypedRuleContext(FunctionCallContext,0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitFuncAtom(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.FuncAtomContext = FuncAtomContext;

class NullAtomContext extends AtomContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    K_NULL() {
        return this.getToken(ProperTeeParser.K_NULL, 0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitNullAtom(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.NullAtomContext = NullAtomContext;

class ParenAtomContext extends AtomContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    expression() {
        return this.getTypedRuleContext(ExpressionContext,0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitParenAtom(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.ParenAtomContext = ParenAtomContext;

class DecimalAtomContext extends AtomContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    INTEGER = function(i) {
        if(i===undefined) {
            i = null;
        }
        if(i===null) {
            return this.getTokens(ProperTeeParser.INTEGER);
        } else {
            return this.getToken(ProperTeeParser.INTEGER, i);
        }
    };


    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitDecimalAtom(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.DecimalAtomContext = DecimalAtomContext;

class BooleanAtomContext extends AtomContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    K_TRUE() {
        return this.getToken(ProperTeeParser.K_TRUE, 0);
    };

    K_FALSE() {
        return this.getToken(ProperTeeParser.K_FALSE, 0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitBooleanAtom(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.BooleanAtomContext = BooleanAtomContext;

class FunctionCallContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = ProperTeeParser.RULE_functionCall;
        this.moduleAlias = null;
        this.funcName = null;
    }

    ID = function(i) {
        if(i===undefined) {
            i = null;
        }
        if(i===null) {
            return this.getTokens(ProperTeeParser.ID);
        } else {
            return this.getToken(ProperTeeParser.ID, i);
        }
    };


    GLOBAL_PREFIX() {
        return this.getToken(ProperTeeParser.GLOBAL_PREFIX, 0);
    };

    expression = function(i) {
        if(i===undefined) {
            i = null;
        }
        if(i===null) {
            return this.getTypedRuleContexts(ExpressionContext);
        } else {
            return this.getTypedRuleContext(ExpressionContext,i);
        }
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitFunctionCall(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}



class ObjectLiteralContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = ProperTeeParser.RULE_objectLiteral;
    }

    objectEntry = function(i) {
        if(i===undefined) {
            i = null;
        }
        if(i===null) {
            return this.getTypedRuleContexts(ObjectEntryContext);
        } else {
            return this.getTypedRuleContext(ObjectEntryContext,i);
        }
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitObjectLiteral(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}



class ObjectEntryContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = ProperTeeParser.RULE_objectEntry;
    }

    objectKey() {
        return this.getTypedRuleContext(ObjectKeyContext,0);
    };

    expression() {
        return this.getTypedRuleContext(ExpressionContext,0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitObjectEntry(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}



class ObjectKeyContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = ProperTeeParser.RULE_objectKey;
    }

    STRING() {
        return this.getToken(ProperTeeParser.STRING, 0);
    };

    INTEGER() {
        return this.getToken(ProperTeeParser.INTEGER, 0);
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitObjectKey(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}



class ArrayLiteralContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = ProperTeeParser.RULE_arrayLiteral;
    }



        copyFrom(ctx) {
            super.copyFrom(ctx);
        }

}


class RangeArrayContext extends ArrayLiteralContext {

    constructor(parser, ctx) {
        super(parser);
        this.rangeStart = null;;
        this.rangeEnd = null;;
        this.rangeStep = null;;
        super.copyFrom(ctx);
    }

    expression = function(i) {
        if(i===undefined) {
            i = null;
        }
        if(i===null) {
            return this.getTypedRuleContexts(ExpressionContext);
        } else {
            return this.getTypedRuleContext(ExpressionContext,i);
        }
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitRangeArray(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.RangeArrayContext = RangeArrayContext;

class ListArrayContext extends ArrayLiteralContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

    expression = function(i) {
        if(i===undefined) {
            i = null;
        }
        if(i===null) {
            return this.getTypedRuleContexts(ExpressionContext);
        } else {
            return this.getTypedRuleContext(ExpressionContext,i);
        }
    };

    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitListArray(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}

ProperTeeParser.ListArrayContext = ListArrayContext;

class ComparisonOpContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = ProperTeeParser.RULE_comparisonOp;
    }


    accept(visitor) {
        if ( visitor instanceof ProperTeeVisitor ) {
            return visitor.visitComparisonOp(this);
        } else {
            return visitor.visitChildren(this);
        }
    }


}




ProperTeeParser.RootContext = RootContext;
ProperTeeParser.ImportStmtContext = ImportStmtContext;
ProperTeeParser.ModulePathContext = ModulePathContext;
ProperTeeParser.StatementContext = StatementContext;
ProperTeeParser.ErrorHandlerContext = ErrorHandlerContext;
ProperTeeParser.StopHandlerContext = StopHandlerContext;
ProperTeeParser.OtherwiseClauseContext = OtherwiseClauseContext;
ProperTeeParser.FallbackContext = FallbackContext;
ProperTeeParser.AssignmentContext = AssignmentContext;
ProperTeeParser.LvalueContext = LvalueContext;
ProperTeeParser.BlockContext = BlockContext;
ProperTeeParser.IfStatementContext = IfStatementContext;
ProperTeeParser.FunctionDefContext = FunctionDefContext;
ProperTeeParser.ParameterListContext = ParameterListContext;
ProperTeeParser.ParallelStmtContext = ParallelStmtContext;
ProperTeeParser.MonitorClauseContext = MonitorClauseContext;
ProperTeeParser.SpawnStmtContext = SpawnStmtContext;
ProperTeeParser.IterationStmtContext = IterationStmtContext;
ProperTeeParser.FlowControlContext = FlowControlContext;
ProperTeeParser.ExpressionContext = ExpressionContext;
ProperTeeParser.AccessContext = AccessContext;
ProperTeeParser.AtomContext = AtomContext;
ProperTeeParser.FunctionCallContext = FunctionCallContext;
ProperTeeParser.ObjectLiteralContext = ObjectLiteralContext;
ProperTeeParser.ObjectEntryContext = ObjectEntryContext;
ProperTeeParser.ObjectKeyContext = ObjectKeyContext;
ProperTeeParser.ArrayLiteralContext = ArrayLiteralContext;
ProperTeeParser.ComparisonOpContext = ComparisonOpContext;

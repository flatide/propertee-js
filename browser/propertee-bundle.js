/*!
 * ProperTee - Generator-Based Cooperative Scheduler
 * Copyright (c) 2026 FLATIDE LC.
 * Licensed under BSD 3-Clause License
 *
 * This bundle includes:
 * - ANTLR4 Runtime (BSD 3-Clause License)
 *   Copyright (c) 2012-2022 The ANTLR Project
 * - ProperTee Parser, Lexer, Visitor, ThreadContext, Scheduler
 *
 * See LICENSE and NOTICE files for full license information
 * https://github.com/flatide/ProperTee
 */


// ANTLR4 JavaScript Runtime - Browser Compatible Version
// Converted from CommonJS to IIFE
(function(global) {
    var module = { exports: {} };
    var exports = module.exports;
    
    (()=>{var t={763:()=>{}},e={};function n(s){var i=e[s];if(void 0!==i)return i.exports;var r=e[s]={exports:{}};return t[s](r,r.exports,n),r.exports}n.d=(t,e)=>{for(var s in e)n.o(e,s)&&!n.o(t,s)&&Object.defineProperty(t,s,{enumerable:!0,get:e[s]})},n.o=(t,e)=>Object.prototype.hasOwnProperty.call(t,e),n.r=t=>{"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(t,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(t,"__esModule",{value:!0})};var s={};(()=>{"use strict";n.r(s),n.d(s,{ATN:()=>j,ATNDeserializer:()=>It,BailErrorStrategy:()=>_e,CharStream:()=>Ae,CharStreams:()=>Le,CommonToken:()=>vt,CommonTokenStream:()=>we,DFA:()=>oe,DefaultErrorStrategy:()=>Ee,DiagnosticErrorListener:()=>Te,ErrorListener:()=>yt,FailedPredicateException:()=>fe,InputMismatchException:()=>pe,InputStream:()=>Ne,Interval:()=>S,IntervalSet:()=>m,LL1Analyzer:()=>G,Lexer:()=>Ft,LexerATNSimulator:()=>Wt,NoViableAltException:()=>Zt,ParseTreeListener:()=>ce,ParseTreeVisitor:()=>ue,ParseTreeWalker:()=>de,Parser:()=>be,ParserATNSimulator:()=>ee,ParserRuleContext:()=>Me,PredictionContextCache:()=>ne,PredictionMode:()=>Qt,RecognitionException:()=>bt,RuleContext:()=>F,RuleNode:()=>v,TerminalNode:()=>w,Token:()=>t,TokenStreamRewriter:()=>Ue,arrayToString:()=>c,default:()=>He});class t{constructor(){this.source=null,this.type=null,this.channel=null,this.start=null,this.stop=null,this.tokenIndex=null,this.line=null,this.column=null,this._text=null}getTokenSource(){return this.source[0]}getInputStream(){return this.source[1]}get text(){return this._text}set text(t){this._text=t}}function e(t,e){if(!Array.isArray(t)||!Array.isArray(e))return!1;if(t===e)return!0;if(t.length!==e.length)return!1;for(let n=0;n<t.length;n++)if(!(t[n]===e[n]||t[n].equals&&t[n].equals(e[n])))return!1;return!0}t.INVALID_TYPE=0,t.EPSILON=-2,t.MIN_USER_TOKEN_TYPE=1,t.EOF=-1,t.DEFAULT_CHANNEL=0,t.HIDDEN_CHANNEL=1;const i=Math.round(Math.random()*Math.pow(2,32));function r(t){if(!t)return 0;const e=typeof t,n="string"===e?t:!("object"!==e||!t.toString)&&t.toString();if(!n)return 0;let s,r;const o=3&n.length,a=n.length-o;let l=i;const h=3432918353,c=461845907;let u=0;for(;u<a;)r=255&n.charCodeAt(u)|(255&n.charCodeAt(++u))<<8|(255&n.charCodeAt(++u))<<16|(255&n.charCodeAt(++u))<<24,++u,r=(65535&r)*h+(((r>>>16)*h&65535)<<16)&4294967295,r=r<<15|r>>>17,r=(65535&r)*c+(((r>>>16)*c&65535)<<16)&4294967295,l^=r,l=l<<13|l>>>19,s=5*(65535&l)+((5*(l>>>16)&65535)<<16)&4294967295,l=27492+(65535&s)+((58964+(s>>>16)&65535)<<16);switch(r=0,o){case 3:r^=(255&n.charCodeAt(u+2))<<16;case 2:r^=(255&n.charCodeAt(u+1))<<8;case 1:r^=255&n.charCodeAt(u),r=(65535&r)*h+(((r>>>16)*h&65535)<<16)&4294967295,r=r<<15|r>>>17,r=(65535&r)*c+(((r>>>16)*c&65535)<<16)&4294967295,l^=r}return l^=n.length,l^=l>>>16,l=2246822507*(65535&l)+((2246822507*(l>>>16)&65535)<<16)&4294967295,l^=l>>>13,l=3266489909*(65535&l)+((3266489909*(l>>>16)&65535)<<16)&4294967295,l^=l>>>16,l>>>0}class o{constructor(){this.count=0,this.hash=0}update(){for(let t=0;t<arguments.length;t++){const e=arguments[t];if(null!=e)if(Array.isArray(e))this.update.apply(this,e);else{let t=0;switch(typeof e){case"undefined":case"function":continue;case"number":case"boolean":t=e;break;case"string":t=r(e);break;default:e.updateHashCode?e.updateHashCode(this):console.log("No updateHashCode for "+e.toString());continue}t*=3432918353,t=t<<15|t>>>17,t*=461845907,this.count=this.count+1;let n=this.hash^t;n=n<<13|n>>>19,n=5*n+3864292196,this.hash=n}}}finish(){let t=this.hash^4*this.count;return t^=t>>>16,t*=2246822507,t^=t>>>13,t*=3266489909,t^=t>>>16,t}static hashStuff(){const t=new o;return t.update.apply(t,arguments),t.finish()}}function a(t){return t?"string"==typeof t?r(t):t.hashCode():-1}function l(t,e){return t&&t.equals?t.equals(e):t===e}function h(t){return null===t?"null":t}function c(t){return Array.isArray(t)?"["+t.map(h).join(", ")+"]":"null"}class u{constructor(t,e){this.buckets=new Array(16),this.threshold=Math.floor(12),this.itemCount=0,this.hashFunction=t||a,this.equalsFunction=e||l}get(t){if(null==t)return t;const e=this._getBucket(t);if(!e)return null;for(const n of e)if(this.equalsFunction(n,t))return n;return null}add(t){return this.getOrAdd(t)===t}getOrAdd(t){this._expand();const e=this._getSlot(t);let n=this.buckets[e];if(!n)return n=[t],this.buckets[e]=n,this.itemCount++,t;for(const e of n)if(this.equalsFunction(e,t))return e;return n.push(t),this.itemCount++,t}has(t){return null!=this.get(t)}values(){return this.buckets.filter((t=>null!=t)).flat(1)}toString(){return c(this.values())}get length(){return this.itemCount}_getSlot(t){return this.hashFunction(t)&this.buckets.length-1}_getBucket(t){return this.buckets[this._getSlot(t)]}_expand(){if(this.itemCount<=this.threshold)return;const t=this.buckets,e=2*this.buckets.length;this.buckets=new Array(e),this.threshold=Math.floor(.75*e);for(const e of t)if(e)for(const t of e){const e=this._getSlot(t);let n=this.buckets[e];n||(n=[],this.buckets[e]=n),n.push(t)}}}class d{hashCode(){const t=new o;return this.updateHashCode(t),t.finish()}evaluate(t,e){}evalPrecedence(t,e){return this}static andContext(t,e){if(null===t||t===d.NONE)return e;if(null===e||e===d.NONE)return t;const n=new g(t,e);return 1===n.opnds.length?n.opnds[0]:n}static orContext(t,e){if(null===t)return e;if(null===e)return t;if(t===d.NONE||e===d.NONE)return d.NONE;const n=new p(t,e);return 1===n.opnds.length?n.opnds[0]:n}}class g extends d{constructor(t,e){super();const n=new u;t instanceof g?t.opnds.map((function(t){n.add(t)})):n.add(t),e instanceof g?e.opnds.map((function(t){n.add(t)})):n.add(e);const s=f(n);if(s.length>0){let t=null;s.map((function(e){(null===t||e.precedence<t.precedence)&&(t=e)})),n.add(t)}this.opnds=Array.from(n.values())}equals(t){return this===t||t instanceof g&&e(this.opnds,t.opnds)}updateHashCode(t){t.update(this.opnds,"AND")}evaluate(t,e){for(let n=0;n<this.opnds.length;n++)if(!this.opnds[n].evaluate(t,e))return!1;return!0}evalPrecedence(t,e){let n=!1;const s=[];for(let i=0;i<this.opnds.length;i++){const r=this.opnds[i],o=r.evalPrecedence(t,e);if(n|=o!==r,null===o)return null;o!==d.NONE&&s.push(o)}if(!n)return this;if(0===s.length)return d.NONE;let i=null;return s.map((function(t){i=null===i?t:d.andContext(i,t)})),i}toString(){const t=this.opnds.map((t=>t.toString()));return(t.length>3?t.slice(3):t).join("&&")}}class p extends d{constructor(t,e){super();const n=new u;t instanceof p?t.opnds.map((function(t){n.add(t)})):n.add(t),e instanceof p?e.opnds.map((function(t){n.add(t)})):n.add(e);const s=f(n);if(s.length>0){const t=s.sort((function(t,e){return t.compareTo(e)})),e=t[t.length-1];n.add(e)}this.opnds=Array.from(n.values())}equals(t){return this===t||t instanceof p&&e(this.opnds,t.opnds)}updateHashCode(t){t.update(this.opnds,"OR")}evaluate(t,e){for(let n=0;n<this.opnds.length;n++)if(this.opnds[n].evaluate(t,e))return!0;return!1}evalPrecedence(t,e){let n=!1;const s=[];for(let i=0;i<this.opnds.length;i++){const r=this.opnds[i],o=r.evalPrecedence(t,e);if(n|=o!==r,o===d.NONE)return d.NONE;null!==o&&s.push(o)}if(!n)return this;if(0===s.length)return null;return s.map((function(t){return t})),null}toString(){const t=this.opnds.map((t=>t.toString()));return(t.length>3?t.slice(3):t).join("||")}}function f(t){const e=[];return t.values().map((function(t){t instanceof d.PrecedencePredicate&&e.push(t)})),e}function x(t,e){if(null===t){const t={state:null,alt:null,context:null,semanticContext:null};return e&&(t.reachesIntoOuterContext=0),t}{const n={};return n.state=t.state||null,n.alt=void 0===t.alt?null:t.alt,n.context=t.context||null,n.semanticContext=t.semanticContext||null,e&&(n.reachesIntoOuterContext=t.reachesIntoOuterContext||0,n.precedenceFilterSuppressed=t.precedenceFilterSuppressed||!1),n}}class T{constructor(t,e){this.checkContext(t,e),t=x(t),e=x(e,!0),this.state=null!==t.state?t.state:e.state,this.alt=null!==t.alt?t.alt:e.alt,this.context=null!==t.context?t.context:e.context,this.semanticContext=null!==t.semanticContext?t.semanticContext:null!==e.semanticContext?e.semanticContext:d.NONE,this.reachesIntoOuterContext=e.reachesIntoOuterContext,this.precedenceFilterSuppressed=e.precedenceFilterSuppressed}checkContext(t,e){null!==t.context&&void 0!==t.context||null!==e&&null!==e.context&&void 0!==e.context||(this.context=null)}hashCode(){const t=new o;return this.updateHashCode(t),t.finish()}updateHashCode(t){t.update(this.state.stateNumber,this.alt,this.context,this.semanticContext)}equals(t){return this===t||t instanceof T&&this.state.stateNumber===t.state.stateNumber&&this.alt===t.alt&&(null===this.context?null===t.context:this.context.equals(t.context))&&this.semanticContext.equals(t.semanticContext)&&this.precedenceFilterSuppressed===t.precedenceFilterSuppressed}hashCodeForConfigSet(){const t=new o;return t.update(this.state.stateNumber,this.alt,this.semanticContext),t.finish()}equalsForConfigSet(t){return this===t||t instanceof T&&this.state.stateNumber===t.state.stateNumber&&this.alt===t.alt&&this.semanticContext.equals(t.semanticContext)}toString(){return"("+this.state+","+this.alt+(null!==this.context?",["+this.context.toString()+"]":"")+(this.semanticContext!==d.NONE?","+this.semanticContext.toString():"")+(this.reachesIntoOuterContext>0?",up="+this.reachesIntoOuterContext:"")+")"}}class S{constructor(t,e){this.start=t,this.stop=e}clone(){return new S(this.start,this.stop)}contains(t){return t>=this.start&&t<this.stop}toString(){return this.start===this.stop-1?this.start.toString():this.start.toString()+".."+(this.stop-1).toString()}get length(){return this.stop-this.start}}S.INVALID_INTERVAL=new S(-1,-2);class m{constructor(){this.intervals=null,this.readOnly=!1}first(e){return null===this.intervals||0===this.intervals.length?t.INVALID_TYPE:this.intervals[0].start}addOne(t){this.addInterval(new S(t,t+1))}addRange(t,e){this.addInterval(new S(t,e+1))}addInterval(t){if(null===this.intervals)this.intervals=[],this.intervals.push(t.clone());else{for(let e=0;e<this.intervals.length;e++){const n=this.intervals[e];if(t.stop<n.start)return void this.intervals.splice(e,0,t);if(t.stop===n.start)return void(this.intervals[e]=new S(t.start,n.stop));if(t.start<=n.stop)return this.intervals[e]=new S(Math.min(n.start,t.start),Math.max(n.stop,t.stop)),void this.reduce(e)}this.intervals.push(t.clone())}}addSet(t){return null!==t.intervals&&t.intervals.forEach((t=>this.addInterval(t)),this),this}reduce(t){if(t<this.intervals.length-1){const e=this.intervals[t],n=this.intervals[t+1];e.stop>=n.stop?(this.intervals.splice(t+1,1),this.reduce(t)):e.stop>=n.start&&(this.intervals[t]=new S(e.start,n.stop),this.intervals.splice(t+1,1))}}complement(t,e){const n=new m;return n.addInterval(new S(t,e+1)),null!==this.intervals&&this.intervals.forEach((t=>n.removeRange(t))),n}contains(t){if(null===this.intervals)return!1;for(let e=0;e<this.intervals.length;e++)if(this.intervals[e].contains(t))return!0;return!1}removeRange(t){if(t.start===t.stop-1)this.removeOne(t.start);else if(null!==this.intervals){let e=0;for(let n=0;n<this.intervals.length;n++){const n=this.intervals[e];if(t.stop<=n.start)return;if(t.start>n.start&&t.stop<n.stop){this.intervals[e]=new S(n.start,t.start);const s=new S(t.stop,n.stop);return void this.intervals.splice(e,0,s)}t.start<=n.start&&t.stop>=n.stop?(this.intervals.splice(e,1),e-=1):t.start<n.stop?this.intervals[e]=new S(n.start,t.start):t.stop<n.stop&&(this.intervals[e]=new S(t.stop,n.stop)),e+=1}}}removeOne(t){if(null!==this.intervals)for(let e=0;e<this.intervals.length;e++){const n=this.intervals[e];if(t<n.start)return;if(t===n.start&&t===n.stop-1)return void this.intervals.splice(e,1);if(t===n.start)return void(this.intervals[e]=new S(n.start+1,n.stop));if(t===n.stop-1)return void(this.intervals[e]=new S(n.start,n.stop-1));if(t<n.stop-1){const s=new S(n.start,t);return n.start=t+1,void this.intervals.splice(e,0,s)}}}toString(t,e,n){return t=t||null,e=e||null,n=n||!1,null===this.intervals?"{}":null!==t||null!==e?this.toTokenString(t,e):n?this.toCharString():this.toIndexString()}toCharString(){const e=[];for(let n=0;n<this.intervals.length;n++){const s=this.intervals[n];s.stop===s.start+1?s.start===t.EOF?e.push("<EOF>"):e.push("'"+String.fromCharCode(s.start)+"'"):e.push("'"+String.fromCharCode(s.start)+"'..'"+String.fromCharCode(s.stop-1)+"'")}return e.length>1?"{"+e.join(", ")+"}":e[0]}toIndexString(){const e=[];for(let n=0;n<this.intervals.length;n++){const s=this.intervals[n];s.stop===s.start+1?s.start===t.EOF?e.push("<EOF>"):e.push(s.start.toString()):e.push(s.start.toString()+".."+(s.stop-1).toString())}return e.length>1?"{"+e.join(", ")+"}":e[0]}toTokenString(t,e){const n=[];for(let s=0;s<this.intervals.length;s++){const i=this.intervals[s];for(let s=i.start;s<i.stop;s++)n.push(this.elementName(t,e,s))}return n.length>1?"{"+n.join(", ")+"}":n[0]}elementName(e,n,s){return s===t.EOF?"<EOF>":s===t.EPSILON?"<EPSILON>":e[s]||n[s]}get length(){return this.intervals.map((t=>t.length)).reduce(((t,e)=>t+e))}}class E{constructor(){this.atn=null,this.stateNumber=E.INVALID_STATE_NUMBER,this.stateType=null,this.ruleIndex=0,this.epsilonOnlyTransitions=!1,this.transitions=[],this.nextTokenWithinRule=null}toString(){return this.stateNumber}equals(t){return t instanceof E&&this.stateNumber===t.stateNumber}isNonGreedyExitState(){return!1}addTransition(t,e){void 0===e&&(e=-1),0===this.transitions.length?this.epsilonOnlyTransitions=t.isEpsilon:this.epsilonOnlyTransitions!==t.isEpsilon&&(this.epsilonOnlyTransitions=!1),-1===e?this.transitions.push(t):this.transitions.splice(e,1,t)}}E.INVALID_TYPE=0,E.BASIC=1,E.RULE_START=2,E.BLOCK_START=3,E.PLUS_BLOCK_START=4,E.STAR_BLOCK_START=5,E.TOKEN_START=6,E.RULE_STOP=7,E.BLOCK_END=8,E.STAR_LOOP_BACK=9,E.STAR_LOOP_ENTRY=10,E.PLUS_LOOP_BACK=11,E.LOOP_END=12,E.serializationNames=["INVALID","BASIC","RULE_START","BLOCK_START","PLUS_BLOCK_START","STAR_BLOCK_START","TOKEN_START","RULE_STOP","BLOCK_END","STAR_LOOP_BACK","STAR_LOOP_ENTRY","PLUS_LOOP_BACK","LOOP_END"],E.INVALID_STATE_NUMBER=-1;class _ extends E{constructor(){return super(),this.stateType=E.RULE_STOP,this}}class C{constructor(t){if(null==t)throw"target cannot be null.";this.target=t,this.isEpsilon=!1,this.label=null}}C.EPSILON=1,C.RANGE=2,C.RULE=3,C.PREDICATE=4,C.ATOM=5,C.ACTION=6,C.SET=7,C.NOT_SET=8,C.WILDCARD=9,C.PRECEDENCE=10,C.serializationNames=["INVALID","EPSILON","RANGE","RULE","PREDICATE","ATOM","ACTION","SET","NOT_SET","WILDCARD","PRECEDENCE"],C.serializationTypes={EpsilonTransition:C.EPSILON,RangeTransition:C.RANGE,RuleTransition:C.RULE,PredicateTransition:C.PREDICATE,AtomTransition:C.ATOM,ActionTransition:C.ACTION,SetTransition:C.SET,NotSetTransition:C.NOT_SET,WildcardTransition:C.WILDCARD,PrecedencePredicateTransition:C.PRECEDENCE};class A extends C{constructor(t,e,n,s){super(t),this.ruleIndex=e,this.precedence=n,this.followState=s,this.serializationType=C.RULE,this.isEpsilon=!0}matches(t,e,n){return!1}}class N extends C{constructor(e,n){super(e),this.serializationType=C.SET,null!=n?this.label=n:(this.label=new m,this.label.addOne(t.INVALID_TYPE))}matches(t,e,n){return this.label.contains(t)}toString(){return this.label.toString()}}class k extends N{constructor(t,e){super(t,e),this.serializationType=C.NOT_SET}matches(t,e,n){return t>=e&&t<=n&&!super.matches(t,e,n)}toString(){return"~"+super.toString()}}class I extends C{constructor(t){super(t),this.serializationType=C.WILDCARD}matches(t,e,n){return t>=e&&t<=n}toString(){return"."}}class y extends C{constructor(t){super(t)}}class L{}class O extends L{}class R extends O{}class v extends R{get ruleContext(){throw new Error("missing interface implementation")}}class w extends R{}class P extends w{}const b={toStringTree:function(t,e,n){e=e||null,null!==(n=n||null)&&(e=n.ruleNames);let s=b.getNodeText(t,e);s=function(t){return t=t.replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r")}(s);const i=t.getChildCount();if(0===i)return s;let r="("+s+" ";i>0&&(s=b.toStringTree(t.getChild(0),e),r=r.concat(s));for(let n=1;n<i;n++)s=b.toStringTree(t.getChild(n),e),r=r.concat(" "+s);return r=r.concat(")"),r},getNodeText:function(e,n,s){if(n=n||null,null!==(s=s||null)&&(n=s.ruleNames),null!==n){if(e instanceof v){const t=e.ruleContext.getAltNumber();return 0!=t?n[e.ruleIndex]+":"+t:n[e.ruleIndex]}if(e instanceof P)return e.toString();if(e instanceof w&&null!==e.symbol)return e.symbol.text}const i=e.getPayload();return i instanceof t?i.text:e.getPayload().toString()},getChildren:function(t){const e=[];for(let n=0;n<t.getChildCount();n++)e.push(t.getChild(n));return e},getAncestors:function(t){let e=[];for(t=t.getParent();null!==t;)e=[t].concat(e),t=t.getParent();return e},findAllTokenNodes:function(t,e){return b.findAllNodes(t,e,!0)},findAllRuleNodes:function(t,e){return b.findAllNodes(t,e,!1)},findAllNodes:function(t,e,n){const s=[];return b._findAllNodes(t,e,n,s),s},_findAllNodes:function(t,e,n,s){n&&t instanceof w?t.symbol.type===e&&s.push(t):!n&&t instanceof v&&t.ruleIndex===e&&s.push(t);for(let i=0;i<t.getChildCount();i++)b._findAllNodes(t.getChild(i),e,n,s)},descendants:function(t){let e=[t];for(let n=0;n<t.getChildCount();n++)e=e.concat(b.descendants(t.getChild(n)));return e}},D=b;class F extends v{constructor(t,e){super(),this.parentCtx=t||null,this.invokingState=e||-1}depth(){let t=0,e=this;for(;null!==e;)e=e.parentCtx,t+=1;return t}isEmpty(){return-1===this.invokingState}getSourceInterval(){return S.INVALID_INTERVAL}get ruleContext(){return this}getPayload(){return this}getText(){return 0===this.getChildCount()?"":this.children.map((function(t){return t.getText()})).join("")}getAltNumber(){return 0}setAltNumber(t){}getChild(t){return null}getChildCount(){return 0}accept(t){return t.visitChildren(this)}toStringTree(t,e){return D.toStringTree(this,t,e)}toString(t,e){t=t||null,e=e||null;let n=this,s="[";for(;null!==n&&n!==e;){if(null===t)n.isEmpty()||(s+=n.invokingState);else{const e=n.ruleIndex;s+=e>=0&&e<t.length?t[e]:""+e}null===n.parentCtx||null===t&&n.parentCtx.isEmpty()||(s+=" "),n=n.parentCtx}return s+="]",s}}class M{constructor(t){this.cachedHashCode=t}isEmpty(){return this===M.EMPTY}hasEmptyPath(){return this.getReturnState(this.length-1)===M.EMPTY_RETURN_STATE}hashCode(){return this.cachedHashCode}updateHashCode(t){t.update(this.cachedHashCode)}}M.EMPTY=null,M.EMPTY_RETURN_STATE=2147483647,M.globalNodeCount=1,M.id=M.globalNodeCount,M.trace_atn_sim=!1;class U extends M{constructor(t,e){const n=new o;return n.update(t,e),super(n.finish()),this.parents=t,this.returnStates=e,this}isEmpty(){return this.returnStates[0]===M.EMPTY_RETURN_STATE}getParent(t){return this.parents[t]}getReturnState(t){return this.returnStates[t]}equals(t){return this===t||t instanceof U&&this.hashCode()===t.hashCode()&&e(this.returnStates,t.returnStates)&&e(this.parents,t.parents)}toString(){if(this.isEmpty())return"[]";{let t="[";for(let e=0;e<this.returnStates.length;e++)e>0&&(t+=", "),this.returnStates[e]!==M.EMPTY_RETURN_STATE?(t+=this.returnStates[e],null!==this.parents[e]?t=t+" "+this.parents[e]:t+="null"):t+="$";return t+"]"}}get length(){return this.returnStates.length}}class B extends M{constructor(t,e){let n=0;const s=new o;null!==t?s.update(t,e):s.update(1),n=s.finish(),super(n),this.parentCtx=t,this.returnState=e}getParent(t){return this.parentCtx}getReturnState(t){return this.returnState}equals(t){return this===t||t instanceof B&&this.hashCode()===t.hashCode()&&this.returnState===t.returnState&&(null==this.parentCtx?null==t.parentCtx:this.parentCtx.equals(t.parentCtx))}toString(){const t=null===this.parentCtx?"":this.parentCtx.toString();return 0===t.length?this.returnState===M.EMPTY_RETURN_STATE?"$":""+this.returnState:this.returnState+" "+t}get length(){return 1}static create(t,e){return e===M.EMPTY_RETURN_STATE&&null===t?M.EMPTY:new B(t,e)}}class V extends B{constructor(){super(null,M.EMPTY_RETURN_STATE)}isEmpty(){return!0}getParent(t){return null}getReturnState(t){return this.returnState}equals(t){return this===t}toString(){return"$"}}M.EMPTY=new V;class z{constructor(t,e){this.buckets=new Array(16),this.threshold=Math.floor(12),this.itemCount=0,this.hashFunction=t||a,this.equalsFunction=e||l}set(t,e){this._expand();const n=this._getSlot(t);let s=this.buckets[n];if(!s)return s=[[t,e]],this.buckets[n]=s,this.itemCount++,e;const i=s.find((e=>this.equalsFunction(e[0],t)),this);if(i){const t=i[1];return i[1]=e,t}return s.push([t,e]),this.itemCount++,e}containsKey(t){const e=this._getBucket(t);return!!e&&!!e.find((e=>this.equalsFunction(e[0],t)),this)}get(t){const e=this._getBucket(t);if(!e)return null;const n=e.find((e=>this.equalsFunction(e[0],t)),this);return n?n[1]:null}entries(){return this.buckets.filter((t=>null!=t)).flat(1)}getKeys(){return this.entries().map((t=>t[0]))}getValues(){return this.entries().map((t=>t[1]))}toString(){return"["+this.entries().map((t=>"{"+t[0]+":"+t[1]+"}")).join(", ")+"]"}get length(){return this.itemCount}_getSlot(t){return this.hashFunction(t)&this.buckets.length-1}_getBucket(t){return this.buckets[this._getSlot(t)]}_expand(){if(this.itemCount<=this.threshold)return;const t=this.buckets,e=2*this.buckets.length;this.buckets=new Array(e),this.threshold=Math.floor(.75*e);for(const e of t)if(e)for(const t of e){const e=this._getSlot(t[0]);let n=this.buckets[e];n||(n=[],this.buckets[e]=n),n.push(t)}}}function q(t,e){if(null==e&&(e=F.EMPTY),null===e.parentCtx||e===F.EMPTY)return M.EMPTY;const n=q(t,e.parentCtx),s=t.states[e.invokingState].transitions[0];return B.create(n,s.followState.stateNumber)}function H(t,e,n){if(t.isEmpty())return t;let s=n.get(t)||null;if(null!==s)return s;if(s=e.get(t),null!==s)return n.set(t,s),s;let i=!1,r=[];for(let s=0;s<r.length;s++){const o=H(t.getParent(s),e,n);if(i||o!==t.getParent(s)){if(!i){r=[];for(let e=0;e<t.length;e++)r[e]=t.getParent(e);i=!0}r[s]=o}}if(!i)return e.add(t),n.set(t,t),t;let o=null;return o=0===r.length?M.EMPTY:1===r.length?B.create(r[0],t.getReturnState(0)):new U(r,t.returnStates),e.add(o),n.set(o,o),n.set(t,o),o}function K(t,e,n,s){if(t===e)return t;if(t instanceof B&&e instanceof B)return function(t,e,n,s){if(null!==s){let n=s.get(t,e);if(null!==n)return n;if(n=s.get(e,t),null!==n)return n}const i=function(t,e,n){if(n){if(t===M.EMPTY)return M.EMPTY;if(e===M.EMPTY)return M.EMPTY}else{if(t===M.EMPTY&&e===M.EMPTY)return M.EMPTY;if(t===M.EMPTY){const t=[e.returnState,M.EMPTY_RETURN_STATE],n=[e.parentCtx,null];return new U(n,t)}if(e===M.EMPTY){const e=[t.returnState,M.EMPTY_RETURN_STATE],n=[t.parentCtx,null];return new U(n,e)}}return null}(t,e,n);if(null!==i)return null!==s&&s.set(t,e,i),i;if(t.returnState===e.returnState){const i=K(t.parentCtx,e.parentCtx,n,s);if(i===t.parentCtx)return t;if(i===e.parentCtx)return e;const r=B.create(i,t.returnState);return null!==s&&s.set(t,e,r),r}{let n=null;if((t===e||null!==t.parentCtx&&t.parentCtx===e.parentCtx)&&(n=t.parentCtx),null!==n){const i=[t.returnState,e.returnState];t.returnState>e.returnState&&(i[0]=e.returnState,i[1]=t.returnState);const r=new U([n,n],i);return null!==s&&s.set(t,e,r),r}const i=[t.returnState,e.returnState];let r=[t.parentCtx,e.parentCtx];t.returnState>e.returnState&&(i[0]=e.returnState,i[1]=t.returnState,r=[e.parentCtx,t.parentCtx]);const o=new U(r,i);return null!==s&&s.set(t,e,o),o}}(t,e,n,s);if(n){if(t instanceof V)return t;if(e instanceof V)return e}return t instanceof B&&(t=new U([t.getParent()],[t.returnState])),e instanceof B&&(e=new U([e.getParent()],[e.returnState])),function(t,e,n,s){if(null!==s){let n=s.get(t,e);if(null!==n)return M.trace_atn_sim&&console.log("mergeArrays a="+t+",b="+e+" -> previous"),n;if(n=s.get(e,t),null!==n)return M.trace_atn_sim&&console.log("mergeArrays a="+t+",b="+e+" -> previous"),n}let i=0,r=0,o=0,a=new Array(t.returnStates.length+e.returnStates.length).fill(0),l=new Array(t.returnStates.length+e.returnStates.length).fill(null);for(;i<t.returnStates.length&&r<e.returnStates.length;){const h=t.parents[i],c=e.parents[r];if(t.returnStates[i]===e.returnStates[r]){const e=t.returnStates[i];e===M.EMPTY_RETURN_STATE&&null===h&&null===c||null!==h&&null!==c&&h===c?(l[o]=h,a[o]=e):(l[o]=K(h,c,n,s),a[o]=e),i+=1,r+=1}else t.returnStates[i]<e.returnStates[r]?(l[o]=h,a[o]=t.returnStates[i],i+=1):(l[o]=c,a[o]=e.returnStates[r],r+=1);o+=1}if(i<t.returnStates.length)for(let e=i;e<t.returnStates.length;e++)l[o]=t.parents[e],a[o]=t.returnStates[e],o+=1;else for(let t=r;t<e.returnStates.length;t++)l[o]=e.parents[t],a[o]=e.returnStates[t],o+=1;if(o<l.length){if(1===o){const n=B.create(l[0],a[0]);return null!==s&&s.set(t,e,n),n}l=l.slice(0,o),a=a.slice(0,o)}const h=new U(l,a);return h.equals(t)?(null!==s&&s.set(t,e,t),M.trace_atn_sim&&console.log("mergeArrays a="+t+",b="+e+" -> a"),t):h.equals(e)?(null!==s&&s.set(t,e,e),M.trace_atn_sim&&console.log("mergeArrays a="+t+",b="+e+" -> b"),e):(function(t){const e=new z;for(let n=0;n<t.length;n++){const s=t[n];e.containsKey(s)||e.set(s,s)}for(let n=0;n<t.length;n++)t[n]=e.get(t[n])}(l),null!==s&&s.set(t,e,h),M.trace_atn_sim&&console.log("mergeArrays a="+t+",b="+e+" -> "+h),h)}(t,e,n,s)}class Y{constructor(){this.data=new Uint32Array(1)}set(t){Y._checkIndex(t),this._resize(t),this.data[t>>>5]|=1<<t%32}get(t){Y._checkIndex(t);const e=t>>>5;return!(e>=this.data.length||!(this.data[e]&1<<t%32))}clear(t){Y._checkIndex(t);const e=t>>>5;e<this.data.length&&(this.data[e]&=~(1<<t))}or(t){const e=Math.min(this.data.length,t.data.length);for(let n=0;n<e;++n)this.data[n]|=t.data[n];if(this.data.length<t.data.length){this._resize((t.data.length<<5)-1);const n=t.data.length;for(let s=e;s<n;++s)this.data[s]=t.data[s]}}values(){const t=new Array(this.length);let e=0;const n=this.data.length;for(let s=0;s<n;++s){let n=this.data[s];for(;0!==n;){const i=n&-n;t[e++]=(s<<5)+Y._bitCount(i-1),n^=i}}return t}minValue(){for(let t=0;t<this.data.length;++t){let e=this.data[t];if(0!==e){let n=0;for(;!(1&e);)n++,e>>=1;return n+32*t}}return 0}hashCode(){return o.hashStuff(this.values())}equals(t){return t instanceof Y&&e(this.data,t.data)}toString(){return"{"+this.values().join(", ")+"}"}get length(){return this.data.map((t=>Y._bitCount(t))).reduce(((t,e)=>t+e),0)}_resize(t){const e=t+32>>>5;if(e<=this.data.length)return;const n=new Uint32Array(e);n.set(this.data),n.fill(0,this.data.length),this.data=n}static _checkIndex(t){if(t<0)throw new RangeError("index cannot be negative")}static _bitCount(t){return t=(t=(858993459&(t-=t>>1&1431655765))+(t>>2&858993459))+(t>>4)&252645135,t+=t>>8,0+(t+=t>>16)&63}}class G{constructor(t){this.atn=t}getDecisionLookahead(t){if(null===t)return null;const e=t.transitions.length,n=[];for(let s=0;s<e;s++){n[s]=new m;const e=new u,i=!1;this._LOOK(t.transition(s).target,null,M.EMPTY,n[s],e,new Y,i,!1),(0===n[s].length||n[s].contains(G.HIT_PRED))&&(n[s]=null)}return n}LOOK(t,e,n){const s=new m,i=null!==(n=n||null)?q(t.atn,n):null;return this._LOOK(t,e,i,s,new u,new Y,!0,!0),s}_LOOK(e,n,s,i,r,o,a,l){const h=new T({state:e,alt:0,context:s},null);if(!r.has(h)){if(r.add(h),e===n){if(null===s)return void i.addOne(t.EPSILON);if(s.isEmpty()&&l)return void i.addOne(t.EOF)}if(e instanceof _){if(null===s)return void i.addOne(t.EPSILON);if(s.isEmpty()&&l)return void i.addOne(t.EOF);if(s!==M.EMPTY){const t=o.get(e.ruleIndex);try{o.clear(e.ruleIndex);for(let t=0;t<s.length;t++){const e=this.atn.states[s.getReturnState(t)];this._LOOK(e,n,s.getParent(t),i,r,o,a,l)}}finally{t&&o.set(e.ruleIndex)}return}}for(let h=0;h<e.transitions.length;h++){const c=e.transitions[h];if(c.constructor===A){if(o.get(c.target.ruleIndex))continue;const t=B.create(s,c.followState.stateNumber);try{o.set(c.target.ruleIndex),this._LOOK(c.target,n,t,i,r,o,a,l)}finally{o.clear(c.target.ruleIndex)}}else if(c instanceof y)a?this._LOOK(c.target,n,s,i,r,o,a,l):i.addOne(G.HIT_PRED);else if(c.isEpsilon)this._LOOK(c.target,n,s,i,r,o,a,l);else if(c.constructor===I)i.addRange(t.MIN_USER_TOKEN_TYPE,this.atn.maxTokenType);else{let e=c.label;null!==e&&(c instanceof k&&(e=e.complement(t.MIN_USER_TOKEN_TYPE,this.atn.maxTokenType)),i.addSet(e))}}}}}G.HIT_PRED=t.INVALID_TYPE;class j{constructor(t,e){this.grammarType=t,this.maxTokenType=e,this.states=[],this.decisionToState=[],this.ruleToStartState=[],this.ruleToStopState=null,this.modeNameToStartState={},this.ruleToTokenType=null,this.lexerActions=null,this.modeToStartState=[]}nextTokensInContext(t,e){return new G(this).LOOK(t,null,e)}nextTokensNoContext(t){return null!==t.nextTokenWithinRule||(t.nextTokenWithinRule=this.nextTokensInContext(t,null),t.nextTokenWithinRule.readOnly=!0),t.nextTokenWithinRule}nextTokens(t,e){return void 0===e?this.nextTokensNoContext(t):this.nextTokensInContext(t,e)}addState(t){null!==t&&(t.atn=this,t.stateNumber=this.states.length),this.states.push(t)}removeState(t){this.states[t.stateNumber]=null}defineDecisionState(t){return this.decisionToState.push(t),t.decision=this.decisionToState.length-1,t.decision}getDecisionState(t){return 0===this.decisionToState.length?null:this.decisionToState[t]}getExpectedTokens(e,n){if(e<0||e>=this.states.length)throw"Invalid state number.";const s=this.states[e];let i=this.nextTokens(s);if(!i.contains(t.EPSILON))return i;const r=new m;for(r.addSet(i),r.removeOne(t.EPSILON);null!==n&&n.invokingState>=0&&i.contains(t.EPSILON);){const e=this.states[n.invokingState].transitions[0];i=this.nextTokens(e.followState),r.addSet(i),r.removeOne(t.EPSILON),n=n.parentCtx}return i.contains(t.EPSILON)&&r.addOne(t.EOF),r}}j.INVALID_ALT_NUMBER=0;class W extends E{constructor(){super(),this.stateType=E.BASIC}}class $ extends E{constructor(){return super(),this.decision=-1,this.nonGreedy=!1,this}}class X extends ${constructor(){return super(),this.endState=null,this}}class J extends E{constructor(){return super(),this.stateType=E.BLOCK_END,this.startState=null,this}}class Q extends E{constructor(){return super(),this.stateType=E.LOOP_END,this.loopBackState=null,this}}class Z extends E{constructor(){return super(),this.stateType=E.RULE_START,this.stopState=null,this.isPrecedenceRule=!1,this}}class tt extends ${constructor(){return super(),this.stateType=E.TOKEN_START,this}}class et extends ${constructor(){return super(),this.stateType=E.PLUS_LOOP_BACK,this}}class nt extends E{constructor(){return super(),this.stateType=E.STAR_LOOP_BACK,this}}class st extends ${constructor(){return super(),this.stateType=E.STAR_LOOP_ENTRY,this.loopBackState=null,this.isPrecedenceDecision=null,this}}class it extends X{constructor(){return super(),this.stateType=E.PLUS_BLOCK_START,this.loopBackState=null,this}}class rt extends X{constructor(){return super(),this.stateType=E.STAR_BLOCK_START,this}}class ot extends X{constructor(){return super(),this.stateType=E.BLOCK_START,this}}class at extends C{constructor(t,e){super(t),this.label_=e,this.label=this.makeLabel(),this.serializationType=C.ATOM}makeLabel(){const t=new m;return t.addOne(this.label_),t}matches(t,e,n){return this.label_===t}toString(){return this.label_}}class lt extends C{constructor(t,e,n){super(t),this.serializationType=C.RANGE,this.start=e,this.stop=n,this.label=this.makeLabel()}makeLabel(){const t=new m;return t.addRange(this.start,this.stop),t}matches(t,e,n){return t>=this.start&&t<=this.stop}toString(){return"'"+String.fromCharCode(this.start)+"'..'"+String.fromCharCode(this.stop)+"'"}}class ht extends C{constructor(t,e,n,s){super(t),this.serializationType=C.ACTION,this.ruleIndex=e,this.actionIndex=void 0===n?-1:n,this.isCtxDependent=void 0!==s&&s,this.isEpsilon=!0}matches(t,e,n){return!1}toString(){return"action_"+this.ruleIndex+":"+this.actionIndex}}class ct extends C{constructor(t,e){super(t),this.serializationType=C.EPSILON,this.isEpsilon=!0,this.outermostPrecedenceReturn=e}matches(t,e,n){return!1}toString(){return"epsilon"}}class ut extends d{constructor(t,e,n){super(),this.ruleIndex=void 0===t?-1:t,this.predIndex=void 0===e?-1:e,this.isCtxDependent=void 0!==n&&n}evaluate(t,e){const n=this.isCtxDependent?e:null;return t.sempred(n,this.ruleIndex,this.predIndex)}updateHashCode(t){t.update(this.ruleIndex,this.predIndex,this.isCtxDependent)}equals(t){return this===t||t instanceof ut&&this.ruleIndex===t.ruleIndex&&this.predIndex===t.predIndex&&this.isCtxDependent===t.isCtxDependent}toString(){return"{"+this.ruleIndex+":"+this.predIndex+"}?"}}d.NONE=new ut;class dt extends y{constructor(t,e,n,s){super(t),this.serializationType=C.PREDICATE,this.ruleIndex=e,this.predIndex=n,this.isCtxDependent=s,this.isEpsilon=!0}matches(t,e,n){return!1}getPredicate(){return new ut(this.ruleIndex,this.predIndex,this.isCtxDependent)}toString(){return"pred_"+this.ruleIndex+":"+this.predIndex}}class gt extends d{constructor(t){super(),this.precedence=void 0===t?0:t}evaluate(t,e){return t.precpred(e,this.precedence)}evalPrecedence(t,e){return t.precpred(e,this.precedence)?d.NONE:null}compareTo(t){return this.precedence-t.precedence}updateHashCode(t){t.update(this.precedence)}equals(t){return this===t||t instanceof gt&&this.precedence===t.precedence}toString(){return"{"+this.precedence+">=prec}?"}}d.PrecedencePredicate=gt;class pt extends y{constructor(t,e){super(t),this.serializationType=C.PRECEDENCE,this.precedence=e,this.isEpsilon=!0}matches(t,e,n){return!1}getPredicate(){return new gt(this.precedence)}toString(){return this.precedence+" >= _p"}}class ft{constructor(t){void 0===t&&(t=null),this.readOnly=!1,this.verifyATN=null===t||t.verifyATN,this.generateRuleBypassTransitions=null!==t&&t.generateRuleBypassTransitions}}ft.defaultOptions=new ft,ft.defaultOptions.readOnly=!0;class xt{constructor(t){this.actionType=t,this.isPositionDependent=!1}hashCode(){const t=new o;return this.updateHashCode(t),t.finish()}updateHashCode(t){t.update(this.actionType)}equals(t){return this===t}}class Tt extends xt{constructor(){super(6)}execute(t){t.skip()}toString(){return"skip"}}Tt.INSTANCE=new Tt;class St extends xt{constructor(t){super(0),this.channel=t}execute(t){t._channel=this.channel}updateHashCode(t){t.update(this.actionType,this.channel)}equals(t){return this===t||t instanceof St&&this.channel===t.channel}toString(){return"channel("+this.channel+")"}}class mt extends xt{constructor(t,e){super(1),this.ruleIndex=t,this.actionIndex=e,this.isPositionDependent=!0}execute(t){t.action(null,this.ruleIndex,this.actionIndex)}updateHashCode(t){t.update(this.actionType,this.ruleIndex,this.actionIndex)}equals(t){return this===t||t instanceof mt&&this.ruleIndex===t.ruleIndex&&this.actionIndex===t.actionIndex}}class Et extends xt{constructor(){super(3)}execute(t){t.more()}toString(){return"more"}}Et.INSTANCE=new Et;class _t extends xt{constructor(t){super(7),this.type=t}execute(t){t.type=this.type}updateHashCode(t){t.update(this.actionType,this.type)}equals(t){return this===t||t instanceof _t&&this.type===t.type}toString(){return"type("+this.type+")"}}class Ct extends xt{constructor(t){super(5),this.mode=t}execute(t){t.pushMode(this.mode)}updateHashCode(t){t.update(this.actionType,this.mode)}equals(t){return this===t||t instanceof Ct&&this.mode===t.mode}toString(){return"pushMode("+this.mode+")"}}class At extends xt{constructor(){super(4)}execute(t){t.popMode()}toString(){return"popMode"}}At.INSTANCE=new At;class Nt extends xt{constructor(t){super(2),this.mode=t}execute(t){t.setMode(this.mode)}updateHashCode(t){t.update(this.actionType,this.mode)}equals(t){return this===t||t instanceof Nt&&this.mode===t.mode}toString(){return"mode("+this.mode+")"}}function kt(t,e){const n=[];return n[t-1]=e,n.map((function(t){return e}))}class It{constructor(t){null==t&&(t=ft.defaultOptions),this.deserializationOptions=t,this.stateFactories=null,this.actionFactories=null}deserialize(t){const e=this.reset(t);this.checkVersion(e),e&&this.skipUUID();const n=this.readATN();this.readStates(n,e),this.readRules(n,e),this.readModes(n);const s=[];return this.readSets(n,s,this.readInt.bind(this)),e&&this.readSets(n,s,this.readInt32.bind(this)),this.readEdges(n,s),this.readDecisions(n),this.readLexerActions(n,e),this.markPrecedenceDecisions(n),this.verifyATN(n),this.deserializationOptions.generateRuleBypassTransitions&&1===n.grammarType&&(this.generateRuleBypassTransitions(n),this.verifyATN(n)),n}reset(t){if(3===(t.charCodeAt?t.charCodeAt(0):t[0])){const e=function(t){const e=t.charCodeAt(0);return e>1?e-2:e+65534},n=t.split("").map(e);return n[0]=t.charCodeAt(0),this.data=n,this.pos=0,!0}return this.data=t,this.pos=0,!1}skipUUID(){let t=0;for(;t++<8;)this.readInt()}checkVersion(t){const e=this.readInt();if(!t&&4!==e)throw"Could not deserialize ATN with version "+e+" (expected 4)."}readATN(){const t=this.readInt(),e=this.readInt();return new j(t,e)}readStates(t,e){let n,s,i;const r=[],o=[],a=this.readInt();for(let n=0;n<a;n++){const n=this.readInt();if(n===E.INVALID_TYPE){t.addState(null);continue}let s=this.readInt();e&&65535===s&&(s=-1);const i=this.stateFactory(n,s);if(n===E.LOOP_END){const t=this.readInt();r.push([i,t])}else if(i instanceof X){const t=this.readInt();o.push([i,t])}t.addState(i)}for(n=0;n<r.length;n++)s=r[n],s[0].loopBackState=t.states[s[1]];for(n=0;n<o.length;n++)s=o[n],s[0].endState=t.states[s[1]];let l=this.readInt();for(n=0;n<l;n++)i=this.readInt(),t.states[i].nonGreedy=!0;let h=this.readInt();for(n=0;n<h;n++)i=this.readInt(),t.states[i].isPrecedenceRule=!0}readRules(e,n){let s;const i=this.readInt();for(0===e.grammarType&&(e.ruleToTokenType=kt(i,0)),e.ruleToStartState=kt(i,0),s=0;s<i;s++){const i=this.readInt();if(e.ruleToStartState[s]=e.states[i],0===e.grammarType){let i=this.readInt();n&&65535===i&&(i=t.EOF),e.ruleToTokenType[s]=i}}for(e.ruleToStopState=kt(i,0),s=0;s<e.states.length;s++){const t=e.states[s];t instanceof _&&(e.ruleToStopState[t.ruleIndex]=t,e.ruleToStartState[t.ruleIndex].stopState=t)}}readModes(t){const e=this.readInt();for(let n=0;n<e;n++){let e=this.readInt();t.modeToStartState.push(t.states[e])}}readSets(t,e,n){const s=this.readInt();for(let t=0;t<s;t++){const t=new m;e.push(t);const s=this.readInt();0!==this.readInt()&&t.addOne(-1);for(let e=0;e<s;e++){const e=n(),s=n();t.addRange(e,s)}}}readEdges(t,e){let n,s,i,r,o;const a=this.readInt();for(n=0;n<a;n++){const n=this.readInt(),s=this.readInt(),i=this.readInt(),o=this.readInt(),a=this.readInt(),l=this.readInt();r=this.edgeFactory(t,i,n,s,o,a,l,e),t.states[n].addTransition(r)}for(n=0;n<t.states.length;n++)for(i=t.states[n],s=0;s<i.transitions.length;s++){const e=i.transitions[s];if(!(e instanceof A))continue;let n=-1;t.ruleToStartState[e.target.ruleIndex].isPrecedenceRule&&0===e.precedence&&(n=e.target.ruleIndex),r=new ct(e.followState,n),t.ruleToStopState[e.target.ruleIndex].addTransition(r)}for(n=0;n<t.states.length;n++){if(i=t.states[n],i instanceof X){if(null===i.endState)throw"IllegalState";if(null!==i.endState.startState)throw"IllegalState";i.endState.startState=i}if(i instanceof et)for(s=0;s<i.transitions.length;s++)o=i.transitions[s].target,o instanceof it&&(o.loopBackState=i);else if(i instanceof nt)for(s=0;s<i.transitions.length;s++)o=i.transitions[s].target,o instanceof st&&(o.loopBackState=i)}}readDecisions(t){const e=this.readInt();for(let n=0;n<e;n++){const e=this.readInt(),s=t.states[e];t.decisionToState.push(s),s.decision=n}}readLexerActions(t,e){if(0===t.grammarType){const n=this.readInt();t.lexerActions=kt(n,null);for(let s=0;s<n;s++){const n=this.readInt();let i=this.readInt();e&&65535===i&&(i=-1);let r=this.readInt();e&&65535===r&&(r=-1),t.lexerActions[s]=this.lexerActionFactory(n,i,r)}}}generateRuleBypassTransitions(t){let e;const n=t.ruleToStartState.length;for(e=0;e<n;e++)t.ruleToTokenType[e]=t.maxTokenType+e+1;for(e=0;e<n;e++)this.generateRuleBypassTransition(t,e)}generateRuleBypassTransition(t,e){let n,s;const i=new ot;i.ruleIndex=e,t.addState(i);const r=new J;r.ruleIndex=e,t.addState(r),i.endState=r,t.defineDecisionState(i),r.startState=i;let o=null,a=null;if(t.ruleToStartState[e].isPrecedenceRule){for(a=null,n=0;n<t.states.length;n++)if(s=t.states[n],this.stateIsEndStateFor(s,e)){a=s,o=s.loopBackState.transitions[0];break}if(null===o)throw"Couldn't identify final state of the precedence rule prefix section."}else a=t.ruleToStopState[e];for(n=0;n<t.states.length;n++){s=t.states[n];for(let t=0;t<s.transitions.length;t++){const e=s.transitions[t];e!==o&&e.target===a&&(e.target=r)}}const l=t.ruleToStartState[e],h=l.transitions.length;for(;h>0;)i.addTransition(l.transitions[h-1]),l.transitions=l.transitions.slice(-1);t.ruleToStartState[e].addTransition(new ct(i)),r.addTransition(new ct(a));const c=new W;t.addState(c),c.addTransition(new at(r,t.ruleToTokenType[e])),i.addTransition(new ct(c))}stateIsEndStateFor(t,e){if(t.ruleIndex!==e)return null;if(!(t instanceof st))return null;const n=t.transitions[t.transitions.length-1].target;return n instanceof Q&&n.epsilonOnlyTransitions&&n.transitions[0].target instanceof _?t:null}markPrecedenceDecisions(t){for(let e=0;e<t.states.length;e++){const n=t.states[e];if(n instanceof st&&t.ruleToStartState[n.ruleIndex].isPrecedenceRule){const t=n.transitions[n.transitions.length-1].target;t instanceof Q&&t.epsilonOnlyTransitions&&t.transitions[0].target instanceof _&&(n.isPrecedenceDecision=!0)}}}verifyATN(t){if(this.deserializationOptions.verifyATN)for(let e=0;e<t.states.length;e++){const n=t.states[e];if(null!==n)if(this.checkCondition(n.epsilonOnlyTransitions||n.transitions.length<=1),n instanceof it)this.checkCondition(null!==n.loopBackState);else if(n instanceof st)if(this.checkCondition(null!==n.loopBackState),this.checkCondition(2===n.transitions.length),n.transitions[0].target instanceof rt)this.checkCondition(n.transitions[1].target instanceof Q),this.checkCondition(!n.nonGreedy);else{if(!(n.transitions[0].target instanceof Q))throw"IllegalState";this.checkCondition(n.transitions[1].target instanceof rt),this.checkCondition(n.nonGreedy)}else n instanceof nt?(this.checkCondition(1===n.transitions.length),this.checkCondition(n.transitions[0].target instanceof st)):n instanceof Q?this.checkCondition(null!==n.loopBackState):n instanceof Z?this.checkCondition(null!==n.stopState):n instanceof X?this.checkCondition(null!==n.endState):n instanceof J?this.checkCondition(null!==n.startState):n instanceof $?this.checkCondition(n.transitions.length<=1||n.decision>=0):this.checkCondition(n.transitions.length<=1||n instanceof _)}}checkCondition(t,e){if(!t)throw null==e&&(e="IllegalState"),e}readInt(){return this.data[this.pos++]}readInt32(){return this.readInt()|this.readInt()<<16}edgeFactory(e,n,s,i,r,o,a,l){const h=e.states[i];switch(n){case C.EPSILON:return new ct(h);case C.RANGE:return new lt(h,0!==a?t.EOF:r,o);case C.RULE:return new A(e.states[r],o,a,h);case C.PREDICATE:return new dt(h,r,o,0!==a);case C.PRECEDENCE:return new pt(h,r);case C.ATOM:return new at(h,0!==a?t.EOF:r);case C.ACTION:return new ht(h,r,o,0!==a);case C.SET:return new N(h,l[r]);case C.NOT_SET:return new k(h,l[r]);case C.WILDCARD:return new I(h);default:throw"The specified transition type: "+n+" is not valid."}}stateFactory(t,e){if(null===this.stateFactories){const t=[];t[E.INVALID_TYPE]=null,t[E.BASIC]=()=>new W,t[E.RULE_START]=()=>new Z,t[E.BLOCK_START]=()=>new ot,t[E.PLUS_BLOCK_START]=()=>new it,t[E.STAR_BLOCK_START]=()=>new rt,t[E.TOKEN_START]=()=>new tt,t[E.RULE_STOP]=()=>new _,t[E.BLOCK_END]=()=>new J,t[E.STAR_LOOP_BACK]=()=>new nt,t[E.STAR_LOOP_ENTRY]=()=>new st,t[E.PLUS_LOOP_BACK]=()=>new et,t[E.LOOP_END]=()=>new Q,this.stateFactories=t}if(t>this.stateFactories.length||null===this.stateFactories[t])throw"The specified state type "+t+" is not valid.";{const n=this.stateFactories[t]();if(null!==n)return n.ruleIndex=e,n}}lexerActionFactory(t,e,n){if(null===this.actionFactories){const t=[];t[0]=(t,e)=>new St(t),t[1]=(t,e)=>new mt(t,e),t[2]=(t,e)=>new Nt(t),t[3]=(t,e)=>Et.INSTANCE,t[4]=(t,e)=>At.INSTANCE,t[5]=(t,e)=>new Ct(t),t[6]=(t,e)=>Tt.INSTANCE,t[7]=(t,e)=>new _t(t),this.actionFactories=t}if(t>this.actionFactories.length||null===this.actionFactories[t])throw"The specified lexer action type "+t+" is not valid.";return this.actionFactories[t](e,n)}}class yt{syntaxError(t,e,n,s,i,r){}reportAmbiguity(t,e,n,s,i,r,o){}reportAttemptingFullContext(t,e,n,s,i,r){}reportContextSensitivity(t,e,n,s,i,r){}}class Lt extends yt{constructor(){super()}syntaxError(t,e,n,s,i,r){console.error("line "+n+":"+s+" "+i)}}Lt.INSTANCE=new Lt;class Ot extends yt{constructor(t){if(super(),null===t)throw"delegates";return this.delegates=t,this}syntaxError(t,e,n,s,i,r){this.delegates.map((o=>o.syntaxError(t,e,n,s,i,r)))}reportAmbiguity(t,e,n,s,i,r,o){this.delegates.map((a=>a.reportAmbiguity(t,e,n,s,i,r,o)))}reportAttemptingFullContext(t,e,n,s,i,r){this.delegates.map((o=>o.reportAttemptingFullContext(t,e,n,s,i,r)))}reportContextSensitivity(t,e,n,s,i,r){this.delegates.map((o=>o.reportContextSensitivity(t,e,n,s,i,r)))}}class Rt{constructor(){this._listeners=[Lt.INSTANCE],this._interp=null,this._stateNumber=-1}checkVersion(t){const e="4.13.2";e!==t&&console.log("ANTLR runtime and generated code versions disagree: "+e+"!="+t)}addErrorListener(t){this._listeners.push(t)}removeErrorListeners(){this._listeners=[]}getLiteralNames(){return Object.getPrototypeOf(this).constructor.literalNames||[]}getSymbolicNames(){return Object.getPrototypeOf(this).constructor.symbolicNames||[]}getTokenNames(){if(!this.tokenNames){const t=this.getLiteralNames(),e=this.getSymbolicNames(),n=t.length>e.length?t.length:e.length;this.tokenNames=[];for(let s=0;s<n;s++)this.tokenNames[s]=t[s]||e[s]||"<INVALID"}return this.tokenNames}getTokenTypeMap(){const e=this.getTokenNames();if(null===e)throw"The current recognizer does not provide a list of token names.";let n=this.tokenTypeMapCache[e];return void 0===n&&(n=e.reduce((function(t,e,n){t[e]=n})),n.EOF=t.EOF,this.tokenTypeMapCache[e]=n),n}getRuleIndexMap(){const t=this.ruleNames;if(null===t)throw"The current recognizer does not provide a list of rule names.";let e=this.ruleIndexMapCache[t];return void 0===e&&(e=t.reduce((function(t,e,n){t[e]=n})),this.ruleIndexMapCache[t]=e),e}getTokenType(e){const n=this.getTokenTypeMap()[e];return void 0!==n?n:t.INVALID_TYPE}getErrorHeader(t){return"line "+t.getOffendingToken().line+":"+t.getOffendingToken().column}getTokenErrorDisplay(e){if(null===e)return"<no token>";let n=e.text;return null===n&&(n=e.type===t.EOF?"<EOF>":"<"+e.type+">"),n=n.replace("\n","\\n").replace("\r","\\r").replace("\t","\\t"),"'"+n+"'"}getErrorListenerDispatch(){return console.warn("Calling deprecated method in Recognizer class: getErrorListenerDispatch()"),this.getErrorListener()}getErrorListener(){return new Ot(this._listeners)}sempred(t,e,n){return!0}precpred(t,e){return!0}get atn(){return this._interp.atn}get state(){return this._stateNumber}set state(t){this._stateNumber=t}}Rt.tokenTypeMapCache={},Rt.ruleIndexMapCache={};class vt extends t{constructor(e,n,s,i,r){super(),this.source=void 0!==e?e:vt.EMPTY_SOURCE,this.type=void 0!==n?n:null,this.channel=void 0!==s?s:t.DEFAULT_CHANNEL,this.start=void 0!==i?i:-1,this.stop=void 0!==r?r:-1,this.tokenIndex=-1,null!==this.source[0]?(this.line=e[0].line,this.column=e[0].column):this.column=-1}clone(){const t=new vt(this.source,this.type,this.channel,this.start,this.stop);return t.tokenIndex=this.tokenIndex,t.line=this.line,t.column=this.column,t.text=this.text,t}cloneWithType(e){const n=new vt(this.source,e,this.channel,this.start,this.stop);return n.tokenIndex=this.tokenIndex,n.line=this.line,n.column=this.column,e===t.EOF&&(n.text=""),n}toString(){let t=this.text;return t=null!==t?t.replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/\t/g,"\\t"):"<no text>","[@"+this.tokenIndex+","+this.start+":"+this.stop+"='"+t+"',<"+this.type+">"+(this.channel>0?",channel="+this.channel:"")+","+this.line+":"+this.column+"]"}get text(){if(null!==this._text)return this._text;const t=this.getInputStream();if(null===t)return null;const e=t.size;return this.start<e&&this.stop<e?t.getText(this.start,this.stop):"<EOF>"}set text(t){this._text=t}}vt.EMPTY_SOURCE=[null,null];class wt{}class Pt extends wt{constructor(t){super(),this.copyText=void 0!==t&&t}create(t,e,n,s,i,r,o,a){const l=new vt(t,e,s,i,r);return l.line=o,l.column=a,null!==n?l.text=n:this.copyText&&null!==t[1]&&(l.text=t[1].getText(i,r)),l}createThin(t,e){const n=new vt(null,t);return n.text=e,n}}Pt.DEFAULT=new Pt;class bt extends Error{constructor(t){super(t.message),Error.captureStackTrace&&Error.captureStackTrace(this,bt),this.message=t.message,this.recognizer=t.recognizer,this.input=t.input,this.ctx=t.ctx,this.offendingToken=null,this.offendingState=-1,null!==this.recognizer&&(this.offendingState=this.recognizer.state)}getExpectedTokens(){return null!==this.recognizer?this.recognizer.atn.getExpectedTokens(this.offendingState,this.ctx):null}toString(){return this.message}}class Dt extends bt{constructor(t,e,n,s){super({message:"",recognizer:t,input:e,ctx:null}),this.startIndex=n,this.deadEndConfigs=s}toString(){let t="";return this.startIndex>=0&&this.startIndex<this.input.size&&(t=this.input.getText(new S(this.startIndex,this.startIndex))),"LexerNoViableAltException"+t}}class Ft extends Rt{constructor(e){super(),this._input=e,this._factory=Pt.DEFAULT,this._tokenFactorySourcePair=[this,e],this._interp=null,this._token=null,this._tokenStartCharIndex=-1,this._tokenStartLine=-1,this._tokenStartColumn=-1,this._hitEOF=!1,this._channel=t.DEFAULT_CHANNEL,this._type=t.INVALID_TYPE,this._modeStack=[],this._mode=Ft.DEFAULT_MODE,this._text=null}reset(){null!==this._input&&this._input.seek(0),this._token=null,this._type=t.INVALID_TYPE,this._channel=t.DEFAULT_CHANNEL,this._tokenStartCharIndex=-1,this._tokenStartColumn=-1,this._tokenStartLine=-1,this._text=null,this._hitEOF=!1,this._mode=Ft.DEFAULT_MODE,this._modeStack=[],this._interp.reset()}nextToken(){if(null===this._input)throw"nextToken requires a non-null input stream.";const e=this._input.mark();try{for(;;){if(this._hitEOF)return this.emitEOF(),this._token;this._token=null,this._channel=t.DEFAULT_CHANNEL,this._tokenStartCharIndex=this._input.index,this._tokenStartColumn=this._interp.column,this._tokenStartLine=this._interp.line,this._text=null;let e=!1;for(;;){this._type=t.INVALID_TYPE;let n=Ft.SKIP;try{n=this._interp.match(this._input,this._mode)}catch(t){if(!(t instanceof bt))throw console.log(t.stack),t;this.notifyListeners(t),this.recover(t)}if(this._input.LA(1)===t.EOF&&(this._hitEOF=!0),this._type===t.INVALID_TYPE&&(this._type=n),this._type===Ft.SKIP){e=!0;break}if(this._type!==Ft.MORE)break}if(!e)return null===this._token&&this.emit(),this._token}}finally{this._input.release(e)}}skip(){this._type=Ft.SKIP}more(){this._type=Ft.MORE}mode(t){console.warn("Calling deprecated method in Lexer class: mode(...)"),this.setMode(t)}setMode(t){this._mode=t}getMode(){return this._mode}getModeStack(){return this._modeStack}pushMode(t){this._interp.debug&&console.log("pushMode "+t),this._modeStack.push(this._mode),this.setMode(t)}popMode(){if(0===this._modeStack.length)throw"Empty Stack";return this._interp.debug&&console.log("popMode back to "+this._modeStack.slice(0,-1)),this.setMode(this._modeStack.pop()),this._mode}emitToken(t){this._token=t}emit(){const t=this._factory.create(this._tokenFactorySourcePair,this._type,this._text,this._channel,this._tokenStartCharIndex,this.getCharIndex()-1,this._tokenStartLine,this._tokenStartColumn);return this.emitToken(t),t}emitEOF(){const e=this.column,n=this.line,s=this._factory.create(this._tokenFactorySourcePair,t.EOF,null,t.DEFAULT_CHANNEL,this._input.index,this._input.index-1,n,e);return this.emitToken(s),s}getCharIndex(){return this._input.index}getAllTokens(){const e=[];let n=this.nextToken();for(;n.type!==t.EOF;)e.push(n),n=this.nextToken();return e}notifyListeners(t){const e=this._tokenStartCharIndex,n=this._input.index,s=this._input.getText(e,n),i="token recognition error at: '"+this.getErrorDisplay(s)+"'";this.getErrorListener().syntaxError(this,null,this._tokenStartLine,this._tokenStartColumn,i,t)}getErrorDisplay(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n]);return e.join("")}getErrorDisplayForChar(e){return e.charCodeAt(0)===t.EOF?"<EOF>":"\n"===e?"\\n":"\t"===e?"\\t":"\r"===e?"\\r":e}getCharErrorDisplay(t){return"'"+this.getErrorDisplayForChar(t)+"'"}recover(e){this._input.LA(1)!==t.EOF&&(e instanceof Dt?this._interp.consume(this._input):this._input.consume())}get inputStream(){return this._input}set inputStream(t){this._input=null,this._tokenFactorySourcePair=[this,this._input],this.reset(),this._input=t,this._tokenFactorySourcePair=[this,this._input]}get sourceName(){return this._input.sourceName}get type(){return this._type}set type(t){this._type=t}get line(){return this._interp.line}set line(t){this._interp.line=t}get column(){return this._interp.column}set column(t){this._interp.column=t}get text(){return null!==this._text?this._text:this._interp.getText(this._input)}set text(t){this._text=t}}function Mt(t){return t.hashCodeForConfigSet()}function Ut(t,e){return t===e||null!==t&&null!==e&&t.equalsForConfigSet(e)}Ft.DEFAULT_MODE=0,Ft.MORE=-2,Ft.SKIP=-3,Ft.DEFAULT_TOKEN_CHANNEL=t.DEFAULT_CHANNEL,Ft.HIDDEN=t.HIDDEN_CHANNEL,Ft.MIN_CHAR_VALUE=0,Ft.MAX_CHAR_VALUE=1114111;class Bt{constructor(t){this.configLookup=new u(Mt,Ut),this.fullCtx=void 0===t||t,this.readOnly=!1,this.configs=[],this.uniqueAlt=0,this.conflictingAlts=null,this.hasSemanticContext=!1,this.dipsIntoOuterContext=!1,this.cachedHashCode=-1}add(t,e){if(void 0===e&&(e=null),this.readOnly)throw"This set is readonly";t.semanticContext!==d.NONE&&(this.hasSemanticContext=!0),t.reachesIntoOuterContext>0&&(this.dipsIntoOuterContext=!0);const n=this.configLookup.getOrAdd(t);if(n===t)return this.cachedHashCode=-1,this.configs.push(t),!0;const s=!this.fullCtx,i=K(n.context,t.context,s,e);return n.reachesIntoOuterContext=Math.max(n.reachesIntoOuterContext,t.reachesIntoOuterContext),t.precedenceFilterSuppressed&&(n.precedenceFilterSuppressed=!0),n.context=i,!0}getStates(){const t=new u;for(let e=0;e<this.configs.length;e++)t.add(this.configs[e].state);return t}getPredicates(){const t=[];for(let e=0;e<this.configs.length;e++){const n=this.configs[e].semanticContext;n!==d.NONE&&t.push(n.semanticContext)}return t}optimizeConfigs(t){if(this.readOnly)throw"This set is readonly";if(0!==this.configLookup.length)for(let e=0;e<this.configs.length;e++){const n=this.configs[e];n.context=t.getCachedContext(n.context)}}addAll(t){for(let e=0;e<t.length;e++)this.add(t[e]);return!1}equals(t){return this===t||t instanceof Bt&&e(this.configs,t.configs)&&this.fullCtx===t.fullCtx&&this.uniqueAlt===t.uniqueAlt&&this.conflictingAlts===t.conflictingAlts&&this.hasSemanticContext===t.hasSemanticContext&&this.dipsIntoOuterContext===t.dipsIntoOuterContext}hashCode(){const t=new o;return t.update(this.configs),t.finish()}updateHashCode(t){this.readOnly?(-1===this.cachedHashCode&&(this.cachedHashCode=this.hashCode()),t.update(this.cachedHashCode)):t.update(this.hashCode())}isEmpty(){return 0===this.configs.length}contains(t){if(null===this.configLookup)throw"This method is not implemented for readonly sets.";return this.configLookup.contains(t)}containsFast(t){if(null===this.configLookup)throw"This method is not implemented for readonly sets.";return this.configLookup.containsFast(t)}clear(){if(this.readOnly)throw"This set is readonly";this.configs=[],this.cachedHashCode=-1,this.configLookup=new u}setReadonly(t){this.readOnly=t,t&&(this.configLookup=null)}toString(){return c(this.configs)+(this.hasSemanticContext?",hasSemanticContext="+this.hasSemanticContext:"")+(this.uniqueAlt!==j.INVALID_ALT_NUMBER?",uniqueAlt="+this.uniqueAlt:"")+(null!==this.conflictingAlts?",conflictingAlts="+this.conflictingAlts:"")+(this.dipsIntoOuterContext?",dipsIntoOuterContext":"")}get items(){return this.configs}get length(){return this.configs.length}}class Vt{constructor(t,e){return null===t&&(t=-1),null===e&&(e=new Bt),this.stateNumber=t,this.configs=e,this.edges=null,this.isAcceptState=!1,this.prediction=0,this.lexerActionExecutor=null,this.requiresFullContext=!1,this.predicates=null,this}getAltSet(){const t=new u;if(null!==this.configs)for(let e=0;e<this.configs.length;e++){const n=this.configs[e];t.add(n.alt)}return 0===t.length?null:t}equals(t){return this===t||t instanceof Vt&&this.configs.equals(t.configs)}toString(){let t=this.stateNumber+":"+this.configs;return this.isAcceptState&&(t+="=>",null!==this.predicates?t+=this.predicates:t+=this.prediction),t}hashCode(){const t=new o;return t.update(this.configs),t.finish()}}class zt{constructor(t,e){return this.atn=t,this.sharedContextCache=e,this}getCachedContext(t){if(null===this.sharedContextCache)return t;const e=new z;return H(t,this.sharedContextCache,e)}}zt.ERROR=new Vt(2147483647,new Bt);class qt extends Bt{constructor(){super(),this.configLookup=new u}}class Ht extends T{constructor(t,e){super(t,e);const n=t.lexerActionExecutor||null;return this.lexerActionExecutor=n||(null!==e?e.lexerActionExecutor:null),this.passedThroughNonGreedyDecision=null!==e&&this.checkNonGreedyDecision(e,this.state),this.hashCodeForConfigSet=Ht.prototype.hashCode,this.equalsForConfigSet=Ht.prototype.equals,this}updateHashCode(t){t.update(this.state.stateNumber,this.alt,this.context,this.semanticContext,this.passedThroughNonGreedyDecision,this.lexerActionExecutor)}equals(t){return this===t||t instanceof Ht&&this.passedThroughNonGreedyDecision===t.passedThroughNonGreedyDecision&&(this.lexerActionExecutor?this.lexerActionExecutor.equals(t.lexerActionExecutor):!t.lexerActionExecutor)&&super.equals(t)}checkNonGreedyDecision(t,e){return t.passedThroughNonGreedyDecision||e instanceof $&&e.nonGreedy}}class Kt extends xt{constructor(t,e){super(e.actionType),this.offset=t,this.action=e,this.isPositionDependent=!0}execute(t){this.action.execute(t)}updateHashCode(t){t.update(this.actionType,this.offset,this.action)}equals(t){return this===t||t instanceof Kt&&this.offset===t.offset&&this.action===t.action}}class Yt{constructor(t){return this.lexerActions=null===t?[]:t,this.cachedHashCode=o.hashStuff(t),this}fixOffsetBeforeMatch(t){let e=null;for(let n=0;n<this.lexerActions.length;n++)!this.lexerActions[n].isPositionDependent||this.lexerActions[n]instanceof Kt||(null===e&&(e=this.lexerActions.concat([])),e[n]=new Kt(t,this.lexerActions[n]));return null===e?this:new Yt(e)}execute(t,e,n){let s=!1;const i=e.index;try{for(let r=0;r<this.lexerActions.length;r++){let o=this.lexerActions[r];if(o instanceof Kt){const t=o.offset;e.seek(n+t),o=o.action,s=n+t!==i}else o.isPositionDependent&&(e.seek(i),s=!1);o.execute(t)}}finally{s&&e.seek(i)}}hashCode(){return this.cachedHashCode}updateHashCode(t){t.update(this.cachedHashCode)}equals(t){if(this===t)return!0;if(t instanceof Yt){if(this.cachedHashCode!=t.cachedHashCode)return!1;if(this.lexerActions.length!=t.lexerActions.length)return!1;{const e=this.lexerActions.length;for(let n=0;n<e;++n)if(!this.lexerActions[n].equals(t.lexerActions[n]))return!1;return!0}}return!1}static append(t,e){if(null===t)return new Yt([e]);const n=t.lexerActions.concat([e]);return new Yt(n)}}function Gt(t){t.index=-1,t.line=0,t.column=-1,t.dfaState=null}class jt{constructor(){Gt(this)}reset(){Gt(this)}}class Wt extends zt{constructor(t,e,n,s){super(e,s),this.decisionToDFA=n,this.recog=t,this.startIndex=-1,this.line=1,this.column=0,this.mode=Ft.DEFAULT_MODE,this.prevAccept=new jt}copyState(t){this.column=t.column,this.line=t.line,this.mode=t.mode,this.startIndex=t.startIndex}match(t,e){this.mode=e;const n=t.mark();try{this.startIndex=t.index,this.prevAccept.reset();const n=this.decisionToDFA[e];return null===n.s0?this.matchATN(t):this.execATN(t,n.s0)}finally{t.release(n)}}reset(){this.prevAccept.reset(),this.startIndex=-1,this.line=1,this.column=0,this.mode=Ft.DEFAULT_MODE}matchATN(t){const e=this.atn.modeToStartState[this.mode];Wt.debug&&console.log("matchATN mode "+this.mode+" start: "+e);const n=this.mode,s=this.computeStartState(t,e),i=s.hasSemanticContext;s.hasSemanticContext=!1;const r=this.addDFAState(s);i||(this.decisionToDFA[this.mode].s0=r);const o=this.execATN(t,r);return Wt.debug&&console.log("DFA after matchATN: "+this.decisionToDFA[n].toLexerString()),o}execATN(e,n){Wt.debug&&console.log("start state closure="+n.configs),n.isAcceptState&&this.captureSimState(this.prevAccept,e,n);let s=e.LA(1),i=n;for(;;){Wt.debug&&console.log("execATN loop starting closure: "+i.configs);let n=this.getExistingTargetState(i,s);if(null===n&&(n=this.computeTargetState(e,i,s)),n===zt.ERROR)break;if(s!==t.EOF&&this.consume(e),n.isAcceptState&&(this.captureSimState(this.prevAccept,e,n),s===t.EOF))break;s=e.LA(1),i=n}return this.failOrAccept(this.prevAccept,e,i.configs,s)}getExistingTargetState(t,e){if(null===t.edges||e<Wt.MIN_DFA_EDGE||e>Wt.MAX_DFA_EDGE)return null;let n=t.edges[e-Wt.MIN_DFA_EDGE];return void 0===n&&(n=null),Wt.debug&&null!==n&&console.log("reuse state "+t.stateNumber+" edge to "+n.stateNumber),n}computeTargetState(t,e,n){const s=new qt;return this.getReachableConfigSet(t,e.configs,s,n),0===s.items.length?(s.hasSemanticContext||this.addDFAEdge(e,n,zt.ERROR),zt.ERROR):this.addDFAEdge(e,n,null,s)}failOrAccept(e,n,s,i){if(null!==this.prevAccept.dfaState){const t=e.dfaState.lexerActionExecutor;return this.accept(n,t,this.startIndex,e.index,e.line,e.column),e.dfaState.prediction}if(i===t.EOF&&n.index===this.startIndex)return t.EOF;throw new Dt(this.recog,n,this.startIndex,s)}getReachableConfigSet(e,n,s,i){let r=j.INVALID_ALT_NUMBER;for(let o=0;o<n.items.length;o++){const a=n.items[o],l=a.alt===r;if(!l||!a.passedThroughNonGreedyDecision){Wt.debug&&console.log("testing %s at %s\n",this.getTokenName(i),a.toString(this.recog,!0));for(let n=0;n<a.state.transitions.length;n++){const o=a.state.transitions[n],h=this.getReachableTarget(o,i);if(null!==h){let n=a.lexerActionExecutor;null!==n&&(n=n.fixOffsetBeforeMatch(e.index-this.startIndex));const o=i===t.EOF,c=new Ht({state:h,lexerActionExecutor:n},a);this.closure(e,c,s,l,!0,o)&&(r=a.alt)}}}}}accept(t,e,n,s,i,r){Wt.debug&&console.log("ACTION %s\n",e),t.seek(s),this.line=i,this.column=r,null!==e&&null!==this.recog&&e.execute(this.recog,t,n)}getReachableTarget(t,e){return t.matches(e,0,Ft.MAX_CHAR_VALUE)?t.target:null}computeStartState(t,e){const n=M.EMPTY,s=new qt;for(let i=0;i<e.transitions.length;i++){const r=e.transitions[i].target,o=new Ht({state:r,alt:i+1,context:n},null);this.closure(t,o,s,!1,!1,!1)}return s}closure(t,e,n,s,i,r){let o=null;if(Wt.debug&&console.log("closure("+e.toString(this.recog,!0)+")"),e.state instanceof _){if(Wt.debug&&(null!==this.recog?console.log("closure at %s rule stop %s\n",this.recog.ruleNames[e.state.ruleIndex],e):console.log("closure at rule stop %s\n",e)),null===e.context||e.context.hasEmptyPath()){if(null===e.context||e.context.isEmpty())return n.add(e),!0;n.add(new Ht({state:e.state,context:M.EMPTY},e)),s=!0}if(null!==e.context&&!e.context.isEmpty())for(let a=0;a<e.context.length;a++)if(e.context.getReturnState(a)!==M.EMPTY_RETURN_STATE){const l=e.context.getParent(a),h=this.atn.states[e.context.getReturnState(a)];o=new Ht({state:h,context:l},e),s=this.closure(t,o,n,s,i,r)}return s}e.state.epsilonOnlyTransitions||s&&e.passedThroughNonGreedyDecision||n.add(e);for(let a=0;a<e.state.transitions.length;a++){const l=e.state.transitions[a];o=this.getEpsilonTarget(t,e,l,n,i,r),null!==o&&(s=this.closure(t,o,n,s,i,r))}return s}getEpsilonTarget(e,n,s,i,r,o){let a=null;if(s.serializationType===C.RULE){const t=B.create(n.context,s.followState.stateNumber);a=new Ht({state:s.target,context:t},n)}else{if(s.serializationType===C.PRECEDENCE)throw"Precedence predicates are not supported in lexers.";if(s.serializationType===C.PREDICATE)Wt.debug&&console.log("EVAL rule "+s.ruleIndex+":"+s.predIndex),i.hasSemanticContext=!0,this.evaluatePredicate(e,s.ruleIndex,s.predIndex,r)&&(a=new Ht({state:s.target},n));else if(s.serializationType===C.ACTION)if(null===n.context||n.context.hasEmptyPath()){const t=Yt.append(n.lexerActionExecutor,this.atn.lexerActions[s.actionIndex]);a=new Ht({state:s.target,lexerActionExecutor:t},n)}else a=new Ht({state:s.target},n);else s.serializationType===C.EPSILON?a=new Ht({state:s.target},n):s.serializationType!==C.ATOM&&s.serializationType!==C.RANGE&&s.serializationType!==C.SET||o&&s.matches(t.EOF,0,Ft.MAX_CHAR_VALUE)&&(a=new Ht({state:s.target},n))}return a}evaluatePredicate(t,e,n,s){if(null===this.recog)return!0;if(!s)return this.recog.sempred(null,e,n);const i=this.column,r=this.line,o=t.index,a=t.mark();try{return this.consume(t),this.recog.sempred(null,e,n)}finally{this.column=i,this.line=r,t.seek(o),t.release(a)}}captureSimState(t,e,n){t.index=e.index,t.line=this.line,t.column=this.column,t.dfaState=n}addDFAEdge(t,e,n,s){if(void 0===n&&(n=null),void 0===s&&(s=null),null===n&&null!==s){const t=s.hasSemanticContext;if(s.hasSemanticContext=!1,n=this.addDFAState(s),t)return n}return e<Wt.MIN_DFA_EDGE||e>Wt.MAX_DFA_EDGE||(Wt.debug&&console.log("EDGE "+t+" -> "+n+" upon "+e),null===t.edges&&(t.edges=[]),t.edges[e-Wt.MIN_DFA_EDGE]=n),n}addDFAState(t){const e=new Vt(null,t);let n=null;for(let e=0;e<t.items.length;e++){const s=t.items[e];if(s.state instanceof _){n=s;break}}null!==n&&(e.isAcceptState=!0,e.lexerActionExecutor=n.lexerActionExecutor,e.prediction=this.atn.ruleToTokenType[n.state.ruleIndex]);const s=this.decisionToDFA[this.mode],i=s.states.get(e);if(null!==i)return i;const r=e;return r.stateNumber=s.states.length,t.setReadonly(!0),r.configs=t,s.states.add(r),r}getDFA(t){return this.decisionToDFA[t]}getText(t){return t.getText(this.startIndex,t.index-1)}consume(t){t.LA(1)==="\n".charCodeAt(0)?(this.line+=1,this.column=0):this.column+=1,t.consume()}getTokenName(t){return-1===t?"EOF":"'"+String.fromCharCode(t)+"'"}}Wt.debug=!1,Wt.dfa_debug=!1,Wt.MIN_DFA_EDGE=0,Wt.MAX_DFA_EDGE=127;class $t{constructor(t,e){this.alt=e,this.pred=t}toString(){return"("+this.pred+", "+this.alt+")"}}class Xt{constructor(){this.data={}}get(t){return this.data["k-"+t]||null}set(t,e){this.data["k-"+t]=e}values(){return Object.keys(this.data).filter((t=>t.startsWith("k-"))).map((t=>this.data[t]),this)}}const Jt={SLL:0,LL:1,LL_EXACT_AMBIG_DETECTION:2,hasSLLConflictTerminatingPrediction:function(t,e){if(Jt.allConfigsInRuleStopStates(e))return!0;if(t===Jt.SLL&&e.hasSemanticContext){const t=new Bt;for(let n=0;n<e.items.length;n++){let s=e.items[n];s=new T({semanticContext:d.NONE},s),t.add(s)}e=t}const n=Jt.getConflictingAltSubsets(e);return Jt.hasConflictingAltSet(n)&&!Jt.hasStateAssociatedWithOneAlt(e)},hasConfigInRuleStopState:function(t){for(let e=0;e<t.items.length;e++)if(t.items[e].state instanceof _)return!0;return!1},allConfigsInRuleStopStates:function(t){for(let e=0;e<t.items.length;e++)if(!(t.items[e].state instanceof _))return!1;return!0},resolvesToJustOneViableAlt:function(t){return Jt.getSingleViableAlt(t)},allSubsetsConflict:function(t){return!Jt.hasNonConflictingAltSet(t)},hasNonConflictingAltSet:function(t){for(let e=0;e<t.length;e++)if(1===t[e].length)return!0;return!1},hasConflictingAltSet:function(t){for(let e=0;e<t.length;e++)if(t[e].length>1)return!0;return!1},allSubsetsEqual:function(t){let e=null;for(let n=0;n<t.length;n++){const s=t[n];if(null===e)e=s;else if(s!==e)return!1}return!0},getUniqueAlt:function(t){const e=Jt.getAlts(t);return 1===e.length?e.minValue():j.INVALID_ALT_NUMBER},getAlts:function(t){const e=new Y;return t.map((function(t){e.or(t)})),e},getConflictingAltSubsets:function(t){const e=new z;return e.hashFunction=function(t){o.hashStuff(t.state.stateNumber,t.context)},e.equalsFunction=function(t,e){return t.state.stateNumber===e.state.stateNumber&&t.context.equals(e.context)},t.items.map((function(t){let n=e.get(t);null===n&&(n=new Y,e.set(t,n)),n.set(t.alt)})),e.getValues()},getStateToAltMap:function(t){const e=new Xt;return t.items.map((function(t){let n=e.get(t.state);null===n&&(n=new Y,e.set(t.state,n)),n.set(t.alt)})),e},hasStateAssociatedWithOneAlt:function(t){const e=Jt.getStateToAltMap(t).values();for(let t=0;t<e.length;t++)if(1===e[t].length)return!0;return!1},getSingleViableAlt:function(t){let e=null;for(let n=0;n<t.length;n++){const s=t[n].minValue();if(null===e)e=s;else if(e!==s)return j.INVALID_ALT_NUMBER}return e}},Qt=Jt;class Zt extends bt{constructor(t,e,n,s,i,r){r=r||t._ctx,s=s||t.getCurrentToken(),n=n||t.getCurrentToken(),e=e||t.getInputStream(),super({message:"",recognizer:t,input:e,ctx:r}),this.deadEndConfigs=i,this.startToken=n,this.offendingToken=s}}class te{constructor(t){this.defaultMapCtor=t||z,this.cacheMap=new this.defaultMapCtor}get(t,e){const n=this.cacheMap.get(t)||null;return null===n?null:n.get(e)||null}set(t,e,n){let s=this.cacheMap.get(t)||null;null===s&&(s=new this.defaultMapCtor,this.cacheMap.set(t,s)),s.set(e,n)}}class ee extends zt{constructor(t,e,n,s){super(e,s),this.parser=t,this.decisionToDFA=n,this.predictionMode=Qt.LL,this._input=null,this._startIndex=0,this._outerContext=null,this._dfa=null,this.mergeCache=null,this.debug=!1,this.debug_closure=!1,this.debug_add=!1,this.trace_atn_sim=!1,this.dfa_debug=!1,this.retry_debug=!1}reset(){}adaptivePredict(t,e,n){(this.debug||this.trace_atn_sim)&&console.log("adaptivePredict decision "+e+" exec LA(1)=="+this.getLookaheadName(t)+" line "+t.LT(1).line+":"+t.LT(1).column),this._input=t,this._startIndex=t.index,this._outerContext=n;const s=this.decisionToDFA[e];this._dfa=s;const i=t.mark(),r=t.index;try{let e;if(e=s.precedenceDfa?s.getPrecedenceStartState(this.parser.getPrecedence()):s.s0,null===e){null===n&&(n=F.EMPTY),this.debug&&console.log("predictATN decision "+s.decision+" exec LA(1)=="+this.getLookaheadName(t)+", outerContext="+n.toString(this.parser.ruleNames));const i=!1;let r=this.computeStartState(s.atnStartState,F.EMPTY,i);s.precedenceDfa?(s.s0.configs=r,r=this.applyPrecedenceFilter(r),e=this.addDFAState(s,new Vt(null,r)),s.setPrecedenceStartState(this.parser.getPrecedence(),e)):(e=this.addDFAState(s,new Vt(null,r)),s.s0=e)}const i=this.execATN(s,e,t,r,n);return this.debug&&console.log("DFA after predictATN: "+s.toString(this.parser.literalNames,this.parser.symbolicNames)),i}finally{this._dfa=null,this.mergeCache=null,t.seek(r),t.release(i)}}execATN(e,n,s,i,r){let o;(this.debug||this.trace_atn_sim)&&console.log("execATN decision "+e.decision+", DFA state "+n+", LA(1)=="+this.getLookaheadName(s)+" line "+s.LT(1).line+":"+s.LT(1).column);let a=n;this.debug&&console.log("s0 = "+n);let l=s.LA(1);for(;;){let n=this.getExistingTargetState(a,l);if(null===n&&(n=this.computeTargetState(e,a,l)),n===zt.ERROR){const t=this.noViableAlt(s,r,a.configs,i);if(s.seek(i),o=this.getSynValidOrSemInvalidAltThatFinishedDecisionEntryRule(a.configs,r),o!==j.INVALID_ALT_NUMBER)return o;throw t}if(n.requiresFullContext&&this.predictionMode!==Qt.SLL){let t=null;if(null!==n.predicates){this.debug&&console.log("DFA state has preds in DFA sim LL failover");const e=s.index;if(e!==i&&s.seek(i),t=this.evalSemanticContext(n.predicates,r,!0),1===t.length)return this.debug&&console.log("Full LL avoided"),t.minValue();e!==i&&s.seek(e)}this.dfa_debug&&console.log("ctx sensitive state "+r+" in "+n);const a=!0,l=this.computeStartState(e.atnStartState,r,a);return this.reportAttemptingFullContext(e,t,n.configs,i,s.index),o=this.execATNWithFullContext(e,n,l,s,i,r),o}if(n.isAcceptState){if(null===n.predicates)return n.prediction;const t=s.index;s.seek(i);const o=this.evalSemanticContext(n.predicates,r,!0);if(0===o.length)throw this.noViableAlt(s,r,n.configs,i);return 1===o.length||this.reportAmbiguity(e,n,i,t,!1,o,n.configs),o.minValue()}a=n,l!==t.EOF&&(s.consume(),l=s.LA(1))}}getExistingTargetState(t,e){const n=t.edges;return null===n?null:n[e+1]||null}computeTargetState(t,e,n){const s=this.computeReachSet(e.configs,n,!1);if(null===s)return this.addDFAEdge(t,e,n,zt.ERROR),zt.ERROR;let i=new Vt(null,s);const r=this.getUniqueAlt(s);if(this.debug){const t=Qt.getConflictingAltSubsets(s);console.log("SLL altSubSets="+c(t)+", configs="+s+", predict="+r+", allSubsetsConflict="+Qt.allSubsetsConflict(t)+", conflictingAlts="+this.getConflictingAlts(s))}return r!==j.INVALID_ALT_NUMBER?(i.isAcceptState=!0,i.configs.uniqueAlt=r,i.prediction=r):Qt.hasSLLConflictTerminatingPrediction(this.predictionMode,s)&&(i.configs.conflictingAlts=this.getConflictingAlts(s),i.requiresFullContext=!0,i.isAcceptState=!0,i.prediction=i.configs.conflictingAlts.minValue()),i.isAcceptState&&i.configs.hasSemanticContext&&(this.predicateDFAState(i,this.atn.getDecisionState(t.decision)),null!==i.predicates&&(i.prediction=j.INVALID_ALT_NUMBER)),i=this.addDFAEdge(t,e,n,i),i}predicateDFAState(t,e){const n=e.transitions.length,s=this.getConflictingAltsOrUniqueAlt(t.configs),i=this.getPredsForAmbigAlts(s,t.configs,n);null!==i?(t.predicates=this.getPredicatePredictions(s,i),t.prediction=j.INVALID_ALT_NUMBER):t.prediction=s.minValue()}execATNWithFullContext(e,n,s,i,r,o){(this.debug||this.trace_atn_sim)&&console.log("execATNWithFullContext "+s);let a,l=!1,h=s;i.seek(r);let c=i.LA(1),u=-1;for(;;){if(a=this.computeReachSet(h,c,!0),null===a){const t=this.noViableAlt(i,o,h,r);i.seek(r);const e=this.getSynValidOrSemInvalidAltThatFinishedDecisionEntryRule(h,o);if(e!==j.INVALID_ALT_NUMBER)return e;throw t}const e=Qt.getConflictingAltSubsets(a);if(this.debug&&console.log("LL altSubSets="+e+", predict="+Qt.getUniqueAlt(e)+", resolvesToJustOneViableAlt="+Qt.resolvesToJustOneViableAlt(e)),a.uniqueAlt=this.getUniqueAlt(a),a.uniqueAlt!==j.INVALID_ALT_NUMBER){u=a.uniqueAlt;break}if(this.predictionMode!==Qt.LL_EXACT_AMBIG_DETECTION){if(u=Qt.resolvesToJustOneViableAlt(e),u!==j.INVALID_ALT_NUMBER)break}else if(Qt.allSubsetsConflict(e)&&Qt.allSubsetsEqual(e)){l=!0,u=Qt.getSingleViableAlt(e);break}h=a,c!==t.EOF&&(i.consume(),c=i.LA(1))}return a.uniqueAlt!==j.INVALID_ALT_NUMBER?(this.reportContextSensitivity(e,u,a,r,i.index),u):(this.reportAmbiguity(e,n,r,i.index,l,null,a),u)}computeReachSet(e,n,s){this.debug&&console.log("in computeReachSet, starting closure: "+e),null===this.mergeCache&&(this.mergeCache=new te);const i=new Bt(s);let r=null;for(let o=0;o<e.items.length;o++){const a=e.items[o];if(this.debug&&console.log("testing "+this.getTokenName(n)+" at "+a),a.state instanceof _)(s||n===t.EOF)&&(null===r&&(r=[]),r.push(a),this.debug_add&&console.log("added "+a+" to skippedStopStates"));else for(let t=0;t<a.state.transitions.length;t++){const e=a.state.transitions[t],s=this.getReachableTarget(e,n);if(null!==s){const t=new T({state:s},a);i.add(t,this.mergeCache),this.debug_add&&console.log("added "+t+" to intermediate")}}}let o=null;if(null===r&&n!==t.EOF&&(1===i.items.length||this.getUniqueAlt(i)!==j.INVALID_ALT_NUMBER)&&(o=i),null===o){o=new Bt(s);const e=new u,r=n===t.EOF;for(let t=0;t<i.items.length;t++)this.closure(i.items[t],o,e,!1,s,r)}if(n===t.EOF&&(o=this.removeAllConfigsNotInRuleStopState(o,o===i)),!(null===r||s&&Qt.hasConfigInRuleStopState(o)))for(let t=0;t<r.length;t++)o.add(r[t],this.mergeCache);return this.trace_atn_sim&&console.log("computeReachSet "+e+" -> "+o),0===o.items.length?null:o}removeAllConfigsNotInRuleStopState(e,n){if(Qt.allConfigsInRuleStopStates(e))return e;const s=new Bt(e.fullCtx);for(let i=0;i<e.items.length;i++){const r=e.items[i];if(r.state instanceof _)s.add(r,this.mergeCache);else if(n&&r.state.epsilonOnlyTransitions&&this.atn.nextTokens(r.state).contains(t.EPSILON)){const t=this.atn.ruleToStopState[r.state.ruleIndex];s.add(new T({state:t},r),this.mergeCache)}}return s}computeStartState(t,e,n){const s=q(this.atn,e),i=new Bt(n);this.trace_atn_sim&&console.log("computeStartState from ATN state "+t+" initialContext="+s.toString(this.parser));for(let e=0;e<t.transitions.length;e++){const r=t.transitions[e].target,o=new T({state:r,alt:e+1,context:s},null),a=new u;this.closure(o,i,a,!0,n,!1)}return i}applyPrecedenceFilter(t){let e;const n=[],s=new Bt(t.fullCtx);for(let i=0;i<t.items.length;i++){if(e=t.items[i],1!==e.alt)continue;const r=e.semanticContext.evalPrecedence(this.parser,this._outerContext);null!==r&&(n[e.state.stateNumber]=e.context,r!==e.semanticContext?s.add(new T({semanticContext:r},e),this.mergeCache):s.add(e,this.mergeCache))}for(let i=0;i<t.items.length;i++)if(e=t.items[i],1!==e.alt){if(!e.precedenceFilterSuppressed){const t=n[e.state.stateNumber]||null;if(null!==t&&t.equals(e.context))continue}s.add(e,this.mergeCache)}return s}getReachableTarget(t,e){return t.matches(e,0,this.atn.maxTokenType)?t.target:null}getPredsForAmbigAlts(t,e,n){let s=[];for(let n=0;n<e.items.length;n++){const i=e.items[n];t.get(i.alt)&&(s[i.alt]=d.orContext(s[i.alt]||null,i.semanticContext))}let i=0;for(let t=1;t<n+1;t++){const e=s[t]||null;null===e?s[t]=d.NONE:e!==d.NONE&&(i+=1)}return 0===i&&(s=null),this.debug&&console.log("getPredsForAmbigAlts result "+c(s)),s}getPredicatePredictions(t,e){const n=[];let s=!1;for(let i=1;i<e.length;i++){const r=e[i];null!==t&&t.get(i)&&n.push(new $t(r,i)),r!==d.NONE&&(s=!0)}return s?n:null}getSynValidOrSemInvalidAltThatFinishedDecisionEntryRule(t,e){const n=this.splitAccordingToSemanticValidity(t,e),s=n[0],i=n[1];let r=this.getAltThatFinishedDecisionEntryRule(s);return r!==j.INVALID_ALT_NUMBER||i.items.length>0&&(r=this.getAltThatFinishedDecisionEntryRule(i),r!==j.INVALID_ALT_NUMBER)?r:j.INVALID_ALT_NUMBER}getAltThatFinishedDecisionEntryRule(t){const e=[];for(let n=0;n<t.items.length;n++){const s=t.items[n];(s.reachesIntoOuterContext>0||s.state instanceof _&&s.context.hasEmptyPath())&&e.indexOf(s.alt)<0&&e.push(s.alt)}return 0===e.length?j.INVALID_ALT_NUMBER:Math.min.apply(null,e)}splitAccordingToSemanticValidity(t,e){const n=new Bt(t.fullCtx),s=new Bt(t.fullCtx);for(let i=0;i<t.items.length;i++){const r=t.items[i];r.semanticContext!==d.NONE?r.semanticContext.evaluate(this.parser,e)?n.add(r):s.add(r):n.add(r)}return[n,s]}evalSemanticContext(t,e,n){const s=new Y;for(let i=0;i<t.length;i++){const r=t[i];if(r.pred===d.NONE){if(s.set(r.alt),!n)break;continue}const o=r.pred.evaluate(this.parser,e);if((this.debug||this.dfa_debug)&&console.log("eval pred "+r+"="+o),o&&((this.debug||this.dfa_debug)&&console.log("PREDICT "+r.alt),s.set(r.alt),!n))break}return s}closure(t,e,n,s,i,r){this.closureCheckingStopState(t,e,n,s,i,0,r)}closureCheckingStopState(t,e,n,s,i,r,o){if((this.trace_atn_sim||this.debug_closure)&&console.log("closure("+t.toString(this.parser,!0)+")"),t.state instanceof _){if(!t.context.isEmpty()){for(let a=0;a<t.context.length;a++){if(t.context.getReturnState(a)===M.EMPTY_RETURN_STATE){if(i){e.add(new T({state:t.state,context:M.EMPTY},t),this.mergeCache);continue}this.debug&&console.log("FALLING off rule "+this.getRuleName(t.state.ruleIndex)),this.closure_(t,e,n,s,i,r,o);continue}const l=this.atn.states[t.context.getReturnState(a)],h=t.context.getParent(a),c={state:l,alt:t.alt,context:h,semanticContext:t.semanticContext},u=new T(c,null);u.reachesIntoOuterContext=t.reachesIntoOuterContext,this.closureCheckingStopState(u,e,n,s,i,r-1,o)}return}if(i)return void e.add(t,this.mergeCache);this.debug&&console.log("FALLING off rule "+this.getRuleName(t.state.ruleIndex))}this.closure_(t,e,n,s,i,r,o)}closure_(t,e,n,s,i,r,o){const a=t.state;a.epsilonOnlyTransitions||e.add(t,this.mergeCache);for(let l=0;l<a.transitions.length;l++){if(0===l&&this.canDropLoopEntryEdgeInLeftRecursiveRule(t))continue;const h=a.transitions[l],c=s&&!(h instanceof ht),u=this.getEpsilonTarget(t,h,c,0===r,i,o);if(null!==u){let s=r;if(t.state instanceof _){if(null!==this._dfa&&this._dfa.precedenceDfa&&h.outermostPrecedenceReturn===this._dfa.atnStartState.ruleIndex&&(u.precedenceFilterSuppressed=!0),u.reachesIntoOuterContext+=1,n.getOrAdd(u)!==u)continue;e.dipsIntoOuterContext=!0,s-=1,this.debug&&console.log("dips into outer ctx: "+u)}else{if(!h.isEpsilon&&n.getOrAdd(u)!==u)continue;h instanceof A&&s>=0&&(s+=1)}this.closureCheckingStopState(u,e,n,c,i,s,o)}}}canDropLoopEntryEdgeInLeftRecursiveRule(t){const e=t.state;if(e.stateType!==E.STAR_LOOP_ENTRY)return!1;if(e.stateType!==E.STAR_LOOP_ENTRY||!e.isPrecedenceDecision||t.context.isEmpty()||t.context.hasEmptyPath())return!1;const n=t.context.length;for(let s=0;s<n;s++)if(this.atn.states[t.context.getReturnState(s)].ruleIndex!==e.ruleIndex)return!1;const s=e.transitions[0].target.endState.stateNumber,i=this.atn.states[s];for(let s=0;s<n;s++){const n=t.context.getReturnState(s),r=this.atn.states[n];if(1!==r.transitions.length||!r.transitions[0].isEpsilon)return!1;const o=r.transitions[0].target;if(!(r.stateType===E.BLOCK_END&&o===e||r===i||o===i||o.stateType===E.BLOCK_END&&1===o.transitions.length&&o.transitions[0].isEpsilon&&o.transitions[0].target===e))return!1}return!0}getRuleName(t){return null!==this.parser&&t>=0?this.parser.ruleNames[t]:"<rule "+t+">"}getEpsilonTarget(e,n,s,i,r,o){switch(n.serializationType){case C.RULE:return this.ruleTransition(e,n);case C.PRECEDENCE:return this.precedenceTransition(e,n,s,i,r);case C.PREDICATE:return this.predTransition(e,n,s,i,r);case C.ACTION:return this.actionTransition(e,n);case C.EPSILON:return new T({state:n.target},e);case C.ATOM:case C.RANGE:case C.SET:return o&&n.matches(t.EOF,0,1)?new T({state:n.target},e):null;default:return null}}actionTransition(t,e){if(this.debug){const t=-1===e.actionIndex?65535:e.actionIndex;console.log("ACTION edge "+e.ruleIndex+":"+t)}return new T({state:e.target},t)}precedenceTransition(t,e,n,s,i){this.debug&&(console.log("PRED (collectPredicates="+n+") "+e.precedence+">=_p, ctx dependent=true"),null!==this.parser&&console.log("context surrounding pred is "+c(this.parser.getRuleInvocationStack())));let r=null;if(n&&s)if(i){const n=this._input.index;this._input.seek(this._startIndex);const s=e.getPredicate().evaluate(this.parser,this._outerContext);this._input.seek(n),s&&(r=new T({state:e.target},t))}else{const n=d.andContext(t.semanticContext,e.getPredicate());r=new T({state:e.target,semanticContext:n},t)}else r=new T({state:e.target},t);return this.debug&&console.log("config from pred transition="+r),r}predTransition(t,e,n,s,i){this.debug&&(console.log("PRED (collectPredicates="+n+") "+e.ruleIndex+":"+e.predIndex+", ctx dependent="+e.isCtxDependent),null!==this.parser&&console.log("context surrounding pred is "+c(this.parser.getRuleInvocationStack())));let r=null;if(n&&(e.isCtxDependent&&s||!e.isCtxDependent))if(i){const n=this._input.index;this._input.seek(this._startIndex);const s=e.getPredicate().evaluate(this.parser,this._outerContext);this._input.seek(n),s&&(r=new T({state:e.target},t))}else{const n=d.andContext(t.semanticContext,e.getPredicate());r=new T({state:e.target,semanticContext:n},t)}else r=new T({state:e.target},t);return this.debug&&console.log("config from pred transition="+r),r}ruleTransition(t,e){this.debug&&console.log("CALL rule "+this.getRuleName(e.target.ruleIndex)+", ctx="+t.context);const n=e.followState,s=B.create(t.context,n.stateNumber);return new T({state:e.target,context:s},t)}getConflictingAlts(t){const e=Qt.getConflictingAltSubsets(t);return Qt.getAlts(e)}getConflictingAltsOrUniqueAlt(t){let e=null;return t.uniqueAlt!==j.INVALID_ALT_NUMBER?(e=new Y,e.set(t.uniqueAlt)):e=t.conflictingAlts,e}getTokenName(e){if(e===t.EOF)return"EOF";if(null!==this.parser&&null!==this.parser.literalNames){if(!(e>=this.parser.literalNames.length&&e>=this.parser.symbolicNames.length))return(this.parser.literalNames[e]||this.parser.symbolicNames[e])+"<"+e+">";console.log(e+" ttype out of range: "+this.parser.literalNames),console.log(""+this.parser.getInputStream().getTokens())}return""+e}getLookaheadName(t){return this.getTokenName(t.LA(1))}dumpDeadEndConfigs(t){console.log("dead end configs: ");const e=t.getDeadEndConfigs();for(let t=0;t<e.length;t++){const n=e[t];let s="no edges";if(n.state.transitions.length>0){const t=n.state.transitions[0];t instanceof at?s="Atom "+this.getTokenName(t.label):t instanceof N&&(s=(t instanceof k?"~":"")+"Set "+t.set)}console.error(n.toString(this.parser,!0)+":"+s)}}noViableAlt(t,e,n,s){return new Zt(this.parser,t,t.get(s),t.LT(1),n,e)}getUniqueAlt(t){let e=j.INVALID_ALT_NUMBER;for(let n=0;n<t.items.length;n++){const s=t.items[n];if(e===j.INVALID_ALT_NUMBER)e=s.alt;else if(s.alt!==e)return j.INVALID_ALT_NUMBER}return e}addDFAEdge(t,e,n,s){if(this.debug&&console.log("EDGE "+e+" -> "+s+" upon "+this.getTokenName(n)),null===s)return null;if(s=this.addDFAState(t,s),null===e||n<-1||n>this.atn.maxTokenType)return s;if(null===e.edges&&(e.edges=[]),e.edges[n+1]=s,this.debug){const e=null===this.parser?null:this.parser.literalNames,n=null===this.parser?null:this.parser.symbolicNames;console.log("DFA=\n"+t.toString(e,n))}return s}addDFAState(t,e){if(e===zt.ERROR)return e;const n=t.states.get(e);return null!==n?(this.trace_atn_sim&&console.log("addDFAState "+e+" exists"),n):(e.stateNumber=t.states.length,e.configs.readOnly||(e.configs.optimizeConfigs(this),e.configs.setReadonly(!0)),this.trace_atn_sim&&console.log("addDFAState new "+e),t.states.add(e),this.debug&&console.log("adding new DFA state: "+e),e)}reportAttemptingFullContext(t,e,n,s,i){if(this.debug||this.retry_debug){const e=new S(s,i+1);console.log("reportAttemptingFullContext decision="+t.decision+":"+n+", input="+this.parser.getTokenStream().getText(e))}null!==this.parser&&this.parser.getErrorListener().reportAttemptingFullContext(this.parser,t,s,i,e,n)}reportContextSensitivity(t,e,n,s,i){if(this.debug||this.retry_debug){const e=new S(s,i+1);console.log("reportContextSensitivity decision="+t.decision+":"+n+", input="+this.parser.getTokenStream().getText(e))}null!==this.parser&&this.parser.getErrorListener().reportContextSensitivity(this.parser,t,s,i,e,n)}reportAmbiguity(t,e,n,s,i,r,o){if(this.debug||this.retry_debug){const t=new S(n,s+1);console.log("reportAmbiguity "+r+":"+o+", input="+this.parser.getTokenStream().getText(t))}null!==this.parser&&this.parser.getErrorListener().reportAmbiguity(this.parser,t,n,s,i,r,o)}}class ne{constructor(){this.cache=new z}add(t){if(t===M.EMPTY)return M.EMPTY;const e=this.cache.get(t)||null;return null!==e?e:(this.cache.set(t,t),t)}get(t){return this.cache.get(t)||null}get length(){return this.cache.length}}const se={ATN:j,ATNDeserializer:It,LexerATNSimulator:Wt,ParserATNSimulator:ee,PredictionMode:Qt,PredictionContextCache:ne};class ie{constructor(t,e,n){this.dfa=t,this.literalNames=e||[],this.symbolicNames=n||[]}toString(){if(null===this.dfa.s0)return null;let t="";const e=this.dfa.sortedStates();for(let n=0;n<e.length;n++){const s=e[n];if(null!==s.edges){const e=s.edges.length;for(let n=0;n<e;n++){const e=s.edges[n]||null;null!==e&&2147483647!==e.stateNumber&&(t=t.concat(this.getStateString(s)),t=t.concat("-"),t=t.concat(this.getEdgeLabel(n)),t=t.concat("->"),t=t.concat(this.getStateString(e)),t=t.concat("\n"))}}}return 0===t.length?null:t}getEdgeLabel(t){return 0===t?"EOF":null!==this.literalNames||null!==this.symbolicNames?this.literalNames[t-1]||this.symbolicNames[t-1]:String.fromCharCode(t-1)}getStateString(t){const e=(t.isAcceptState?":":"")+"s"+t.stateNumber+(t.requiresFullContext?"^":"");return t.isAcceptState?null!==t.predicates?e+"=>"+c(t.predicates):e+"=>"+t.prediction.toString():e}}class re extends ie{constructor(t){super(t,null)}getEdgeLabel(t){return"'"+String.fromCharCode(t)+"'"}}class oe{constructor(t,e){if(void 0===e&&(e=0),this.atnStartState=t,this.decision=e,this._states=new u,this.s0=null,this.precedenceDfa=!1,t instanceof st&&t.isPrecedenceDecision){this.precedenceDfa=!0;const t=new Vt(null,new Bt);t.edges=[],t.isAcceptState=!1,t.requiresFullContext=!1,this.s0=t}}getPrecedenceStartState(t){if(!this.precedenceDfa)throw"Only precedence DFAs may contain a precedence start state.";return t<0||t>=this.s0.edges.length?null:this.s0.edges[t]||null}setPrecedenceStartState(t,e){if(!this.precedenceDfa)throw"Only precedence DFAs may contain a precedence start state.";t<0||(this.s0.edges[t]=e)}setPrecedenceDfa(t){if(this.precedenceDfa!==t){if(this._states=new u,t){const t=new Vt(null,new Bt);t.edges=[],t.isAcceptState=!1,t.requiresFullContext=!1,this.s0=t}else this.s0=null;this.precedenceDfa=t}}sortedStates(){return this._states.values().sort((function(t,e){return t.stateNumber-e.stateNumber}))}toString(t,e){return t=t||null,e=e||null,null===this.s0?"":new ie(this,t,e).toString()}toLexerString(){return null===this.s0?"":new re(this).toString()}get states(){return this._states}}const ae={DFA:oe,DFASerializer:ie,LexerDFASerializer:re,PredPrediction:$t},le={PredictionContext:M},he={Interval:S,IntervalSet:m};class ce{visitTerminal(t){}visitErrorNode(t){}enterEveryRule(t){}exitEveryRule(t){}}class ue{visit(t){return Array.isArray(t)?t.map((function(t){return t.accept(this)}),this):t.accept(this)}visitChildren(t){return t.children?this.visit(t.children):null}visitTerminal(t){}visitErrorNode(t){}}class de{walk(t,e){if(e instanceof P||void 0!==e.isErrorNode&&e.isErrorNode())t.visitErrorNode(e);else if(e instanceof w)t.visitTerminal(e);else{this.enterRule(t,e);for(let n=0;n<e.getChildCount();n++){const s=e.getChild(n);this.walk(t,s)}this.exitRule(t,e)}}enterRule(t,e){const n=e.ruleContext;t.enterEveryRule(n),n.enterRule(t)}exitRule(t,e){const n=e.ruleContext;n.exitRule(t),t.exitEveryRule(n)}}de.DEFAULT=new de;const ge={Trees:D,RuleNode:v,ErrorNode:P,TerminalNode:w,ParseTreeListener:ce,ParseTreeVisitor:ue,ParseTreeWalker:de};class pe extends bt{constructor(t){super({message:"",recognizer:t,input:t.getInputStream(),ctx:t._ctx}),this.offendingToken=t.getCurrentToken()}}class fe extends bt{constructor(t,e,n){super({message:xe(e,n||null),recognizer:t,input:t.getInputStream(),ctx:t._ctx});const s=t._interp.atn.states[t.state].transitions[0];s instanceof dt?(this.ruleIndex=s.ruleIndex,this.predicateIndex=s.predIndex):(this.ruleIndex=0,this.predicateIndex=0),this.predicate=e,this.offendingToken=t.getCurrentToken()}}function xe(t,e){return null!==e?e:"failed predicate: {"+t+"}?"}class Te extends yt{constructor(t){super(),t=t||!0,this.exactOnly=t}reportAmbiguity(t,e,n,s,i,r,o){if(this.exactOnly&&!i)return;const a="reportAmbiguity d="+this.getDecisionDescription(t,e)+": ambigAlts="+this.getConflictingAlts(r,o)+", input='"+t.getTokenStream().getText(new S(n,s))+"'";t.notifyErrorListeners(a)}reportAttemptingFullContext(t,e,n,s,i,r){const o="reportAttemptingFullContext d="+this.getDecisionDescription(t,e)+", input='"+t.getTokenStream().getText(new S(n,s))+"'";t.notifyErrorListeners(o)}reportContextSensitivity(t,e,n,s,i,r){const o="reportContextSensitivity d="+this.getDecisionDescription(t,e)+", input='"+t.getTokenStream().getText(new S(n,s))+"'";t.notifyErrorListeners(o)}getDecisionDescription(t,e){const n=e.decision,s=e.atnStartState.ruleIndex,i=t.ruleNames;if(s<0||s>=i.length)return""+n;const r=i[s]||null;return null===r||0===r.length?""+n:`${n} (${r})`}getConflictingAlts(t,e){if(null!==t)return t;const n=new Y;for(let t=0;t<e.items.length;t++)n.set(e.items[t].alt);return`{${n.values().join(", ")}}`}}class Se extends Error{constructor(){super(),Error.captureStackTrace(this,Se)}}class me{reset(t){}recoverInline(t){}recover(t,e){}sync(t){}inErrorRecoveryMode(t){}reportError(t){}}class Ee extends me{constructor(){super(),this.errorRecoveryMode=!1,this.lastErrorIndex=-1,this.lastErrorStates=null,this.nextTokensContext=null,this.nextTokenState=0}reset(t){this.endErrorCondition(t)}beginErrorCondition(t){this.errorRecoveryMode=!0}inErrorRecoveryMode(t){return this.errorRecoveryMode}endErrorCondition(t){this.errorRecoveryMode=!1,this.lastErrorStates=null,this.lastErrorIndex=-1}reportMatch(t){this.endErrorCondition(t)}reportError(t,e){this.inErrorRecoveryMode(t)||(this.beginErrorCondition(t),e instanceof Zt?this.reportNoViableAlternative(t,e):e instanceof pe?this.reportInputMismatch(t,e):e instanceof fe?this.reportFailedPredicate(t,e):(console.log("unknown recognition error type: "+e.constructor.name),console.log(e.stack),t.notifyErrorListeners(e.getOffendingToken(),e.getMessage(),e)))}recover(t,e){this.lastErrorIndex===t.getInputStream().index&&null!==this.lastErrorStates&&this.lastErrorStates.indexOf(t.state)>=0&&t.consume(),this.lastErrorIndex=t._input.index,null===this.lastErrorStates&&(this.lastErrorStates=[]),this.lastErrorStates.push(t.state);const n=this.getErrorRecoverySet(t);this.consumeUntil(t,n)}sync(e){if(this.inErrorRecoveryMode(e))return;const n=e._interp.atn.states[e.state],s=e.getTokenStream().LA(1),i=e.atn.nextTokens(n);if(i.contains(s))return this.nextTokensContext=null,void(this.nextTokenState=E.INVALID_STATE_NUMBER);if(i.contains(t.EPSILON))null===this.nextTokensContext&&(this.nextTokensContext=e._ctx,this.nextTokensState=e._stateNumber);else switch(n.stateType){case E.BLOCK_START:case E.STAR_BLOCK_START:case E.PLUS_BLOCK_START:case E.STAR_LOOP_ENTRY:if(null!==this.singleTokenDeletion(e))return;throw new pe(e);case E.PLUS_LOOP_BACK:case E.STAR_LOOP_BACK:{this.reportUnwantedToken(e);const t=new m;t.addSet(e.getExpectedTokens());const n=t.addSet(this.getErrorRecoverySet(e));this.consumeUntil(e,n)}}}reportNoViableAlternative(e,n){const s=e.getTokenStream();let i;i=null!==s?n.startToken.type===t.EOF?"<EOF>":s.getText(new S(n.startToken.tokenIndex,n.offendingToken.tokenIndex)):"<unknown input>";const r="no viable alternative at input "+this.escapeWSAndQuote(i);e.notifyErrorListeners(r,n.offendingToken,n)}reportInputMismatch(t,e){const n="mismatched input "+this.getTokenErrorDisplay(e.offendingToken)+" expecting "+e.getExpectedTokens().toString(t.literalNames,t.symbolicNames);t.notifyErrorListeners(n,e.offendingToken,e)}reportFailedPredicate(t,e){const n="rule "+t.ruleNames[t._ctx.ruleIndex]+" "+e.message;t.notifyErrorListeners(n,e.offendingToken,e)}reportUnwantedToken(t){if(this.inErrorRecoveryMode(t))return;this.beginErrorCondition(t);const e=t.getCurrentToken(),n="extraneous input "+this.getTokenErrorDisplay(e)+" expecting "+this.getExpectedTokens(t).toString(t.literalNames,t.symbolicNames);t.notifyErrorListeners(n,e,null)}reportMissingToken(t){if(this.inErrorRecoveryMode(t))return;this.beginErrorCondition(t);const e=t.getCurrentToken(),n="missing "+this.getExpectedTokens(t).toString(t.literalNames,t.symbolicNames)+" at "+this.getTokenErrorDisplay(e);t.notifyErrorListeners(n,e,null)}recoverInline(t){const e=this.singleTokenDeletion(t);if(null!==e)return t.consume(),e;if(this.singleTokenInsertion(t))return this.getMissingSymbol(t);throw new pe(t)}singleTokenInsertion(t){const e=t.getTokenStream().LA(1),n=t._interp.atn,s=n.states[t.state].transitions[0].target;return!!n.nextTokens(s,t._ctx).contains(e)&&(this.reportMissingToken(t),!0)}singleTokenDeletion(t){const e=t.getTokenStream().LA(2);if(this.getExpectedTokens(t).contains(e)){this.reportUnwantedToken(t),t.consume();const e=t.getCurrentToken();return this.reportMatch(t),e}return null}getMissingSymbol(e){const n=e.getCurrentToken(),s=this.getExpectedTokens(e).first();let i;i=s===t.EOF?"<missing EOF>":"<missing "+e.literalNames[s]+">";let r=n;const o=e.getTokenStream().LT(-1);return r.type===t.EOF&&null!==o&&(r=o),e.getTokenFactory().create(r.source,s,i,t.DEFAULT_CHANNEL,-1,-1,r.line,r.column)}getExpectedTokens(t){return t.getExpectedTokens()}getTokenErrorDisplay(e){if(null===e)return"<no token>";let n=e.text;return null===n&&(n=e.type===t.EOF?"<EOF>":"<"+e.type+">"),this.escapeWSAndQuote(n)}escapeWSAndQuote(t){return"'"+(t=(t=(t=t.replace(/\n/g,"\\n")).replace(/\r/g,"\\r")).replace(/\t/g,"\\t"))+"'"}getErrorRecoverySet(e){const n=e._interp.atn;let s=e._ctx;const i=new m;for(;null!==s&&s.invokingState>=0;){const t=n.states[s.invokingState].transitions[0],e=n.nextTokens(t.followState);i.addSet(e),s=s.parentCtx}return i.removeOne(t.EPSILON),i}consumeUntil(e,n){let s=e.getTokenStream().LA(1);for(;s!==t.EOF&&!n.contains(s);)e.consume(),s=e.getTokenStream().LA(1)}}class _e extends Ee{constructor(){super()}recover(t,e){let n=t._ctx;for(;null!==n;)n.exception=e,n=n.parentCtx;throw new Se(e)}recoverInline(t){this.recover(t,new pe(t))}sync(t){}}const Ce={RecognitionException:bt,NoViableAltException:Zt,LexerNoViableAltException:Dt,InputMismatchException:pe,FailedPredicateException:fe,DiagnosticErrorListener:Te,BailErrorStrategy:_e,DefaultErrorStrategy:Ee,ErrorListener:yt};class Ae{constructor(t,e){if(this.name="<empty>",this.strdata=t,this.decodeToUnicodeCodePoints=e||!1,this._index=0,this.data=[],this.decodeToUnicodeCodePoints)for(let t=0;t<this.strdata.length;){const e=this.strdata.codePointAt(t);this.data.push(e),t+=e<=65535?1:2}else{this.data=new Array(this.strdata.length);for(let t=0;t<this.strdata.length;t++)this.data[t]=this.strdata.charCodeAt(t)}this._size=this.data.length}reset(){this._index=0}consume(){if(this._index>=this._size)throw"cannot consume EOF";this._index+=1}LA(e){if(0===e)return 0;e<0&&(e+=1);const n=this._index+e-1;return n<0||n>=this._size?t.EOF:this.data[n]}LT(t){return this.LA(t)}mark(){return-1}release(t){}seek(t){t<=this._index?this._index=t:this._index=Math.min(t,this._size)}getText(t,e){if(e>=this._size&&(e=this._size-1),t>=this._size)return"";if(this.decodeToUnicodeCodePoints){let n="";for(let s=t;s<=e;s++)n+=String.fromCodePoint(this.data[s]);return n}return this.strdata.slice(t,e+1)}toString(){return this.strdata}get index(){return this._index}get size(){return this._size}}class Ne extends Ae{constructor(t,e){super(t,e)}}var ke=n(763);const Ie="undefined"!=typeof process&&null!=process.versions&&null!=process.versions.node;class ye extends Ne{static fromPath(t,e,n){if(!Ie)throw new Error("FileStream is only available when running in Node!");ke.readFile(t,e,(function(t,e){let s=null;null!==e&&(s=new Ae(e,!0)),n(t,s)}))}constructor(t,e,n){if(!Ie)throw new Error("FileStream is only available when running in Node!");super(ke.readFileSync(t,e||"utf-8"),n),this.fileName=t}}const Le={fromString:function(t){return new Ae(t,!0)},fromBlob:function(t,e,n,s){const i=new window.FileReader;i.onload=function(t){const e=new Ae(t.target.result,!0);n(e)},i.onerror=s,i.readAsText(t,e)},fromBuffer:function(t,e){return new Ae(t.toString(e),!0)},fromPath:function(t,e,n){ye.fromPath(t,e,n)},fromPathSync:function(t,e){return new ye(t,e)}},Oe={arrayToString:c,stringToCharArray:function(t){let e=new Uint16Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e}};class Re{}class ve extends Re{constructor(t){super(),this.tokenSource=t,this.tokens=[],this.index=-1,this.fetchedEOF=!1}mark(){return 0}release(t){}reset(){this.seek(0)}seek(t){this.lazyInit(),this.index=this.adjustSeekIndex(t)}get size(){return this.tokens.length}get(t){return this.lazyInit(),this.tokens[t]}consume(){let e=!1;if(e=this.index>=0&&(this.fetchedEOF?this.index<this.tokens.length-1:this.index<this.tokens.length),!e&&this.LA(1)===t.EOF)throw"cannot consume EOF";this.sync(this.index+1)&&(this.index=this.adjustSeekIndex(this.index+1))}sync(t){const e=t-this.tokens.length+1;return!(e>0)||this.fetch(e)>=e}fetch(e){if(this.fetchedEOF)return 0;for(let n=0;n<e;n++){const e=this.tokenSource.nextToken();if(e.tokenIndex=this.tokens.length,this.tokens.push(e),e.type===t.EOF)return this.fetchedEOF=!0,n+1}return e}getTokens(e,n,s){if(void 0===s&&(s=null),e<0||n<0)return null;this.lazyInit();const i=[];n>=this.tokens.length&&(n=this.tokens.length-1);for(let r=e;r<n;r++){const e=this.tokens[r];if(e.type===t.EOF)break;(null===s||s.contains(e.type))&&i.push(e)}return i}LA(t){return this.LT(t).type}LB(t){return this.index-t<0?null:this.tokens[this.index-t]}LT(t){if(this.lazyInit(),0===t)return null;if(t<0)return this.LB(-t);const e=this.index+t-1;return this.sync(e),e>=this.tokens.length?this.tokens[this.tokens.length-1]:this.tokens[e]}adjustSeekIndex(t){return t}lazyInit(){-1===this.index&&this.setup()}setup(){this.sync(0),this.index=this.adjustSeekIndex(0)}setTokenSource(t){this.tokenSource=t,this.tokens=[],this.index=-1,this.fetchedEOF=!1}nextTokenOnChannel(e,n){if(this.sync(e),e>=this.tokens.length)return-1;let s=this.tokens[e];for(;s.channel!==n;){if(s.type===t.EOF)return-1;e+=1,this.sync(e),s=this.tokens[e]}return e}previousTokenOnChannel(t,e){for(;t>=0&&this.tokens[t].channel!==e;)t-=1;return t}getHiddenTokensToRight(t,e){if(void 0===e&&(e=-1),this.lazyInit(),t<0||t>=this.tokens.length)throw t+" not in 0.."+this.tokens.length-1;const n=this.nextTokenOnChannel(t+1,Ft.DEFAULT_TOKEN_CHANNEL),s=t+1,i=-1===n?this.tokens.length-1:n;return this.filterForChannel(s,i,e)}getHiddenTokensToLeft(t,e){if(void 0===e&&(e=-1),this.lazyInit(),t<0||t>=this.tokens.length)throw t+" not in 0.."+this.tokens.length-1;const n=this.previousTokenOnChannel(t-1,Ft.DEFAULT_TOKEN_CHANNEL);if(n===t-1)return null;const s=n+1,i=t-1;return this.filterForChannel(s,i,e)}filterForChannel(t,e,n){const s=[];for(let i=t;i<e+1;i++){const t=this.tokens[i];-1===n?t.channel!==Ft.DEFAULT_TOKEN_CHANNEL&&s.push(t):t.channel===n&&s.push(t)}return 0===s.length?null:s}getSourceName(){return this.tokenSource.getSourceName()}getText(e){this.lazyInit(),this.fill(),e||(e=new S(0,this.tokens.length-1));let n=e.start;n instanceof t&&(n=n.tokenIndex);let s=e.stop;if(s instanceof t&&(s=s.tokenIndex),null===n||null===s||n<0||s<0)return"";s>=this.tokens.length&&(s=this.tokens.length-1);let i="";for(let e=n;e<s+1;e++){const n=this.tokens[e];if(n.type===t.EOF)break;i+=n.text}return i}fill(){for(this.lazyInit();1e3===this.fetch(1e3););}}Object.defineProperty(ve,"size",{get:function(){return this.tokens.length}});class we extends ve{constructor(e,n){super(e),this.channel=void 0===n?t.DEFAULT_CHANNEL:n}adjustSeekIndex(t){return this.nextTokenOnChannel(t,this.channel)}LB(t){if(0===t||this.index-t<0)return null;let e=this.index,n=1;for(;n<=t;)e=this.previousTokenOnChannel(e-1,this.channel),n+=1;return e<0?null:this.tokens[e]}LT(t){if(this.lazyInit(),0===t)return null;if(t<0)return this.LB(-t);let e=this.index,n=1;for(;n<t;)this.sync(e+1)&&(e=this.nextTokenOnChannel(e+1,this.channel)),n+=1;return this.tokens[e]}getNumberOfOnChannelTokens(){let e=0;this.fill();for(let n=0;n<this.tokens.length;n++){const s=this.tokens[n];if(s.channel===this.channel&&(e+=1),s.type===t.EOF)break}return e}}class Pe extends ce{constructor(t){super(),this.parser=t}enterEveryRule(t){console.log("enter   "+this.parser.ruleNames[t.ruleIndex]+", LT(1)="+this.parser._input.LT(1).text)}visitTerminal(t){console.log("consume "+t.symbol+" rule "+this.parser.ruleNames[this.parser._ctx.ruleIndex])}exitEveryRule(t){console.log("exit    "+this.parser.ruleNames[t.ruleIndex]+", LT(1)="+this.parser._input.LT(1).text)}}class be extends Rt{constructor(t){super(),this._input=null,this._errHandler=new Ee,this._precedenceStack=[],this._precedenceStack.push(0),this._ctx=null,this.buildParseTrees=!0,this._tracer=null,this._parseListeners=null,this._syntaxErrors=0,this.setInputStream(t)}reset(){null!==this._input&&this._input.seek(0),this._errHandler.reset(this),this._ctx=null,this._syntaxErrors=0,this.setTrace(!1),this._precedenceStack=[],this._precedenceStack.push(0),null!==this._interp&&this._interp.reset()}match(t){let e=this.getCurrentToken();return e.type===t?(this._errHandler.reportMatch(this),this.consume()):(e=this._errHandler.recoverInline(this),this.buildParseTrees&&-1===e.tokenIndex&&this._ctx.addErrorNode(e)),e}matchWildcard(){let t=this.getCurrentToken();return t.type>0?(this._errHandler.reportMatch(this),this.consume()):(t=this._errHandler.recoverInline(this),this.buildParseTrees&&-1===t.tokenIndex&&this._ctx.addErrorNode(t)),t}getParseListeners(){return this._parseListeners||[]}addParseListener(t){if(null===t)throw"listener";null===this._parseListeners&&(this._parseListeners=[]),this._parseListeners.push(t)}removeParseListener(t){if(null!==this._parseListeners){const e=this._parseListeners.indexOf(t);e>=0&&this._parseListeners.splice(e,1),0===this._parseListeners.length&&(this._parseListeners=null)}}removeParseListeners(){this._parseListeners=null}triggerEnterRuleEvent(){if(null!==this._parseListeners){const t=this._ctx;this._parseListeners.forEach((function(e){e.enterEveryRule(t),t.enterRule(e)}))}}triggerExitRuleEvent(){if(null!==this._parseListeners){const t=this._ctx;this._parseListeners.slice(0).reverse().forEach((function(e){t.exitRule(e),e.exitEveryRule(t)}))}}getTokenFactory(){return this._input.tokenSource._factory}setTokenFactory(t){this._input.tokenSource._factory=t}getATNWithBypassAlts(){const t=this.getSerializedATN();if(null===t)throw"The current parser does not support an ATN with bypass alternatives.";let e=this.bypassAltsAtnCache[t];if(null===e){const n=new ft;n.generateRuleBypassTransitions=!0,e=new It(n).deserialize(t),this.bypassAltsAtnCache[t]=e}return e}getInputStream(){return this.getTokenStream()}setInputStream(t){this.setTokenStream(t)}getTokenStream(){return this._input}setTokenStream(t){this._input=null,this.reset(),this._input=t}get syntaxErrorsCount(){return this._syntaxErrors}getCurrentToken(){return this._input.LT(1)}notifyErrorListeners(t,e,n){n=n||null,null===(e=e||null)&&(e=this.getCurrentToken()),this._syntaxErrors+=1;const s=e.line,i=e.column;this.getErrorListener().syntaxError(this,e,s,i,t,n)}consume(){const e=this.getCurrentToken();e.type!==t.EOF&&this.getInputStream().consume();const n=null!==this._parseListeners&&this._parseListeners.length>0;if(this.buildParseTrees||n){let t;t=this._errHandler.inErrorRecoveryMode(this)?this._ctx.addErrorNode(e):this._ctx.addTokenNode(e),t.invokingState=this.state,n&&this._parseListeners.forEach((function(e){t instanceof P||void 0!==t.isErrorNode&&t.isErrorNode()?e.visitErrorNode(t):t instanceof w&&e.visitTerminal(t)}))}return e}addContextToParseTree(){null!==this._ctx.parentCtx&&this._ctx.parentCtx.addChild(this._ctx)}enterRule(t,e,n){this.state=e,this._ctx=t,this._ctx.start=this._input.LT(1),this.buildParseTrees&&this.addContextToParseTree(),this.triggerEnterRuleEvent()}exitRule(){this._ctx.stop=this._input.LT(-1),this.triggerExitRuleEvent(),this.state=this._ctx.invokingState,this._ctx=this._ctx.parentCtx}enterOuterAlt(t,e){t.setAltNumber(e),this.buildParseTrees&&this._ctx!==t&&null!==this._ctx.parentCtx&&(this._ctx.parentCtx.removeLastChild(),this._ctx.parentCtx.addChild(t)),this._ctx=t}getPrecedence(){return 0===this._precedenceStack.length?-1:this._precedenceStack[this._precedenceStack.length-1]}enterRecursionRule(t,e,n,s){this.state=e,this._precedenceStack.push(s),this._ctx=t,this._ctx.start=this._input.LT(1),this.triggerEnterRuleEvent()}pushNewRecursionContext(t,e,n){const s=this._ctx;s.parentCtx=t,s.invokingState=e,s.stop=this._input.LT(-1),this._ctx=t,this._ctx.start=s.start,this.buildParseTrees&&this._ctx.addChild(s),this.triggerEnterRuleEvent()}unrollRecursionContexts(t){this._precedenceStack.pop(),this._ctx.stop=this._input.LT(-1);const e=this._ctx,n=this.getParseListeners();if(null!==n&&n.length>0)for(;this._ctx!==t;)this.triggerExitRuleEvent(),this._ctx=this._ctx.parentCtx;else this._ctx=t;e.parentCtx=t,this.buildParseTrees&&null!==t&&t.addChild(e)}getInvokingContext(t){let e=this._ctx;for(;null!==e;){if(e.ruleIndex===t)return e;e=e.parentCtx}return null}precpred(t,e){return e>=this._precedenceStack[this._precedenceStack.length-1]}inContext(t){return!1}isExpectedToken(e){const n=this._interp.atn;let s=this._ctx;const i=n.states[this.state];let r=n.nextTokens(i);if(r.contains(e))return!0;if(!r.contains(t.EPSILON))return!1;for(;null!==s&&s.invokingState>=0&&r.contains(t.EPSILON);){const t=n.states[s.invokingState].transitions[0];if(r=n.nextTokens(t.followState),r.contains(e))return!0;s=s.parentCtx}return!(!r.contains(t.EPSILON)||e!==t.EOF)}getExpectedTokens(){return this._interp.atn.getExpectedTokens(this.state,this._ctx)}getExpectedTokensWithinCurrentRule(){const t=this._interp.atn,e=t.states[this.state];return t.nextTokens(e)}getRuleIndex(t){const e=this.getRuleIndexMap()[t];return null!==e?e:-1}getRuleInvocationStack(t){null===(t=t||null)&&(t=this._ctx);const e=[];for(;null!==t;){const n=t.ruleIndex;n<0?e.push("n/a"):e.push(this.ruleNames[n]),t=t.parentCtx}return e}getDFAStrings(){return this._interp.decisionToDFA.toString()}dumpDFA(){let t=!1;for(let e=0;e<this._interp.decisionToDFA.length;e++){const n=this._interp.decisionToDFA[e];n.states.length>0&&(t&&console.log(),this.printer.println("Decision "+n.decision+":"),this.printer.print(n.toString(this.literalNames,this.symbolicNames)),t=!0)}}getSourceName(){return this._input.getSourceName()}setTrace(t){t?(null!==this._tracer&&this.removeParseListener(this._tracer),this._tracer=new Pe(this),this.addParseListener(this._tracer)):(this.removeParseListener(this._tracer),this._tracer=null)}}be.bypassAltsAtnCache={};class De extends w{constructor(t){super(),this.parentCtx=null,this.symbol=t}getChild(t){return null}getSymbol(){return this.symbol}getParent(){return this.parentCtx}getPayload(){return this.symbol}getSourceInterval(){if(null===this.symbol)return S.INVALID_INTERVAL;const t=this.symbol.tokenIndex;return new S(t,t)}getChildCount(){return 0}accept(t){return t.visitTerminal(this)}getText(){return this.symbol.text}toString(){return this.symbol.type===t.EOF?"<EOF>":this.symbol.text}}class Fe extends De{constructor(t){super(t)}isErrorNode(){return!0}accept(t){return t.visitErrorNode(this)}}class Me extends F{constructor(t,e){super(t,e),this.children=null,this.start=null,this.stop=null,this.exception=null}copyFrom(t){this.parentCtx=t.parentCtx,this.invokingState=t.invokingState,this.children=null,this.start=t.start,this.stop=t.stop,t.children&&(this.children=[],t.children.map((function(t){t instanceof Fe&&(this.children.push(t),t.parentCtx=this)}),this))}enterRule(t){}exitRule(t){}addChild(t){return null===this.children&&(this.children=[]),this.children.push(t),t}removeLastChild(){null!==this.children&&this.children.pop()}addTokenNode(t){const e=new De(t);return this.addChild(e),e.parentCtx=this,e}addErrorNode(t){const e=new Fe(t);return this.addChild(e),e.parentCtx=this,e}getChild(t,e){if(e=e||null,null===this.children||t<0||t>=this.children.length)return null;if(null===e)return this.children[t];for(let n=0;n<this.children.length;n++){const s=this.children[n];if(s instanceof e){if(0===t)return s;t-=1}}return null}getToken(t,e){if(null===this.children||e<0||e>=this.children.length)return null;for(let n=0;n<this.children.length;n++){const s=this.children[n];if(s instanceof w&&s.symbol.type===t){if(0===e)return s;e-=1}}return null}getTokens(t){if(null===this.children)return[];{const e=[];for(let n=0;n<this.children.length;n++){const s=this.children[n];s instanceof w&&s.symbol.type===t&&e.push(s)}return e}}getTypedRuleContext(t,e){return this.getChild(e,t)}getTypedRuleContexts(t){if(null===this.children)return[];{const e=[];for(let n=0;n<this.children.length;n++){const s=this.children[n];s instanceof t&&e.push(s)}return e}}getChildCount(){return null===this.children?0:this.children.length}getSourceInterval(){return null===this.start||null===this.stop?S.INVALID_INTERVAL:new S(this.start.tokenIndex,this.stop.tokenIndex)}}F.EMPTY=new Me;class Ue{static DEFAULT_PROGRAM_NAME="default";constructor(t){this.tokens=t,this.programs=new Map}getTokenStream(){return this.tokens}insertAfter(t,e){let n,s=arguments.length>2&&void 0!==arguments[2]?arguments[2]:Ue.DEFAULT_PROGRAM_NAME;n="number"==typeof t?t:t.tokenIndex;let i=this.getProgram(s),r=new ze(this.tokens,n,i.length,e);i.push(r)}insertBefore(t,e){let n,s=arguments.length>2&&void 0!==arguments[2]?arguments[2]:Ue.DEFAULT_PROGRAM_NAME;n="number"==typeof t?t:t.tokenIndex;const i=this.getProgram(s),r=new Ve(this.tokens,n,i.length,e);i.push(r)}replaceSingle(t,e){let n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:Ue.DEFAULT_PROGRAM_NAME;this.replace(t,t,e,n)}replace(t,e,n){let s=arguments.length>3&&void 0!==arguments[3]?arguments[3]:Ue.DEFAULT_PROGRAM_NAME;if("number"!=typeof t&&(t=t.tokenIndex),"number"!=typeof e&&(e=e.tokenIndex),t>e||t<0||e<0||e>=this.tokens.size)throw new RangeError(`replace: range invalid: ${t}..${e}(size=${this.tokens.size})`);let i=this.getProgram(s),r=new qe(this.tokens,t,e,i.length,n);i.push(r)}delete(t,e){let n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:Ue.DEFAULT_PROGRAM_NAME;void 0===e&&(e=t),this.replace(t,e,null,n)}getProgram(t){let e=this.programs.get(t);return null==e&&(e=this.initializeProgram(t)),e}initializeProgram(t){const e=[];return this.programs.set(t,e),e}getText(e){let n,s=arguments.length>1&&void 0!==arguments[1]?arguments[1]:Ue.DEFAULT_PROGRAM_NAME;n=e instanceof S?e:new S(0,this.tokens.size-1),"string"==typeof e&&(s=e);const i=this.programs.get(s);let r=n.start,o=n.stop;if(o>this.tokens.size-1&&(o=this.tokens.size-1),r<0&&(r=0),null==i||0===i.length)return this.tokens.getText(new S(r,o));let a=[],l=this.reduceToSingleOperationPerIndex(i),h=r;for(;h<=o&&h<this.tokens.size;){let e=l.get(h);l.delete(h);let n=this.tokens.get(h);null==e?(n.type!==t.EOF&&a.push(String(n.text)),h++):h=e.execute(a)}if(o===this.tokens.size-1)for(const t of l.values())t.index>=this.tokens.size-1&&a.push(t.text.toString());return a.join("")}reduceToSingleOperationPerIndex(t){for(let e=0;e<t.length;e++){let n=t[e];if(null==n)continue;if(!(n instanceof qe))continue;let s=n,i=this.getKindOfOps(t,Ve,e);for(let e of i)e.index===s.index?(t[e.instructionIndex]=void 0,s.text=e.text.toString()+(null!=s.text?s.text.toString():"")):e.index>s.index&&e.index<=s.lastIndex&&(t[e.instructionIndex]=void 0);let r=this.getKindOfOps(t,qe,e);for(let e of r){if(e.index>=s.index&&e.lastIndex<=s.lastIndex){t[e.instructionIndex]=void 0;continue}let n=e.lastIndex<s.index||e.index>s.lastIndex;if(null!=e.text||null!=s.text||n){if(!n)throw new Error(`replace op boundaries of ${s} overlap with previous ${e}`)}else t[e.instructionIndex]=void 0,s.index=Math.min(e.index,s.index),s.lastIndex=Math.max(e.lastIndex,s.lastIndex)}}for(let e=0;e<t.length;e++){let n=t[e];if(null==n)continue;if(!(n instanceof Ve))continue;let s=n,i=this.getKindOfOps(t,Ve,e);for(let e of i)e.index===s.index&&(e instanceof ze?(s.text=this.catOpText(e.text,s.text),t[e.instructionIndex]=void 0):e instanceof Ve&&(s.text=this.catOpText(s.text,e.text),t[e.instructionIndex]=void 0));let r=this.getKindOfOps(t,qe,e);for(let n of r)if(s.index!==n.index){if(s.index>=n.index&&s.index<=n.lastIndex)throw new Error(`insert op ${s} within boundaries of previous ${n}`)}else n.text=this.catOpText(s.text,n.text),t[e]=void 0}let e=new Map;for(let n of t)if(null!=n){if(null!=e.get(n.index))throw new Error("should only be one op per index");e.set(n.index,n)}return e}catOpText(t,e){let n="",s="";return null!=t&&(n=t.toString()),null!=e&&(s=e.toString()),n+s}getKindOfOps(t,e,n){return t.slice(0,n).filter((t=>t&&t instanceof e))}}class Be{constructor(t,e,n,s){this.tokens=t,this.instructionIndex=n,this.index=e,this.text=void 0===s?"":s}toString(){let t=this.constructor.name;const e=t.indexOf("$");return t=t.substring(e+1,t.length),"<"+t+"@"+this.tokens.get(this.index)+':"'+this.text+'">'}}class Ve extends Be{constructor(t,e,n,s){super(t,e,n,s)}execute(e){return this.text&&e.push(this.text.toString()),this.tokens.get(this.index).type!==t.EOF&&e.push(String(this.tokens.get(this.index).text)),this.index+1}}class ze extends Ve{constructor(t,e,n,s){super(t,e+1,n,s)}}class qe extends Be{constructor(t,e,n,s,i){super(t,e,s,i),this.lastIndex=n}execute(t){return this.text&&t.push(this.text.toString()),this.lastIndex+1}toString(){return null==this.text?"<DeleteOp@"+this.tokens.get(this.index)+".."+this.tokens.get(this.lastIndex)+">":"<ReplaceOp@"+this.tokens.get(this.index)+".."+this.tokens.get(this.lastIndex)+':"'+this.text+'">'}}const He={atn:se,dfa:ae,context:le,misc:he,tree:ge,error:Ce,Token:t,CommonToken:vt,CharStreams:Le,CharStream:Ae,InputStream:Ne,CommonTokenStream:we,Lexer:Ft,Parser:be,ParserRuleContext:Me,Interval:S,IntervalSet:m,LL1Analyzer:G,Utils:Oe,TokenStreamRewriter:Ue}})();var i=exports;for(var r in s)i[r]=s[r];s.__esModule&&Object.defineProperty(i,"__esModule",{value:!0})})();
//# sourceMappingURL=antlr4.web.cjs.map
    
    // Export to global
    global.antlr4 = module.exports;
    
    // Also support default export
    if (module.exports.default) {
        Object.assign(global.antlr4, module.exports.default);
    }
})(typeof window !== 'undefined' ? window : this);


// ProperTeeLexer.js - Browser Compatible Version
(function(global) {
    const antlr4 = global.antlr4;

// Generated from ProperTee.g4 by ANTLR 4.13.2
// jshint ignore: start
const serializedATN = [4,0,59,398,6,-1,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,
4,7,4,2,5,7,5,2,6,7,6,2,7,7,7,2,8,7,8,2,9,7,9,2,10,7,10,2,11,7,11,2,12,7,
12,2,13,7,13,2,14,7,14,2,15,7,15,2,16,7,16,2,17,7,17,2,18,7,18,2,19,7,19,
2,20,7,20,2,21,7,21,2,22,7,22,2,23,7,23,2,24,7,24,2,25,7,25,2,26,7,26,2,
27,7,27,2,28,7,28,2,29,7,29,2,30,7,30,2,31,7,31,2,32,7,32,2,33,7,33,2,34,
7,34,2,35,7,35,2,36,7,36,2,37,7,37,2,38,7,38,2,39,7,39,2,40,7,40,2,41,7,
41,2,42,7,42,2,43,7,43,2,44,7,44,2,45,7,45,2,46,7,46,2,47,7,47,2,48,7,48,
2,49,7,49,2,50,7,50,2,51,7,51,2,52,7,52,2,53,7,53,2,54,7,54,2,55,7,55,2,
56,7,56,2,57,7,57,2,58,7,58,1,0,1,0,1,1,1,1,1,2,1,2,1,3,1,3,1,4,1,4,1,5,
1,5,1,6,1,6,1,7,1,7,1,8,1,8,1,9,1,9,1,10,1,10,1,11,1,11,1,12,1,12,1,13,1,
13,1,14,1,14,1,15,1,15,1,15,1,16,1,16,1,17,1,17,1,18,1,18,1,19,1,19,1,19,
1,20,1,20,1,20,1,21,1,21,1,21,1,22,1,22,1,22,1,23,1,23,1,23,1,24,1,24,1,
24,1,24,1,24,1,25,1,25,1,25,1,25,1,25,1,25,1,25,1,26,1,26,1,26,1,26,1,26,
1,27,1,27,1,27,1,27,1,28,1,28,1,28,1,28,1,28,1,29,1,29,1,29,1,30,1,30,1,
30,1,31,1,31,1,31,1,31,1,31,1,31,1,32,1,32,1,32,1,32,1,32,1,32,1,32,1,32,
1,32,1,33,1,33,1,33,1,33,1,33,1,33,1,33,1,33,1,33,1,34,1,34,1,34,1,34,1,
34,1,34,1,34,1,35,1,35,1,35,1,35,1,35,1,35,1,35,1,36,1,36,1,36,1,36,1,37,
1,37,1,37,1,37,1,38,1,38,1,38,1,39,1,39,1,39,1,39,1,39,1,40,1,40,1,40,1,
40,1,40,1,40,1,41,1,41,1,41,1,41,1,41,1,42,1,42,1,42,1,42,1,42,1,42,1,42,
1,42,1,42,1,43,1,43,1,43,1,43,1,43,1,43,1,44,1,44,1,44,1,44,1,44,1,44,1,
45,1,45,1,45,1,45,1,45,1,45,1,45,1,45,1,46,1,46,1,46,1,46,1,46,1,46,1,47,
1,47,1,47,1,47,1,47,1,47,1,47,1,48,1,48,1,48,1,49,1,49,1,49,1,49,1,49,1,
49,1,49,1,49,1,50,1,50,1,50,1,50,1,50,1,50,1,50,1,51,1,51,1,51,1,51,1,51,
1,51,1,51,1,51,1,51,1,51,1,52,1,52,1,52,1,53,1,53,5,53,346,8,53,10,53,12,
53,349,9,53,1,54,4,54,352,8,54,11,54,12,54,353,1,55,1,55,1,55,1,55,5,55,
360,8,55,10,55,12,55,363,9,55,1,55,1,55,1,56,1,56,1,56,1,56,5,56,371,8,56,
10,56,12,56,374,9,56,1,56,1,56,1,57,1,57,1,57,1,57,5,57,382,8,57,10,57,12,
57,385,9,57,1,57,1,57,1,57,1,57,1,57,1,58,4,58,393,8,58,11,58,12,58,394,
1,58,1,58,1,383,0,59,1,1,3,2,5,3,7,4,9,5,11,6,13,7,15,8,17,9,19,10,21,11,
23,12,25,13,27,14,29,15,31,16,33,17,35,18,37,19,39,20,41,21,43,22,45,23,
47,24,49,25,51,26,53,27,55,28,57,29,59,30,61,31,63,32,65,33,67,34,69,35,
71,36,73,37,75,38,77,39,79,40,81,41,83,42,85,43,87,44,89,45,91,46,93,47,
95,48,97,49,99,50,101,51,103,52,105,53,107,54,109,55,111,56,113,57,115,58,
117,59,1,0,6,3,0,65,90,95,95,97,122,4,0,48,57,65,90,95,95,97,122,1,0,48,
57,2,0,34,34,92,92,2,0,10,10,13,13,4,0,9,10,13,13,32,32,59,59,404,0,1,1,
0,0,0,0,3,1,0,0,0,0,5,1,0,0,0,0,7,1,0,0,0,0,9,1,0,0,0,0,11,1,0,0,0,0,13,
1,0,0,0,0,15,1,0,0,0,0,17,1,0,0,0,0,19,1,0,0,0,0,21,1,0,0,0,0,23,1,0,0,0,
0,25,1,0,0,0,0,27,1,0,0,0,0,29,1,0,0,0,0,31,1,0,0,0,0,33,1,0,0,0,0,35,1,
0,0,0,0,37,1,0,0,0,0,39,1,0,0,0,0,41,1,0,0,0,0,43,1,0,0,0,0,45,1,0,0,0,0,
47,1,0,0,0,0,49,1,0,0,0,0,51,1,0,0,0,0,53,1,0,0,0,0,55,1,0,0,0,0,57,1,0,
0,0,0,59,1,0,0,0,0,61,1,0,0,0,0,63,1,0,0,0,0,65,1,0,0,0,0,67,1,0,0,0,0,69,
1,0,0,0,0,71,1,0,0,0,0,73,1,0,0,0,0,75,1,0,0,0,0,77,1,0,0,0,0,79,1,0,0,0,
0,81,1,0,0,0,0,83,1,0,0,0,0,85,1,0,0,0,0,87,1,0,0,0,0,89,1,0,0,0,0,91,1,
0,0,0,0,93,1,0,0,0,0,95,1,0,0,0,0,97,1,0,0,0,0,99,1,0,0,0,0,101,1,0,0,0,
0,103,1,0,0,0,0,105,1,0,0,0,0,107,1,0,0,0,0,109,1,0,0,0,0,111,1,0,0,0,0,
113,1,0,0,0,0,115,1,0,0,0,0,117,1,0,0,0,1,119,1,0,0,0,3,121,1,0,0,0,5,123,
1,0,0,0,7,125,1,0,0,0,9,127,1,0,0,0,11,129,1,0,0,0,13,131,1,0,0,0,15,133,
1,0,0,0,17,135,1,0,0,0,19,137,1,0,0,0,21,139,1,0,0,0,23,141,1,0,0,0,25,143,
1,0,0,0,27,145,1,0,0,0,29,147,1,0,0,0,31,149,1,0,0,0,33,152,1,0,0,0,35,154,
1,0,0,0,37,156,1,0,0,0,39,158,1,0,0,0,41,161,1,0,0,0,43,164,1,0,0,0,45,167,
1,0,0,0,47,170,1,0,0,0,49,173,1,0,0,0,51,178,1,0,0,0,53,185,1,0,0,0,55,190,
1,0,0,0,57,194,1,0,0,0,59,199,1,0,0,0,61,202,1,0,0,0,63,205,1,0,0,0,65,211,
1,0,0,0,67,220,1,0,0,0,69,229,1,0,0,0,71,236,1,0,0,0,73,243,1,0,0,0,75,247,
1,0,0,0,77,251,1,0,0,0,79,254,1,0,0,0,81,259,1,0,0,0,83,265,1,0,0,0,85,270,
1,0,0,0,87,279,1,0,0,0,89,285,1,0,0,0,91,291,1,0,0,0,93,299,1,0,0,0,95,305,
1,0,0,0,97,312,1,0,0,0,99,315,1,0,0,0,101,323,1,0,0,0,103,330,1,0,0,0,105,
340,1,0,0,0,107,343,1,0,0,0,109,351,1,0,0,0,111,355,1,0,0,0,113,366,1,0,
0,0,115,377,1,0,0,0,117,392,1,0,0,0,119,120,5,46,0,0,120,2,1,0,0,0,121,122,
5,61,0,0,122,4,1,0,0,0,123,124,5,40,0,0,124,6,1,0,0,0,125,126,5,41,0,0,126,
8,1,0,0,0,127,128,5,44,0,0,128,10,1,0,0,0,129,130,5,58,0,0,130,12,1,0,0,
0,131,132,5,45,0,0,132,14,1,0,0,0,133,134,5,42,0,0,134,16,1,0,0,0,135,136,
5,47,0,0,136,18,1,0,0,0,137,138,5,37,0,0,138,20,1,0,0,0,139,140,5,43,0,0,
140,22,1,0,0,0,141,142,5,36,0,0,142,24,1,0,0,0,143,144,5,123,0,0,144,26,
1,0,0,0,145,146,5,125,0,0,146,28,1,0,0,0,147,148,5,91,0,0,148,30,1,0,0,0,
149,150,5,46,0,0,150,151,5,46,0,0,151,32,1,0,0,0,152,153,5,93,0,0,153,34,
1,0,0,0,154,155,5,62,0,0,155,36,1,0,0,0,156,157,5,60,0,0,157,38,1,0,0,0,
158,159,5,61,0,0,159,160,5,61,0,0,160,40,1,0,0,0,161,162,5,62,0,0,162,163,
5,61,0,0,163,42,1,0,0,0,164,165,5,60,0,0,165,166,5,61,0,0,166,44,1,0,0,0,
167,168,5,33,0,0,168,169,5,61,0,0,169,46,1,0,0,0,170,171,5,105,0,0,171,172,
5,102,0,0,172,48,1,0,0,0,173,174,5,116,0,0,174,175,5,104,0,0,175,176,5,101,
0,0,176,177,5,110,0,0,177,50,1,0,0,0,178,179,5,101,0,0,179,180,5,108,0,0,
180,181,5,115,0,0,181,182,5,101,0,0,182,183,5,105,0,0,183,184,5,102,0,0,
184,52,1,0,0,0,185,186,5,101,0,0,186,187,5,108,0,0,187,188,5,115,0,0,188,
189,5,101,0,0,189,54,1,0,0,0,190,191,5,101,0,0,191,192,5,110,0,0,192,193,
5,100,0,0,193,56,1,0,0,0,194,195,5,108,0,0,195,196,5,111,0,0,196,197,5,111,
0,0,197,198,5,112,0,0,198,58,1,0,0,0,199,200,5,105,0,0,200,201,5,110,0,0,
201,60,1,0,0,0,202,203,5,100,0,0,203,204,5,111,0,0,204,62,1,0,0,0,205,206,
5,98,0,0,206,207,5,114,0,0,207,208,5,101,0,0,208,209,5,97,0,0,209,210,5,
107,0,0,210,64,1,0,0,0,211,212,5,99,0,0,212,213,5,111,0,0,213,214,5,110,
0,0,214,215,5,116,0,0,215,216,5,105,0,0,216,217,5,110,0,0,217,218,5,117,
0,0,218,219,5,101,0,0,219,66,1,0,0,0,220,221,5,102,0,0,221,222,5,117,0,0,
222,223,5,110,0,0,223,224,5,99,0,0,224,225,5,116,0,0,225,226,5,105,0,0,226,
227,5,111,0,0,227,228,5,110,0,0,228,68,1,0,0,0,229,230,5,116,0,0,230,231,
5,104,0,0,231,232,5,114,0,0,232,233,5,101,0,0,233,234,5,97,0,0,234,235,5,
100,0,0,235,70,1,0,0,0,236,237,5,114,0,0,237,238,5,101,0,0,238,239,5,116,
0,0,239,240,5,117,0,0,240,241,5,114,0,0,241,242,5,110,0,0,242,72,1,0,0,0,
243,244,5,110,0,0,244,245,5,111,0,0,245,246,5,116,0,0,246,74,1,0,0,0,247,
248,5,97,0,0,248,249,5,110,0,0,249,250,5,100,0,0,250,76,1,0,0,0,251,252,
5,111,0,0,252,253,5,114,0,0,253,78,1,0,0,0,254,255,5,116,0,0,255,256,5,114,
0,0,256,257,5,117,0,0,257,258,5,101,0,0,258,80,1,0,0,0,259,260,5,102,0,0,
260,261,5,97,0,0,261,262,5,108,0,0,262,263,5,115,0,0,263,264,5,101,0,0,264,
82,1,0,0,0,265,266,5,110,0,0,266,267,5,117,0,0,267,268,5,108,0,0,268,269,
5,108,0,0,269,84,1,0,0,0,270,271,5,105,0,0,271,272,5,110,0,0,272,273,5,102,
0,0,273,274,5,105,0,0,274,275,5,110,0,0,275,276,5,105,0,0,276,277,5,116,
0,0,277,278,5,101,0,0,278,86,1,0,0,0,279,280,5,108,0,0,280,281,5,105,0,0,
281,282,5,109,0,0,282,283,5,105,0,0,283,284,5,116,0,0,284,88,1,0,0,0,285,
286,5,109,0,0,286,287,5,117,0,0,287,288,5,108,0,0,288,289,5,116,0,0,289,
290,5,105,0,0,290,90,1,0,0,0,291,292,5,109,0,0,292,293,5,111,0,0,293,294,
5,110,0,0,294,295,5,105,0,0,295,296,5,116,0,0,296,297,5,111,0,0,297,298,
5,114,0,0,298,92,1,0,0,0,299,300,5,100,0,0,300,301,5,101,0,0,301,302,5,98,
0,0,302,303,5,117,0,0,303,304,5,103,0,0,304,94,1,0,0,0,305,306,5,105,0,0,
306,307,5,109,0,0,307,308,5,112,0,0,308,309,5,111,0,0,309,310,5,114,0,0,
310,311,5,116,0,0,311,96,1,0,0,0,312,313,5,97,0,0,313,314,5,115,0,0,314,
98,1,0,0,0,315,316,5,111,0,0,316,317,5,110,0,0,317,318,5,101,0,0,318,319,
5,114,0,0,319,320,5,114,0,0,320,321,5,111,0,0,321,322,5,114,0,0,322,100,
1,0,0,0,323,324,5,111,0,0,324,325,5,110,0,0,325,326,5,115,0,0,326,327,5,
116,0,0,327,328,5,111,0,0,328,329,5,112,0,0,329,102,1,0,0,0,330,331,5,111,
0,0,331,332,5,116,0,0,332,333,5,104,0,0,333,334,5,101,0,0,334,335,5,114,
0,0,335,336,5,119,0,0,336,337,5,105,0,0,337,338,5,115,0,0,338,339,5,101,
0,0,339,104,1,0,0,0,340,341,5,58,0,0,341,342,5,58,0,0,342,106,1,0,0,0,343,
347,7,0,0,0,344,346,7,1,0,0,345,344,1,0,0,0,346,349,1,0,0,0,347,345,1,0,
0,0,347,348,1,0,0,0,348,108,1,0,0,0,349,347,1,0,0,0,350,352,7,2,0,0,351,
350,1,0,0,0,352,353,1,0,0,0,353,351,1,0,0,0,353,354,1,0,0,0,354,110,1,0,
0,0,355,361,5,34,0,0,356,357,5,92,0,0,357,360,9,0,0,0,358,360,8,3,0,0,359,
356,1,0,0,0,359,358,1,0,0,0,360,363,1,0,0,0,361,359,1,0,0,0,361,362,1,0,
0,0,362,364,1,0,0,0,363,361,1,0,0,0,364,365,5,34,0,0,365,112,1,0,0,0,366,
367,5,47,0,0,367,368,5,47,0,0,368,372,1,0,0,0,369,371,8,4,0,0,370,369,1,
0,0,0,371,374,1,0,0,0,372,370,1,0,0,0,372,373,1,0,0,0,373,375,1,0,0,0,374,
372,1,0,0,0,375,376,6,56,0,0,376,114,1,0,0,0,377,378,5,47,0,0,378,379,5,
42,0,0,379,383,1,0,0,0,380,382,9,0,0,0,381,380,1,0,0,0,382,385,1,0,0,0,383,
384,1,0,0,0,383,381,1,0,0,0,384,386,1,0,0,0,385,383,1,0,0,0,386,387,5,42,
0,0,387,388,5,47,0,0,388,389,1,0,0,0,389,390,6,57,0,0,390,116,1,0,0,0,391,
393,7,5,0,0,392,391,1,0,0,0,393,394,1,0,0,0,394,392,1,0,0,0,394,395,1,0,
0,0,395,396,1,0,0,0,396,397,6,58,0,0,397,118,1,0,0,0,8,0,347,353,359,361,
372,383,394,1,6,0,0];


const atn = new antlr4.atn.ATNDeserializer().deserialize(serializedATN);

const decisionsToDFA = atn.decisionToState.map( (ds, index) => new antlr4.dfa.DFA(ds, index) );

class ProperTeeLexer extends antlr4.Lexer {

    static grammarFileName = "ProperTee.g4";
    static channelNames = [ "DEFAULT_TOKEN_CHANNEL", "HIDDEN" ];
	static modeNames = [ "DEFAULT_MODE" ];
	static literalNames = [ null, "'.'", "'='", "'('", "')'", "','", "':'",
                         "'-'", "'*'", "'/'", "'%'", "'+'", "'$'", "'{'",
                         "'}'", "'['", "'..'", "']'", "'>'", "'<'", "'=='",
                         "'>='", "'<='", "'!='", "'if'", "'then'", "'elseif'",
                         "'else'", "'end'", "'loop'", "'in'", "'do'", "'break'",
                         "'continue'", "'function'", "'thread'", "'return'",
                         "'not'", "'and'", "'or'", "'true'", "'false'",
                         "'null'", "'infinite'", "'limit'", "'multi'", "'monitor'",
                         "'debug'", "'import'", "'as'", "'onerror'", "'onstop'",
                         "'otherwise'", "'::'" ];
	static symbolicNames = [ null, null, null, null, null, null, null, null,
                          null, null, null, null, null, null, null, null,
                          null, null, null, null, null, null, null, null,
                          "K_IF", "K_THEN", "K_ELSEIF", "K_ELSE", "K_END",
                          "K_LOOP", "K_IN", "K_DO", "K_BREAK", "K_CONTINUE",
                          "K_FUNCTION", "K_SPAWN", "K_RETURN", "K_NOT",
                          "K_AND", "K_OR", "K_TRUE", "K_FALSE", "K_NULL",
                          "K_INFINITE", "K_LIMIT", "K_MULTI", "K_MONITOR",
                          "K_DEBUG", "K_IMPORT", "K_AS", "K_ONERROR", "K_ONSTOP",
                          "K_OTHERWISE", "GLOBAL_PREFIX", "ID", "INTEGER",
                          "STRING", "COMMENT", "BLOCK_COMMENT", "WS" ];
	static ruleNames = [ "T__0", "T__1", "T__2", "T__3", "T__4", "T__5", "T__6",
                      "T__7", "T__8", "T__9", "T__10", "T__11", "T__12",
                      "T__13", "T__14", "T__15", "T__16", "T__17", "T__18",
                      "T__19", "T__20", "T__21", "T__22", "K_IF", "K_THEN",
                      "K_ELSEIF", "K_ELSE", "K_END", "K_LOOP", "K_IN", "K_DO",
                      "K_BREAK", "K_CONTINUE", "K_FUNCTION", "K_SPAWN",
                      "K_RETURN", "K_NOT", "K_AND", "K_OR", "K_TRUE", "K_FALSE",
                      "K_NULL", "K_INFINITE", "K_LIMIT", "K_MULTI", "K_MONITOR",
                      "K_DEBUG", "K_IMPORT", "K_AS", "K_ONERROR", "K_ONSTOP",
                      "K_OTHERWISE", "GLOBAL_PREFIX", "ID", "INTEGER", "STRING",
                      "COMMENT", "BLOCK_COMMENT", "WS" ];

    constructor(input) {
        super(input)
        this._interp = new antlr4.atn.LexerATNSimulator(this, atn, decisionsToDFA, new antlr4.atn.PredictionContextCache());
    }
}

ProperTeeLexer.EOF = antlr4.Token.EOF;
ProperTeeLexer.T__0 = 1;
ProperTeeLexer.T__1 = 2;
ProperTeeLexer.T__2 = 3;
ProperTeeLexer.T__3 = 4;
ProperTeeLexer.T__4 = 5;
ProperTeeLexer.T__5 = 6;
ProperTeeLexer.T__6 = 7;
ProperTeeLexer.T__7 = 8;
ProperTeeLexer.T__8 = 9;
ProperTeeLexer.T__9 = 10;
ProperTeeLexer.T__10 = 11;
ProperTeeLexer.T__11 = 12;
ProperTeeLexer.T__12 = 13;
ProperTeeLexer.T__13 = 14;
ProperTeeLexer.T__14 = 15;
ProperTeeLexer.T__15 = 16;
ProperTeeLexer.T__16 = 17;
ProperTeeLexer.T__17 = 18;
ProperTeeLexer.T__18 = 19;
ProperTeeLexer.T__19 = 20;
ProperTeeLexer.T__20 = 21;
ProperTeeLexer.T__21 = 22;
ProperTeeLexer.T__22 = 23;
ProperTeeLexer.K_IF = 24;
ProperTeeLexer.K_THEN = 25;
ProperTeeLexer.K_ELSEIF = 26;
ProperTeeLexer.K_ELSE = 27;
ProperTeeLexer.K_END = 28;
ProperTeeLexer.K_LOOP = 29;
ProperTeeLexer.K_IN = 30;
ProperTeeLexer.K_DO = 31;
ProperTeeLexer.K_BREAK = 32;
ProperTeeLexer.K_CONTINUE = 33;
ProperTeeLexer.K_FUNCTION = 34;
ProperTeeLexer.K_SPAWN = 35;
ProperTeeLexer.K_RETURN = 36;
ProperTeeLexer.K_NOT = 37;
ProperTeeLexer.K_AND = 38;
ProperTeeLexer.K_OR = 39;
ProperTeeLexer.K_TRUE = 40;
ProperTeeLexer.K_FALSE = 41;
ProperTeeLexer.K_NULL = 42;
ProperTeeLexer.K_INFINITE = 43;
ProperTeeLexer.K_LIMIT = 44;
ProperTeeLexer.K_MULTI = 45;
ProperTeeLexer.K_MONITOR = 46;
ProperTeeLexer.K_DEBUG = 47;
ProperTeeLexer.K_IMPORT = 48;
ProperTeeLexer.K_AS = 49;
ProperTeeLexer.K_ONERROR = 50;
ProperTeeLexer.K_ONSTOP = 51;
ProperTeeLexer.K_OTHERWISE = 52;
ProperTeeLexer.GLOBAL_PREFIX = 53;
ProperTeeLexer.ID = 54;
ProperTeeLexer.INTEGER = 55;
ProperTeeLexer.STRING = 56;
ProperTeeLexer.COMMENT = 57;
ProperTeeLexer.BLOCK_COMMENT = 58;
ProperTeeLexer.WS = 59;





    global.ProperTeeLexer = ProperTeeLexer;
})(typeof window !== 'undefined' ? window : this);


// ProperTeeParser.js - Browser Compatible Version
(function(global) {
    const antlr4 = global.antlr4;

// Generated from ProperTee.g4 by ANTLR 4.13.2
// jshint ignore: start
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

class ProperTeeParser extends antlr4.Parser {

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


    global.ProperTeeParser = ProperTeeParser;
})(typeof window !== 'undefined' ? window : this);


// ProperTeeVisitor.js - Browser Compatible Version
(function(global) {
    const antlr4 = global.antlr4;

// Generated from ProperTee.g4 by ANTLR 4.13.2
// jshint ignore: start
// This class defines a complete generic visitor for a parse tree produced by ProperTeeParser.

class ProperTeeVisitor extends antlr4.tree.ParseTreeVisitor {

	// Visit a parse tree produced by ProperTeeParser#root.
	visitRoot(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#importStmt.
	visitImportStmt(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#modulePath.
	visitModulePath(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#AssignStmt.
	visitAssignStmt(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#IfStmt.
	visitIfStmt(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#iterStmt.
	visitIterStmt(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#FuncDefStmt.
	visitFuncDefStmt(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#ParallelExecStmt.
	visitParallelExecStmt(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#SpawnExecStmt.
	visitSpawnExecStmt(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#ErrorHandlerStmt.
	visitErrorHandlerStmt(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#StopHandlerStmt.
	visitStopHandlerStmt(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#FlowStmt.
	visitFlowStmt(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#ExprStmt.
	visitExprStmt(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#errorHandler.
	visitErrorHandler(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#stopHandler.
	visitStopHandler(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#otherwiseClause.
	visitOtherwiseClause(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#FallbackContinue.
	visitFallbackContinue(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#FallbackBreak.
	visitFallbackBreak(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#FallbackReturn.
	visitFallbackReturn(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#FallbackBlock.
	visitFallbackBlock(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#FallbackValue.
	visitFallbackValue(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#assignment.
	visitAssignment(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#VarLValue.
	visitVarLValue(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#GlobalVarLValue.
	visitGlobalVarLValue(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#PropLValue.
	visitPropLValue(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#block.
	visitBlock(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#ifStatement.
	visitIfStatement(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#functionDef.
	visitFunctionDef(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#parameterList.
	visitParameterList(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#parallelStmt.
	visitParallelStmt(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#monitorClause.
	visitMonitorClause(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#SpawnKeyStmt.
	visitSpawnKeyStmt(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#ConditionLoop.
	visitConditionLoop(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#ValueLoop.
	visitValueLoop(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#KeyValueLoop.
	visitKeyValueLoop(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#BreakStmt.
	visitBreakStmt(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#ContinueStmt.
	visitContinueStmt(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#ReturnStmt.
	visitReturnStmt(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#DebugStmt.
	visitDebugStmt(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#AndExpr.
	visitAndExpr(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#MultiplicativeExpr.
	visitMultiplicativeExpr(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#AdditiveExpr.
	visitAdditiveExpr(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#ComparisonExpr.
	visitComparisonExpr(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#NotExpr.
	visitNotExpr(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#AtomExpr.
	visitAtomExpr(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#MemberAccessExpr.
	visitMemberAccessExpr(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#OrExpr.
	visitOrExpr(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#UnaryMinusExpr.
	visitUnaryMinusExpr(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#StaticAccess.
	visitStaticAccess(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#ArrayAccess.
	visitArrayAccess(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#StringKeyAccess.
	visitStringKeyAccess(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#VarEvalAccess.
	visitVarEvalAccess(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#EvalAccess.
	visitEvalAccess(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#FuncAtom.
	visitFuncAtom(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#GlobalVarReference.
	visitGlobalVarReference(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#VarReference.
	visitVarReference(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#DecimalAtom.
	visitDecimalAtom(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#IntegerAtom.
	visitIntegerAtom(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#StringAtom.
	visitStringAtom(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#BooleanAtom.
	visitBooleanAtom(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#NullAtom.
	visitNullAtom(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#ObjectAtom.
	visitObjectAtom(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#ArrayAtom.
	visitArrayAtom(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#ParenAtom.
	visitParenAtom(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#functionCall.
	visitFunctionCall(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#objectLiteral.
	visitObjectLiteral(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#objectEntry.
	visitObjectEntry(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#objectKey.
	visitObjectKey(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#RangeArray.
	visitRangeArray(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#ListArray.
	visitListArray(ctx) {
	  return this.visitChildren(ctx);
	}


	// Visit a parse tree produced by ProperTeeParser#comparisonOp.
	visitComparisonOp(ctx) {
	  return this.visitChildren(ctx);
	}



}

    global.ProperTeeVisitor = ProperTeeVisitor;
})(typeof window !== 'undefined' ? window : this);


// ThreadContext.js - Browser Compatible Version
(function(global) {

// Thread states
const ThreadState = {
    READY: 'READY',
    RUNNING: 'RUNNING',
    SLEEPING: 'SLEEPING',
    WAITING: 'WAITING',      // Waiting for child threads (SPAWN_THREADS)
    BLOCKED: 'BLOCKED',      // Waiting for async external function
    COMPLETED: 'COMPLETED',
    ERROR: 'ERROR',
    STOPPED: 'STOPPED'       // ended by another thread: STOP_THREAD / KILL_THREAD (spec v0.39.0)
};

// One thread ended by another (spec v0.39.0), thrown into its generator by the scheduler at a
// stop point. STOP runs the thread function's `onstop` block, KILL does not. Its message does not
// start with "Runtime Error", so no script-error handling takes it for one; the visitor knows it
// by its name.
class ThreadStop extends Error {
    static STOP = 1;
    static KILL = 2;

    constructor(kind) {
        super(kind === ThreadStop.KILL ? 'Thread killed' : 'Thread stopped');
        this.name = 'ThreadStop';
        this.kill = kind === ThreadStop.KILL;
    }
}

class ThreadContext {
    constructor(id, name, generator, globalSnapshot = null, moduleSnapshots = null, currentModule = null) {
        this.id = id;
        this.name = name;
        this.generator = generator;
        this.state = ThreadState.READY;
        this.turn = 0;   // its place in the round-robin, given when it starts (Scheduler)
        this.atLine = false;   // it waits at a line yielded for the debugger, not at a stop point

        // Scope stack - thread-private local variables
        this.scopeStack = [];

        // Global snapshot (read-only for threads, mutable for main)
        this.globalSnapshot = globalSnapshot;
        this.rootGlobalSnapshot = globalSnapshot;
        this.moduleSnapshots = moduleSnapshots || {};
        this.currentModule = currentModule;

        // Sleep tracking
        this.sleepUntil = null;  // timestamp when sleep ends

        // Context flags
        this.inThreadContext = false;
        this.inMonitorContext = false;
        this.inMultiContext = false;

        // Current function context
        this.currentFunctionContext = null;

        // MULTI block result vars
        this.multiResultVars = new Map();

        // The multi setup phases this thread is running, innermost last: each one's list of
        // `thread` statements. Each thread has its own, as in the reference runtime, so two
        // workers can set up blocks of their own at once and a multi inside a setup has its own.
        this.setupSpawns = [];

        // Thread result (set when completed)
        this.result = null;

        // Error (set on ERROR state)
        this.error = null;

        // Parent thread id (for child threads spawned by SPAWN_THREADS)
        this.parentId = null;

        // Child thread tracking
        this.waitingForChildren = null;  // Set of child thread IDs when WAITING

        // The asynchronous host call this thread waits for while BLOCKED
        this.asyncCall = null;

        // Monitor-only worker projection. One slot is reused for sequential SHELL calls; no
        // per-command history is retained by the language runtime.
        this.shellObservation = null;
        this.functionName = null;

        // What PROGRESS last gave for this thread (spec v0.45.0); undefined until it has.
        this.progress = undefined;

        // Per-thread source position for debugger callbacks. Keeping it off the Scheduler avoids
        // an async/worker yield inheriting another logical thread's last line.
        this.debugLine = null;
        this.debugSourceId = null;

        // Stopping (spec v0.39.0): the strongest stop asked for, and the one already thrown — a
        // STOP is thrown once and the `onstop` block runs; a KILL after it ends the block.
        this.stopRequest = 0;
        this.stopHandled = 0;
        this.stopValue = undefined;   // what its `onstop` block returned
        this.stopMessage = undefined; // who asked for its stop, for the name its `onstop` block gives it
    }

    pendingStop() {
        return this.stopRequest > this.stopHandled ? this.stopRequest : 0;
    }

    isEnded() {
        return this.state === ThreadState.COMPLETED || this.state === ThreadState.ERROR
            || this.state === ThreadState.STOPPED;
    }

    // --- Scope management ---

    pushScope(scope = Object.create(null)) {
        this.scopeStack.push(scope);
    }

    popScope() {
        return this.scopeStack.pop();
    }

    getCurrentScope() {
        if (this.scopeStack.length > 0) {
            return this.scopeStack[this.scopeStack.length - 1];
        }
        return null;
    }

    // Look up variable through scope chain then global snapshot
    getVariable(name) {
        // Check scope stack top-down
        for (let i = this.scopeStack.length - 1; i >= 0; i--) {
            if (name in this.scopeStack[i]) {
                return { found: true, value: this.scopeStack[i][name] };
            }
        }

        // Check global snapshot
        if (this.globalSnapshot && name in this.globalSnapshot) {
            return { found: true, value: this.globalSnapshot[name] };
        }

        return { found: false, value: undefined };
    }

    // Set variable in current scope or global snapshot
    setVariable(name, value) {
        if (this.scopeStack.length > 0) {
            this.scopeStack[this.scopeStack.length - 1][name] = value;
        } else if (this.globalSnapshot) {
            this.globalSnapshot[name] = value;
        }
    }

    // Check if we're in a local scope (inside a function)
    isInLocalScope() {
        return this.scopeStack.length > 0;
    }

    // --- State transitions ---

    markRunning() {
        this.state = ThreadState.RUNNING;
    }

    markReady() {
        this.state = ThreadState.READY;
    }

    markSleeping(until) {
        this.state = ThreadState.SLEEPING;
        this.sleepUntil = until;
    }

    markBlocked(call) {
        this.state = ThreadState.BLOCKED;
        this.asyncCall = call;
    }

    markWaiting(childIds) {
        this.state = ThreadState.WAITING;
        this.waitingForChildren = new Set(childIds);
    }

    markCompleted(result) {
        this.state = ThreadState.COMPLETED;
        this.result = result;
    }

    markError(error) {
        this.state = ThreadState.ERROR;
        this.error = error;
    }

    markStopped(value) {
        this.state = ThreadState.STOPPED;
        this.result = value;
    }

    // Check if a sleeping thread should wake up
    shouldWake(now) {
        return this.state === ThreadState.SLEEPING &&
               this.sleepUntil !== null &&
               now >= this.sleepUntil;
    }

    // Check if a waiting thread's children are all done
    childCompleted(childId) {
        if (this.waitingForChildren) {
            this.waitingForChildren.delete(childId);
            if (this.waitingForChildren.size === 0) {
                this.state = ThreadState.READY;
                this.waitingForChildren = null;
                return true;  // All children done
            }
        }
        return false;
    }
}



    global.ThreadContext = ThreadContext;
    global.ThreadState = ThreadState;
    global.ThreadStop = ThreadStop;
})(typeof window !== 'undefined' ? window : this);


// Scheduler.js - Browser Compatible Version
(function(global) {
    const ThreadContext = global.ThreadContext;
    const ThreadState = global.ThreadState;
    const ThreadStop = global.ThreadStop;

// Genuine-Result origin brand (spec v0.10.0) — same registry symbol as the visitor's
// TEE_RESULT, resolved via Symbol.for so no import (and no bundling-order concern).
const TEE_RESULT = Symbol.for('propertee.result');

class Scheduler {
    constructor(visitor) {
        this.visitor = visitor;
        visitor.stopRequested = () => this._debugMode && this._stopped;
        visitor._scheduler = this;    // STOP_THREAD / KILL_THREAD (spec v0.39.0)
        this._resumeFirst = null;     // a thread whose turn goes on (see run)
        this._endedBeforeStart = [];  // threads stopped while they waited for their turn
        this.threads = new Map();     // id -> ThreadContext
        this.nextThreadId = 0;
        this._nextTurn = 0;           // the threads' places in the round-robin (ThreadContext.turn)
        this._lastTurn = -1;          // the place of the thread that ran last

        // Monitor state
        this.monitors = [];  // { interval, blockCtx, lastRun, visitorSnapshot }

        // Debug state
        this._debugMode = false;
        this._stepping = true;       // true = pause every step; false = run to breakpoint
        this._stepThreadId = null;   // null = initial any-thread stop; otherwise stay on this thread
        this._pausedThreadId = null;
        this._breakpoints = new Set();
        this._sourceBreakpoints = new Map();
        this._stopped = false;
        this._debugResolve = null;
        this._lastLine = null;
        // callback({threadId, threadName, threadResultKey, line, variables, scopeStack,
        //           reason, willPause, done})
        this.onStep = null;
    }

    // --- Debug API ---

    setDebugMode(enabled) {
        this._debugMode = enabled;
        this._stepping = true;
        this._stepThreadId = null;
        this._pausedThreadId = null;
        this._stopped = false;
        this._debugResolve = null;
        this._lastLine = null;
    }

    setBreakpoints(lineSet, sourceId = null) {
        if (sourceId === null) this._breakpoints = lineSet;
        else this._sourceBreakpoints.set(sourceId, lineSet);
    }

    debugStep() {
        this._stepping = true;
        this._stepThreadId = this._pausedThreadId;
        if (this._debugResolve) {
            this._debugResolve();
            this._debugResolve = null;
        }
    }

    debugContinue() {
        this._stepping = false;
        this._stepThreadId = null;
        if (this._debugResolve) {
            this._debugResolve();
            this._debugResolve = null;
        }
    }

    debugStop() {
        this._stopped = true;
        if (this._debugResolve) {
            this._debugResolve();
            this._debugResolve = null;
        }
    }

    // Create a new thread and register it
    createThread(name, generator, globalSnapshot = null, moduleSnapshots = null, currentModule = null) {
        const id = this.nextThreadId++;
        const thread = new ThreadContext(id, name, generator, globalSnapshot, moduleSnapshots, currentModule);
        thread.turn = this._nextTurn++;
        this.threads.set(id, thread);
        return thread;
    }

    _anyReady() {
        for (const thread of this.threads.values()) {
            if (thread.state === ThreadState.READY && !thread._awaitingSlot) return true;
        }
        return false;
    }

    // Select next READY thread: the first one after the thread that ran last, else the first of all
    // (round-robin, in the order the threads started)
    selectNextThread() {
        const first = this._resumeFirst;
        this._resumeFirst = null;
        if (first && first.state === ThreadState.READY) return first;

        let next = null;
        let lowest = null;
        for (const thread of this.threads.values()) {
            if (thread.state !== ThreadState.READY || thread._awaitingSlot) continue;   // limit gate (spec v0.19.0)
            if (lowest === null || thread.turn < lowest.turn) lowest = thread;
            if (thread.turn > this._lastTurn && (next === null || thread.turn < next.turn)) next = thread;
        }
        return next ?? lowest;
    }

    // Wake sleeping threads whose time has come
    wakeThreads(now) {
        for (const thread of this.threads.values()) {
            if (thread.shouldWake(now)) {
                thread.sleepUntil = null;
                thread.markReady();
            }
        }
    }

    // Wake the BLOCKED threads whose asynchronous call has its result, or has timed out
    pollAsyncCalls() {
        const now = Date.now();
        for (const thread of this.threads.values()) {
            if (thread.state !== ThreadState.BLOCKED) continue;
            const call = thread.asyncCall;
            if (call.result === null && call.timeoutMs > 0 && now - call.startedAt > call.timeoutMs) {
                call.result = { status: "error", ok: false, value: "timeout", [TEE_RESULT]: true };
                if (call.name === 'SHELL') this.visitor._completeShellObservation(thread, call.result);
            }
            if (call.result !== null) {
                thread.asyncCall = null;
                thread.markReady();
            }
        }
    }

    // Check if any threads are still active (not COMPLETED/ERROR)
    hasActiveThreads() {
        for (const thread of this.threads.values()) {
            if (!thread.isEnded()) return true;
        }
        return this._endedBeforeStart.length > 0;
    }

    // ---- stopping a thread (spec v0.39.0) ----

    // The threads STOP_THREAD names, by key: those of the block that started a worker, or of a
    // monitor's own block. Null on the main thread.
    blockOf(thread) {
        const parentId = thread?.inMonitorContext ? thread._monitorParentId : thread?.parentId;
        if (parentId === null || parentId === undefined) return null;
        const parent = this.threads.get(parentId);
        if (!parent || !parent._childIds) return null;
        const block = new Map();
        parent._childIds.forEach((cid, i) => block.set(parent._resultKeyNames[i], this.threads.get(cid)));
        return block;
    }

    // A stopped thread's entry value (spec v0.40.0): what its `onstop` block returned, unless that is
    // nothing ({}, the no-value sentinel) — then the stop's message, as an error entry holds its error's.
    _stoppedValue(thread) {
        const v = thread.stopValue;
        const nothing = v === undefined || (v !== null && typeof v === 'object' && !Array.isArray(v)
            && Object.keys(v).length === 0);
        return nothing ? (thread.stopMessage ?? 'Stopped') : v;
    }

    // The stop asked of the thread, for the visitor to throw at one of its stop points (_stopPoint:
    // the end of the thread's function, spec v0.40.0, among them), or null.
    takeStop(thread) {
        const stop = thread?.pendingStop();
        if (!stop) return null;
        thread.stopHandled = stop;
        return new ThreadStop(stop);
    }

    // STOP_THREAD (kill false) or KILL_THREAD (kill true) on one thread; `message` says who asked,
    // for the name an `onstop` block gives the stop (spec v0.40.0).
    stopThread(thread, kill, message, reason = null) {
        this.requestStop(thread, kill ? ThreadStop.KILL : ThreadStop.STOP, message, reason);
    }

    // Ask a thread to stop (STOP) or to be killed (KILL). One waiting for its turn ends now and
    // never starts; a sleeping one wakes; one waiting at a multi block of its own passes the stop
    // to that block's workers. A running thread ends at its next step, which throws ThreadStop.
    requestStop(thread, kind, message, reason = null) {
        if (thread.isEnded() || kind <= thread.stopRequest) return;
        thread.stopRequest = kind;
        if (thread.stopMessage === undefined) thread.stopMessage = message;
        if (thread._awaitingSlot) {
            thread._awaitingSlot = false;
            thread.stopHandled = kind;
            thread.markStopped(this._stoppedValue(thread));
            // Its entry and its parent are settled at the top of the loop: a monitor that stops the
            // last waiting thread is still in its own iteration, and must finish it first.
            this._endedBeforeStart.push(thread);
            return;
        }
        if (thread.state === ThreadState.SLEEPING) {
            thread.sleepUntil = null;
            thread.markReady();
        }
        if (thread.state === ThreadState.WAITING && thread._childIds) {
            for (const cid of thread._childIds) {
                const child = this.threads.get(cid);
                if (child) {
                    this.requestStop(child, kind,
                        reason ?? `Stopped because thread '${thread._resultKeyName}' was stopped`, reason);
                }
            }
        }
    }

    // Get the minimum sleep time remaining across sleeping threads
    getMinSleepRemaining(now) {
        let min = Infinity;
        for (const thread of this.threads.values()) {
            if (thread.state === ThreadState.SLEEPING && thread.sleepUntil !== null) {
                const remaining = thread.sleepUntil - now;
                if (remaining < min) min = remaining;
            }
        }
        return min === Infinity ? null : Math.max(0, min);
    }

    // Process a yield value from a thread's generator
    processYield(thread, yieldValue) {
        // undefined yield = statement boundary: the thread's turn ends
        if (yieldValue === undefined) {
            thread.markReady();
            return;
        }

        // Scheduler commands
        if (yieldValue && yieldValue.__schedulerCommand) {
            switch (yieldValue.type) {
                case 'SLEEP': {
                    const now = Date.now();
                    thread.markSleeping(now + yieldValue.duration);
                    return;
                }

                case 'SPAWN_THREADS': {
                    this.handleSpawnThreads(thread, yieldValue);
                    return;
                }

                case 'AWAIT_ASYNC': {
                    thread.markBlocked(yieldValue.call);
                    return;
                }

                default:
                    thread.markReady();
                    return;
            }
        }

        // Anything else, thread stays ready
        thread.markReady();
    }

    // Handle SPAWN_THREADS command from a MULTI block
    handleSpawnThreads(parentThread, command) {
        const { specs, monitorSpec, globalSnapshot, moduleSnapshots, enclosingModule,
            resultKeyNames, resultVarName, limit } = command;
        const childIds = [];

        // Store resultCollectionVarName on parent thread
        parentThread.resultCollectionVarName = resultVarName;

        // Create child threads. Under `limit K` (spec v0.19.0) every thread is still created
        // and announced (its Result entry reads "running" — a waiting thread is externally
        // indistinguishable), but only the first K are admitted; the rest carry _awaitingSlot
        // and are skipped by selectNextThread until a finishing sibling admits them.
        const cap = limit ?? Infinity;
        for (let i = 0; i < specs.length; i++) {
            const spec = specs[i];
            const childThread = this.createThread(
                spec.name || `child-${parentThread.id}-${i}`,
                spec.generator,
                globalSnapshot,
                moduleSnapshots,
                spec.module || null
            );
            childThread.parentId = parentThread.id;
            childThread.inThreadContext = true;
            childThread.functionName = spec.functionName || spec.name || '';
            childThread._resultKeyName = resultKeyNames[i];  // Track which result key
            childThread._localScope = spec.localScope;        // The scope ref for local capture
            if (i >= cap) childThread._awaitingSlot = true;   // admission gate (spec v0.19.0)
            childIds.push(childThread.id);
        }

        // Set up monitor if present
        if (monitorSpec) {
            this.monitors.push({
                turn: this._nextTurn++,   // its place, after the threads that start with the block
                interval: monitorSpec.interval,
                blockCtx: monitorSpec.blockCtx,
                lastRun: Date.now(),
                parentThreadId: parentThread.id,
                childIds: [...childIds],
                // The watchdog reads globals from the SAME multi-entry snapshot as the workers
                // (never the live variables), and stops mid-run iterations after a failure.
                globalSnapshot: globalSnapshot,
                moduleSnapshots: moduleSnapshots,
                enclosingModule: enclosingModule,
                aborted: false
            });
        }

        // Parent waits for all children
        parentThread.markWaiting(childIds);
        parentThread._childIds = childIds;
        parentThread._resultKeyNames = resultKeyNames;

        // Pre-build the live result collection with running entries
        // All keys are pre-resolved by the visitor (no nulls)
        parentThread._resultCollection = null;   // not the last block's, which the script has now
        if (resultVarName !== null) {
            // fromEntries makes a member of every key, "__proto__" included
            parentThread._resultCollection = Object.fromEntries(resultKeyNames.map(
                key => [key, { status: "running", ok: false, value: {}, [TEE_RESULT]: true }]));
        }
    }

    // Notify parent when a child thread completes. A thread stopped before its turn took no slot,
    // so it admits no sibling (freesSlot false).
    notifyChildCompleted(childThread, freesSlot = true) {
        if (childThread.parentId === null) return;

        const parent = this.threads.get(childThread.parentId);
        if (!parent) return;

        // Update the live result collection in-place
        // All keys are pre-resolved by the visitor (no nulls)
        // The value is copied: two threads that return the same global each have their own
        if (parent._resultCollection) {
            const idx = parent._childIds.indexOf(childThread.id);
            if (idx >= 0) {
                const key = parent._resultKeyNames[idx];
                if (childThread.state === ThreadState.ERROR) {
                    parent._resultCollection[key] = {
                        status: "error",
                        ok: false,
                        value: childThread.error ? childThread.error.message : 'Unknown thread error',
                        [TEE_RESULT]: true
                    };
                } else if (childThread.state === ThreadState.STOPPED) {
                    parent._resultCollection[key] = {
                        status: "stopped",
                        ok: false,
                        value: this.visitor.deepCopy(childThread.result),
                        [TEE_RESULT]: true
                    };
                } else {
                    parent._resultCollection[key] = {
                        status: "done",
                        ok: true,
                        value: this.visitor.deepCopy(childThread.result),
                        [TEE_RESULT]: true
                    };
                }
            }
        }

        // spec v0.19.0 `limit K`: the freed slot admits the next waiting sibling, in spawn order
        if (freesSlot && parent._childIds) {
            for (const cid of parent._childIds) {
                const sib = this.threads.get(cid);
                if (sib && sib._awaitingSlot) {
                    sib._awaitingSlot = false;
                    sib.turn = this._nextTurn++;   // it starts now, after the threads already running
                    break;
                }
            }
        }

        // Check if all children done
        const allDone = parent.childCompleted(childThread.id);
        if (allDone) {
            // Run final monitor tick
            this.runFinalMonitor(childThread.parentId);

            // Remove monitor for this parent
            this.monitors = this.monitors.filter(m => m.parentThreadId !== childThread.parentId);

            // Resume parent with collected results as payload
            parent._collectedResults = {
                resultVarName: parent.resultCollectionVarName,
                collection: parent._resultCollection
            };

            // The block is over: its threads, and the values they gave, are not needed any more
            for (const id of parent._childIds) this.threads.delete(id);
        }
    }

    // Run monitor blocks (synchronously between scheduler steps)
    runMonitors() {
        const now = Date.now();
        for (const monitor of this.monitors) {
            if (monitor.aborted) continue;   // a failed iteration stops mid-run runs; final still runs
            if (now - monitor.lastRun >= monitor.interval) {
                const allWaited = !this._anyReady();
                try {
                    this.executeMonitorSync(monitor);
                } catch (e) {
                    this.visitor.stderr('[MONITOR ERROR]', e.message);
                    monitor.aborted = true;
                }
                // Every thread waited and the monitor woke some with a STOP_THREAD: they run after
                // it in the round-robin, as in the reference runtime
                if (allWaited && this._anyReady()) this._lastTurn = monitor.turn;
                monitor.lastRun = Date.now();   // fixed-delay: measure the interval from after the body
            }
        }
    }

    // Execute a monitor block synchronously (exhaust its generator)
    executeMonitorSync(monitor) {
        const parentThread = this.threads.get(monitor.parentThreadId);
        if (!parentThread) return;

        // Save and set monitor context on visitor
        const prevMonitor = this.visitor.activeThread?.inMonitorContext;

        // spec v0.16.0: the monitor is a watchdog thread. Each iteration runs in a fresh
        // local scope (like a function invocation) seeded with a deep-copied CAPTURE of the
        // result collection; globals are the read-only snapshot, reachable via :: only.
        const iterationScope = Object.create(null);
        if (parentThread.resultCollectionVarName && parentThread._resultCollection) {
            iterationScope[parentThread.resultCollectionVarName] =
                this._monitorCollection(parentThread);
        }

        // A temporary thread context with worker purity (:: writes error) and the
        // iteration scope as its single local frame. Globals come from the multi-entry
        // snapshot stored on the monitor entry — NOT the parent thread, whose "snapshot"
        // is the live variables when the parent is the main thread.
        const monitorThread = new ThreadContext(-1, 'monitor', null,
            monitor.globalSnapshot || this.visitor.variables,
            monitor.moduleSnapshots || this.visitor._liveModuleGlobals(),
            monitor.enclosingModule || null);
        monitorThread.scopeStack.push(iterationScope);
        monitorThread.inThreadContext = true;
        monitorThread.inMonitorContext = true;
        monitorThread._monitorParentId = monitor.parentThreadId;   // its block, for STOP_THREAD

        // Set the active thread to the monitor thread
        const prevActiveThread = this.visitor.activeThread;
        this.visitor.activeThread = monitorThread;

        try {
            const gen = this.visitor.visitBlock(monitor.blockCtx);
            // Exhaust the generator synchronously
            let step = gen.next();
            while (!step.done) {
                step = gen.next();
            }
        } catch (e) {
            // a return ends this iteration, as it ends a function (spec v0.37.0)
            if (e?.name !== 'ReturnException') throw e;
        } finally {
            this.visitor.activeThread = prevActiveThread;
            if (prevActiveThread && prevMonitor !== undefined) {
                prevActiveThread.inMonitorContext = prevMonitor;
            }
        }
    }

    // Monitor-only projection: the semantic collection is never mutated. Each copied Result keeps
    // its brand and fields, while value becomes a thread snapshot for this watchdog iteration.
    _monitorCollection(parentThread) {
        const capture = this.visitor.deepCopy(parentThread._resultCollection);
        for (let i = 0; i < parentThread._childIds.length; i++) {
            const child = this.threads.get(parentThread._childIds[i]);
            const key = parentThread._resultKeyNames[i];
            const entry = capture[key];
            if (!child || !entry) continue;
            const returnValue = entry.value;
            entry.value = {
                id: child.id,
                key: key,
                functionName: child.functionName || child.name,
                state: entry.status,
                // what PROGRESS last gave for the worker (spec v0.45.0); {} until it has
                progress: child.progress === undefined ? {} : this.visitor.deepCopy(child.progress),
                returnValue: returnValue,
                shell: this._monitorShell(child)
            };
        }
        return capture;
    }

    _monitorShell(thread) {
        const shell = thread.shellObservation;
        if (!shell) return {};
        const updated = shell.outputRevision > shell.deliveredRevision;
        if (updated) shell.deliveredRevision = shell.outputRevision;
        const end = shell.endedAt > 0 ? shell.endedAt : Date.now();
        return {
            active: shell.active,
            taskId: this.visitor.deepCopy(shell.taskId),
            pid: this.visitor.deepCopy(shell.pid),
            status: shell.status,
            elapsedMs: Math.max(0, Math.min(2147483647, end - shell.startedAt)),
            exitCode: this.visitor.deepCopy(shell.exitCode),
            output: updated ? shell.lastLine : '',
            updated: updated,
            result: this.visitor.deepCopy(shell.result)
        };
    }

    // Run final monitor after all children complete
    runFinalMonitor(parentThreadId) {
        const monitor = this.monitors.find(m => m.parentThreadId === parentThreadId);
        if (monitor) {
            try {
                this.executeMonitorSync(monitor);
            } catch (e) {
                this.visitor.stderr('[MONITOR ERROR]', e.message);
            }
        }
    }

    // Collect current variable state for debug callback
    _getDebugVariables(thread) {
        const variables = thread.globalSnapshot || this.visitor.variables;
        const scopeStack = thread.scopeStack || [];
        return { variables, scopeStack };
    }

    // Main scheduler loop
    async run(mainGenerator) {
        // Create main thread
        const mainThread = this.createThread('main', mainGenerator, this.visitor.variables,
            this.visitor._liveModuleGlobals(), null);

        while (this.hasActiveThreads()) {
            // Check debug stop signal
            if (this._debugMode && this._stopped) break;

            // Threads stopped while they waited for their turn: their entries, and their parent
            const ended = this._endedBeforeStart.splice(0);
            for (const t of ended) this.notifyChildCompleted(t, false);

            const now = Date.now();

            // Wake sleeping threads
            this.wakeThreads(now);

            // Wake threads whose asynchronous call has its result
            this.pollAsyncCalls();

            // Run monitors
            this.runMonitors();

            // Select next thread
            const thread = this.selectNextThread();

            if (!thread) {
                // No READY threads - check if all are sleeping
                const sleepTime = this.getMinSleepRemaining(Date.now());
                if (sleepTime !== null) {
                    // Wait for shortest sleep to expire
                    await new Promise(resolve => setTimeout(resolve, Math.min(sleepTime, 50)));
                    continue;
                }

                // Check for WAITING or BLOCKED threads
                let hasWaitingOrBlocked = false;
                for (const t of this.threads.values()) {
                    if (t.state === ThreadState.WAITING || t.state === ThreadState.BLOCKED) {
                        hasWaitingOrBlocked = true;
                        break;
                    }
                }
                if (hasWaitingOrBlocked) {
                    // Small delay to prevent busy-waiting
                    await new Promise(resolve => setTimeout(resolve, 1));
                    continue;
                }

                // Deadlock or all done
                break;
            }

            this._lastTurn = thread.turn;
            thread.markRunning();

            // Set active thread on visitor
            this.visitor.activeThread = thread;

            try {
                // Step the generator. A stop asked for is thrown into it instead (spec v0.39.0):
                // where it waits — a statement boundary, a SLEEP, a multi block — it ends. A line
                // yielded for the debugger is no such place: the statement at it runs first.
                let step;
                const stop = thread.atLine ? 0 : thread.pendingStop();
                if (stop) {
                    thread.stopHandled = stop;
                    thread._collectedResults = null;   // the block it waited at: its variable is not set
                    step = thread.generator.throw(new ThreadStop(stop));
                } else {
                    let sendValue = undefined;

                    // If thread was waiting and just became ready, send collected results
                    if (thread._collectedResults) {
                        sendValue = thread._collectedResults;
                        thread._collectedResults = null;
                    }

                    step = thread.generator.next(sendValue);
                }

                if (step.done) {
                    thread.markCompleted(step.value);
                    this.notifyChildCompleted(thread);
                } else {
                    this.processYield(thread, step.value);
                    const forceBreak = step.value?.__debugBreak === true;
                    thread.atLine = forceBreak || typeof step.value === 'number';
                    // A thread's turn ends at a statement's end (a bare yield). It goes on at a line,
                    // which is for the debugger, and at the end of a statement in which the thread
                    // stopped itself: its function ends, and its `onstop` block begins, before
                    // another thread runs, as in the reference runtime.
                    if (thread.state === ThreadState.READY && (thread.atLine || thread.pendingStop())) {
                        this._resumeFirst = thread;
                    }

                    if (this._debugMode && this._stopped) break;

                    // Debug gating: pause where a statement or an iteration is about to run, and at
                    // a `debug` statement
                    if (this._debugMode && thread.atLine) {
                        thread.debugLine = forceBreak ? step.value.line : step.value;
                        thread.debugSourceId = thread.currentModule?.sourceId || this.visitor.sourceId;

                        this._lastLine = thread.debugLine;
                        const stepBreak = this._stepping &&
                            (this._stepThreadId === null || this._stepThreadId === thread.id);
                        const sourceBreakpoints = this._sourceBreakpoints.get(thread.debugSourceId);
                        const breakpointBreak = (thread.debugSourceId === this.visitor.sourceId
                                && this._breakpoints.has(thread.debugLine))
                            || (sourceBreakpoints?.has(thread.debugLine) ?? false);
                        const reason = forceBreak ? 'debug'
                            : (stepBreak ? 'step' : (breakpointBreak ? 'breakpoint' : null));

                        // Fire onStep callback with current state
                        if (this.onStep) {
                            const { variables, scopeStack } = this._getDebugVariables(thread);
                            this.onStep({
                                threadId: thread.id,
                                threadName: thread.functionName || thread.name,
                                threadResultKey: thread._resultKeyName || null,
                                line: thread.debugLine,
                                sourceId: thread.debugSourceId,
                                variables,
                                scopeStack,
                                reason,
                                willPause: reason !== null,
                                done: false
                            });
                        }

                        // Explicit debug/breakpoints can stop any worker. A step stays on the
                        // logical thread that armed it, so a ready sibling cannot steal it.
                        if (reason !== null) {
                            this._pausedThreadId = thread.id;
                            try {
                                await new Promise(resolve => { this._debugResolve = resolve; });
                                if (this._stopped) {
                                    if (this.visitor.failureInHandler) break;   // settled below
                                    throw new Error('Execution stopped by user');
                                }
                            } finally {
                                this._pausedThreadId = null;
                            }
                        }
                    }
                }
            } catch (error) {
                if (error instanceof ThreadStop) {
                    // Another thread ended this one: not an error, nothing reported. The value is
                    // what its `onstop` block returned (the thread function's generator ran it).
                    thread.markStopped(this._stoppedValue(thread));
                    this.notifyChildCompleted(thread);
                    continue;
                }
                thread.markError(error);

                // If main thread errors, propagate
                if (thread.id === 0) {
                    throw error;
                }
                // Print child thread errors to stderr, before the block's monitor shows the entry
                this.visitor.stderr('[THREAD ERROR]', error.message);
                this.notifyChildCompleted(thread);
            }
        }

        // A stop ends the run as stopped, never as completed. A stop while the `onerror` handler
        // runs ends the handler, and the run stays failed with the original error (spec v0.37.0).
        const main = this.threads.get(0);
        if (this._stopped && main && main.state !== ThreadState.COMPLETED && main.state !== ThreadState.ERROR) {
            const failed = this.visitor.failureInHandler;
            this.visitor.failureInHandler = null;
            if (!failed) throw new Error('Execution stopped by user');
            failed.handler = { kind: 'stopped', value: {}, error: null };
            throw failed;
        }

        // Fire final onStep callback
        if (this._debugMode && this.onStep) {
            this.onStep({ done: true });
        }

        // Return main thread result
        if (main && main.state === ThreadState.ERROR) {
            throw main.error;
        }
        return main ? main.result : null;
    }
}


    global.Scheduler = Scheduler;
})(typeof window !== 'undefined' ? window : this);


// ProperTeeCustomVisitor.js - Browser Compatible Version
(function(global) {
    const ProperTeeVisitor = global.ProperTeeVisitor;

// Spec v0.41.0: null is the empty object, written the way JSON writes it (a seventh type from
// spec v0.8.0 until then). It is an object with no keys, so everything that takes an object takes
// it and finds it empty — LEN, KEYS, a loop, _deepEqual against {}, TYPE_OF. Only what writes a
// value out tells the two apart: display and JSON write `null`. NOT JS null — the visitor uses JS
// null internally as a statement sentinel.
//
// One frozen object: deepCopy passes it through, which is how it stays `null` across assignment,
// arguments, returns and containers. A member written into it cannot go into this object, so the
// assignment puts an ordinary object in the place that held it; a write that reaches here is a
// bug, and throws (modules are strict). "No implicit null": the language never makes this — it
// comes in only through the `null` literal or through data (JSON_PARSE, host values). A host has
// JS null for it: fromHost and toHost translate.
const TEE_NULL = Object.freeze({});

// Spec v0.10.0: the genuine-Result origin brand. A registry symbol (Symbol.for) so
// Scheduler.js brands collection entries without an import; a symbol KEY is invisible
// to Object.keys / JSON.stringify / for...in, so display, JSON, equality, and TYPE_OF
// are byte-identical — only IS_RESULT and UNWRAP observe it, and deepCopy preserves it.
// Script object literals never carry it.
const TEE_RESULT = Symbol.for('propertee.result');

function makeResult(status, ok, value) {
    return { status: status, ok: ok, value: value, [TEE_RESULT]: true };
}

function isGenuineResult(v) {
    return v !== null && typeof v === 'object' && v[TEE_RESULT] === true;
}

// A script object's keys are its own properties. `in` would also find what every JS object
// inherits (toString, constructor, and __proto__, which leads to Object.prototype itself), and
// obj.hasOwnProperty(key) fails on data that has a "hasOwnProperty" key of its own.
function hasOwnKey(obj, key) {
    return Object.prototype.hasOwnProperty.call(obj, key);
}

// obj[key] = value for a key a script or its data chose. On a JS object a plain write to
// "__proto__" makes no member: it sets what the object inherits from.
function setMember(obj, key, value) {
    if (key === '__proto__') {
        Object.defineProperty(obj, key, { value, writable: true, enumerable: true, configurable: true });
    } else {
        obj[key] = value;
    }
}

// A copy of a value. `nullAs` is what null is in the copy; without it null stays as it is.
function copyOf(value, nullAs) {
    if (value === null || value === undefined || value === TEE_NULL) return nullAs === undefined ? value : nullAs;
    if (typeof value !== 'object') return value;
    if (Array.isArray(value)) return value.map(item => copyOf(item, nullAs));
    const copy = {};
    for (const key of Object.keys(value)) setMember(copy, key, copyOf(value[key], nullAs));
    // A genuine Result stays genuine across copies (spec v0.10.0 — origin propagation;
    // Object.keys skips symbol keys, so carry the brand explicitly).
    if (value[TEE_RESULT] === true) copy[TEE_RESULT] = true;
    return copy;
}

// What the host gives a script (a property, a function's result) and what it gets back (a
// function's arguments, the run's result) are copies in which null is what the receiver knows.
const fromHost = (value) => copyOf(value, TEE_NULL);
const toHost = (value) => copyOf(value, null);

// What a host function returned. One that returned nothing gives {}, the language's "no value".
const returnedByHost = (value) => value === undefined ? {} : fromHost(value);

// Variables by name: a script's globals, a function's locals, the properties. The object inherits
// nothing, so `name in scope` finds only what was put there, and any name can be a variable —
// `toString` and `__proto__`, which leads to the object every other one inherits from, included.
function newScope(entries) {
    return Object.assign(Object.create(null), entries);
}

class ModuleErrorListener extends antlr4.error.ErrorListener {
    constructor(errors) {
        super();
        this.errors = errors;
    }
    syntaxError(_recognizer, _offendingSymbol, line, column, msg) {
        this.errors.push({ line, column, msg });
    }
}

// The integer range is ±(2^53 − 1) (spec v0.33.0; 32-bit since v0.13.0 before): every integer in it
// is exact as a number here, and it is the range RFC 8259 §6 says JSON readers agree on.
const MAX_INTEGER = Number.MAX_SAFE_INTEGER;
const INTEGER_OVERFLOW = 'Integer overflow: the result is outside ±9,007,199,254,740,991';

function literalOutOfRange(token) {
    return `Integer literal out of range: ${token} is larger than 9,007,199,254,740,991`;
}

// The integer range for integer-producing builtins (spec v0.13.0, v0.33.0); NaN is not in it.
function intResult(d) {
    if (!(Math.abs(d) <= MAX_INTEGER)) {
        throw new Error(`Runtime Error: ${INTEGER_OVERFLOW}`);
    }
    return d;
}

// Spec v0.36.0: numbers are always finite, as division by zero was always an error. A decimal
// result too large to represent is an error, as an integer one outside the range is; it used to be
// Infinity, and Infinity - Infinity NaN.
const NUMBER_OVERFLOW = 'Number overflow: the result is too large to represent';
function finiteResult(d) {
    if (!Number.isFinite(d)) throw new Error(`Runtime Error: ${NUMBER_OVERFLOW}`);
    return d;
}

// A host value holding Infinity or NaN cannot come in either (spec v0.36.0): the error, or null.
// `name` is how the script reaches the value — a property's name, `FN() result`.
function hostNonFinite(value, name) {
    const found = firstNonFinite(value, name);
    return found ? `${found.path} is ${found.number}, which ProperTee numbers cannot represent` : null;
}

// An external call's Result (spec v0.37.0, as the reference runtime gives it): a copy of whatever
// the host returned, as the value of an ok Result — a Result the host built included — or an error
// Result when the value holds Infinity or NaN (spec v0.36.0), as a thrown error gives.
function externalResult(name, value) {
    const nonFinite = hostNonFinite(value, `${name}() result`);
    if (nonFinite) return makeResult('error', false, nonFinite);
    return makeResult('done', true, returnedByHost(value));
}

// What a host function threw, as text: an Error's message, or its type name when it has none, as
// in the reference runtime. JavaScript throws any value, and a Promise rejects with any: a text is
// the message itself, an object that has a message gives that, and other data is shown. Always a
// text that says something, and never an error of its own, whatever was thrown.
function thrownText(thrown) {
    try {
        if (thrown === null || typeof thrown !== 'object') return String(thrown ?? '') || 'Error';
        if (typeof thrown.message === 'string' && thrown.message) return thrown.message;
        if (thrown instanceof Error) return String(thrown.name || 'Error');
        const data = JSON.stringify(thrown);
        return data && data !== '{}' ? data : 'Error';
    } catch {
        return 'Error';
    }
}

const thrownResult = (thrown) => makeResult('error', false, thrownText(thrown));

// Spec v0.30.0: a finite number as the decimal digits PRINT shows for it — the shortest
// round-trip digits of Number::toString (spec v0.14.0) — read as ±0.digits × 10^exponent.
// digits has no leading or trailing zeros; zero has none. ROUND/FLOOR/CEIL/TRUNC with digits and
// FORMAT's .Nf round these digits, not the binary value, so FLOOR(0.29, 2) is 0.29 and the result
// is the reference runtime's (its DecimalDigits), which shows the same digits.
const ZERO_DIGITS = { negative: false, digits: '', exponent: 0 };

function decimalDigits(x) {
    if (x === 0) return ZERO_DIGITS;                        // -0 too
    const text = String(Math.abs(x));                       // "123.45", "0.0001", "1e+21", "1.5e-7"
    const e = text.indexOf('e');
    const mantissa = e < 0 ? text : text.slice(0, e);
    const dot = mantissa.indexOf('.');
    const all = dot < 0 ? mantissa : mantissa.slice(0, dot) + mantissa.slice(dot + 1);
    let pointExp = (e < 0 ? 0 : Number(text.slice(e + 1))) - (dot < 0 ? 0 : mantissa.length - dot - 1);
    let start = 0;
    while (start < all.length - 1 && all[start] === '0') start++;
    let end = all.length;
    while (end - start > 1 && all[end - 1] === '0') { end--; pointExp++; }
    const digits = all.slice(start, end);
    return { negative: x < 0, digits, exponent: pointExp + digits.length };
}

// Rounded to `places` decimal places (negative: tens, hundreds, …) in the direction `mode`
// ('HALF_UP' — a tie away from zero —, 'FLOOR', 'CEILING' or 'DOWN'). Places the digits do not
// reach change nothing; a unit above the number leaves zero or one unit.
function roundDigits(d, places, mode) {
    const k = d.digits.length;
    if (k === 0 || places >= k - d.exponent) return d;     // nothing to drop; covers any huge places
    // A unit above 1e400 exceeds every double, so clamping changes no result.
    const p = Math.max(places, -400);
    const keep = d.exponent + p;                            // leading digits at or above the unit 10^-p
    const up = mode === 'HALF_UP' ? keep >= 0 && d.digits[keep] >= '5'
        : mode === 'FLOOR' ? d.negative
        : mode === 'CEILING' ? !d.negative
        : false;                                            // a nonzero digit is always dropped
    if (keep <= 0) return up ? { negative: d.negative, digits: '1', exponent: 1 - p } : ZERO_DIGITS;
    const kept = d.digits.slice(0, keep).split('');
    let exponent = d.exponent;
    if (up) {
        let i = kept.length - 1;
        while (i >= 0 && kept[i] === '9') kept[i--] = '0';
        if (i >= 0) kept[i] = String(Number(kept[i]) + 1);
        else { kept.unshift('1'); exponent++; }             // 0.99… → 1.0: one more digit
    }
    let s = kept.join('');
    let end = s.length;
    while (end > 1 && s[end - 1] === '0') end--;
    return { negative: d.negative, digits: s.slice(0, end), exponent };
}

// The nearest number; a value beyond the double range is ±Infinity, and zero is +0.
function digitsToNumber(d) {
    if (d.digits === '') return 0;
    const v = Number('0.' + d.digits + 'e' + d.exponent);
    return v === 0 ? 0 : d.negative ? -v : v;
}

// The unsigned plain text with exactly `places` decimals and no exponent; round first.
function fixedText(d, places) {
    const k = d.digits.length;
    let out = '';
    if (d.exponent <= 0) out = '0';
    else for (let i = 0; i < d.exponent; i++) out += i < k ? d.digits[i] : '0';
    if (places > 0) {
        out += '.';
        for (let i = 0; i < places; i++) {
            const at = d.exponent + i;
            out += at >= 0 && at < k ? d.digits[at] : '0';
        }
    }
    return out;
}

function isWholeNumber(v) {
    return typeof v === 'number' && Number.isFinite(v) && Math.floor(v) === v;
}

// An integer from min to max, every one equally likely (spec v0.33.0). Scaling Math.random() skipped
// integers once the span passed its random bits (the whole range gave only odd numbers), so draw
// 32-bit chunks as a BigInt, keep the bits the span needs, and draw again past the end.
function randomInteger(min, max) {
    const size = BigInt(max) - BigInt(min) + 1n;               // up to 2^54 - 1, past a double
    const bits = BigInt((size - 1n).toString(2).length);
    for (;;) {
        let r = 0n;
        for (let have = 0n; have < bits; have += 32n) r = (r << 32n) | BigInt(Math.floor(Math.random() * 4294967296));
        r &= (1n << bits) - 1n;
        if (r < size) return Number(BigInt(min) + r);
    }
}

// The from..to span of SUBSTRING and SLICE (spec v0.34.0): start must be an integer of 1 or more and
// the length or count one of 0 or more, but past the end there is just less. String.substring is
// not used for the clamping: it turns a negative position into 0 and swaps a start past the end.
function span(fn, start, countName, count, size) {
    if (start === undefined) throw new Error(`Runtime Error: ${fn}() missing argument 2`);
    const position = (v, name, min) => {
        if (!isWholeNumber(v) || v < min) throw new Error(`Runtime Error: ${fn}() ${name} must be an integer of ${min} or more`);
        return v;
    };
    const from = Math.min(position(start, 'start', 1) - 1, size);
    return [from, count === undefined ? size : Math.min(from + position(count, countName, 0), size)];
}

// FN(n, [digits]) for FLOOR/CEIL/ROUND/TRUNC (spec v0.30.0). Without digits: an integer, ROUND's
// tie away from zero (ROUND(-2.5) is -3). With digits: a decimal rounded on the shown digits;
// Infinity/NaN come back as is. A third argument is an error, not dropped.
function rounding(fn, args, mode) {
    if (args.length > 2) throw new Error(`Runtime Error: ${fn}() takes at most 2 arguments`);
    if (args.length < 1) throw new Error(`Runtime Error: ${fn}() missing argument 1`);
    const n = args[0];
    if (typeof n !== 'number') throw new Error(`Runtime Error: ${fn}() requires numeric arguments`);
    if (args.length === 1) return intResult(wholeRound(n, mode));
    if (!isWholeNumber(args[1])) throw new Error(`Runtime Error: ${fn}() digits must be an integer`);
    return finiteResult(digitsToNumber(roundDigits(decimalDigits(n), args[1], mode)));   // CEIL(max, -308)
}

// n rounded to a whole number; the same value as rounding its shown digits at place 0.
function wholeRound(n, mode) {
    if (mode === 'FLOOR') return Math.floor(n);
    if (mode === 'CEILING') return Math.ceil(n);
    if (mode === 'DOWN') return Math.trunc(n);
    // |n| - floor(|n|) is exact, so the tie test is too (Math.round sends a tie toward +∞).
    const a = Math.abs(n);
    const f = Math.floor(a);
    const r = a - f >= 0.5 ? f + 1 : f;
    return n < 0 ? -r : r;
}

// The numbers SUM, MAX and MIN take (spec v0.36.0): each argument is a number or an array of
// numbers, as a spreadsheet's MIN(A1:A10) takes a range — MIN(prices), MAX(sizes, 0). An array
// inside an array is not a number. Before, an array was an error, so a script found a list's least
// value with a loop that started from a huge number.
function mathNumbers(fn, args) {
    const out = [];
    for (const a of args) {
        for (const n of Array.isArray(a) ? a : [a]) {
            if (typeof n !== 'number') throw new Error(`Runtime Error: ${fn}() requires numeric arguments`);
            out.push(n);
        }
    }
    return out;
}

// MAX/MIN: the first number that beats every other, checked one by one like the reference.
function minMax(fn, args, max) {
    const numbers = mathNumbers(fn, args);
    if (numbers.length === 0) throw new Error(`Runtime Error: ${fn}() requires at least one number`);
    let best;
    for (const a of numbers) {
        if (best === undefined || (max ? a > best : a < best)) best = a;
    }
    return best;
}

// Spec v0.31.0: a number pattern draws how a number is written, as a spreadsheet's number format
// does — `0` a digit always written, `#` a digit written only when there is one, `.` the decimal
// point, a `,` in the integer part groups the digits by three, a final `%` writes the number times
// 100. The integer part is `#`s then `0`s, a single comma allowed between any two of them; the
// decimals are `0`s then `#`s — (#(,?#)*(,?0)*|0(,?0)*)(\.(0+#*|#+))?%? as a regex. It replaced spec
// v0.30.0's Python-style {:spec}, which was hard to read.

// The parsed pattern — how many integer digits and decimals it always writes, and at most — or
// null if `text` is not one. A plain scan, as in the reference runtime, whose regex engine
// recursed once per symbol and overflowed on a long pattern.
function parseNumberPattern(text) {
    const n = text.length;
    let i = 0;
    let digits = 0;
    let zeros = 0;
    let group = false;
    let comma = false;                                      // the last symbol was a comma
    for (; i < n; i++) {
        const c = text[i];
        if (c === ',') {
            if (digits === 0 || comma) return null;         // a comma first, or two in a row
            group = true;
            comma = true;
        } else if (c === '0' || c === '#') {
            if (c === '#' && zeros > 0) return null;        // a # after a 0
            if (c === '0') zeros++;
            digits++;
            comma = false;
        } else {
            break;
        }
    }
    if (digits === 0 || comma) return null;                 // no digit, or a comma last
    let minFrac = 0;
    let maxFrac = 0;
    if (i < n && text[i] === '.') {
        for (i++; i < n && (text[i] === '0' || text[i] === '#'); i++) {
            if (text[i] === '0') {
                if (maxFrac > minFrac) return null;         // a 0 after a #
                minFrac++;
            }
            maxFrac++;
        }
        if (maxFrac === 0) return null;                     // a point with no decimal after it
    }
    const percent = i < n && text[i] === '%';
    if (percent) i++;
    return i === n ? { minInt: zeros, group, minFrac, maxFrac, percent } : null;
}

// n written as the pattern draws it, as the reference runtime's Builtins.shape writes it: the
// shown digits rounded to the pattern's decimals like ROUND (after a `%` moves the point two
// places, exactly, so 0.145 is 15%), the integer digits never cut and zero-filled up to the
// pattern's `0`s, `#` decimals without trailing zeros, no sign on a value rounded to zero, never
// an exponent; Infinity and NaN as PRINT shows them.
function shapeNumber(n, p) {
    if (!Number.isFinite(n)) return String(n);
    let d = decimalDigits(n);
    if (p.percent && d.digits !== '') d = { negative: d.negative, digits: d.digits, exponent: d.exponent + 2 };
    d = roundDigits(d, p.maxFrac, 'HALF_UP');
    const text = fixedText(d, p.maxFrac);
    const point = text.indexOf('.');
    let whole = point < 0 ? text : text.slice(0, point);
    const frac = point < 0 ? '' : text.slice(point + 1);
    if (whole.length < p.minInt) whole = '0'.repeat(p.minInt - whole.length) + whole;
    if (p.group) whole = groupThousands(whole);
    let end = frac.length;
    while (end > p.minFrac && frac[end - 1] === '0') end--;
    return (d.negative && d.digits !== '' ? '-' : '') + whole + (end > 0 ? '.' + frac.slice(0, end) : '')
        + (p.percent ? '%' : '');
}

// The format as literal text and placeholders, in order: a placeholder is {text, pattern}, the
// pattern null for {}.
function parseFormat(fn, format) {
    const parts = [];
    let literal = '';
    let i = 0;
    while (i < format.length) {
        const c = format[i];
        if (c === '{' && format.startsWith('{{', i)) { literal += '{'; i += 2; continue; }
        if (c === '}' && format.startsWith('}}', i)) { literal += '}'; i += 2; continue; }
        if (c === '}') throw new Error(`Runtime Error: ${fn}() invalid format: unmatched }`);
        if (c !== '{') { literal += c; i++; continue; }
        const close = format.indexOf('}', i + 1);
        if (close < 0) throw new Error(`Runtime Error: ${fn}() invalid format: unclosed {`);
        const text = format.slice(i, close + 1);
        const inner = text.slice(1, -1);
        const pattern = inner === '' ? null : parseNumberPattern(inner);
        if (inner !== '' && pattern === null) throw new Error(`Runtime Error: ${fn}() invalid format: ${text}`);
        if (literal !== '') { parts.push(literal); literal = ''; }
        parts.push({ text, pattern });
        i = close + 1;
    }
    if (literal !== '') parts.push(literal);
    return parts;
}

// "1234567" → "1,234,567".
function groupThousands(whole) {
    let out = '';
    for (let i = 0; i < whole.length; i++) {
        if (i > 0 && (whole.length - i) % 3 === 0) out += ',';
        out += whole[i];
    }
    return out;
}

// Spec v0.31.0: the columns a text takes on screen, for ALIGN_LEFT/ALIGN_RIGHT/ALIGN_CENTER — the
// reference runtime's DisplayWidth, with the same Unicode 16.0 tables. Per code point, the first
// rule that applies: 0 for a combining mark or format character (General_Category Mn, Me or Cf)
// and for a Hangul medial vowel or final consonant (U+1160–U+11FF, U+D7B0–U+D7FF); 2 for
// East_Asian_Width W or F and for the CJK ideograph blocks and planes whose unassigned code points
// default to W; 1 otherwise, a lone surrogate included. Inclusive [first, last] pairs, ascending.
const ZERO_WIDTH = [
    0x00AD, 0x00AD, 0x0300, 0x036F, 0x0483, 0x0489, 0x0591, 0x05BD, 0x05BF, 0x05BF, 0x05C1, 0x05C2,
    0x05C4, 0x05C5, 0x05C7, 0x05C7, 0x0600, 0x0605, 0x0610, 0x061A, 0x061C, 0x061C, 0x064B, 0x065F,
    0x0670, 0x0670, 0x06D6, 0x06DD, 0x06DF, 0x06E4, 0x06E7, 0x06E8, 0x06EA, 0x06ED, 0x070F, 0x070F,
    0x0711, 0x0711, 0x0730, 0x074A, 0x07A6, 0x07B0, 0x07EB, 0x07F3, 0x07FD, 0x07FD, 0x0816, 0x0819,
    0x081B, 0x0823, 0x0825, 0x0827, 0x0829, 0x082D, 0x0859, 0x085B, 0x0890, 0x0891, 0x0897, 0x089F,
    0x08CA, 0x0902, 0x093A, 0x093A, 0x093C, 0x093C, 0x0941, 0x0948, 0x094D, 0x094D, 0x0951, 0x0957,
    0x0962, 0x0963, 0x0981, 0x0981, 0x09BC, 0x09BC, 0x09C1, 0x09C4, 0x09CD, 0x09CD, 0x09E2, 0x09E3,
    0x09FE, 0x09FE, 0x0A01, 0x0A02, 0x0A3C, 0x0A3C, 0x0A41, 0x0A42, 0x0A47, 0x0A48, 0x0A4B, 0x0A4D,
    0x0A51, 0x0A51, 0x0A70, 0x0A71, 0x0A75, 0x0A75, 0x0A81, 0x0A82, 0x0ABC, 0x0ABC, 0x0AC1, 0x0AC5,
    0x0AC7, 0x0AC8, 0x0ACD, 0x0ACD, 0x0AE2, 0x0AE3, 0x0AFA, 0x0AFF, 0x0B01, 0x0B01, 0x0B3C, 0x0B3C,
    0x0B3F, 0x0B3F, 0x0B41, 0x0B44, 0x0B4D, 0x0B4D, 0x0B55, 0x0B56, 0x0B62, 0x0B63, 0x0B82, 0x0B82,
    0x0BC0, 0x0BC0, 0x0BCD, 0x0BCD, 0x0C00, 0x0C00, 0x0C04, 0x0C04, 0x0C3C, 0x0C3C, 0x0C3E, 0x0C40,
    0x0C46, 0x0C48, 0x0C4A, 0x0C4D, 0x0C55, 0x0C56, 0x0C62, 0x0C63, 0x0C81, 0x0C81, 0x0CBC, 0x0CBC,
    0x0CBF, 0x0CBF, 0x0CC6, 0x0CC6, 0x0CCC, 0x0CCD, 0x0CE2, 0x0CE3, 0x0D00, 0x0D01, 0x0D3B, 0x0D3C,
    0x0D41, 0x0D44, 0x0D4D, 0x0D4D, 0x0D62, 0x0D63, 0x0D81, 0x0D81, 0x0DCA, 0x0DCA, 0x0DD2, 0x0DD4,
    0x0DD6, 0x0DD6, 0x0E31, 0x0E31, 0x0E34, 0x0E3A, 0x0E47, 0x0E4E, 0x0EB1, 0x0EB1, 0x0EB4, 0x0EBC,
    0x0EC8, 0x0ECE, 0x0F18, 0x0F19, 0x0F35, 0x0F35, 0x0F37, 0x0F37, 0x0F39, 0x0F39, 0x0F71, 0x0F7E,
    0x0F80, 0x0F84, 0x0F86, 0x0F87, 0x0F8D, 0x0F97, 0x0F99, 0x0FBC, 0x0FC6, 0x0FC6, 0x102D, 0x1030,
    0x1032, 0x1037, 0x1039, 0x103A, 0x103D, 0x103E, 0x1058, 0x1059, 0x105E, 0x1060, 0x1071, 0x1074,
    0x1082, 0x1082, 0x1085, 0x1086, 0x108D, 0x108D, 0x109D, 0x109D, 0x1160, 0x11FF, 0x135D, 0x135F,
    0x1712, 0x1714, 0x1732, 0x1733, 0x1752, 0x1753, 0x1772, 0x1773, 0x17B4, 0x17B5, 0x17B7, 0x17BD,
    0x17C6, 0x17C6, 0x17C9, 0x17D3, 0x17DD, 0x17DD, 0x180B, 0x180F, 0x1885, 0x1886, 0x18A9, 0x18A9,
    0x1920, 0x1922, 0x1927, 0x1928, 0x1932, 0x1932, 0x1939, 0x193B, 0x1A17, 0x1A18, 0x1A1B, 0x1A1B,
    0x1A56, 0x1A56, 0x1A58, 0x1A5E, 0x1A60, 0x1A60, 0x1A62, 0x1A62, 0x1A65, 0x1A6C, 0x1A73, 0x1A7C,
    0x1A7F, 0x1A7F, 0x1AB0, 0x1ACE, 0x1B00, 0x1B03, 0x1B34, 0x1B34, 0x1B36, 0x1B3A, 0x1B3C, 0x1B3C,
    0x1B42, 0x1B42, 0x1B6B, 0x1B73, 0x1B80, 0x1B81, 0x1BA2, 0x1BA5, 0x1BA8, 0x1BA9, 0x1BAB, 0x1BAD,
    0x1BE6, 0x1BE6, 0x1BE8, 0x1BE9, 0x1BED, 0x1BED, 0x1BEF, 0x1BF1, 0x1C2C, 0x1C33, 0x1C36, 0x1C37,
    0x1CD0, 0x1CD2, 0x1CD4, 0x1CE0, 0x1CE2, 0x1CE8, 0x1CED, 0x1CED, 0x1CF4, 0x1CF4, 0x1CF8, 0x1CF9,
    0x1DC0, 0x1DFF, 0x200B, 0x200F, 0x202A, 0x202E, 0x2060, 0x2064, 0x2066, 0x206F, 0x20D0, 0x20F0,
    0x2CEF, 0x2CF1, 0x2D7F, 0x2D7F, 0x2DE0, 0x2DFF, 0x302A, 0x302D, 0x3099, 0x309A, 0xA66F, 0xA672,
    0xA674, 0xA67D, 0xA69E, 0xA69F, 0xA6F0, 0xA6F1, 0xA802, 0xA802, 0xA806, 0xA806, 0xA80B, 0xA80B,
    0xA825, 0xA826, 0xA82C, 0xA82C, 0xA8C4, 0xA8C5, 0xA8E0, 0xA8F1, 0xA8FF, 0xA8FF, 0xA926, 0xA92D,
    0xA947, 0xA951, 0xA980, 0xA982, 0xA9B3, 0xA9B3, 0xA9B6, 0xA9B9, 0xA9BC, 0xA9BD, 0xA9E5, 0xA9E5,
    0xAA29, 0xAA2E, 0xAA31, 0xAA32, 0xAA35, 0xAA36, 0xAA43, 0xAA43, 0xAA4C, 0xAA4C, 0xAA7C, 0xAA7C,
    0xAAB0, 0xAAB0, 0xAAB2, 0xAAB4, 0xAAB7, 0xAAB8, 0xAABE, 0xAABF, 0xAAC1, 0xAAC1, 0xAAEC, 0xAAED,
    0xAAF6, 0xAAF6, 0xABE5, 0xABE5, 0xABE8, 0xABE8, 0xABED, 0xABED, 0xD7B0, 0xD7FF, 0xFB1E, 0xFB1E,
    0xFE00, 0xFE0F, 0xFE20, 0xFE2F, 0xFEFF, 0xFEFF, 0xFFF9, 0xFFFB, 0x101FD, 0x101FD, 0x102E0, 0x102E0,
    0x10376, 0x1037A, 0x10A01, 0x10A03, 0x10A05, 0x10A06, 0x10A0C, 0x10A0F, 0x10A38, 0x10A3A, 0x10A3F, 0x10A3F,
    0x10AE5, 0x10AE6, 0x10D24, 0x10D27, 0x10D69, 0x10D6D, 0x10EAB, 0x10EAC, 0x10EFC, 0x10EFF, 0x10F46, 0x10F50,
    0x10F82, 0x10F85, 0x11001, 0x11001, 0x11038, 0x11046, 0x11070, 0x11070, 0x11073, 0x11074, 0x1107F, 0x11081,
    0x110B3, 0x110B6, 0x110B9, 0x110BA, 0x110BD, 0x110BD, 0x110C2, 0x110C2, 0x110CD, 0x110CD, 0x11100, 0x11102,
    0x11127, 0x1112B, 0x1112D, 0x11134, 0x11173, 0x11173, 0x11180, 0x11181, 0x111B6, 0x111BE, 0x111C9, 0x111CC,
    0x111CF, 0x111CF, 0x1122F, 0x11231, 0x11234, 0x11234, 0x11236, 0x11237, 0x1123E, 0x1123E, 0x11241, 0x11241,
    0x112DF, 0x112DF, 0x112E3, 0x112EA, 0x11300, 0x11301, 0x1133B, 0x1133C, 0x11340, 0x11340, 0x11366, 0x1136C,
    0x11370, 0x11374, 0x113BB, 0x113C0, 0x113CE, 0x113CE, 0x113D0, 0x113D0, 0x113D2, 0x113D2, 0x113E1, 0x113E2,
    0x11438, 0x1143F, 0x11442, 0x11444, 0x11446, 0x11446, 0x1145E, 0x1145E, 0x114B3, 0x114B8, 0x114BA, 0x114BA,
    0x114BF, 0x114C0, 0x114C2, 0x114C3, 0x115B2, 0x115B5, 0x115BC, 0x115BD, 0x115BF, 0x115C0, 0x115DC, 0x115DD,
    0x11633, 0x1163A, 0x1163D, 0x1163D, 0x1163F, 0x11640, 0x116AB, 0x116AB, 0x116AD, 0x116AD, 0x116B0, 0x116B5,
    0x116B7, 0x116B7, 0x1171D, 0x1171D, 0x1171F, 0x1171F, 0x11722, 0x11725, 0x11727, 0x1172B, 0x1182F, 0x11837,
    0x11839, 0x1183A, 0x1193B, 0x1193C, 0x1193E, 0x1193E, 0x11943, 0x11943, 0x119D4, 0x119D7, 0x119DA, 0x119DB,
    0x119E0, 0x119E0, 0x11A01, 0x11A0A, 0x11A33, 0x11A38, 0x11A3B, 0x11A3E, 0x11A47, 0x11A47, 0x11A51, 0x11A56,
    0x11A59, 0x11A5B, 0x11A8A, 0x11A96, 0x11A98, 0x11A99, 0x11C30, 0x11C36, 0x11C38, 0x11C3D, 0x11C3F, 0x11C3F,
    0x11C92, 0x11CA7, 0x11CAA, 0x11CB0, 0x11CB2, 0x11CB3, 0x11CB5, 0x11CB6, 0x11D31, 0x11D36, 0x11D3A, 0x11D3A,
    0x11D3C, 0x11D3D, 0x11D3F, 0x11D45, 0x11D47, 0x11D47, 0x11D90, 0x11D91, 0x11D95, 0x11D95, 0x11D97, 0x11D97,
    0x11EF3, 0x11EF4, 0x11F00, 0x11F01, 0x11F36, 0x11F3A, 0x11F40, 0x11F40, 0x11F42, 0x11F42, 0x11F5A, 0x11F5A,
    0x13430, 0x13440, 0x13447, 0x13455, 0x1611E, 0x16129, 0x1612D, 0x1612F, 0x16AF0, 0x16AF4, 0x16B30, 0x16B36,
    0x16F4F, 0x16F4F, 0x16F8F, 0x16F92, 0x16FE4, 0x16FE4, 0x1BC9D, 0x1BC9E, 0x1BCA0, 0x1BCA3, 0x1CF00, 0x1CF2D,
    0x1CF30, 0x1CF46, 0x1D167, 0x1D169, 0x1D173, 0x1D182, 0x1D185, 0x1D18B, 0x1D1AA, 0x1D1AD, 0x1D242, 0x1D244,
    0x1DA00, 0x1DA36, 0x1DA3B, 0x1DA6C, 0x1DA75, 0x1DA75, 0x1DA84, 0x1DA84, 0x1DA9B, 0x1DA9F, 0x1DAA1, 0x1DAAF,
    0x1E000, 0x1E006, 0x1E008, 0x1E018, 0x1E01B, 0x1E021, 0x1E023, 0x1E024, 0x1E026, 0x1E02A, 0x1E08F, 0x1E08F,
    0x1E130, 0x1E136, 0x1E2AE, 0x1E2AE, 0x1E2EC, 0x1E2EF, 0x1E4EC, 0x1E4EF, 0x1E5EE, 0x1E5EF, 0x1E8D0, 0x1E8D6,
    0x1E944, 0x1E94A, 0xE0001, 0xE0001, 0xE0020, 0xE007F, 0xE0100, 0xE01EF
];
const DOUBLE_WIDTH = [
    0x1100, 0x115F, 0x231A, 0x231B, 0x2329, 0x232A, 0x23E9, 0x23EC, 0x23F0, 0x23F0, 0x23F3, 0x23F3,
    0x25FD, 0x25FE, 0x2614, 0x2615, 0x2630, 0x2637, 0x2648, 0x2653, 0x267F, 0x267F, 0x268A, 0x268F,
    0x2693, 0x2693, 0x26A1, 0x26A1, 0x26AA, 0x26AB, 0x26BD, 0x26BE, 0x26C4, 0x26C5, 0x26CE, 0x26CE,
    0x26D4, 0x26D4, 0x26EA, 0x26EA, 0x26F2, 0x26F3, 0x26F5, 0x26F5, 0x26FA, 0x26FA, 0x26FD, 0x26FD,
    0x2705, 0x2705, 0x270A, 0x270B, 0x2728, 0x2728, 0x274C, 0x274C, 0x274E, 0x274E, 0x2753, 0x2755,
    0x2757, 0x2757, 0x2795, 0x2797, 0x27B0, 0x27B0, 0x27BF, 0x27BF, 0x2B1B, 0x2B1C, 0x2B50, 0x2B50,
    0x2B55, 0x2B55, 0x2E80, 0x2E99, 0x2E9B, 0x2EF3, 0x2F00, 0x2FD5, 0x2FF0, 0x3029, 0x302E, 0x303E,
    0x3041, 0x3096, 0x309B, 0x30FF, 0x3105, 0x312F, 0x3131, 0x318E, 0x3190, 0x31E5, 0x31EF, 0x321E,
    0x3220, 0x3247, 0x3250, 0xA48C, 0xA490, 0xA4C6, 0xA960, 0xA97C, 0xAC00, 0xD7A3, 0xF900, 0xFAFF,
    0xFE10, 0xFE19, 0xFE30, 0xFE52, 0xFE54, 0xFE66, 0xFE68, 0xFE6B, 0xFF01, 0xFF60, 0xFFE0, 0xFFE6,
    0x16FE0, 0x16FE3, 0x16FF0, 0x16FF1, 0x17000, 0x187F7, 0x18800, 0x18CD5, 0x18CFF, 0x18D08, 0x1AFF0, 0x1AFF3,
    0x1AFF5, 0x1AFFB, 0x1AFFD, 0x1AFFE, 0x1B000, 0x1B122, 0x1B132, 0x1B132, 0x1B150, 0x1B152, 0x1B155, 0x1B155,
    0x1B164, 0x1B167, 0x1B170, 0x1B2FB, 0x1D300, 0x1D356, 0x1D360, 0x1D376, 0x1F004, 0x1F004, 0x1F0CF, 0x1F0CF,
    0x1F18E, 0x1F18E, 0x1F191, 0x1F19A, 0x1F200, 0x1F202, 0x1F210, 0x1F23B, 0x1F240, 0x1F248, 0x1F250, 0x1F251,
    0x1F260, 0x1F265, 0x1F300, 0x1F320, 0x1F32D, 0x1F335, 0x1F337, 0x1F37C, 0x1F37E, 0x1F393, 0x1F3A0, 0x1F3CA,
    0x1F3CF, 0x1F3D3, 0x1F3E0, 0x1F3F0, 0x1F3F4, 0x1F3F4, 0x1F3F8, 0x1F43E, 0x1F440, 0x1F440, 0x1F442, 0x1F4FC,
    0x1F4FF, 0x1F53D, 0x1F54B, 0x1F54E, 0x1F550, 0x1F567, 0x1F57A, 0x1F57A, 0x1F595, 0x1F596, 0x1F5A4, 0x1F5A4,
    0x1F5FB, 0x1F64F, 0x1F680, 0x1F6C5, 0x1F6CC, 0x1F6CC, 0x1F6D0, 0x1F6D2, 0x1F6D5, 0x1F6D7, 0x1F6DC, 0x1F6DF,
    0x1F6EB, 0x1F6EC, 0x1F6F4, 0x1F6FC, 0x1F7E0, 0x1F7EB, 0x1F7F0, 0x1F7F0, 0x1F90C, 0x1F93A, 0x1F93C, 0x1F945,
    0x1F947, 0x1F9FF, 0x1FA70, 0x1FA7C, 0x1FA80, 0x1FA89, 0x1FA8F, 0x1FAC6, 0x1FACE, 0x1FADC, 0x1FADF, 0x1FAE9,
    0x1FAF0, 0x1FAF8, 0x20000, 0x2FFFD, 0x30000, 0x3FFFD
];

function inRanges(ranges, cp) {
    let lo = 0;
    let hi = ranges.length / 2 - 1;
    while (lo <= hi) {
        const mid = (lo + hi) >>> 1;
        if (cp < ranges[2 * mid]) hi = mid - 1;
        else if (cp > ranges[2 * mid + 1]) lo = mid + 1;
        else return true;
    }
    return false;
}

function displayWidth(s) {
    let columns = 0;
    for (const ch of s) {
        const cp = ch.codePointAt(0);
        columns += inRanges(ZERO_WIDTH, cp) ? 0 : inRanges(DOUBLE_WIDTH, cp) ? 2 : 1;
    }
    return columns;
}

function countOf(n, noun) {
    return `${n} ${noun}${n === 1 ? '' : 's'}`;
}

// Spec v0.32.0: JSON has no form for Infinity, -Infinity or NaN. The first one in `value`, in the
// order JSON.stringify writes, as {path, number} — or null when there is none. The path starts at
// `name` and goes down one member at a time, 1-based (value.list.2); a key that is not a plain
// ASCII name is quoted as JSON writes a string (value."my key"). The number is as PRINT shows it.
const PLAIN_NAME = /^[A-Za-z_][A-Za-z0-9_]*$/;
function firstNonFinite(value, name) {
    const members = [];   // filled on the way back, innermost first
    const find = (v) => {
        if (typeof v === 'number') return Number.isFinite(v) ? null : v;
        if (Array.isArray(v)) {
            for (let i = 0; i < v.length; i++) {
                const d = find(v[i]);
                if (d !== null) { members.push(String(i + 1)); return d; }
            }
        } else if (v !== null && typeof v === 'object') {
            for (const key of Object.keys(v)) {
                const d = find(v[key]);
                if (d !== null) { members.push(PLAIN_NAME.test(key) ? key : JSON.stringify(key)); return d; }
            }
        }
        return null;
    };
    const d = find(value);
    return d === null ? null : { path: [name, ...members.reverse()].join('.'), number: String(d) };
}

// HAS_KEY and GET follow their keys from `obj`, one step for each (spec v0.38.0). A string key
// names a member of an object; an integer key is a position in an array, from 1, and on an object
// the member of that number, as obj.1 is. A step is not there when the member or the position is
// missing, a string key meets an array, or the value reached is neither an object nor an array —
// a string is not looked into. The arguments are checked before the first step, so a wrong one is
// an error whatever the data holds. Returns {value}, or {missing} with the place of the first
// step not there, written as firstNonFinite writes one: b."unit price".2.
function followKeys(fn, obj, keys) {
    if (obj === undefined) throw new Error(`Runtime Error: ${fn}() missing argument 1`);
    if (obj === null || typeof obj !== 'object')
        throw new Error(`Runtime Error: ${fn}() argument must be an object or an array`);
    if (keys.length === 0) throw new Error(`Runtime Error: ${fn}() missing argument 2`);
    for (const key of keys) {
        if (typeof key !== 'string' && !Number.isInteger(key))
            throw new Error(`Runtime Error: ${fn}() keys must be strings or integers`);
    }
    let at = obj;
    const place = [];
    for (const key of keys) {
        const name = String(key);
        place.push(typeof key === 'string' && !PLAIN_NAME.test(key) ? JSON.stringify(key) : name);
        if (Array.isArray(at)) {
            if (typeof key === 'string' || key < 1 || key > at.length) return { missing: place.join('.') };
            at = at[key - 1];
        } else if (at !== null && typeof at === 'object' && hasOwnKey(at, name)) {
            at = at[name];
        } else {
            return { missing: place.join('.') };
        }
    }
    return { value: at };
}

// Spec v0.35.0: JSON nested more than 1000 levels deep is invalid, as in the Java runtime, whose parser
// makes a call per level. JSON.parse has no such limit, so the text is scanned first; the position is
// the bracket that goes one level too deep, the same as the Java runtime's.
const JSON_MAX_DEPTH = 1000;
function jsonTooDeep(text) {
    let depth = 0;
    let inString = false;
    for (let i = 0; i < text.length; i++) {
        const c = text[i];
        if (inString) {
            if (c === '\\') i++;
            else if (c === '"') inString = false;
        } else if (c === '"') {
            inString = true;
        } else if (c === '[' || c === '{') {
            if (++depth > JSON_MAX_DEPTH) return i;
        } else if (c === ']' || c === '}') {
            depth--;
        }
    }
    return -1;
}

// JSON_PARSE's and READ_JSON_FILE's Result for `text`, as `fn` reports it: the value with JSON null as
// TEE_NULL (spec v0.8.0), or an error. A numeral too large to represent, which JSON.parse reads as
// Infinity, is an error naming the first one and where it is (spec v0.35.0) — it used to come through
// and fail only when written back as JSON.
function parseJson(text, fn) {
    const deep = jsonTooDeep(text);
    if (deep >= 0) return makeResult("error", false, `Invalid JSON: nested more than ${JSON_MAX_DEPTH} levels deep at position ${deep}`);
    let value;
    try {
        value = fromHost(JSON.parse(text));
    } catch (e) {
        return makeResult("error", false, "Invalid JSON: " + e.message);
    }
    const big = firstNonFinite(value, 'value');   // JSON has no NaN to read
    if (big) return makeResult("error", false, `${fn}() ${big.path} is a number too large to represent`);
    return makeResult("done", true, value);
}

// JSON_FORMAT's text of `value` for `fn`, which calls it `name` ("value", "body"): TEE_NULL as JSON
// null, and a number JSON cannot hold a runtime error naming the first (spec v0.32.0), where
// JSON.stringify would write null.
function teeJson(value, fn, name) {
    const found = firstNonFinite(value, name);
    if (found) throw new Error(`Runtime Error: ${fn}() ${found.path} is ${found.number}, which JSON cannot represent`);
    return JSON.stringify(value === TEE_NULL ? null : value, (k, v) => v === TEE_NULL ? null : v);
}

// Spec v0.25.0: the only text TO_NUMBER reads — an optional sign, ASCII digits with an optional
// fraction (".5" and "5." included), an optional exponent. Number() alone would also read
// "0x10", "0o17", "0b101" and "Infinity" (and "" as 0), which the Java runtime rejects.
const DECIMAL_NUMERAL = /^[+-]?(?:[0-9]+(?:\.[0-9]*)?|\.[0-9]+)(?:[eE][+-]?[0-9]+)?$/;

// Spec v0.29.0: a regex pattern is read by RegExp without flags — no `u`, so a character outside
// the BMP counts as two characters, as LANGUAGE.md documents. An invalid pattern is named in the
// message, as the reference runtime names it.
function compileRegex(fn, pattern, flags) {
    try {
        return new RegExp(pattern, flags);
    } catch (e) {
        throw new Error(`Runtime Error: ${fn}() invalid regex pattern: ${pattern}`);
    }
}

// A regex match as {match, position, groups, named} (spec v0.29.0): position is 1-based (UTF-16
// units, like FIND), groups.N is group N, named lists the named groups in pattern order; a group
// that took no part in the match is {}.
function matchObject(match) {
    const value = (v) => (v === undefined ? {} : v);
    const named = {};
    // match.groups has no prototype; its keys are the group names in pattern order.
    if (match.groups) for (const name of Object.keys(match.groups)) setMember(named, name, value(match.groups[name]));
    return { match: match[0], position: match.index + 1, groups: match.slice(1).map(value), named };
}

// Interpreter-dispatched names cannot be replaced by host registrations (spec v0.13.0; PRINTF
// since v0.30.0, STOP_THREAD/KILL_THREAD since v0.39.0, PROGRESS since v0.45.0).
const INTERPRETER_DISPATCHED = new Set(['PRINT', 'PRINTF', 'SLEEP', 'FAIL', 'UNWRAP', 'STOP_THREAD', 'KILL_THREAD', 'PROGRESS']);
function requireReplaceableName(name) {
    if (INTERPRETER_DISPATCHED.has(name)) {
        throw new Error(`Cannot register an external function named '${name}': ` +
            'interpreter-dispatched names (PRINT, PRINTF, SLEEP, FAIL, UNWRAP, STOP_THREAD, KILL_THREAD, PROGRESS) cannot be replaced');
    }
    return name;
}

// Nearest known name within edit distance 2, for "did you mean" suggestions (null if none).
// Smallest distance wins; ties resolve alphabetically for deterministic output.
function nearestName(name, candidates) {
    let best = null;
    let bestDist = 3;
    for (const c of candidates) {
        const d = editDistance(name, c);
        if (d < bestDist || (d === bestDist && best !== null && c < best)) {
            best = c;
            bestDist = d;
        }
    }
    return best;
}

function editDistance(a, b) {
    const m = a.length, n = b.length;
    let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
        const cur = [i];
        for (let j = 1; j <= n; j++) {
            cur[j] = a[i - 1] === b[j - 1]
                ? prev[j - 1]
                : 1 + Math.min(prev[j - 1], prev[j], cur[j - 1]);
        }
        prev = cur;
    }
    return prev[n];
}

class ProperTeeCustomVisitor extends ProperTeeVisitor {
    constructor(builtInProperties = {}, builtInFunctions = {}, ioStreams = {}, options = {}) {
        super();
        this.variables = newScope();
        this.userDefinedFunctions = Object.create(null);
        this.moduleAliases = Object.create(null);
        this.modulesByIdentity = Object.create(null);
        this.currentModule = null;
        this.scopeStack = [];
        this.hasExplicitReturn = false;   // set by visitRoot (see scriptResult)
        this.returnValue = {};

        // Threading context flags (used by main thread when no scheduler)
        this.inMultiContext = false;
        this.multiResultVars = new Map();
        this._hostFunctions = new Set();   // the names registerExternal(Async) gave
        this.inMonitorContext = false;
        this.inThreadContext = false;
        this.currentFunctionContext = null;

        // SPAWN collection: the multi setup phases running, innermost last — the main thread's
        // when no scheduler runs it; a scheduled thread has its own (ThreadContext.setupSpawns)
        this.setupSpawns = [];

        // Active thread context (set by scheduler)
        this.activeThread = null;
        // Whether the run was asked to stop (set by the scheduler): an error after the stop is
        // the stop's, as in the reference runtime (spec v0.37.0)
        this.stopRequested = () => false;

        // Host environment restrictions
        this.hiddenKeywords = new Set();
        this.ignoredFunctions = new Set();

        // Deep-copy helper for value semantics at sharing boundaries
        this.deepCopy = (value) => copyOf(value);   // null is still written `null` (spec v0.41.0)

        // Reserved `_PROPS`: the full input set exposed as one object, so a script can print, iterate,
        // or pass along ALL inputs at once (PRINT(_PROPS), JSON_FORMAT(_PROPS), KEYS(_PROPS), _PROPS.a ...)
        // while each key also stays directly accessible as a bare variable (a, b, ...). The visitor keeps
        // copies, as the reference runtime does: the script cannot change the host's objects, and what
        // the host does to them later does not reach the script. `_PROPS` holds copies of its own and
        // does not contain itself (so JSON_FORMAT(_PROPS) cannot recurse). A caller-supplied `_PROPS`
        // key is used as it is.
        if (builtInProperties && Object.prototype.hasOwnProperty.call(builtInProperties, '_PROPS')) {
            this.properties = newScope(builtInProperties);
        } else {
            const incoming = builtInProperties || {};
            this.properties = newScope({ ...incoming, _PROPS: { ...incoming } });
        }

        // Reserved `_ARGS` (spec v0.20.0): the positional invocation arguments as a string array.
        // Always present — the empty array when none (never absent); a caller-supplied `_ARGS`
        // property wins, the same precedence rule as `_PROPS`. Deliberately NOT part of _PROPS,
        // so the iterate/dump patterns above stay pure.
        // Spec v0.36.0: numbers are finite, so a property holding Infinity or NaN is refused.
        for (const [key, value] of Object.entries(this.properties)) {
            const nonFinite = hostNonFinite(value, key);
            if (nonFinite) throw new Error(`Runtime Error: ${nonFinite}`);
            this.properties[key] = fromHost(value);
        }

        this._argsFromProps = '_ARGS' in this.properties;
        if (!this._argsFromProps) this.properties._ARGS = [];

        this.stdin = ioStreams.stdin || null;
        this.stdout = ioStreams.stdout || ((...args) => console.log(...args));
        this.stderr = ioStreams.stderr || ((...args) => console.error(...args));

        this.maxIterations = options.maxIterations || 1000;
        this.iterationLimitBehavior = options.iterationLimitBehavior || 'error';
        this.moduleResolver = options.moduleResolver || null;
        this.sourceId = options.sourceId || '<memory>';

        // Format a value for display inside collections (strings get single quotes)
        const formatJsonValue = (value) => {
            if (value === TEE_NULL) return 'null';
            if (value === null || value === undefined) return 'null';
            if (typeof value === 'string') return "'" + value + "'";
            if (typeof value === 'boolean') return String(value);
            if (typeof value === 'number') {
                if (Number.isInteger(value)) return String(value);
                return String(value);
            }
            if (Array.isArray(value)) return formatDisplayValue(value);
            if (typeof value === 'object') return formatDisplayValue(value);
            return String(value);
        };

        // Format a value for PRINT output (matching Java TypeChecker.formatValue)
        this._display = (value) => formatDisplayValue(value);
        const formatDisplayValue = (value) => {
            if (value === TEE_NULL) return 'null';
            if (value === null || value === undefined) return 'null';
            if (typeof value === 'boolean') return String(value);
            if (typeof value === 'number') {
                if (Number.isInteger(value)) return String(value);
                return String(value);
            }
            if (typeof value === 'string') return value;
            if (Array.isArray(value)) {
                if (value.length === 0) return '[]';
                return '[ ' + value.map(v => formatJsonValue(v)).join(', ') + ' ]';
            }
            if (typeof value === 'object') {
                const keys = Object.keys(value);
                if (keys.length === 0) return '{}';
                return '{ ' + keys.map(k => '"' + k + '": ' + formatJsonValue(value[k])).join(', ') + ' }';
            }
            return String(value);
        };

        const validateHomogeneous = (arr, funcName) => {
            const allNumbers = arr.every(x => typeof x === 'number');
            const allStrings = arr.every(x => typeof x === 'string');
            if (!allNumbers && !allStrings) {
                throw new Error(`Runtime Error: ${funcName}() requires all elements to be the same type (number or string)`);
            }
        };

        const validateKeyExists = (arr, key, funcName) => {
            for (let i = 0; i < arr.length; i++) {
                if (typeof arr[i] !== 'object' || arr[i] === null || Array.isArray(arr[i])) {
                    throw new Error(`Runtime Error: ${funcName}() requires an array of objects`);
                }
                if (!hasOwnKey(arr[i], key)) {
                    throw new Error(`Runtime Error: Property '${key}' does not exist in array element at index ${i + 1}`);
                }
            }
        };

        const compareValues = (a, b) => {
            if (typeof a === 'number' && typeof b === 'number') return a - b;
            // By character code, the same on every machine (LANGUAGE.md "Order of Text")
            const x = formatDisplayValue(a);
            const y = formatDisplayValue(b);
            return x < y ? -1 : x > y ? 1 : 0;
        };

        // FORMAT(format, values...) and PRINTF's text (spec v0.30.0): each {} or {pattern} takes
        // the next value; {{ and }} are literal braces. The format is checked whole before any
        // value is used: an invalid format, then a count mismatch, then a value that is not a
        // number under a pattern. {} is the value as PRINT shows it; {pattern} is a number written
        // as the number pattern draws it (spec v0.31.0) — see shapeNumber.
        const formatText = (fn, args) => {
            if (args.length < 1) throw new Error(`Runtime Error: ${fn}() missing argument 1`);
            if (typeof args[0] !== 'string') throw new Error(`Runtime Error: ${fn}() requires a string format`);
            const parts = parseFormat(fn, args[0]);
            const placeholders = parts.filter(part => typeof part !== 'string').length;
            if (placeholders !== args.length - 1) {
                throw new Error(`Runtime Error: ${fn}() format has ${countOf(placeholders, 'placeholder')}, got ${countOf(args.length - 1, 'value')}`);
            }
            let next = 1;
            return parts.map(part => typeof part === 'string' ? part : formatValue(fn, part, args[next++])).join('');
        };
        const formatValue = (fn, p, v) => {
            if (p.pattern === null) return formatDisplayValue(v);
            if (typeof v !== 'number') {
                throw new Error(`Runtime Error: ${fn}() ${p.text} requires a number, got ${this._valueTypeName(v)}`);
            }
            return shapeNumber(v, p.pattern);
        };
        // ALIGN_LEFT/ALIGN_RIGHT/ALIGN_CENTER(value, width) (spec v0.31.0): the value as PRINT shows
        // it, padded with spaces to `width` columns — a Hangul syllable or another wide character
        // takes two (displayWidth). Longer text is not cut, and centering puts an odd space on the
        // right. A third argument is an error, so a fill character can be added later.
        const align = (fn, args) => {
            if (args.length > 2) throw new Error(`Runtime Error: ${fn}() takes at most 2 arguments`);
            if (args.length < 1) throw new Error(`Runtime Error: ${fn}() missing argument 1`);
            const text = formatDisplayValue(args[0]);
            if (args.length < 2) throw new Error(`Runtime Error: ${fn}() missing argument 2`);
            const width = args[1];
            if (!isWholeNumber(width) || width < 0 || width > 999) {
                throw new Error(`Runtime Error: ${fn}() width must be an integer from 0 to 999`);
            }
            const fill = width - displayWidth(text);
            if (fill <= 0) return text;
            if (fn === 'ALIGN_LEFT') return text + ' '.repeat(fill);
            if (fn === 'ALIGN_RIGHT') return ' '.repeat(fill) + text;
            return ' '.repeat(Math.floor(fill / 2)) + text + ' '.repeat(fill - Math.floor(fill / 2));
        };

        const defaultFunctions = {
            'PRINT': (...args) => { this.stdout(...args.map(a => formatDisplayValue(a))); return {}; },
            // PRINTF(format, values...) is one line: PRINT(FORMAT(format, values...)) (spec v0.30.0).
            'PRINTF': (...args) => { this.stdout(formatText('PRINTF', args)); return {}; },
            'FORMAT': (...args) => formatText('FORMAT', args),
            // TEXT(n, pattern) (spec v0.31.0): one number written as the pattern draws it — what
            // {pattern} writes in a format; like a format, the pattern is checked before the value.
            'TEXT': (...args) => {
                if (args.length > 2) throw new Error('Runtime Error: TEXT() takes at most 2 arguments');
                if (args.length < 1) throw new Error('Runtime Error: TEXT() missing argument 1');
                if (args.length < 2) throw new Error('Runtime Error: TEXT() missing argument 2');
                const [n, text] = args;
                if (typeof text !== 'string') throw new Error('Runtime Error: TEXT() requires a string pattern');
                const pattern = parseNumberPattern(text);
                if (pattern === null) throw new Error(`Runtime Error: TEXT() invalid pattern: '${text}'`);
                if (typeof n !== 'number') throw new Error(`Runtime Error: TEXT() requires a number, got ${this._valueTypeName(n)}`);
                return shapeNumber(n, pattern);
            },
            'ALIGN_LEFT': (...args) => align('ALIGN_LEFT', args),
            'ALIGN_RIGHT': (...args) => align('ALIGN_RIGHT', args),
            'ALIGN_CENTER': (...args) => align('ALIGN_CENTER', args),
            // The math built-ins check their arguments like the reference runtime (spec v0.30.0).
            'SUM': (...args) => {
                const numbers = mathNumbers('SUM', args);
                if (numbers.every(a => this._isIntValue(a))) {
                    // Spec v0.33.0: integers add in order, like +, and a running total outside the
                    // range is the overflow (spec v0.14.0) — so every total is exact.
                    let total = 0;
                    for (const a of numbers) {
                        total += a;
                        if (!Number.isSafeInteger(total)) throw new Error(`Runtime Error: ${INTEGER_OVERFLOW}`);
                    }
                    return total;
                }
                return finiteResult(numbers.reduce((a, b) => a + b, 0));   // too large is an error (spec v0.36.0)
            },
            'MAX': (...args) => minMax('MAX', args, true),
            'MIN': (...args) => minMax('MIN', args, false),
            // FLOOR/CEIL/ROUND/TRUNC without digits produce an integer; a result outside the integer
            // range is a loud error, never a silent promotion (spec v0.13.0, v0.33.0). The range is
            // symmetric, so ABS cannot overflow. With digits they produce a decimal (spec v0.30.0) —
            // see rounding().
            'ABS': (...args) => {
                if (args.length < 1) throw new Error('Runtime Error: ABS() missing argument 1');
                const n = args[0];
                if (typeof n !== 'number') throw new Error('Runtime Error: ABS() requires numeric arguments');
                return Math.abs(n);
            },
            'FLOOR': (...args) => rounding('FLOOR', args, 'FLOOR'),
            'CEIL': (...args) => rounding('CEIL', args, 'CEILING'),
            'ROUND': (...args) => rounding('ROUND', args, 'HALF_UP'),
            'TRUNC': (...args) => rounding('TRUNC', args, 'DOWN'),
            'LEN': (a) => {
                if (Array.isArray(a)) return a.length;
                if (typeof a === 'string') return a.length;
                if (typeof a === 'object' && a !== null) return Object.keys(a).length;
                // spec v0.7.0 (#7): non-collections are an error (was a silent 0)
                throw new Error('Runtime Error: LEN() requires a string, array, or object argument');
            },
            'TO_NUMBER': (str) => {
                if (typeof str !== 'string') throw new Error('Runtime Error: TO_NUMBER() requires a string argument');
                const text = this._trimWhitespace(str);
                if (!DECIMAL_NUMERAL.test(text)) throw new Error(`Runtime Error: TO_NUMBER() cannot convert '${str}' to number`);
                const num = Number(text);
                if (!Number.isFinite(num)) throw new Error(`Runtime Error: TO_NUMBER() value out of range: '${str}'`);
                return num;
            },
            'TO_STRING': (value) => {
                if (value === TEE_NULL) return 'null';
                if (typeof value === 'boolean') return value ? 'true' : 'false';
                if (typeof value === 'number') return String(value);
                if (typeof value === 'string') return value;
                // An array or an object is written as PRINT writes it, as on the Java runtime —
                // `"x" + [1, "a"]` is `x[ 1, 'a' ]`. It used to be JSON text.
                if (typeof value === 'object' && value !== null) return formatDisplayValue(value);
                return String(value);
            },
            'SLEEP': (milliseconds) => {
                if (typeof milliseconds !== 'number') throw new Error('Runtime Error: SLEEP() requires a number argument');
                if (milliseconds < 0) throw new Error('Runtime Error: SLEEP() duration cannot be negative');
                // Returns a scheduler command instead of a Promise
                return { __schedulerCommand: true, type: 'SLEEP', duration: milliseconds };
            },
            // Spec v0.10.0: genuine-Result constructors + observer. (FAIL/UNWRAP live in
            // _builtinCall so their errors carry the call site's line:col.)
            'OK': (value) => makeResult("done", true, value === undefined ? {} : value),
            'ERR': (value) => makeResult("error", false, value === undefined ? {} : value),
            'IS_RESULT': (value) => isGenuineResult(value),
            'PUSH': (arr, ...values) => {
                if (!Array.isArray(arr)) throw new Error('Runtime Error: PUSH() requires an array argument');
                return [...arr, ...values];
            },
            'POP': (arr) => {
                if (!Array.isArray(arr)) throw new Error('Runtime Error: POP() requires an array argument');
                if (arr.length === 0) throw new Error('Runtime Error: POP() cannot pop from empty array');
                return arr.slice(0, -1);
            },
            'CONCAT': (...arrays) => {
                for (const arr of arrays) {
                    if (!Array.isArray(arr)) throw new Error('Runtime Error: CONCAT() requires an array argument');
                }
                return arrays.reduce((acc, arr) => [...acc, ...arr], []);
            },
            'SLICE': (arr, start, count) => {
                if (arr === undefined) throw new Error('Runtime Error: SLICE() missing argument 1');
                if (!Array.isArray(arr)) throw new Error('Runtime Error: SLICE() requires an array argument');
                // spec v0.7.0 (#6): 3rd arg is a COUNT, like SUBSTRING and READ_LINES (was an end bound)
                const [from, to] = span('SLICE', start, 'count', count, arr.length);
                return arr.slice(from, to);
            },
            'CHARS': (str) => {
                if (typeof str !== 'string') throw new Error('Runtime Error: CHARS() requires a string argument');
                return Array.from(str);
            },
            // SPLIT keeps every field — leading, interior and trailing empties — so JOIN(SPLIT(s, d), d)
            // == s; the delimiter is literal and, since spec v0.24.0, non-empty (CHARS splits characters).
            'SPLIT': (str, delimiter) => {
                if (typeof str !== 'string') throw new Error('Runtime Error: SPLIT() first argument must be a string');
                if (typeof delimiter !== 'string') throw new Error('Runtime Error: SPLIT() second argument must be a string');
                if (delimiter === '') throw new Error('Runtime Error: SPLIT() requires a non-empty delimiter');
                return str.split(delimiter);
            },
            // WORDS (spec v0.24.0): the maximal runs of non-whitespace, in order — never an empty string.
            'WORDS': (str) => {
                if (typeof str !== 'string') throw new Error('Runtime Error: WORDS() requires a string argument');
                const out = [];
                let i = 0;
                while (i < str.length) {
                    while (i < str.length && this._isWhitespace(str.charCodeAt(i))) i++;
                    const start = i;
                    while (i < str.length && !this._isWhitespace(str.charCodeAt(i))) i++;
                    if (i > start) out.push(str.slice(start, i));
                }
                return out;
            },
            'JOIN': (arr, separator = '') => {
                if (!Array.isArray(arr)) throw new Error('Runtime Error: JOIN() requires an array argument');
                if (typeof separator !== 'string') throw new Error('Runtime Error: JOIN() second argument must be a string');
                return arr.map(formatDisplayValue).join(separator);   // each element as PRINT writes it
            },
            'SUBSTRING': (str, start, length) => {
                if (str === undefined) throw new Error('Runtime Error: SUBSTRING() missing argument 1');
                if (typeof str !== 'string') throw new Error('Runtime Error: SUBSTRING() requires a string argument');
                const [from, to] = span('SUBSTRING', start, 'length', length, str.length);
                return str.substring(from, to);
            },
            'UPPERCASE': (str) => {
                if (typeof str !== 'string') throw new Error('Runtime Error: UPPERCASE() requires a string argument');
                return str.toUpperCase();
            },
            'LOWERCASE': (str) => {
                if (typeof str !== 'string') throw new Error('Runtime Error: LOWERCASE() requires a string argument');
                return str.toLowerCase();
            },
            'TRIM': (str) => {
                if (typeof str !== 'string') throw new Error('Runtime Error: TRIM() requires a string argument');
                return this._trimWhitespace(str);
            },
            // HAS_KEY and GET follow their keys into nested data (spec v0.38.0): one asks, one reads.
            'HAS_KEY': (obj, ...keys) => followKeys('HAS_KEY', obj, keys).missing === undefined,
            'GET': (obj, ...keys) => {
                const followed = followKeys('GET', obj, keys);
                return followed.missing === undefined
                    ? makeResult("done", true, this.deepCopy(followed.value))
                    : makeResult("error", false, `GET() ${followed.missing} does not exist`);
            },
            'KEYS': (obj) => {
                if (typeof obj !== 'object' || obj === null || Array.isArray(obj))
                    throw new Error('Runtime Error: KEYS() argument must be an object');
                return Object.keys(obj);
            },
            'SORT': (arr) => {
                if (!Array.isArray(arr))
                    throw new Error('Runtime Error: SORT() requires an array argument');
                const result = [...arr];
                if (result.length <= 1) return result;
                validateHomogeneous(result, 'SORT');
                result.sort((a, b) => compareValues(a, b));
                return result;
            },
            'SORT_DESC': (arr) => {
                if (!Array.isArray(arr))
                    throw new Error('Runtime Error: SORT_DESC() requires an array argument');
                const result = [...arr];
                if (result.length <= 1) return result;
                validateHomogeneous(result, 'SORT_DESC');
                result.sort((a, b) => compareValues(b, a));
                return result;
            },
            'SORT_BY': (arr, key) => {
                if (!Array.isArray(arr))
                    throw new Error('Runtime Error: SORT_BY() requires an array argument');
                if (typeof key !== 'string')
                    throw new Error('Runtime Error: SORT_BY() second argument must be a string key');
                const result = [...arr];
                if (result.length <= 1) return result;
                validateKeyExists(result, key, 'SORT_BY');
                result.sort((a, b) => compareValues(a[key], b[key]));
                return result;
            },
            'SORT_BY_DESC': (arr, key) => {
                if (!Array.isArray(arr))
                    throw new Error('Runtime Error: SORT_BY_DESC() requires an array argument');
                if (typeof key !== 'string')
                    throw new Error('Runtime Error: SORT_BY_DESC() second argument must be a string key');
                const result = [...arr];
                if (result.length <= 1) return result;
                validateKeyExists(result, key, 'SORT_BY_DESC');
                result.sort((a, b) => compareValues(b[key], a[key]));
                return result;
            },
            'REVERSE': (arr) => {
                if (!Array.isArray(arr))
                    throw new Error('Runtime Error: REVERSE() requires an array argument');
                return [...arr].reverse();
            },
            'RANDOM': (...args) => {
                if (args.length === 0) {
                    return Math.random();
                } else if (args.length === 1) {
                    // spec v0.7.0 (#5): the single-argument form was removed
                    throw new Error('Runtime Error: RANDOM() requires zero or two arguments');
                } else {
                    if (typeof args[0] !== 'number' || typeof args[1] !== 'number')
                        throw new Error('Runtime Error: RANDOM() requires numeric arguments');
                    const min = args[0];
                    const max = args[1];
                    // Spec v0.33.0: the bounds are integers in the range (a fraction used to give a
                    // decimal result here).
                    if (!(Number.isSafeInteger(min) && Number.isSafeInteger(max))) {
                        throw new Error('Runtime Error: RANDOM() bounds must be integers within ±9,007,199,254,740,991');
                    }
                    if (min > max) throw new Error('Runtime Error: RANDOM() min cannot be greater than max');
                    return randomInteger(min, max);
                }
            },
            // --- String matching ---
            'CONTAINS': (x, item) => {
                if (Array.isArray(x)) return x.some(e => this._deepEqual(e, item));   // array membership: deep ==, spec v0.15.0
                if (typeof x === 'string') {
                    if (typeof item !== 'string') throw new Error('Runtime Error: CONTAINS() second argument must be a string');
                    return x.includes(item);
                }
                throw new Error('Runtime Error: CONTAINS() requires a string or array as its first argument');
            },
            'STARTS_WITH': (str, prefix) => {
                if (typeof str !== 'string') throw new Error('Runtime Error: STARTS_WITH() first argument must be a string');
                if (typeof prefix !== 'string') throw new Error('Runtime Error: STARTS_WITH() second argument must be a string');
                return str.startsWith(prefix);
            },
            'ENDS_WITH': (str, suffix) => {
                if (typeof str !== 'string') throw new Error('Runtime Error: ENDS_WITH() first argument must be a string');
                if (typeof suffix !== 'string') throw new Error('Runtime Error: ENDS_WITH() second argument must be a string');
                return str.endsWith(suffix);
            },
            // FIND family (spec v0.17.0) — literal search, 1-based positions. FIND returns ALL
            // start positions ascending, overlapping included (advance by 1), so FIND_FIRST /
            // FIND_LAST are always its first/last element. Not found -> [] / 0; empty search
            // strings are rejected (every boundary would "match").
            'FIND': (str, sub) => {
                this._checkFindArgs('FIND', str, sub);
                const out = [];
                for (let i = str.indexOf(sub); i >= 0; i = str.indexOf(sub, i + 1)) out.push(i + 1);
                return out;
            },
            'FIND_FIRST': (str, sub) => {
                this._checkFindArgs('FIND_FIRST', str, sub);
                return str.indexOf(sub) + 1;
            },
            'FIND_LAST': (str, sub) => {
                this._checkFindArgs('FIND_LAST', str, sub);
                return str.lastIndexOf(sub) + 1;
            },
            'MATCHES': (str, pattern) => {
                if (typeof str !== 'string' || typeof pattern !== 'string')
                    throw new Error('Runtime Error: MATCHES() requires a string argument');
                return compileRegex('MATCHES', pattern).test(str);
            },
            'REGEX_FIND': (str, pattern) => {
                if (typeof str !== 'string' || typeof pattern !== 'string')
                    throw new Error('Runtime Error: REGEX_FIND() requires a string argument');
                const match = compileRegex('REGEX_FIND', pattern).exec(str);
                return match ? matchObject(match) : {};
            },
            // matchAll resumes where the last match ended (one further after an empty match), so
            // matches never overlap — as the reference's repeated Matcher.find() (spec v0.29.0).
            'REGEX_FIND_ALL': (str, pattern) => {
                if (typeof str !== 'string' || typeof pattern !== 'string')
                    throw new Error('Runtime Error: REGEX_FIND_ALL() requires a string argument');
                return [...str.matchAll(compileRegex('REGEX_FIND_ALL', pattern, 'g'))].map(matchObject);
            },
            'REPLACE': (str, target, replacement) => {
                if (typeof str !== 'string') throw new Error('Runtime Error: REPLACE() first argument must be a string');
                if (typeof target !== 'string') throw new Error('Runtime Error: REPLACE() second argument must be a string');
                if (typeof replacement !== 'string') throw new Error('Runtime Error: REPLACE() third argument must be a string');
                return str.split(target).join(replacement);
            },
            // --- Map extensions ---
            'VALUES': (obj) => {
                if (typeof obj !== 'object' || obj === null || Array.isArray(obj))
                    throw new Error('Runtime Error: VALUES() argument must be an object');
                return Object.values(obj);
            },
            'ENTRIES': (obj) => {
                if (typeof obj !== 'object' || obj === null || Array.isArray(obj))
                    throw new Error('Runtime Error: ENTRIES() argument must be an object');
                return Object.entries(obj).map(([key, value]) => ({ key, value }));
            },
            'MERGE': (obj1, obj2) => {
                if (typeof obj1 !== 'object' || obj1 === null || Array.isArray(obj1))
                    throw new Error('Runtime Error: MERGE() first argument must be an object');
                if (typeof obj2 !== 'object' || obj2 === null || Array.isArray(obj2))
                    throw new Error('Runtime Error: MERGE() second argument must be an object');
                return { ...obj1, ...obj2 };
            },
            'REMOVE_KEY': (obj, key) => {
                if (typeof obj !== 'object' || obj === null || Array.isArray(obj))
                    throw new Error('Runtime Error: REMOVE_KEY() first argument must be an object');
                if (typeof key !== 'string')
                    throw new Error('Runtime Error: REMOVE_KEY() second argument must be a string');
                const result = { ...obj };
                delete result[key];
                return result;
            },
            // --- Type ---
            'TYPE_OF': (value) => {
                if (typeof value === 'boolean') return 'boolean';
                if (typeof value === 'number') return 'number';
                if (typeof value === 'string') return 'string';
                if (Array.isArray(value)) return 'array';
                if (typeof value === 'object' && value !== null) return 'object';
                return 'object';
            },
            // --- JSON ---
            'JSON_PARSE': (str) => {
                if (typeof str !== 'string')
                    return makeResult("error", false, "JSON_PARSE() requires a string argument");
                return parseJson(str, 'JSON_PARSE');
            },
            'JSON_FORMAT': (value) => {
                return teeJson(value, 'JSON_FORMAT', 'value');
            },
            'MILTIME': () => {
                return Date.now();
            },
            'DATE': () => {
                return new Date().toISOString().slice(0, 10);
            },
            'TIME': () => {
                return new Date().toTimeString().slice(0, 8);
            }
        };

        // The array or object these give holds copies of the elements, as in the reference runtime: in
        // f(SORT_BY(list, "id"), change()) the first argument does not see what change() assigns
        // inside an element of list.
        for (const name of ['PUSH', 'POP', 'CONCAT', 'SLICE', 'SORT_BY', 'SORT_BY_DESC', 'REVERSE',
            'VALUES', 'ENTRIES', 'MERGE', 'REMOVE_KEY']) {
            const builtIn = defaultFunctions[name];
            defaultFunctions[name] = (...args) => this.deepCopy(builtIn(...args));
        }

        this.functions = { ...defaultFunctions, ...builtInFunctions };
        // These and registerExternal's. Any other function in `functions` is one the host put there
        // itself, and _builtinCall translates null for it.
        this._ownFunctions = new Set(Object.values(defaultFunctions));

        // The stubs below throw: an external's throw is its error Result (spec v0.37.0).

        // SHELL_CTX — stub (no process execution in JS runtime)
        this.registerExternal('SHELL_CTX', (...args) => {
            throw new Error("SHELL_CTX() is not available in this environment");
        });

        // SHELL — stub (no process execution in JS runtime)
        this.registerExternalAsync('SHELL', (...args) => {
            throw new Error("SHELL() is not available in this environment");
        });

        // ENV — stub (no OS environment access in JS runtime)
        this.registerExternal('ENV', (...args) => {
            throw new Error("ENV() is not available in this environment");
        });

        // File I/O — stubs (no filesystem access in JS runtime)
        const fileStub = (name) => (...args) => {
            throw new Error(name + "() is not available in this environment");
        };
        for (const name of ['FILE_EXISTS', 'FILE_INFO', 'READ_FILE', 'READ_LINES', 'READ_JSON_FILE', 'WRITE_FILE', 'WRITE_JSON_FILE', 'WRITE_LINES', 'APPEND_FILE', 'MKDIR', 'LIST_DIR', 'LIST_DIR_NAMES', 'DELETE_FILE']) {
            this.registerExternal(name, fileStub(name));
        }

        // FILE_LINES (spec v0.26.0) is not a Result-returning builtin — a file it cannot read is a
        // runtime error — so its stub raises one too. A host that has files installs the real array
        // here as a builtin (not through registerExternal, whose throws become Result errors), as
        // the playground does over its virtual files.
        this.functions['FILE_LINES'] = () => {
            throw new Error('Runtime Error: FILE_LINES() is not available in this environment');
        };

        // HTTP — stubs (no network access in the JS runtime; a host or the playground provides it)
        for (const name of ['HTTP', 'HTTP_GET', 'HTTP_POST']) {
            this.registerExternal(name, fileStub(name));
        }
    }

    // --- Helper methods (non-generators) ---

    // Shared argument check for the FIND family (spec v0.17.0)
    _checkFindArgs(fn, str, sub) {
        if (typeof str !== 'string') throw new Error('Runtime Error: ' + fn + '() first argument must be a string');
        if (typeof sub !== 'string') throw new Error('Runtime Error: ' + fn + '() second argument must be a string');
        if (sub === '') throw new Error('Runtime Error: ' + fn + '() requires a non-empty search string');
    }

    // Spec v0.24.0 whitespace (TRIM, WORDS, and around a TO_NUMBER numeral since v0.25.0): exactly
    // space, \t, \n, VT, \f, \r. String.prototype.trim() would also strip U+00A0, the other Unicode
    // spaces and the BOM — characters the Java runtime keeps.
    _isWhitespace(code) {
        return code === 32 || (code >= 9 && code <= 13);
    }

    _trimWhitespace(str) {
        let from = 0, to = str.length;
        while (from < to && this._isWhitespace(str.charCodeAt(from))) from++;
        while (to > from && this._isWhitespace(str.charCodeAt(to - 1))) to--;
        return str.slice(from, to);
    }

    // Deep equality for objects and arrays (language-level == comparison)
    _deepEqual(a, b) {
        if (a === b) return true;
        if (a === null || b === null) return false;
        if (typeof a !== typeof b) return false;
        if (typeof a !== 'object') return false;

        const aIsArray = Array.isArray(a);
        const bIsArray = Array.isArray(b);
        if (aIsArray !== bIsArray) return false;

        if (aIsArray) {
            if (a.length !== b.length) return false;
            for (let i = 0; i < a.length; i++) {
                if (!this._deepEqual(a[i], b[i])) return false;
            }
            return true;
        }

        const aKeys = Object.keys(a);
        const bKeys = Object.keys(b);
        if (aKeys.length !== bKeys.length) return false;
        for (const key of aKeys) {
            if (!hasOwnKey(b, key) || !this._deepEqual(a[key], b[key])) return false;
        }
        return true;
    }

    // Register an external built-in function with automatic error wrapping.
    // The function can return Result.ok(value) or Result.error(msg) explicitly,
    // or throw an exception which is automatically caught and wrapped as
    // {ok: false, value: "error message"}.
    // The call gives a Result, as in the reference runtime (spec v0.37.0): what the host returns
    // is the value of an ok Result, a Result included, and what it throws an error Result. The
    // arguments and the value are copied: what the host does with them, at once or later, does not
    // change the script's.
    registerExternal(name, func) {
        requireReplaceableName(name);   // host-API error for PRINT/PRINTF/SLEEP/FAIL/UNWRAP (spec v0.13.0)
        this._hostFunctions.add(name);
        this.functions[name] = (...args) => {
            const safeCopyArgs = args.map(toHost);
            const shellThread = name === 'SHELL' ? this.activeThread : null;
            if (shellThread) this._startShellObservation(shellThread);
            let result;
            try {
                result = externalResult(name, func(...safeCopyArgs));
            } catch (e) {
                result = thrownResult(e);
            }
            if (shellThread) this._completeShellObservation(shellThread, result);
            return result;
        };
        this._ownFunctions.add(this.functions[name]);
    }

    // Register an async external function that executes on a background Promise.
    // Used for blocking I/O (DB queries, HTTP calls) so other ProperTee threads aren't frozen.
    // The function can be synchronous or return a Promise for truly async operations.
    registerExternalAsync(name, func, timeoutMs = 0) {
        requireReplaceableName(name);   // host-API error for PRINT/PRINTF/SLEEP/FAIL/UNWRAP (spec v0.13.0)
        this._hostFunctions.add(name);
        const self = this;
        this.functions[name] = (...args) => {
            if (!self.activeThread) {
                throw new Error("Runtime Error: Async function '" + name + "' can only be called within the scheduler");
            }
            const thread = self.activeThread;
            if (thread.inMonitorContext) {
                throw new Error("Runtime Error: Async function '" + name + "' cannot be called in monitor blocks");
            }

            if (name === 'SHELL') self._startShellObservation(thread);

            // Deep-copy args for safety
            const safeCopyArgs = args.map(toHost);
            const call = new AsyncCall(name, timeoutMs);

            // Execute function asynchronously via setTimeout to yield to event loop.
            // Supports both sync functions and functions that return Promises. What fails, in the
            // function or in copying what it gave, ends as an error Result: a rejection nobody
            // takes ends the Node process, and leaves the script waiting in a browser.
            const promise = new Promise((resolve) => setTimeout(resolve, 0))
                .then(() => func(...safeCopyArgs))
                .then((value) => externalResult(name, value))
                .catch(thrownResult);

            // An answer after the call timed out is dropped
            promise.then((result) => {
                if (call.result !== null) return;
                call.result = result;
                if (name === 'SHELL') self._completeShellObservation(thread, result);
            });
            return call;   // _builtinCall waits for its result
        };
        this._ownFunctions.add(this.functions[name]);
    }

    _startShellObservation(thread) {
        thread.shellObservation = {
            active: true,
            status: 'running',
            taskId: {},
            pid: {},
            exitCode: {},
            startedAt: Date.now(),
            endedAt: 0,
            result: {},
            lastLine: '',
            outputRevision: 0,
            deliveredRevision: 0
        };
    }

    _completeShellObservation(thread, result) {
        const shell = thread?.shellObservation;
        if (!shell || !shell.active) return;
        shell.active = false;
        shell.status = result && result.ok === true ? 'completed' : 'failed';
        shell.endedAt = Date.now();
        shell.result = this.deepCopy(result === undefined ? {} : result);
    }

    // No-op in JS (Promises self-clean, no executor to shut down)
    shutdown() {}

    setHiddenKeywords(keywords) { this.hiddenKeywords = new Set(keywords || []); }
    setIgnoredFunctions(functions) { this.ignoredFunctions = new Set(functions || []); }

    // Opt-in static validation pass for host restrictions (ProperTee issue #9).
    // Runtime checks fire only when a construct is reached, so a forbidden statement in an
    // untaken branch goes undetected; this scans the whole parse tree — dead branches
    // included — and returns one "line L:C: 'X' is not available in this environment"
    // entry per hidden-keyword construct / ignored-function call (empty array = clean).
    // Runtime enforcement is unchanged (backstop).
    // Scan the whole tree (dead branches included) for hidden-keyword constructs / ignored-function
    // calls; returns structured violations in document order (empty = clean).
    _blockedConstructs(tree) {
        const out = [];
        const check = (name, token) => out.push({ name, line: token.line, column: token.column });
        const checkKeyword = (keyword, ctx) => {
            if (this.hiddenKeywords.has(keyword)) check(keyword, ctx.start);
        };
        const walk = (t) => {
            if (t instanceof ProperTeeParser.IfStatementContext) checkKeyword('if', t);           // covers the elseif chain
            else if (t instanceof ProperTeeParser.IterationStmtContext) checkKeyword('loop', t);   // all three loop forms
            else if (t instanceof ProperTeeParser.FunctionDefContext) checkKeyword('function', t);
            else if (t instanceof ProperTeeParser.ParallelStmtContext) checkKeyword('multi', t);
            else if (t instanceof ProperTeeParser.SpawnStmtContext) checkKeyword('thread', t);
            else if (t instanceof ProperTeeParser.DebugStmtContext) checkKeyword('debug', t);
            else if (t instanceof ProperTeeParser.FunctionCallContext
                    && this.ignoredFunctions.has(t.funcName.text)) {
                check(t.funcName.text, t.funcName);
            }
            // Always recurse — a report on a construct does not hide violations nested inside it.
            for (const child of t.children ?? []) walk(child);
        };
        walk(tree);
        return out;
    }

    // Host API (issue #9): one "line L:C: 'X' is not available in this environment" string per
    // violation, the column from 1 (spec v0.37.0).
    validate(tree) {
        return this._blockedConstructs(tree).map(
            v => `line ${v.line}:${v.column + 1}: '${v.name}' is not available in this environment`);
    }

    // The load-time checks of spec v0.37.0, every violation as {message, line, column} (the
    // column as ANTLR counts it, from 0): `onerror` comes right after the imports, at most once, and
    // `onstop` is the last statement of a function body, once (spec v0.39.0; both one word since
    // v0.40.0, so the parser refuses any other word); a `return` value starts on the `return` line; `break` and `continue` act
    // on a loop in the same function body — a function body and a monitor body start without one,
    // a multi setup is no boundary.
    _loadViolations(tree) {
        const out = [];
        const report = (message, token) => out.push({ message, line: token.line, column: token.column });
        const statements = tree.statement();
        const placed = statements.length > 0 && statements[0] instanceof ProperTeeParser.ErrorHandlerStmtContext
            ? statements[0].errorHandler() : null;
        // Where `onstop` may stand (spec v0.39.0): the last statement of a function body, once.
        const onStopPlacement = (h) => {
            const stmt = h.parentCtx;
            const body = stmt?.parentCtx;
            if (stmt instanceof ProperTeeParser.StopHandlerStmtContext
                    && body instanceof ProperTeeParser.BlockContext
                    && body.parentCtx instanceof ProperTeeParser.FunctionDefContext) {
                const stmts = body.statement();
                const last = stmts[stmts.length - 1];
                if (last === stmt) return null;
                if (last instanceof ProperTeeParser.StopHandlerStmtContext) return "A function can have only one 'onstop'";
            }
            return "'onstop' must come at the end of a function";
        };
        const sameLine = (keyword, value) => {
            if (value && value.start.line !== keyword.line) {
                report("The value of 'return' must start on the same line", keyword);
            }
        };
        const walk = (t, loopsAround) => {
            let loops = loopsAround;
            if (t instanceof ProperTeeParser.ErrorHandlerContext) {
                if (t !== placed) {
                    report(placed ? "A script can have only one 'onerror'"
                        : "'onerror' must come right after the imports", t.K_ONERROR().symbol);
                }
            } else if (t instanceof ProperTeeParser.StopHandlerContext) {
                const misplaced = onStopPlacement(t);
                if (misplaced) report(misplaced, t.K_ONSTOP().symbol);
            } else if (t instanceof ProperTeeParser.BreakStmtContext || t instanceof ProperTeeParser.FallbackBreakContext) {
                if (loops === 0) report("'break' must be inside a loop", t.K_BREAK().symbol);
            } else if (t instanceof ProperTeeParser.ContinueStmtContext || t instanceof ProperTeeParser.FallbackContinueContext) {
                if (loops === 0) report("'continue' must be inside a loop", t.K_CONTINUE().symbol);
            } else if (t instanceof ProperTeeParser.ReturnStmtContext || t instanceof ProperTeeParser.FallbackReturnContext) {
                sameLine(t.K_RETURN().symbol, t.expression());
            } else if (t instanceof ProperTeeParser.BlockContext) {
                if (t.parentCtx instanceof ProperTeeParser.IterationStmtContext) loops++;
                else if (t.parentCtx instanceof ProperTeeParser.FunctionDefContext
                        || t.parentCtx instanceof ProperTeeParser.MonitorClauseContext) loops = 0;
            }
            for (const child of t.children ?? []) walk(child, loops);
        };
        walk(tree, 0);
        return out;
    }

    // Load-time rejection (spec v0.14.0, v0.37.0): throw the first violation in document order —
    // of the load-time checks, or a blocked construct — as a runtime error, matching the runtime
    // backstop's message/position, or return without throwing when clean. Called before the
    // program runs; `sourceId` names an imported module.
    _refuseAtLoad(tree, sourceId = null) {
        const found = this._loadViolations(tree);
        if (this.hiddenKeywords.size > 0 || this.ignoredFunctions.size > 0) {
            for (const v of this._blockedConstructs(tree)) {
                found.push({ message: `'${v.name}' is not available in this environment`, line: v.line, column: v.column });
            }
        }
        let first = null;
        for (const v of found) {
            if (!first || v.line < first.line || (v.line === first.line && v.column < first.column)) first = v;
        }
        if (first) throw this._errorAt(first.message, first, sourceId);
    }

    _checkKeywordAllowed(keyword, ctx) {
        if (this.hiddenKeywords.has(keyword))
            throw this.createError(`'${keyword}' is not available in this environment`, ctx);
    }

    // ---- Built-in name enumeration & typo lint (host API — reference 0.13.0 / TeeBox 1.13.0 parity) ----

    // Every ALL-CAPS name callable on this instance: the built-in catalog and host-registered
    // externals (registerExternal/registerExternalAsync write into the same `functions` table),
    // plus the interpreter-dispatched FAIL/UNWRAP (spec v0.10.0 — dispatched for line:col errors,
    // never in the table), STOP_THREAD/KILL_THREAD (spec v0.39.0) and PROGRESS (spec v0.45.0). Wiring-independent: a bare visitor enumerates the full default set.
    /** Host entry for `_ARGS` (spec v0.20.0) — ignored when a props key named _ARGS was supplied. */
    setArgs(args) {
        if (this._argsFromProps || !args) return;
        this.properties._ARGS = args.map(a => String(a));
    }

    knownFunctionNames() {
        const names = new Set(['FAIL', 'UNWRAP', 'STOP_THREAD', 'KILL_THREAD', 'PROGRESS']);
        for (const name of Object.keys(this.functions)) {
            if (/^[A-Z][A-Z0-9_]*$/.test(name)) names.add(name);
        }
        return [...names].sort();
    }

    // Zero-false-positive typo lint: ALL-CAPS names are reserved for built-in/host functions
    // (spec v0.12.0), so an ALL-CAPS call outside knownFunctionNames() can never be a script
    // function and is a guaranteed call-time failure. Lowercase calls are never flagged (possible
    // script functions, forward references included). Scans the whole tree — dead branches and
    // `thread` spawn calls included. Returns [{name, line, column, suggestion}].
    lintUnknownFunctions(tree) {
        const known = new Set(this.knownFunctionNames());
        const out = [];
        const walk = (t) => {
            if (t instanceof ProperTeeParser.FunctionCallContext) {
                const name = t.funcName.text;
                if (/^[A-Z][A-Z0-9_]*$/.test(name) && !known.has(name)) {
                    out.push({
                        name,
                        line: t.funcName.line,
                        column: t.funcName.column,
                        suggestion: nearestName(name, known)
                    });
                }
            }
            for (const child of t.children ?? []) walk(child);
        };
        walk(tree);
        return out;
    }

    // Result helper for external functions (genuine-Result branded — spec v0.10.0)
    static ok(value) {
        return makeResult("done", true, value);
    }

    static error(message) {
        return makeResult("error", false, message);
    }

    // For hosts that write JSON (spec v0.32.0): json() is JSON_FORMAT's text, throwing
    // "Runtime Error: <fn>() <place> is NaN, which JSON cannot represent" for a number JSON cannot
    // hold; firstNonFinite() finds that number and its place without writing anything.
    static json(value, fn, name) {
        return teeJson(value, fn, name);
    }

    static firstNonFinite(value, name) {
        return firstNonFinite(value, name);
    }

    // For hosts that read JSON (spec v0.35.0): JSON_PARSE's Result for `text`, its errors naming
    // `fn` — a host's READ_JSON_FILE reads a file's text the way JSON_PARSE reads a string.
    static parseJson(text, fn) {
        return parseJson(text, fn);
    }

    getLocation(ctx) {
        if (ctx && ctx.start) {
            return `line ${ctx.start.line}:${ctx.start.column + 1}`;
        }
        return 'unknown location';
    }

    createError(message, ctx) {
        const module = this._getCurrentModule();
        return this._sourceError(message, ctx, module?.sourceId || this.sourceId);
    }

    _sourceError(message, ctx, sourceId) {
        return this._errorAt(message, ctx?.start, sourceId);
    }

    // A runtime error at a token ({line, column}, the column from 0 as ANTLR counts it). The
    // report counts the column from 1 (spec v0.37.0), and the parts ride the error as `tee`, for
    // the error an `onerror` block names.
    _errorAt(message, token, sourceId) {
        const line = token?.line;
        const column = token ? token.column + 1 : undefined;
        const where = sourceId && sourceId !== '<memory>' ? `${sourceId} line` : 'line';
        const error = new Error(`Runtime Error at ${where} ${line}:${column}: ${message}`);
        error.tee = { message, line, column, sourceId: sourceId || this.sourceId };
        return error;
    }

    // Every runtime error has a position (spec v0.37.0): one raised without its own — a
    // built-in's, which carries the position of its call — gets the position of `ctx`.
    _positioned(e, ctx) {
        if (!(e instanceof Error) || e.tee || typeof e.message !== 'string'
                || !e.message.startsWith('Runtime Error: ')) return e;
        return this.createError(e.message.slice('Runtime Error: '.length), ctx);
    }

    // A built-in's error, at its call (spec v0.37.0), and so is whatever a host function throws, so
    // the script's `onerror` sees it.
    _atCall(e, ctx) {
        return this._isScriptError(e) ? this._positioned(e, ctx) : this.createError(thrownText(e), ctx);
    }

    // A name a block gives what happened — an `otherwise` block's failure, an `onerror` block's error,
    // an `onstop` block's stop — by the loop-variable rule: a local in a function, else a global.
    _bindName(name, value) {
        const scopeStack = this._getScopeStack();
        if (scopeStack.length > 0) scopeStack[scopeStack.length - 1][name] = this.deepCopy(value);
        else this._getVariables()[name] = this.deepCopy(value);
    }

    // A script's runtime error, as against a control-flow signal or the scheduler's own.
    _isScriptError(e) {
        return e instanceof Error && typeof e.message === 'string' && e.message.startsWith('Runtime Error');
    }

    // ProperTee type name for error messages (same names as TYPE_OF).
    _valueTypeName(v) {
        if (typeof v === 'boolean') return 'boolean';
        if (typeof v === 'number') return 'number';
        if (typeof v === 'string') return 'string';
        if (Array.isArray(v)) return 'array';
        return 'object';
    }

    // Spec v0.7.0 (#1): if/loop conditions must be boolean — non-booleans are an error, not falsy.
    *_evalCondition(exprCtx) {
        const v = yield* this.visit(exprCtx);
        if (typeof v !== 'boolean') {
            throw this.createError(`Condition requires a boolean value. Got ${this._valueTypeName(v)}`, exprCtx);
        }
        return v;
    }

    // Get current scope stack (from activeThread or fallback to this.scopeStack)
    _getScopeStack() {
        if (this.activeThread) return this.activeThread.scopeStack;
        return this.scopeStack;
    }

    // Get current variables store (from activeThread snapshot or this.variables)
    _getVariables() {
        const module = this._getCurrentModule();
        if (this.activeThread) {
            if (module) {
                return this.activeThread.moduleSnapshots?.[module.identity] || module.variables;
            }
            if (this.activeThread.globalSnapshot) return this.activeThread.globalSnapshot;
        }
        if (module) return module.variables;
        return this.variables;
    }

    _getCurrentModule() {
        return this.activeThread ? this.activeThread.currentModule : this.currentModule;
    }

    // The multi setup phases the running thread is in, innermost last
    _getSetupSpawns() {
        return this.activeThread ? this.activeThread.setupSpawns : this.setupSpawns;
    }

    _functionMap() {
        const module = this._getCurrentModule();
        return module ? module.functions : this.userDefinedFunctions;
    }

    _liveModuleGlobals() {
        const out = Object.create(null);
        for (const [identity, module] of Object.entries(this.modulesByIdentity)) {
            out[identity] = module.variables;
        }
        return out;
    }

    // Check if in thread context
    _isInThreadContext() {
        if (this.activeThread) return this.activeThread.inThreadContext;
        return this.inThreadContext;
    }

    // Check if in monitor context
    _isInMonitorContext() {
        if (this.activeThread) return this.activeThread.inMonitorContext;
        return this.inMonitorContext;
    }

    // Check if in multi context
    _isInMultiContext() {
        if (this.activeThread) return this.activeThread.inMultiContext;
        return this.inMultiContext;
    }

    // Get multi result vars
    _getMultiResultVars() {
        if (this.activeThread) return this.activeThread.multiResultVars;
        return this.multiResultVars;
    }

    _isInFunctionScope() {
        return this._getScopeStack().length > 0;
    }

    // Override the base visit() to handle generator dispatch
    visit(ctx) {
        if (!ctx) return null;
        // ANTLR4's accept() calls visitXxx(), which now returns a generator
        const result = ctx.accept(this);
        return result;
    }

    // --- Root and Block (statement-level, yield at boundaries) ---

    // A statement ends with a bare `yield`: the boundary where the thread's turn ends and the next
    // one runs, as in the reference runtime. A yielded line — before a statement and before a loop's
    // iteration — is for the debugger only, and the thread keeps its turn (Scheduler.run).
    _debugging() {
        return this._scheduler?._debugMode === true;
    }

    // Whether the line of a statement is yielded: not that of a `debug` statement, which makes a
    // stop of its own (visitDebugStmt). So a statement stops the debugger once.
    _yieldsLine(statement) {
        return this._debugging() && !(statement instanceof ProperTeeParser.FlowStmtContext
            && statement.flowControl() instanceof ProperTeeParser.DebugStmtContext);
    }

    // A place, besides a statement's end, where a thread ends that was asked to stop (spec v0.39.0),
    // as one that stops itself inside an expression: the start of a loop's iteration, a SLEEP or a
    // call of a host function, and the end of the thread's function.
    _stopPoint() {
        const stop = this._scheduler?.takeStop(this.activeThread);
        if (stop) throw stop;
    }

    *visitRoot(ctx) {
        this.hasExplicitReturn = false;   // per run: REPL snippets reuse one visitor
        this.returnValue = {};
        this.failureInHandler = null;
        this._loadImports(ctx);
        this._refuseAtLoad(ctx);   // spec v0.14.0, v0.37.0: refuse the whole script before any statement runs
        let result = null;
        const statements = ctx.statement();
        let i = 0;

        try {
            while (i < statements.length) {
                try {
                    if (this._yieldsLine(statements[i])) yield statements[i].start.line;
                    result = yield* this.visit(statements[i]);
                    yield;
                    i++;
                } catch (inner) {
                    throw this._positioned(inner, statements[i]);
                }
            }
            // The last statement's value, which a REPL shows. JS null is a statement without one,
            // so a value that is null itself stays TEE_NULL.
            return result === TEE_NULL ? result : toHost(result);
        } catch (e) {
            if (e instanceof ReturnException) {
                this.hasExplicitReturn = true;   // a top-level return: the run's result for the host
                this.returnValue = toHost(e.value);
                return this.returnValue;
            }
            if (this._isScriptError(e)) throw yield* this._failure(e, statements, i);
            throw e;
        }
    }

    // ---- onerror (spec v0.37.0) ----

    // The main thread failed. With an `onerror` handler, the error is reported — through the
    // host's failureReporter, else as the line "Runtime error: <report>" on stderr — and the
    // handler runs; the error then carries how it ended as `handler` ({kind, value, error}), and
    // a host that prints the run's error itself skips an error that has one. A stop asked for
    // before the error makes the run stopped instead, the handler not run.
    *_failure(e, statements, at) {
        if (this.stopRequested()) throw new Error('Execution stopped by user');
        if (statements.length === 0 || !(statements[0] instanceof ProperTeeParser.ErrorHandlerStmtContext)) return e;
        if (!e.tee) e = this._positioned(e, statements[at] || statements[0]);
        if (this.failureReporter) this.failureReporter(e);
        else this.stderr('Runtime error: ' + e.message);
        // A stop while the handler runs ends it, and the scheduler then fails the run with this
        // error (Scheduler.run): the run stays failed.
        this.failureInHandler = e;
        try {
            e.handler = yield* this._runHandler(statements[0].errorHandler(), e, statements, at);
        } finally {
            this.failureInHandler = null;
        }
        return e;
    }

    // The handler is top-level code. First the root definitions the run has not reached, in
    // order, as import mode registers them, so it can call a function defined below the failed
    // line. An error in it ends it ([HANDLER ERROR]), or, after a stop asked for, ends it as
    // stopped; the run fails with the original error.
    *_runHandler(handler, e, statements, at) {
        try {
            for (let i = at + 1; i < statements.length; i++) {
                if (statements[i] instanceof ProperTeeParser.FuncDefStmtContext) yield* this.visit(statements[i]);
            }
            const t = e.tee || {};
            if (handler.name) {
                // `onerror e do` names the error (spec v0.40.0): a global, as the handler is top-level code
                this._bindName(handler.name.text, {
                    message: t.message ?? e.message,
                    line: t.line ?? 0,
                    column: t.column ?? 0,
                    source: t.sourceId || this.sourceId
                });
            }
            yield* this.visitBlock(handler.block());
            return { kind: 'returned', value: {}, error: null };
        } catch (he) {
            if (he instanceof ReturnException) return { kind: 'returned', value: toHost(he.value), error: null };
            if (he instanceof BreakException || he instanceof ContinueException) {
                return { kind: 'returned', value: {}, error: null };   // unreachable: refused at load
            }
            if (!this._isScriptError(he)) throw he;
            if (this.stopRequested()) return { kind: 'stopped', value: {}, error: null };
            this.stderr('[HANDLER ERROR] ' + he.message);
            return { kind: 'failed', value: {}, error: he };
        }
    }

    // The run's result as hosts report it (TeeBox, and the Java runtime's Engine.Outcome.result()):
    // the top-level return value, else the final `result` global, else {} — absence is {}, never
    // null: null is a null the script returned. A copy, read after the run; `node pt.js
    // --result-only` prints it as JSON.
    scriptResult() {
        if (this.hasExplicitReturn) return this.returnValue;
        if (Object.prototype.hasOwnProperty.call(this.variables, 'result')) return toHost(this.variables.result);
        return {};
    }

    // Resolve and validate every import before the first statement: the entry's, and those of the
    // modules it imports (spec v0.47.0), depth first in the order they are written. A run has one
    // instance of a module and version, shared by every source that imports it.
    _loadImports(root) {
        const imports = root.importStmt ? root.importStmt() : [];
        if (!imports || imports.length === 0) return;
        const load = {
            resolved: new Map(),   // the host is asked once per request, so a run has one "latest" version
            modules: Object.assign(Object.create(null), this.modulesByIdentity),
            path: []               // the modules whose imports are being loaded, outermost first
        };
        const aliases = this._importsOf(root, null, load);
        // Commit only after every source resolves, parses, and validates. This also keeps a
        // persistent REPL visitor unchanged when a later import in one snippet is invalid.
        Object.assign(this.moduleAliases, aliases);
        for (const [identity, module] of Object.entries(load.modules)) {
            this.modulesByIdentity[identity] = module;
            if (this.activeThread && !this.activeThread.inThreadContext) {
                this.activeThread.moduleSnapshots[identity] = module.variables;
            }
        }
    }

    // What one source imports, by alias. `importer` is the module it is, or null for the entry.
    _importsOf(root, importer, load) {
        const aliases = Object.create(null);
        const bound = importer ? aliases : Object.assign(Object.create(null), this.moduleAliases);
        for (const imp of root.importStmt()) {
            const fail = (message) => this._sourceError(message, imp, importer?.sourceId || this.sourceId);
            const alias = imp.alias.text;
            if (bound[alias]) throw fail(`Duplicate import alias '${alias}'`);
            const source = this._resolveImport(imp, fail, load);
            const { identity } = source;
            if (Object.values(bound).some(module => module.identity === identity)) {
                throw fail(`Duplicate import of module '${identity}'`);
            }
            const start = load.path.indexOf(identity);
            if (start >= 0) {
                throw fail(`Circular import: ${[...load.path.slice(start), identity].join(' -> ')}`);
            }
            const module = load.modules[identity] || this._loadModule(source, load);
            bound[alias] = aliases[alias] = module;
        }
        return aliases;
    }

    _resolveImport(imp, fail, load) {
        if (!this.moduleResolver) throw fail('import requires a module resolver');
        const moduleId = imp.modulePath().getText();
        let version = null;
        if (imp.version) {
            const text = imp.version.text;
            if (!/^[1-9][0-9]*$/.test(text) || Number(text) > 2147483647) {
                throw fail('Module version must be a canonical positive integer');
            }
            version = Number(text);
        }
        const requested = version === null ? moduleId : `${moduleId}.${version}`;
        if (load.resolved.has(requested)) return load.resolved.get(requested);
        const request = { moduleId, version };
        let source;
        try {
            source = typeof this.moduleResolver === 'function'
                ? this.moduleResolver(request) : this.moduleResolver.resolve(request);
        } catch (e) {
            throw fail(e?.message || `Cannot resolve module '${moduleId}'`);
        }
        if (!source) throw fail(`Module '${requested}' was not found`);
        if (typeof source.then === 'function') {
            throw fail('JavaScript module resolvers must return source synchronously');
        }
        const resolvedModuleId = source.moduleId || moduleId;
        const resolvedVersion = source.version ?? null;
        if (resolvedModuleId !== moduleId) {
            throw fail(`Resolver returned module '${resolvedModuleId}' for '${moduleId}'`);
        }
        if (version !== null && resolvedVersion !== version) {
            throw fail(`Resolver returned version '${resolvedVersion}' for exact module '${requested}'`);
        }
        if (resolvedVersion !== null && (!Number.isInteger(resolvedVersion)
                || resolvedVersion <= 0 || resolvedVersion > 2147483647)) {
            throw fail(`Resolver returned invalid module version '${resolvedVersion}'`);
        }
        if (typeof source.source !== 'string') {
            throw fail(`Resolver returned no source for module '${moduleId}'`);
        }
        const identity = resolvedVersion === null ? moduleId : `${moduleId}.${resolvedVersion}`;
        const resolved = { identity, moduleId, version: resolvedVersion,
            sourceId: source.sourceId || identity, text: source.source };
        load.resolved.set(requested, resolved);
        return resolved;
    }

    _loadModule({ identity, moduleId, version, sourceId, text }, load) {
        const root = this._parseModule(text, sourceId, identity);
        this._rejectModuleIfBlocked(root, sourceId);
        const module = { identity, moduleId, version, sourceId, variables: newScope(),
            functions: Object.create(null), aliases: null };
        for (const statement of root.statement()) {
            if (statement instanceof ProperTeeParser.FuncDefStmtContext) {
                const def = statement.functionDef();
                module.functions[def.funcName.text] = this._makeFunctionDef(def, module);
            }
        }
        load.path.push(identity);
        module.aliases = this._importsOf(root, module, load);
        load.path.pop();
        load.modules[identity] = module;
        return module;
    }

    _parseModule(source, sourceId, identity) {
        const chars = new antlr4.InputStream(source);
        const lexer = new ProperTeeLexer(chars);
        const tokens = new antlr4.CommonTokenStream(lexer);
        const parser = new ProperTeeParser(tokens);
        lexer.removeErrorListeners();
        parser.removeErrorListeners();
        const errors = [];
        const listener = new ModuleErrorListener(errors);
        lexer.addErrorListener(listener);
        parser.addErrorListener(listener);
        const root = parser.root();
        if (errors.length > 0) {
            const e = errors[0];
            throw this._errorAt(`Invalid module '${identity}': syntax error - ${e.msg}`, e, sourceId);
        }
        return root;
    }

    _rejectModuleIfBlocked(root, sourceId) {
        this._refuseAtLoad(root, sourceId);   // the load-time checks hold in a module too (spec v0.37.0)
    }

    _makeFunctionDef(ctx, module) {
        const funcName = ctx.funcName.text;
        if (/^[A-Z][A-Z0-9_]*$/.test(funcName)) {
            throw this._sourceError(
                `Cannot define function '${funcName}': all-uppercase names are reserved for built-in and host functions`,
                ctx, module?.sourceId || this.sourceId);
        }
        const params = ctx.parameterList()
            ? ctx.parameterList().ID().map(id => id.getText()) : [];
        // The `onstop` block the body ends with (spec v0.39.0; the load checks placed it)
        const stmts = ctx.block().statement();
        const last = stmts[stmts.length - 1];
        const onStop = last instanceof ProperTeeParser.StopHandlerStmtContext ? last.stopHandler() : null;
        return { params, body: ctx.block(), module, onStop };
    }

    *visitBlock(ctx) {
        let result = null;
        const statements = ctx.statement();
        let i = 0;

        while (i < statements.length) {
            try {
                if (this._yieldsLine(statements[i])) yield statements[i].start.line;
                result = yield* this.visit(statements[i]);
                yield;
                i++;
            } catch (inner) {
                throw this._positioned(inner, statements[i]);
            }
        }
        return result;
    }

    // --- Statements ---

    *visitAssignStmt(ctx) {
        if (!ctx.otherwiseClause()) return yield* this.visit(ctx.assignment());
        const assignment = ctx.assignment();
        const value = yield* this._valueOrFallback(assignment.expression(), ctx.otherwiseClause(),
            this._targetOf(assignment.lvalue()));
        if (value === SET_BY_BLOCK) return null;
        return yield* this._assignValue(assignment, value);
    }

    *visitAssignment(ctx) {
        const value = yield* this.visit(ctx.expression());
        return yield* this._assignValue(ctx, value);
    }

    // The right side is computed first, then the target's place (spec v0.37.0 states the order).
    *_assignValue(ctx, value) {
        // spec v0.16.0: the monitor is a watchdog thread — assignment follows the same
        // rules as workers (locals writable, :: writes error); no monitor-specific ban.
        const lvalueCtx = ctx.lvalue();
        const scopeStack = this._getScopeStack();
        const variables = this._getVariables();

        // Case 0: global variable assignment (::varName = value)
        if (lvalueCtx.constructor.name === 'GlobalVarLValueContext') {
            const varName = lvalueCtx.ID().getText();

            if (this._isInThreadContext()) {
                throw this.createError(
                    `Cannot assign to global variable '::${varName}' inside multi block. ` +
                    `Functions in multi blocks can only read global variables (via ::) and write to local variables.`,
                    ctx
                );
            }

            // Write directly to globals (bypasses local scopes)
            variables[varName] = this.deepCopy(value);
            this._noteSet(varName, variables);
            return value;
        }

        // Case 1: variable assignment
        if (lvalueCtx.constructor.name === 'VarLValueContext') {
            const varName = lvalueCtx.ID().getText();

            // Thread purity: no global writes
            if (this._isInThreadContext() && scopeStack.length === 0) {
                throw this.createError(
                    `Cannot assign to global variable '${varName}' inside multi block. ` +
                    `Functions in multi blocks can only read global variables (via ::) and write to local variables.`,
                    ctx
                );
            }

            const scope = scopeStack.length > 0 ? scopeStack[scopeStack.length - 1] : variables;
            scope[varName] = this.deepCopy(value);
            this._noteSet(varName, scope);
            return value;
        }

        // Case 2: property assignment
        if (lvalueCtx.constructor.name === 'PropLValueContext') {
            // Thread purity: a nested write whose lvalue chain is rooted at a global
            // (::g.x = ...) is a global write — same rule as workers and the monitor
            // watchdog (mirrors the reference's rootLvalue() guard).
            let root = lvalueCtx;
            while (root.constructor.name === 'PropLValueContext') root = root.lvalue();
            if (root.constructor.name === 'GlobalVarLValueContext' && this._isInThreadContext()) {
                const rootName = root.ID().getText();
                throw this.createError(
                    `Cannot assign to global variable '::${rootName}' inside multi block. ` +
                    `Functions in multi blocks can only read global variables (via ::) and write to local variables.`,
                    root
                );
            }
            const held = {};
            const targetObj = yield* this._evaluateLValueForAssignment(lvalueCtx.lvalue(), held);
            const key = yield* this.visit(lvalueCtx.access());

            if (typeof targetObj !== 'object' || targetObj === null) {
                throw this.createError(`Property '${this._objectKey(key)}' does not exist`, ctx);
            }
            if (targetObj === TEE_NULL) {
                // null is the empty object, and it cannot hold the member itself: the place that
                // held it gets an ordinary object with the member (spec v0.41.0).
                held.in[held.key] = { [this._objectKey(key)]: this.deepCopy(value) };
                return value;
            }
            if (Array.isArray(targetObj)) {
                this._checkIndex('Array', key, ctx);
                const idx = key - 1; // 1-based to 0-based
                if (idx < 0 || idx >= targetObj.length) {
                    throw this.createError('Array index out of bounds', ctx);
                }
                targetObj[idx] = this.deepCopy(value);
            } else {
                setMember(targetObj, this._objectKey(key), this.deepCopy(value));
            }
            return value;
        }

        throw this.createError('Unknown lvalue type', ctx);
    }

    // The container an lvalue names. `held`, when given, is told where that container is held —
    // `held.in[held.key]`: a scope and a name, an object and a key, or an array and a position.
    *_evaluateLValueForAssignment(lvalueCtx, held) {
        const scopeStack = this._getScopeStack();
        const variables = this._getVariables();
        const heldIn = (holder, key) => {
            if (held) { held.in = holder; held.key = key; }
            return holder[key];
        };
        // Properties are read-only: the first write into one copies it into a global, which then
        // takes precedence, as in the reference runtime (only the main thread gets here).
        const promoted = (name) => {
            variables[name] = this.deepCopy(this.properties[name]);
            return variables;
        };

        if (lvalueCtx.constructor.name === 'GlobalVarLValueContext') {
            const varName = lvalueCtx.ID().getText();
            if (varName in variables) return heldIn(variables, varName);
            if (varName in this.properties) return heldIn(promoted(varName), varName);
            throw new Error(`Runtime Error: Variable '${varName}' is not defined`);
        }

        if (lvalueCtx.constructor.name === 'VarLValueContext') {
            const varName = lvalueCtx.ID().getText();

            // Check scope stack
            for (let i = scopeStack.length - 1; i >= 0; i--) {
                if (varName in scopeStack[i]) return heldIn(scopeStack[i], varName);
            }

            // Inside a function: plain variables are local-only
            if (this._isInFunctionScope()) {
                throw new Error(`Runtime Error: Variable '${varName}' is not defined in local scope. Use ::${varName} to access the global variable.`);
            }

            if (varName in variables) return heldIn(variables, varName);
            if (varName in this.properties) return heldIn(promoted(varName), varName);
            throw new Error(`Runtime Error: Variable '${varName}' is not defined`);
        }

        if (lvalueCtx.constructor.name === 'PropLValueContext') {
            const targetObj = yield* this._evaluateLValueForAssignment(lvalueCtx.lvalue());
            const key = yield* this.visit(lvalueCtx.access());
            const member = this._readMember(targetObj, key, lvalueCtx);
            if (held) {                                  // the read found it, so the place is there
                held.in = targetObj;
                held.key = Array.isArray(targetObj) ? key - 1 : this._objectKey(key);
            }
            return member;
        }

        throw new Error('Runtime Error: Unknown lvalue type in assignment');
    }

    *visitVarLValue(ctx) {
        const varName = ctx.ID().getText();
        const scopeStack = this._getScopeStack();
        const variables = this._getVariables();

        for (let i = scopeStack.length - 1; i >= 0; i--) {
            if (varName in scopeStack[i]) return scopeStack[i][varName];
        }

        // Inside a function: plain variables are local-only
        if (this._isInFunctionScope()) {
            throw new Error(`Runtime Error: Variable '${varName}' is not defined in local scope. Use ::${varName} to access the global variable.`);
        }

        if (varName in variables) return variables[varName];
        if (varName in this.properties) return this.properties[varName];
        throw new Error(`Runtime Error: Variable '${varName}' is not defined`);
    }

    *visitGlobalVarLValue(ctx) {
        const varName = ctx.ID().getText();
        const variables = this._getVariables();

        if (varName in variables) return variables[varName];
        if (varName in this.properties) return this.properties[varName];
        throw new Error(`Runtime Error: Variable '${varName}' is not defined`);
    }

    *visitPropLValue(ctx) {
        const targetObj = yield* this.visit(ctx.lvalue());
        const key = yield* this.visit(ctx.access());
        return this._readMember(targetObj, key, ctx);
    }

    *visitIfStmt(ctx) {
        this._checkKeywordAllowed('if', ctx);
        return yield* this.visit(ctx.ifStatement());
    }

    *visitIfStatement(ctx) {
        const condition = yield* this._evalCondition(ctx.condition);

        if (condition) {
            if (ctx.thenBody) {
                return yield* this.visitBlock(ctx.thenBody);
            }
            return null;
        }
        // spec v0.9.0 (#3): elseif arms — first true condition wins; later conditions unevaluated
        for (let n = 0; n < ctx.elseifConds.length; n++) {
            if (yield* this._evalCondition(ctx.elseifConds[n])) {
                return yield* this.visitBlock(ctx.elseifBodies[n]);
            }
        }
        if (ctx.elseBody) {
            return yield* this.visitBlock(ctx.elseBody);
        }
        return null;
    }

    *visitIterStmt(ctx) {
        return yield* this.visit(ctx.iterationStmt());
    }

    *visitConditionLoop(ctx) {
        this._checkKeywordAllowed('loop', ctx);
        let result = null;
        const isInfinite = ctx.K_INFINITE() !== null;
        const maxIterations = isInfinite ? Infinity : this.maxIterations;
        let iterations = 0;

        try {
            let condition = yield* this._evalCondition(ctx.expression());

            while (condition) {
                if (++iterations > maxIterations) {
                    if (this.iterationLimitBehavior === 'warn') {
                        this.stderr(`Warning: Loop exceeded maximum iterations (${maxIterations}), stopping loop`);
                        break;
                    } else {
                        // spec v0.35.0: every loop suggests 'loop ... infinite do' (this one said
                        // 'loop condition infinite do')
                        throw this.createError(
                            `Loop exceeded maximum iterations (${maxIterations}). Use 'loop ... infinite do' if you need unlimited iterations.`,
                            ctx
                        );
                    }
                }

                this._stopPoint();   // an iteration starts
                if (this._debugging()) yield ctx.start.line;

                try {
                    result = yield* this.visitBlock(ctx.block());
                } catch (e) {
                    if (e instanceof BreakException) break;
                    else if (e instanceof ContinueException) { /* continue */ }
                    else throw e;
                }

                condition = yield* this._evalCondition(ctx.expression());
            }
        } catch (e) {
            if (!(e instanceof BreakException)) throw e;
        }

        return result;
    }

    *visitValueLoop(ctx) {
        this._checkKeywordAllowed('loop', ctx);
        const iterable = yield* this.visit(ctx.expression());
        const isInfinite = ctx.K_INFINITE() !== null;
        const maxIterations = isInfinite ? Infinity : this.maxIterations;
        let iterations = 0;
        let result = null;
        const valueVar = ctx.value.text;
        const variables = this._getVariables();
        const scopeStack = this._getScopeStack();

        // The loop goes over a deep copy taken when it starts (spec v0.48.0), so nothing its body does
        // to the collection reaches the elements still to come, a change inside one included. Each
        // element is taken out of the copy for the loop variable: what the body puts into it must not
        // be kept until the loop ends.
        if (Array.isArray(iterable)) {
            const own = this.deepCopy(iterable);
            try {
                for (let i = 0; i < own.length; i++) {
                    if (++iterations > maxIterations) {
                        if (this.iterationLimitBehavior === 'warn') {
                            this.stderr(`Warning: Loop exceeded maximum iterations (${maxIterations}), stopping loop`);
                            break;
                        } else {
                            throw this.createError(`Loop exceeded maximum iterations (${maxIterations}). Use 'loop ... infinite do' if you need unlimited iterations.`, ctx);
                        }
                    }

                    // Set loop variable
                    if (scopeStack.length > 0) {
                        scopeStack[scopeStack.length - 1][valueVar] = own[i];
                    } else {
                        variables[valueVar] = own[i];
                    }
                    own[i] = undefined;

                    this._stopPoint();   // an iteration starts
                    if (this._debugging()) yield ctx.start.line;

                    try {
                        result = yield* this.visitBlock(ctx.block());
                    } catch (e) {
                        if (e instanceof BreakException) break;
                        else if (e instanceof ContinueException) { /* continue */ }
                        else throw e;
                    }
                }
            } catch (e) {
                if (!(e instanceof BreakException)) throw e;
            }
        } else if (typeof iterable === 'object' && iterable !== null) {
            const own = Object.entries(this.deepCopy(iterable));
            try {
                for (let i = 0; i < own.length; i++) {
                    if (++iterations > maxIterations) {
                        if (this.iterationLimitBehavior === 'warn') {
                            this.stderr(`Warning: Loop exceeded maximum iterations (${maxIterations}), stopping loop`);
                            break;
                        } else {
                            throw this.createError(`Loop exceeded maximum iterations (${maxIterations}). Use 'loop ... infinite do' if you need unlimited iterations.`, ctx);
                        }
                    }

                    if (scopeStack.length > 0) {
                        scopeStack[scopeStack.length - 1][valueVar] = own[i][1];
                    } else {
                        variables[valueVar] = own[i][1];
                    }
                    own[i] = undefined;

                    this._stopPoint();   // an iteration starts
                    if (this._debugging()) yield ctx.start.line;

                    try {
                        result = yield* this.visitBlock(ctx.block());
                    } catch (e) {
                        if (e instanceof BreakException) break;
                        else if (e instanceof ContinueException) { /* continue */ }
                        else throw e;
                    }
                }
            } catch (e) {
                if (!(e instanceof BreakException)) throw e;
            }
        } else {
            throw new Error(`Runtime Error: Cannot iterate over ${this._valueTypeName(iterable)}`);
        }

        return result;
    }

    *visitKeyValueLoop(ctx) {
        this._checkKeywordAllowed('loop', ctx);
        const iterable = yield* this.visit(ctx.expression());
        const isInfinite = ctx.K_INFINITE() !== null;
        const maxIterations = isInfinite ? Infinity : this.maxIterations;
        let iterations = 0;
        let result = null;
        const keyVar = ctx.key.text;
        const valueVar = ctx.value.text;
        const variables = this._getVariables();
        const scopeStack = this._getScopeStack();

        // The loop goes over a deep copy taken when it starts (spec v0.48.0), so nothing its body does
        // to the collection reaches the elements still to come, a change inside one included. Each
        // element is taken out of the copy for the loop variable: what the body puts into it must not
        // be kept until the loop ends.
        if (Array.isArray(iterable)) {
            const own = this.deepCopy(iterable);
            try {
                for (let i = 0; i < own.length; i++) {
                    if (++iterations > maxIterations) {
                        if (this.iterationLimitBehavior === 'warn') {
                            this.stderr(`Warning: Loop exceeded maximum iterations (${maxIterations}), stopping loop`);
                            break;
                        } else {
                            throw this.createError(`Loop exceeded maximum iterations (${maxIterations}). Use 'loop ... infinite do' if you need unlimited iterations.`, ctx);
                        }
                    }

                    if (scopeStack.length > 0) {
                        scopeStack[scopeStack.length - 1][keyVar] = i + 1;
                        scopeStack[scopeStack.length - 1][valueVar] = own[i];
                    } else {
                        variables[keyVar] = i + 1;
                        variables[valueVar] = own[i];
                    }
                    own[i] = undefined;

                    this._stopPoint();   // an iteration starts
                    if (this._debugging()) yield ctx.start.line;

                    try {
                        result = yield* this.visitBlock(ctx.block());
                    } catch (e) {
                        if (e instanceof BreakException) break;
                        else if (e instanceof ContinueException) { /* continue */ }
                        else throw e;
                    }
                }
            } catch (e) {
                if (!(e instanceof BreakException)) throw e;
            }
        } else if (typeof iterable === 'object' && iterable !== null) {
            const own = Object.entries(this.deepCopy(iterable));
            try {
                for (let i = 0; i < own.length; i++) {
                    if (++iterations > maxIterations) {
                        if (this.iterationLimitBehavior === 'warn') {
                            this.stderr(`Warning: Loop exceeded maximum iterations (${maxIterations}), stopping loop`);
                            break;
                        } else {
                            throw this.createError(`Loop exceeded maximum iterations (${maxIterations}). Use 'loop ... infinite do' if you need unlimited iterations.`, ctx);
                        }
                    }

                    if (scopeStack.length > 0) {
                        scopeStack[scopeStack.length - 1][keyVar] = own[i][0];
                        scopeStack[scopeStack.length - 1][valueVar] = own[i][1];
                    } else {
                        variables[keyVar] = own[i][0];
                        variables[valueVar] = own[i][1];
                    }
                    own[i] = undefined;

                    this._stopPoint();   // an iteration starts
                    if (this._debugging()) yield ctx.start.line;

                    try {
                        result = yield* this.visitBlock(ctx.block());
                    } catch (e) {
                        if (e instanceof BreakException) break;
                        else if (e instanceof ContinueException) { /* continue */ }
                        else throw e;
                    }
                }
            } catch (e) {
                if (!(e instanceof BreakException)) throw e;
            }
        } else {
            throw new Error(`Runtime Error: Cannot iterate over ${this._valueTypeName(iterable)}`);
        }

        return result;
    }

    *visitFlowStmt(ctx) {
        return yield* this.visit(ctx.flowControl());
    }

    *visitBreakStmt(ctx) {
        throw new BreakException();
    }

    *visitContinueStmt(ctx) {
        throw new ContinueException();
    }

    *visitReturnStmt(ctx) {
        const value = !ctx.expression() ? {}
            : !ctx.otherwiseClause() ? yield* this.visit(ctx.expression())
            : yield* this._valueOrFallback(ctx.expression(), ctx.otherwiseClause(), LEAVE);
        throw new ReturnException(value);
    }

    *visitDebugStmt(ctx) {
        this._checkKeywordAllowed('debug', ctx);
        if (this._debugging()) yield { __debugBreak: true, line: ctx.start.line };
    }

    // --- Function Definition ---

    *visitFuncDefStmt(ctx) {
        this._checkKeywordAllowed('function', ctx);
        return yield* this.visit(ctx.functionDef());
    }

    *visitFunctionDef(ctx) {
        const module = this._getCurrentModule();
        const def = this._makeFunctionDef(ctx, module);
        (module ? module.functions : this.userDefinedFunctions)[ctx.funcName.text] = def;
        return null;
    }

    // --- SPAWN statements ---

    *visitSpawnExecStmt(ctx) {
        return yield* this.visit(ctx.spawnStmt());
    }

    _resolveAndValidateDynamicKey(keyValue, ctx, spawns) {
        const key = this.functions['TO_STRING'](keyValue);
        if (key.length === 0) {
            return null; // treat empty as unnamed (auto-keyed)
        }
        // Duplicate key check
        for (const existing of spawns) {
            if (existing.resultKey !== null && existing.resultKey === key) {
                throw this.createError(`Duplicate result key '${key}' in multi block`, ctx);
            }
        }
        return key;
    }

    _processStringEscapes(raw) {
        let result = '';
        for (let i = 0; i < raw.length; i++) {
            if (raw[i] === '\\' && i + 1 < raw.length) {
                const next = raw[i + 1];
                switch (next) {
                    case 'n': result += '\n'; break;
                    case 't': result += '\t'; break;
                    case 'r': result += '\r'; break;
                    case '\\': result += '\\'; break;
                    case '"': result += '"'; break;
                    default: result += '\\' + next; break;
                }
                i++;
            } else {
                result += raw[i];
            }
        }
        return result;
    }

    *visitSpawnKeyStmt(ctx) {
        this._checkKeywordAllowed('thread', ctx);
        // The innermost multi setup this thread is in. Taken now: evaluating the key and the
        // arguments may run a multi block of its own, or let other threads run.
        const setups = this._getSetupSpawns();
        const spawns = setups.length > 0 ? setups[setups.length - 1] : null;
        if (!spawns) {
            throw this.createError('thread can only be used inside multi blocks', ctx);
        }
        const funcCallCtx = ctx.functionCall();
        const funcName = funcCallCtx.funcName.text;
        const module = funcCallCtx.moduleAlias
            ? this._resolveModuleAlias(funcCallCtx.moduleAlias.text, funcCallCtx)
            : this._getCurrentModule();

        // Resolve key using access rule (same as property access)
        let keyName = null;
        const accessCtx = ctx.access();
        if (accessCtx) {
            const ctorName = accessCtx.constructor.name;
            if (ctorName === 'StaticAccessContext') {
                keyName = accessCtx.ID().getText();
            } else if (ctorName === 'StringKeyAccessContext') {
                const raw = accessCtx.STRING().getText();
                const key = this._processStringEscapes(raw.substring(1, raw.length - 1));
                keyName = key.length === 0 ? null : key; // empty string treated as unnamed
            } else if (ctorName === 'ArrayAccessContext') {
                // an integer literal: the integer range (spec v0.33.0), and "007" names key "7"
                keyName = String(this._intLiteral(accessCtx.INTEGER().getText(), accessCtx));
            } else if (ctorName === 'VarEvalAccessContext') {
                const varName = accessCtx.ID().getText();
                let keyValue = undefined;

                if (accessCtx.GLOBAL_PREFIX()) {
                    // $::var — resolve from globals/properties directly
                    const variables = this._getVariables();
                    if (varName in variables) {
                        keyValue = variables[varName];
                    } else if (varName in this.properties) {
                        keyValue = this.properties[varName];
                    } else {
                        throw this.createError(`Variable '${varName}' is not defined`, ctx);
                    }
                } else {
                    const scopeStack = this._getScopeStack();
                    const variables = this._getVariables();

                    for (let i = scopeStack.length - 1; i >= 0; i--) {
                        if (varName in scopeStack[i]) {
                            keyValue = scopeStack[i][varName];
                            break;
                        }
                    }
                    if (keyValue === undefined) {
                        if (this._isInFunctionScope()) {
                            throw this.createError(
                                `Variable '${varName}' is not defined in local scope. Use ::${varName} to access the global variable.`,
                                ctx
                            );
                        }
                        if (varName in variables) {
                            keyValue = variables[varName];
                        } else if (varName in this.properties) {
                            keyValue = this.properties[varName];
                        } else {
                            throw this.createError(`Variable '${varName}' is not defined`, ctx);
                        }
                    }
                }
                keyName = this._resolveAndValidateDynamicKey(keyValue, ctx, spawns);
            } else if (ctorName === 'EvalAccessContext') {
                const keyValue = yield* this.visit(accessCtx.expression());
                keyName = this._resolveAndValidateDynamicKey(keyValue, ctx, spawns);
            }
            // Duplicate key check
            for (const existing of spawns) {
                if (existing.resultKey !== null && existing.resultKey === keyName) {
                    throw this.createError(`Duplicate result key '${keyName}' in multi block`, ctx);
                }
            }
        }

        // Evaluate and copy the arguments now (during setup phase): the setup may change a value it
        // gave to a thread before it gives it to the next one
        const args = [];
        if (funcCallCtx.expression()) {
            for (const exprCtx of funcCallCtx.expression()) {
                args.push(this.deepCopy(yield* this.visit(exprCtx)));
            }
        }

        // `caller` is where the statement stands, `module` where its function is
        spawns.push({ funcName, module, caller: this._getCurrentModule(), args, resultKey: keyName, ctx: funcCallCtx });
        return null;
    }

    *visitExprStmt(ctx) {
        if (!ctx.otherwiseClause()) return yield* this.visit(ctx.expression());
        const value = yield* this._valueOrFallback(ctx.expression(), ctx.otherwiseClause(), NONE);
        return value === SET_BY_BLOCK ? null : value;
    }

    *visitStopHandlerStmt(ctx) {
        return null;   // runs only when STOP_THREAD ends the thread (spec v0.39.0)
    }

    *visitErrorHandlerStmt(ctx) {
        return null;   // the handler runs only after an error (spec v0.37.0)
    }

    // ---- otherwise (spec v0.37.0) ----

    // What the statement an `otherwise` ends asks of its block (rule 5).
    _targetOf(lvalueCtx) {
        const kind = lvalueCtx.constructor.name;
        if (kind === 'VarLValueContext') return { variable: lvalueCtx.ID().getText(), global: false, leave: false };
        if (kind === 'GlobalVarLValueContext') return { variable: lvalueCtx.ID().getText(), global: true, leave: false };
        return LEAVE;   // a member or element target
    }

    *_valueOrFallback(left, otherwiseCtx, target) {
        const value = yield* this.visit(left);
        return yield* this._otherwise(value, left, otherwiseCtx, target);
    }

    // Rule 1: the value on the left must be a genuine Result. An ok one gives its value; a failed
    // or running one gives the fallback, which runs only then (rule 3).
    *_otherwise(value, left, otherwiseCtx, target) {
        if (!isGenuineResult(value)) throw this.createError(this._needsResult(left, value), left);
        if (value.ok === true) return value.value;
        const fallback = otherwiseCtx.fallback();
        if (fallback instanceof ProperTeeParser.FallbackContinueContext) throw new ContinueException();
        if (fallback instanceof ProperTeeParser.FallbackBreakContext) throw new BreakException();
        if (fallback instanceof ProperTeeParser.FallbackReturnContext) {
            const returned = !fallback.expression() ? {}
                : !fallback.otherwiseClause() ? yield* this.visit(fallback.expression())
                : yield* this._valueOrFallback(fallback.expression(), fallback.otherwiseClause(), LEAVE);
            throw new ReturnException(returned);
        }
        if (fallback instanceof ProperTeeParser.FallbackValueContext) {
            if (fallback.otherwiseClause()) {
                return yield* this._valueOrFallback(fallback.expression(), fallback.otherwiseClause(), target);
            }
            // Rule 4: a Result as the fallback gives its value, or stops as UNWRAP would; one level
            const v = yield* this.visit(fallback.expression());
            if (!isGenuineResult(v)) return v;
            if (v.ok === true) return v.value;
            throw this.createError(this.functions['TO_STRING'](v.value), fallback.expression());
        }
        return yield* this._fallbackBlock(value, fallback, target);
    }

    // Rule 5: the block runs with the failure named, and must end as its statement needs — leave,
    // or set the statement's variable; after an expression statement it may simply end.
    *_fallbackBlock(failed, block, target) {
        if (block.name) {
            const failure = { message: this.functions['TO_STRING'](failed.value), value: failed.value };
            this._bindName(block.name.text, failure);   // the loop-variable rule
        }
        const trackers = this._setTrackers();
        const scopeStack = this._getScopeStack();
        // where the variable lives — the globals, or the function's scope — and the calls running
        // now: the block sets it itself, a multi setup in it included, not in a function it calls
        const tracker = target.variable == null ? null : {
            name: target.variable,
            scope: target.global || scopeStack.length === 0 ? this._getVariables() : scopeStack[scopeStack.length - 1],
            calls: this._trackerOwner()._calls || 0,
            set: false
        };
        if (tracker) trackers.push(tracker);
        try {
            yield* this.visitBlock(block.block());
        } finally {
            if (tracker) trackers.pop();
        }
        const end = block.K_END().symbol;
        if (tracker) {
            if (tracker.set) return SET_BY_BLOCK;
            throw this._errorAt(`The 'otherwise' block must set '${target.variable}' or leave with continue, break, return or FAIL`,
                end, this._getCurrentModule()?.sourceId || this.sourceId);
        }
        if (target.leave) {
            throw this._errorAt("The 'otherwise' block must leave with continue, break, return or FAIL",
                end, this._getCurrentModule()?.sourceId || this.sourceId);
        }
        return null;
    }

    // The thread whose open `otherwise` blocks and running calls these are.
    _trackerOwner() {
        return this.activeThread || this;
    }

    _setTrackers() {
        const owner = this._trackerOwner();
        if (!owner._setTrackers) owner._setTrackers = [];
        return owner._setTrackers;
    }

    // Mark the open blocks this assignment sets: the same variable, assigned by the block, not a call.
    _noteSet(name, scope) {
        const trackers = this._setTrackers();
        if (trackers.length === 0) return;
        const calls = this._trackerOwner()._calls || 0;
        for (const t of trackers) {
            if (t.calls === calls && t.scope === scope && t.name === name) t.set = true;
        }
    }

    // 'otherwise' needs a Result, but TO_NUMBER() gave a number — named after what was on its left.
    _needsResult(left, value) {
        const type = this._valueTypeName(value);
        const what = (/^[ao]/.test(type) ? 'an ' : 'a ') + type;
        let source = `the value on its left is ${what}`;
        if (left instanceof ProperTeeParser.AtomExprContext) {
            const atom = left.atom();
            if (atom instanceof ProperTeeParser.FuncAtomContext) source = `${atom.functionCall().funcName.text}() gave ${what}`;
            else if (atom instanceof ProperTeeParser.VarReferenceContext) source = `${atom.ID().getText()} is ${what}`;
            else if (atom instanceof ProperTeeParser.GlobalVarReferenceContext) source = `::${atom.ID().getText()} is ${what}`;
        }
        return `'otherwise' needs a Result, but ${source}`;
    }

    // --- Expressions (use yield* delegation, no scheduler yields) ---

    *visitAtomExpr(ctx) {
        return yield* this.visit(ctx.atom());
    }

    *visitVarReference(ctx) {
        const name = ctx.ID().getText();
        const scopeStack = this._getScopeStack();
        const variables = this._getVariables();
        const multiResultVars = this._getMultiResultVars();

        // Check multi result vars (blocked inside MULTI context)
        if (this._isInMultiContext() && multiResultVars.has(name)) {
            throw this.createError(
                `Cannot use result variable '${name}' inside MULTI block. Result variables are only available after 'end'.`,
                ctx
            );
        }

        // 1. Local scopes
        for (let i = scopeStack.length - 1; i >= 0; i--) {
            if (name in scopeStack[i]) return scopeStack[i][name];
        }

        // 2. MULTI result vars
        if (multiResultVars.has(name)) {
            return multiResultVars.get(name);
        }

        // Inside a function: plain variables are local-only, no fallthrough to globals
        if (this._isInFunctionScope()) {
            throw this.createError(
                `Variable '${name}' is not defined in local scope. Use ::${name} to access the global variable.`,
                ctx
            );
        }

        // 3. Variables (global or snapshot) — top-level only
        if (name in variables) return variables[name];

        // 4. Built-in properties — top-level only
        if (name in this.properties) return this.properties[name];

        throw this.createError(`Variable '${name}' is not defined`, ctx);
    }

    *visitGlobalVarReference(ctx) {
        const name = ctx.ID().getText();
        const variables = this._getVariables();

        // Global variables
        if (name in variables) return variables[name];

        // Built-in properties
        if (name in this.properties) return this.properties[name];

        throw this.createError(`Variable '${name}' is not defined`, ctx);
    }

    *visitIntegerAtom(ctx) {
        return this._intLiteral(ctx.getText(), ctx);
    }

    // Spec v0.13.0, v0.33.0: integer literals must fit the integer range (tokens are unsigned
    // digits). A token past 2^53 parses to a number at least 2^53, so the test is exact.
    _intLiteral(token, ctx) {
        const value = parseInt(token, 10);
        if (value > MAX_INTEGER) {
            throw this.createError(literalOutOfRange(token), ctx);
        }
        return value;
    }

    // Spec v0.13.0, v0.33.0: a value is "an integer" when it is whole AND in the integer range —
    // JS has one number type, so integral values outside it (which can only enter as data, e.g.
    // JSON_PARSE) count as decimals, exactly like the Java runtime's Double promotion.
    _isIntValue(v) {
        return Number.isSafeInteger(v);
    }

    /**
     * Integer-integer +,-,* stay integers and must fit the integer range (spec v0.13.0, v0.33.0).
     * A true result inside the range is exact here; one outside rounds to at least 2^53 in size,
     * so it is never a safe integer.
     */
    // A decimal result too large to represent is an error (spec v0.36.0), as an integer one outside
    // the range is.
    _finite(d, ctx) {
        if (!Number.isFinite(d)) throw this.createError(NUMBER_OVERFLOW, ctx);
        return d;
    }

    _intArith(l, r, op, ctx) {
        const result = op === '+' ? l + r : op === '-' ? l - r : l * r;
        if (!Number.isSafeInteger(result)) {
            throw this.createError(INTEGER_OVERFLOW, ctx);
        }
        return result;
    }

    *visitDecimalAtom(ctx) {
        return parseFloat(ctx.getText());
    }

    *visitStringAtom(ctx) {
        const str = ctx.getText();
        return this._processStringEscapes(str.substring(1, str.length - 1));
    }

    *visitBooleanAtom(ctx) {
        return ctx.getText() === 'true';
    }

    *visitNullAtom(ctx) {
        return TEE_NULL;   // the empty object, written null (spec v0.41.0)
    }

    *visitParenAtom(ctx) {
        return yield* this.visit(ctx.expression());
    }

    *visitObjectAtom(ctx) {
        return yield* this.visit(ctx.objectLiteral());
    }

    *visitObjectLiteral(ctx) {
        const obj = {};
        if (!ctx.objectEntry()) return obj;

        for (const entryCtx of ctx.objectEntry()) {
            const key = this.resolveObjectKey(entryCtx.objectKey());
            const value = yield* this.visit(entryCtx.expression());
            setMember(obj, key, value);
        }
        return obj;
    }

    // Non-generator helper
    resolveObjectKey(ctx) {
        if (ctx.STRING()) {
            const str = ctx.STRING().getText();
            return this._processStringEscapes(str.substring(1, str.length - 1));
        }
        // an integer literal: the integer range (spec v0.33.0), and "007" names key "7"
        if (ctx.INTEGER()) return String(this._intLiteral(ctx.INTEGER().getText(), ctx));
        return null;
    }

    *visitArrayAtom(ctx) {
        return yield* this.visit(ctx.arrayLiteral());
    }

    *visitListArray(ctx) {
        const arr = [];
        if (!ctx.expression()) return arr;

        for (const exprCtx of ctx.expression()) {
            arr.push(yield* this.visit(exprCtx));
        }
        return arr;
    }

    *visitRangeArray(ctx) {
        const startVal = yield* this.visit(ctx.rangeStart);
        const endVal = yield* this.visit(ctx.rangeEnd);

        if (typeof startVal !== 'number' || typeof endVal !== 'number') {
            throw this.createError('Range bounds must be numbers', ctx);
        }

        let stepVal = 1;
        if (ctx.rangeStep) {
            stepVal = yield* this.visit(ctx.rangeStep);
            if (typeof stepVal !== 'number') {
                throw this.createError('Range step must be a number', ctx);
            }
            if (stepVal <= 0) {
                throw this.createError('Range step must be positive', ctx);
            }
        }

        const { scale, start, end, step } = this.scaleRangeNumbers(startVal, endVal, stepVal);
        const increment = start > end ? -step : step;
        const arr = [];

        if (increment > 0n) {
            for (let value = start; value <= end; value += increment) {
                arr.push(this.unscaleRangeNumber(value, scale));
            }
        } else {
            for (let value = start; value >= end; value += increment) {
                arr.push(this.unscaleRangeNumber(value, scale));
            }
        }
        return arr;
    }

    scaleRangeNumbers(startVal, endVal, stepVal) {
        const startText = this.toPlainNumberString(startVal);
        const endText = this.toPlainNumberString(endVal);
        const stepText = this.toPlainNumberString(stepVal);
        const scale = Math.max(
            this.getRangeScale(startText),
            this.getRangeScale(endText),
            this.getRangeScale(stepText)
        );

        return {
            scale,
            start: this.scaleRangeNumber(startText, scale),
            end: this.scaleRangeNumber(endText, scale),
            step: this.scaleRangeNumber(stepText, scale)
        };
    }

    toPlainNumberString(value) {
        const text = String(value);
        if (!/[eE]/.test(text)) return text;

        const negative = text.startsWith('-');
        const unsigned = negative ? text.slice(1) : text;
        const [mantissa, exponentText] = unsigned.split(/[eE]/);
        const exponent = Number(exponentText);
        const [wholePart, fractionPart = ''] = mantissa.split('.');
        const digits = wholePart + fractionPart;
        const decimalIndex = wholePart.length + exponent;
        let plain;

        if (decimalIndex <= 0) {
            plain = '0.' + '0'.repeat(-decimalIndex) + digits;
        } else if (decimalIndex >= digits.length) {
            plain = digits + '0'.repeat(decimalIndex - digits.length);
        } else {
            plain = digits.slice(0, decimalIndex) + '.' + digits.slice(decimalIndex);
        }

        if (plain.startsWith('.')) {
            plain = '0' + plain;
        }

        return negative && plain !== '0' ? '-' + plain : plain;
    }

    getRangeScale(valueText) {
        const parts = valueText.split('.');
        return parts.length === 2 ? parts[1].length : 0;
    }

    scaleRangeNumber(valueText, scale) {
        const negative = valueText.startsWith('-');
        const unsigned = negative ? valueText.slice(1) : valueText;
        const [wholePart, fractionPart = ''] = unsigned.split('.');
        const digits = (wholePart || '0') + fractionPart.padEnd(scale, '0');
        const scaled = BigInt(digits);
        return negative ? -scaled : scaled;
    }

    unscaleRangeNumber(value, scale) {
        if (scale === 0) return Number(value);

        const negative = value < 0n;
        let digits = (negative ? -value : value).toString();
        if (digits.length <= scale) {
            digits = '0'.repeat(scale - digits.length + 1) + digits;
        }

        const wholePart = digits.slice(0, digits.length - scale);
        const fractionPart = digits.slice(digits.length - scale).replace(/0+$/, '');
        const text = fractionPart.length === 0 ? wholePart : wholePart + '.' + fractionPart;
        return Number(negative ? '-' + text : text);
    }

    // Member access
    *visitMemberAccessExpr(ctx) {
        const targetObj = yield* this.visit(ctx.expression(0));
        const key = yield* this.visit(ctx.access());
        return this._readMember(targetObj, key, ctx);
    }

    // obj.key, for an expression and for each link of an assignment chain, as the reference reads
    // both. An object has only its own keys; a number or boolean has no properties at all.
    _readMember(targetObj, key, ctx) {
        if (targetObj === null) {
            throw this.createError(`Cannot access property '${key}' of null`, ctx);
        }

        // Array access: convert 1-based to 0-based
        if (Array.isArray(targetObj)) {
            this._checkIndex('Array', key, ctx);
            const idx = key - 1;
            if (idx < 0 || idx >= targetObj.length) {
                throw this.createError('Array index out of bounds', ctx);
            }
            return targetObj[idx];
        }

        // String character access: convert 1-based to 0-based
        if (typeof targetObj === 'string') {
            this._checkIndex('String', key, ctx);
            const idx = key - 1;
            if (idx < 0 || idx >= targetObj.length) {
                throw this.createError('String index out of bounds', ctx);
            }
            return targetObj[idx];
        }

        // Object access: the key is its display text, so integer keys become string keys (no
        // positional access)
        const name = this._objectKey(key);
        if (typeof targetObj !== 'object' || !hasOwnKey(targetObj, name)) {
            throw this.createError(`Property '${name}' does not exist`, ctx);
        }

        return targetObj[name];
    }

    // An object's key is the key's text as PRINT writes it — `obj.$k` with k true is "true", with
    // k [1, 2] is "[ 1, 2 ]", with k null is "null" — as on the Java runtime (objectKey). JS would
    // make "1,2" and "[object Object]" of the last two.
    _objectKey(key) {
        return typeof key === 'string' ? key : this._display(key);
    }

    // An array or string index (spec v0.34.0) is an integer: a fraction is an error, where
    // targetObj[0.5] would read undefined and an assignment would add a hidden property.
    _checkIndex(what, key, ctx) {
        if (typeof key !== 'number') throw this.createError(`${what} index must be a number`, ctx);
        if (!Number.isInteger(key)) throw this.createError(`${what} index must be an integer`, ctx);
    }

    // Access visitors
    *visitStaticAccess(ctx) {
        return ctx.ID().getText();
    }

    *visitVarEvalAccess(ctx) {
        const varName = ctx.ID().getText();

        // $::var — resolve from globals/properties directly (same as ::var)
        if (ctx.GLOBAL_PREFIX()) {
            const variables = this._getVariables();
            if (varName in variables) return variables[varName];
            if (varName in this.properties) return this.properties[varName];
            throw this.createError(`Variable '${varName}' is not defined`, ctx);
        }

        const scopeStack = this._getScopeStack();
        const variables = this._getVariables();

        // Check scope stack first
        for (let i = scopeStack.length - 1; i >= 0; i--) {
            if (varName in scopeStack[i]) return scopeStack[i][varName];
        }

        // Inside a function: $key only checks local scope. A variable that is not defined is an
        // error, as where an expression reads it (it used to be the key "undefined").
        if (this._isInFunctionScope()) {
            throw this.createError(
                `Variable '${varName}' is not defined in local scope. Use ::${varName} to access the global variable.`,
                ctx
            );
        }

        if (varName in variables) return variables[varName];
        if (varName in this.properties) return this.properties[varName];
        throw this.createError(`Variable '${varName}' is not defined`, ctx);
    }

    *visitArrayAccess(ctx) {
        return this._intLiteral(ctx.INTEGER().getText(), ctx); // 1-based; member access converts for arrays
    }

    *visitStringKeyAccess(ctx) {
        const str = ctx.STRING().getText();
        return this._processStringEscapes(str.substring(1, str.length - 1));
    }

    *visitEvalAccess(ctx) {
        return yield* this.visit(ctx.expression());
    }

    // Operators
    *visitUnaryMinusExpr(ctx) {
        const value = yield* this.visit(ctx.expression());
        if (typeof value !== 'number') {
            throw this.createError(`Unary minus requires a numeric operand. Got ${this._valueTypeName(value)}`, ctx);
        }
        return -value;   // the integer range is symmetric (spec v0.33.0)
    }

    *visitNotExpr(ctx) {
        const value = yield* this.visit(ctx.expression());
        if (typeof value !== 'boolean') {
            throw this.createError(`Logical NOT requires a boolean operand. Got ${this._valueTypeName(value)}`, ctx);
        }
        return !value;
    }

    *visitMultiplicativeExpr(ctx) {
        const left = yield* this.visit(ctx.expression(0));
        const right = yield* this.visit(ctx.expression(1));
        const op = ctx.children[1].getText();

        if (typeof left !== 'number' || typeof right !== 'number') {
            throw this.createError(`Arithmetic operator '${op}' requires numeric operands`, ctx);
        }

        if (op === '*') {
            if (this._isIntValue(left) && this._isIntValue(right)) {
                return this._intArith(left, right, '*', ctx);   // 32-bit envelope (spec v0.13.0)
            }
            return this._finite(left * right, ctx);
        }
        if (op === '/' || op === '%') {
            if (right === 0) throw this.createError('Division by zero', ctx);
            return this._finite(op === '/' ? left / right : left % right, ctx);
        }
    }

    *visitAdditiveExpr(ctx) {
        const left = yield* this.visit(ctx.expression(0));
        const right = yield* this.visit(ctx.expression(1));
        const op = ctx.children[1].getText();

        if (op === '+') {
            if (typeof left === 'number' && typeof right === 'number') {
                if (this._isIntValue(left) && this._isIntValue(right)) {
                    return this._intArith(left, right, '+', ctx);   // 32-bit envelope (spec v0.13.0)
                }
                return this._finite(left + right, ctx);
            }
            if (typeof left === 'string' || typeof right === 'string') {
                return this.functions['TO_STRING'](left) + this.functions['TO_STRING'](right);
            }
            throw this.createError(`Addition requires numeric or string operands. Got ${this._valueTypeName(left)} + ${this._valueTypeName(right)}`, ctx);
        }
        if (op === '-') {
            if (typeof left !== 'number' || typeof right !== 'number') {
                throw this.createError(`Arithmetic operator '-' requires numeric operands`, ctx);
            }
            if (this._isIntValue(left) && this._isIntValue(right)) {
                return this._intArith(left, right, '-', ctx);   // 32-bit envelope (spec v0.13.0)
            }
            return this._finite(left - right, ctx);
        }
    }

    *visitComparisonExpr(ctx) {
        const left = yield* this.visit(ctx.expression(0));
        const right = yield* this.visit(ctx.expression(1));
        const op = ctx.op.getText();

        if (op === '>' || op === '<' || op === '>=' || op === '<=') {
            if (typeof left !== 'number' || typeof right !== 'number') {
                throw this.createError(`Relational operator '${op}' requires number operands. Got ${this._valueTypeName(left)} and ${this._valueTypeName(right)}`, ctx);
            }
        }

        switch (op) {
            case '>': return left > right;
            case '<': return left < right;
            case '==': return this._deepEqual(left, right);
            case '>=': return left >= right;
            case '<=': return left <= right;
            case '!=': return !this._deepEqual(left, right);
            default: return false;
        }
    }

    // Spec v0.7.0 (#2): and/or SHORT-CIRCUIT left to right — the right operand is not evaluated
    // (side effects included) when the left side decides; operands are type-checked only when evaluated.
    *visitAndExpr(ctx) {
        const left = yield* this.visit(ctx.expression(0));
        if (typeof left !== 'boolean') {
            throw this.createError(`Logical AND requires boolean operands. Got ${this._valueTypeName(left)}`, ctx);
        }
        if (!left) return false;
        const right = yield* this.visit(ctx.expression(1));
        if (typeof right !== 'boolean') {
            throw this.createError(`Logical AND requires boolean operands. Got ${this._valueTypeName(right)}`, ctx);
        }
        return right;
    }

    *visitOrExpr(ctx) {
        const left = yield* this.visit(ctx.expression(0));
        if (typeof left !== 'boolean') {
            throw this.createError(`Logical OR requires boolean operands. Got ${this._valueTypeName(left)}`, ctx);
        }
        if (left) return true;
        const right = yield* this.visit(ctx.expression(1));
        if (typeof right !== 'boolean') {
            throw this.createError(`Logical OR requires boolean operands. Got ${this._valueTypeName(right)}`, ctx);
        }
        return right;
    }

    // --- Function Call ---

    *visitFuncAtom(ctx) {
        return yield* this.visit(ctx.functionCall());
    }

    *visitFunctionCall(ctx) {
        const funcName = ctx.funcName.text;

        if (this.ignoredFunctions.has(funcName))
            throw this.createError(`'${funcName}' is not available in this environment`, ctx);

        // Evaluate arguments (expressions are atomic via yield*)
        const args = [];
        if (ctx.expression()) {
            for (const exprCtx of ctx.expression()) {
                args.push(yield* this.visit(exprCtx));
            }
        }

        if (ctx.moduleAlias) {
            const module = this._resolveModuleAlias(ctx.moduleAlias.text, ctx);
            const funcDef = module.functions[funcName];
            if (!funcDef) {
                throw this.createError(`Unknown function '${ctx.moduleAlias.text}::${funcName}'`, ctx);
            }
            // _callUserFunction performs the return copy when crossing into the module context.
            return yield* this._callUserFunction(funcName, args, ctx, module);
        }

        // User-defined function (spec v0.11.0: name resolution is host-blocked ->
        // script-defined functions -> built-ins/externals, so a script function
        // shadows any same-named built-in or external)
        const functionMap = this._functionMap();
        if (functionMap[funcName]) {
            return yield* this._callUserFunction(funcName, args, ctx, this._getCurrentModule());
        }
        return yield* this._builtinCall(funcName, args, ctx);
    }

    // A built-in or host function, with its arguments evaluated — called, or a thread's own function.
    // Its error carries the position of the call (spec v0.37.0), and so does a host function's
    // exception, so the script's `onerror` sees it.
    *_builtinCall(funcName, args, ctx) {
        // FAIL/UNWRAP (spec v0.10.0) are dispatched here — not via the builtin table —
        // so their errors carry the call site's line:col (interpreter-level builtins,
        // like the reference runtime's PRINT/SLEEP dispatch).
        if (funcName === 'FAIL') {
            if (args.length !== 1) throw this.createError('FAIL() requires a message argument', ctx);
            throw this.createError(this.functions['TO_STRING'](args[0]), ctx);
        }
        if (funcName === 'UNWRAP') {
            if (args.length < 1 || args.length > 2) throw this.createError('UNWRAP() requires (result, [message])', ctx);
            const res = args[0];
            if (!isGenuineResult(res)) throw this.createError('UNWRAP() requires a Result', ctx);
            if (res.ok === true) return res.value;
            const valueText = this.functions['TO_STRING'](res.value);
            throw this.createError(
                args.length > 1 ? this.functions['TO_STRING'](args[1]) + ': ' + valueText : valueText, ctx);
        }

        if (funcName === 'STOP_THREAD' || funcName === 'KILL_THREAD') return this._stopThreadCall(funcName, args, ctx);
        if (funcName === 'PROGRESS') return this._progressCall(args, ctx);

        // SLEEP's argument errors carry the call site's line:col too, as in the reference runtime
        // (spec v0.36.0); the builtin table entry still makes the scheduler command.
        if (funcName === 'SLEEP') {
            if (typeof args[0] !== 'number') throw this.createError('SLEEP() requires a number argument', ctx);
            if (args[0] < 0) throw this.createError('SLEEP() duration cannot be negative', ctx);
        }

        // A thread that stopped itself earlier in the statement does not wait, nor is the host asked
        if (funcName === 'SLEEP' || this._hostFunctions.has(funcName)) this._stopPoint();

        if (hasOwnKey(this.functions, funcName)) {
            const func = this.functions[funcName];
            const own = this._ownFunctions.has(func);
            let result;
            try {
                result = own ? func(...args) : func(...args.map(toHost));
                if (!own && !(result instanceof AsyncCall)) result = returnedByHost(result);
            } catch (e) {
                throw this._atCall(e, ctx);
            }

            // An asynchronous host function: the thread waits here, in the middle of its statement,
            // and goes on with the result. Nothing the statement did before the call runs again.
            if (result instanceof AsyncCall) {
                yield { __schedulerCommand: true, type: 'AWAIT_ASYNC', call: result };
                return result.result;
            }

            // SLEEP returns a scheduler command (a script's object may have a member of that name)
            if (funcName === 'SLEEP') {
                yield result; // Yield the command to the scheduler
                return {};
            }

            // The call of a host function ends the thread's turn, also when the answer is there at
            // once, as in the reference runtime: a loop that asks the host again and again lets the
            // other threads and the monitor run.
            if (this._hostFunctions.has(funcName)) yield;

            return result;
        }

        throw this.createError(`Unknown function '${funcName}'`, ctx);
    }

    // The worker whose function is a built-in or a host function. It makes the call as a statement
    // would, waiting for an asynchronous one, so what fails in it — an unknown name too — is the
    // worker's error, as in the reference runtime.
    *_builtinThread(spawn) {
        const result = yield* this._builtinCall(spawn.funcName, spawn.args, spawn.ctx);
        // The function's end is a stop point: `thread a: STOP_THREAD("a", "self")` ends stopped.
        this._stopPoint();
        return result;
    }

    // STOP_THREAD / KILL_THREAD (spec v0.39.0, v0.40.0): end threads of the block the caller belongs
    // to — a worker's or a monitor's. Every key is checked before any thread is touched.
    _stopThreadCall(funcName, args, ctx) {
        const block = this._scheduler ? this._scheduler.blockOf(this.activeThread) : null;
        if (!block) throw this.createError(`${funcName}() can only be used in a multi worker or monitor`, ctx);
        if (args.length === 0) throw this.createError(`${funcName}() requires a thread key or an array of keys`, ctx);
        if (args.length > 2) throw this.createError(`${funcName}() takes at most 2 arguments`, ctx);
        // spec v0.40.0: one key, or an array of keys, stopped in one call — all at the same moment
        const keys = Array.isArray(args[0]) ? args[0] : [args[0]];
        if (keys.length === 0) throw this.createError(`${funcName}() requires at least one thread key`, ctx);
        const targets = [];
        for (const a of keys) {
            let key;
            if (typeof a === 'string') key = a;
            else if (this._isIntValue(a)) key = this.functions['TO_STRING'](a);   // as `thread 42:` makes "42"
            else throw this.createError(`${funcName}() keys must be strings or integers`, ctx);
            const target = block.get(key);
            if (!target) throw this.createError(`${funcName}() no thread '${key}' in this multi block`, ctx);
            targets.push(target);
        }
        // The stop's message: the reason given (coerced like FAIL's), else who asked. A reason
        // also reaches the threads of the blocks the named threads wait at.
        const reason = args.length > 1 ? this.functions['TO_STRING'](args[1]) : null;
        const message = reason !== null ? reason
            : this.activeThread?.inMonitorContext ? 'Stopped by the monitor'
            : `Stopped by thread '${this.activeThread._resultKeyName}'`;
        for (const target of targets) this._scheduler.stopThread(target, funcName === 'KILL_THREAD', message, reason);
        return {};
    }

    // PROGRESS(value) (spec v0.45.0): how far the calling thread has come. The value is kept, as a
    // copy, in place of the one before; a worker's is read by its block's monitor in the thread
    // information. In a monitor body it is the progress of the thread that runs the block.
    _progressCall(args, ctx) {
        if (args.length !== 1) throw this.createError('PROGRESS() requires a value argument', ctx);
        let thread = this.activeThread;
        if (thread?.inMonitorContext) {
            thread = this._scheduler ? this._scheduler.threads.get(thread._monitorParentId) : null;
        }
        if (thread) thread.progress = this.deepCopy(args[0]);
        return {};
    }

    _resolveModuleAlias(alias, ctx) {
        // A source sees its own aliases only: a module the module's, the entry its own.
        const current = this._getCurrentModule();
        const module = (current ? current.aliases : this.moduleAliases)[alias];
        if (!module) throw this.createError(`Unknown module alias '${alias}'`, ctx);
        return module;
    }

    // Generator-based user function call
    *_callUserFunction(funcName, args, callCtx, module = this._getCurrentModule()) {
        const funcDef = (module ? module.functions : this.userDefinedFunctions)[funcName];
        const params = funcDef.params;
        const body = funcDef.body;

        // Validate at the caller before switching source/module context; an arity error belongs
        // to the call site, not to the callee source.
        if (args.length > params.length) {
            throw this.createError(
                `Function '${funcName}' expects ${params.length} argument(s), but ${args.length} were provided`,
                callCtx
            );
        }
        const previousModule = this._getCurrentModule();
        const crossingModuleBoundary = previousModule !== module;
        let previousScopeStack = null;
        if (crossingModuleBoundary) {
            if (this.activeThread) {
                previousScopeStack = this.activeThread.scopeStack;
                this.activeThread.scopeStack = [];
                this.activeThread.currentModule = module;
            } else {
                previousScopeStack = this.scopeStack;
                this.scopeStack = [];
                this.currentModule = module;
            }
        }
        const scopeStack = this._getScopeStack();

        // Create local scope with parameters
        const localScope = newScope();
        for (let i = 0; i < params.length; i++) {
            localScope[params[i]] = i < args.length ? this.deepCopy(args[i]) : {};
        }

        // Push scope
        scopeStack.push(localScope);
        const owner = this._trackerOwner();   // a call an `otherwise` block makes does not set its variable
        owner._calls = (owner._calls || 0) + 1;

        const previousFunctionContext = this.currentFunctionContext;
        this.currentFunctionContext = funcDef;

        try {
            if (body.statement()) {
                const stmts = body.statement();
                let si = 0;
                while (si < stmts.length) {
                    try {
                        if (this._yieldsLine(stmts[si])) yield stmts[si].start.line;
                        yield* this.visit(stmts[si]);
                        yield;
                        si++;
                    } catch (inner) {
                        throw this._positioned(inner, stmts[si]);
                    }
                }
            }

            // No explicit return: result is empty object {}
            return {};

        } catch (e) {
            if (e instanceof ReturnException) {
                return crossingModuleBoundary ? this.deepCopy(e.value) : e.value;
            }
            throw e;
        } finally {
            scopeStack.pop();
            owner._calls--;
            if (crossingModuleBoundary) {
                if (this.activeThread) {
                    this.activeThread.scopeStack = previousScopeStack;
                    this.activeThread.currentModule = previousModule;
                } else {
                    this.scopeStack = previousScopeStack;
                    this.currentModule = previousModule;
                }
            }
            this.currentFunctionContext = previousFunctionContext;
        }
    }

    // --- MULTI / Parallel ---

    *visitParallelExecStmt(ctx) {
        return yield* this.visitParallelStmt(ctx.parallelStmt());
    }

    *visitParallelStmt(ctx) {
        this._checkKeywordAllowed('multi', ctx);
        const variables = this._getVariables();
        const scopeStack = this._getScopeStack();
        const enclosingModule = this._getCurrentModule();

        // Extract optional result collection variable name: multi result do
        const resultVarName = ctx.resultVar ? ctx.resultVar.text : null;

        // spec v0.19.0: optional concurrency cap — evaluated once at multi entry, in textual
        // order (before the global snapshot and the setup phase). Must be a positive integer;
        // there is no "0 = unlimited". (Nominal identity is value-based here, like the rest of
        // this runtime — the `limit 2.0` corner tracks fixture 114's pending status.)
        let limit = Infinity;
        if (ctx.limitExpr) {
            const v = yield* this.visit(ctx.limitExpr);
            if (!this._isIntValue(v) || v <= 0) {
                throw this.createError('multi limit must be a positive integer', ctx.limitExpr);
            }
            limit = v;
        }

        // The monitor interval is checked here too, before the setup and before the first worker
        // starts (spec v0.37.0, as the reference runtime) — an interval out of range starts none.
        const monitorClause = ctx.monitorClause();
        const monitorInterval = monitorClause
            ? this._intLiteral(monitorClause.INTEGER().getText(), monitorClause)   // an INTEGER literal (the integer range)
            : 0;

        // Deep-copy snapshot of globals for thread purity
        const rootVariables = this.activeThread?.rootGlobalSnapshot || this.variables;
        const globalSnapshot = newScope(this.deepCopy(rootVariables));
        const sourceModuleViews = this.activeThread?.moduleSnapshots || this._liveModuleGlobals();
        const moduleSnapshots = Object.create(null);
        for (const [identity, moduleGlobals] of Object.entries(sourceModuleViews)) {
            moduleSnapshots[identity] = newScope(this.deepCopy(moduleGlobals));
        }

        // Setup phase: execute the block body, collecting SPAWN specs into this block's own
        // list, on the running thread's stack of setups (a multi inside it pushes its own).
        // Push a scope so setup variables don't leak (:: required for globals, like functions)
        const spawns = [];
        const setups = this._getSetupSpawns();
        setups.push(spawns);
        scopeStack.push(newScope());

        try {
            yield* this.visitBlock(ctx.block());
        } finally {
            scopeStack.pop();
            setups.pop();
        }

        // If no spawns were collected, assign empty object if resultVarName set
        if (spawns.length === 0) {
            if (resultVarName !== null) {
                if (scopeStack.length > 0) {
                    scopeStack[scopeStack.length - 1][resultVarName] = {};
                } else {
                    variables[resultVarName] = {};
                }
            }
            return null;
        }

        // Resolve auto-keys for unnamed threads and check for collisions
        const allKeys = new Set();
        let autoPos = 1;
        for (let i = 0; i < spawns.length; i++) {
            const spawn = spawns[i];
            if (spawn.resultKey !== null && spawn.resultKey !== undefined) {
                allKeys.add(spawn.resultKey);
            }
        }
        for (let i = 0; i < spawns.length; i++) {
            const spawn = spawns[i];
            if (spawn.resultKey === null || spawn.resultKey === undefined) {
                const autoKey = "#" + autoPos;
                if (allKeys.has(autoKey)) {
                    throw this.createError(`Auto-generated key '${autoKey}' conflicts with an explicit key in multi block`, spawn.ctx);
                }
                allKeys.add(autoKey);
                spawn.resultKey = autoKey;
                autoPos++;
            }
        }

        // Build thread specs from collected spawns
        const resultKeyNames = [];
        const specs = [];

        for (let i = 0; i < spawns.length; i++) {
            const spawn = spawns[i];
            resultKeyNames.push(spawn.resultKey);

            // A call the worker cannot make — a blocked function (spec v0.13.0), too many arguments —
            // fails THAT worker only: a generator that throws on its first slice rides the
            // scheduler's normal worker-error path ([THREAD ERROR] + error Result, run continues).
            const failing = (message) => {
                const error = this._sourceError(message, spawn.ctx, spawn.caller?.sourceId || this.sourceId);
                specs.push({
                    name: `failing-${spawn.funcName}-${i}`,
                    functionName: spawn.funcName,
                    generator: (function*() { throw error; })(),
                    localScope: null,
                    module: spawn.module
                });
            };
            if (this.ignoredFunctions.has(spawn.funcName)) {
                failing(`'${spawn.funcName}' is not available in this environment`);
                continue;
            }

            const spawnFunctionMap = spawn.module ? spawn.module.functions : this.userDefinedFunctions;
            if (spawnFunctionMap[spawn.funcName]) {
                const funcDef = spawnFunctionMap[spawn.funcName];
                const params = funcDef.params;

                if (spawn.args.length > params.length) {
                    failing(`Function '${spawn.funcName}' expects ${params.length} argument(s), but ${spawn.args.length} were provided`);
                    continue;
                }

                // Create local scope for the thread
                const localScope = newScope();
                for (let j = 0; j < params.length; j++) {
                    localScope[params[j]] = j < spawn.args.length ? spawn.args[j] : {};
                }

                // Create a generator for this thread's execution
                const gen = this._createThreadGenerator(funcDef, localScope);

                specs.push({
                    name: `${spawn.funcName}-${i}`,
                    functionName: spawn.funcName,
                    generator: gen,
                    localScope: localScope,
                    module: spawn.module
                });
            } else {
                specs.push({
                    name: `builtin-${spawn.funcName}-${i}`,
                    functionName: spawn.funcName,
                    generator: this._builtinThread(spawn),
                    localScope: null,
                    module: spawn.caller   // its errors are placed at the call
                });
            }
        }

        // Monitor spec
        let monitorSpec = null;
        if (monitorClause) {
            monitorSpec = {
                interval: monitorInterval,
                blockCtx: monitorClause.block()
            };
        }

        // Yield SPAWN_THREADS command to the scheduler
        const collectedResults = yield {
            __schedulerCommand: true,
            type: 'SPAWN_THREADS',
            specs: specs,
            monitorSpec: monitorSpec,
            globalSnapshot: globalSnapshot,
            moduleSnapshots: moduleSnapshots,
            enclosingModule: enclosingModule,
            resultKeyNames: resultKeyNames,
            resultVarName: resultVarName,
            limit: limit
        };

        // When we resume, collectedResults contains the payload from child threads
        if (collectedResults) {
            const payload = collectedResults;
            const payloadResultVarName = payload.resultVarName;
            const collection = payload.collection;

            if (payloadResultVarName !== null && collection !== undefined) {
                // Assign the pre-built collection to resultVarName in appropriate scope
                if (scopeStack.length > 0) {
                    scopeStack[scopeStack.length - 1][payloadResultVarName] = collection;
                } else {
                    variables[payloadResultVarName] = collection;
                }
            }
        }

        return null;
    }

    // Create a generator for a thread function execution
    *_createThreadGenerator(funcDef, localScope) {
        const body = funcDef.body;

        // The activeThread will be set by the scheduler when this runs
        // We need to push the local scope onto the active thread's scope stack
        const scopeStack = this._getScopeStack();
        scopeStack.push(localScope);

        try {
            let result = {};   // no explicit return: the empty object
            try {
                if (body.statement()) {
                    const stmts = body.statement();
                    let si = 0;
                    while (si < stmts.length) {
                        try {
                            if (this._yieldsLine(stmts[si])) yield stmts[si].start.line;
                            yield* this.visit(stmts[si]);
                            yield;
                            si++;
                        } catch (inner) {
                            throw this._positioned(inner, stmts[si]);
                        }
                    }
                }
            } catch (e) {
                if (!(e instanceof ReturnException)) throw e;
                result = e.value;
            }
            // The end of a thread's function is a stop point (spec v0.40.0): a stop the thread
            // asked for in its last statement or in its `return` ends it as stopped, and what it
            // returned is dropped.
            this._stopPoint();
            return result;
        } catch (e) {
            // STOP_THREAD ended the thread (spec v0.39.0): its function's `onstop` block runs
            // here, before the finally, in the scope the stop left; KILL_THREAD runs none.
            if (e?.name === 'ThreadStop' && !e.kill && funcDef.onStop) yield* this._runOnStop(funcDef.onStop);
            throw e;
        } finally {
            scopeStack.pop();
        }
    }

    // A thread's `onstop` block (spec v0.39.0). What it returns is the entry's value. KILL_THREAD
    // ends it, and an error ends it, reported as a worker's; the entry stays "stopped" either way.
    *_runOnStop(onStop) {
        const thread = this.activeThread;
        if (onStop.name) {
            // `onstop s do` names the stop (spec v0.40.0): a local of the function
            this._bindName(onStop.name.text, { message: thread.stopMessage || 'Stopped' });
        }
        try {
            try {
                yield* this.visitBlock(onStop.block());
            } catch (e) {
                if (!(e instanceof ReturnException)) throw e;
                thread.stopValue = e.value;
            }
            // The block's end is a stop point too: a KILL_THREAD it asked for itself, in its last
            // statement or its `return`, ends it as killed, and what it returned is dropped.
            this._stopPoint();
        } catch (e) {
            if (e?.name === 'ThreadStop') thread.stopValue = {};
            else if (this._isScriptError(e)) {
                this.stderr('[THREAD ERROR]', e.message);
                thread.stopValue = {};
            } else throw e;
        }
    }
}



// What an `otherwise` block's statement asks of it (spec v0.37.0): nothing after an expression
// statement; leaving after a return or a member/element target; a variable target is
// {variable, global, leave: false}. SET_BY_BLOCK: the block set the variable itself.
const NONE = { variable: null, global: false, leave: false };
const LEAVE = { variable: null, global: false, leave: true };
const SET_BY_BLOCK = Symbol('set by the otherwise block');

// Flow control exceptions
class BreakException extends Error {
    constructor() {
        super('break');
        this.name = 'BreakException';
    }
}

class ContinueException extends Error {
    constructor() {
        super('continue');
        this.name = 'ContinueException';
    }
}

class ReturnException extends Error {
    constructor(value) {
        super('return');
        this.name = 'ReturnException';
        this.value = value;
    }
}

// A call of an asynchronous host function: its result, null until the host answers or the call
// times out (Scheduler.pollAsyncCalls).
class AsyncCall {
    constructor(name, timeoutMs) {
        this.name = name;
        this.timeoutMs = timeoutMs;
        this.startedAt = Date.now();
        this.result = null;
    }
}


    global.ProperTeeCustomVisitor = ProperTeeCustomVisitor;
    global.TEE_NULL = TEE_NULL;
})(typeof window !== 'undefined' ? window : this);


// checkScript.js - Browser Compatible Version
(function(global) {
    const antlr4 = global.antlr4;
    const ProperTeeLexer = global.ProperTeeLexer;
    const ProperTeeParser = global.ProperTeeParser;
    const ProperTeeCustomVisitor = global.ProperTeeCustomVisitor;

// Client-side script check: syntax + built-in typo lint in one call.
//
// The user-facing question is "does this script have a problem", not "is the grammar
// valid" — so this pairs the parser with the zero-false-positive unknown-builtin lint
// (ALL-CAPS names are reserved for built-ins/host functions since spec v0.12.0, so an
// ALL-CAPS call outside the known set is a guaranteed call-time failure). Mirrors the
// judgment of TeeBox's server-side /admin/scripts/validate (TeeBox 1.13.0).
//
// Returns { ok, problems } where each problem is
//   { kind: 'syntax' | 'load' | 'unknown-function', line, column, message, name?, suggestion? }
// Lines and columns count from 1, as in the runtime's error report (spec v0.37.0). A 'load'
// problem is a load-time rule the runtime refuses the script for (spec v0.37.0): a misplaced
// `onerror`, a `return` value on a later line, a `break` or `continue` outside a loop.
// When syntax problems exist the other checks are skipped (they need a clean tree) — fix the
// syntax first, then they run on the next call.
//
// options.visitor: an existing ProperTeeCustomVisitor whose known-name set to use —
// pass the instance you registered host externals on so they are not flagged.
// Defaults to a bare visitor (the full default built-in set).
class CollectingErrorListener extends antlr4.error.ErrorListener {
    constructor(problems) {
        super();
        this.problems = problems;
    }
    syntaxError(recognizer, offendingSymbol, line, column, msg, err) {
        this.problems.push({ kind: 'syntax', line, column: column + 1, message: msg });
    }
}

function checkScript(source, options = {}) {
    const problems = [];
    const listener = new CollectingErrorListener(problems);

    const chars = new antlr4.InputStream(source);
    const lexer = new ProperTeeLexer(chars);
    lexer.removeErrorListeners();
    lexer.addErrorListener(listener);
    const tokens = new antlr4.CommonTokenStream(lexer);
    const parser = new ProperTeeParser(tokens);
    parser.removeErrorListeners();
    parser.addErrorListener(listener);
    const tree = parser.root();

    if (problems.length > 0) return { ok: false, problems };

    const visitor = options.visitor
        ?? new ProperTeeCustomVisitor({}, {}, { stdout() {}, stderr() {} }, {});
    for (const v of visitor._loadViolations(tree)) {
        problems.push({ kind: 'load', line: v.line, column: v.column + 1, message: v.message });
    }
    for (const p of visitor.lintUnknownFunctions(tree)) {
        problems.push({
            kind: 'unknown-function',
            line: p.line,
            column: p.column + 1,
            message: `unknown function '${p.name}'`
                + (p.suggestion ? ` (did you mean '${p.suggestion}'?)` : ''),
            name: p.name,
            suggestion: p.suggestion
        });
    }
    return { ok: problems.length === 0, problems };
}

checkScript;


    global.checkScript = checkScript;
})(typeof window !== 'undefined' ? window : this);

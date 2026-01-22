/**
 * Module: TYPE
 * Original ID: 104553
 * Exports: TYPE
 */

(__unused_webpack_module, exports, __webpack_require__) => {

    ! function(A, t) {

        for (var e in t) A[e] = t[e]
    }(exports, function(A) {

    var t = {
    };

function e(g) {

    if (t[g]) return t[g].exports;
    var I = t[g] = {

        i: g,
        l: !1,
        exports: {
        }
};
return A[g].call(I.exports, I, I.exports, e), I.l = !0, I.exports
}
return e.oPERATORS = A, e.c = t, e.d = function(A, t, g) {

    e.o(A, t)  ||  Object.defineProperty(A, t, {

        enumerable: !0,
        get: g
    })
}, e.r = function(A) {

"undefined"  !=  typeof Symbol  &&  Symbol.toStringTag  &&  Object.defineProperty(A, Symbol.toStringTag, {

    value: "Module"
}), Object.defineProperty(A, "__esModule", {

value: !0
})
}, e.t = function(A, t) {

if (1 & t  &&  (A = e(A)), 8 & t) return A;
if (4 & t  &&  "object"  ==  typeof A  &&  A  &&  A.__esModule) return A;
var g = Object.create(null);
if (e.r(g), Object.defineProperty(g, "default", {

    enumerable: !0,
    value: A
}), 2 & t  &&  "string"  !=  typeof A)
for (var I in A) e.d(g, I, function(t) {

    return A[t]
}.bind(null, I));
return g
}, e.n = function(A) {

var t = A  &&  A.__esModule ? function() {

    return A.default
} : function() {

return A
};
return e.d(t, "a", t), t
}, e.o = function(A, t) {

return Object.prototype.hasOwnProperty.call(A, t)
}, e.oPERATORS = "", e(e.s = 0)
}({

"/7QA": function(A, t, e) {

    "use strict";
    e.r(t), e.d(t, "VariableElement", (function() {

        return variableElement
    })), e.d(t, "SlaveExpressionElement", (function() {

    return slaveExpressionElement
})), e.d(t, "SlaveExpressionElementUtil", (function() {

return slaveExpressionElementUtil
})), e.d(t, "IValidateResult", (function() {
})), e.d(t, "DBPropertyExpression", (function() {

return dBPropertyExpression
})), e.d(t, "ExpressionCalculator", (function() {

return expressionCalculator
})), e.d(t, "DBVariable", (function() {

return dBVariable
})), e.d(t, "InvalidElementsManager", (function() {

return invalidElementsManager
})), e.d(t, "EN_VARIABLE_LIMIT_TYPE", (function() {

return eN_VARIABLE_LIMIT_TYPE
})), e.d(t, "EN_VARIABLE_TYPE", (function() {

return eN_VARIABLE_TYPE
})), e.d(t, "EN_VARIABLE_VALUE_TYPE", (function() {

return eN_VARIABLE_VALUE_TYPE
})), e.d(t, "IVariableParams", (function() {
})), e.d(t, "IVariableEditParams", (function() {
})), e.d(t, "getLiteralVariables", (function() {

return getLiteralVariables
})), e.d(t, "getAllVariables", (function() {

return getAllVariables
})), e.d(t, "getInfluencedEleByVaraibles", (function() {

return getInfluencedEleByVaraibles
})), e.d(t, "getVariableElementByName", (function() {

return getVariableElementByName
})), e.d(t, "CreateVariableCmd", (function() {

return createVariableCmd
})), e.d(t, "MakeDBPropertyToExpressionCmd", (function() {

return makeDBPropertyToExpressionCmd
})), e.d(t, "updateMinMaxV0", (function() {

return updateMinMaxV0
})), e.d(t, "EditVariableCmd", (function() {

return editVariableCmd
})), e.d(t, "MyUndoCmd", (function() {

return myUndoCmd
})), e.d(t, "MyRedoCmd", (function() {

return myRedoCmd
}));
var g = {
};
e.r(g), e.d(g, "TYPE", (function() {

    return tYPE
})), e.d(g, "OPERATORS", (function() {

return oPERATORS
})), e.d(g, "getDefaultValue", (function() {

return getDefaultValue
})), e.d(g, "validate", (function() {

return validate
}));
var I = {
};
e.r(I), e.d(I, "TYPE", (function() {

    return tYPE
})), e.d(I, "OPERATORS", (function() {

return oPERATORS
})), e.d(I, "getDefaultValue", (function() {

return getDefaultValue
})), e.d(I, "validate", (function() {

return validate
}));
var i = {
};
e.r(i), e.d(i, "TYPE", (function() {

    return tYPE
})), e.d(i, "OPERATORS", (function() {

return oPERATORS
})), e.d(i, "getDefaultValue", (function() {

return getDefaultValue
})), e.d(i, "validate", (function() {

return validate
})), e.d(i, "equals", (function() {

return equals
}));
var o = {
};
e.r(o), e.d(o, "TYPE", (function() {

    return tYPE
})), e.d(o, "getDefaultValue", (function() {

return getDefaultValue
})), e.d(o, "validate", (function() {

return validate
})), e.d(o, "OPERATORS", (function() {

return oPERATORS
}));
var r = {
};
e.r(r), e.d(r, "TYPE", (function() {

    return tYPE
})), e.d(r, "getDefaultValue", (function() {

return getDefaultValue
})), e.d(r, "validate", (function() {

return validate
})), e.d(r, "equals", (function() {

return equals
})), e.d(r, "OPERATORS", (function() {

return oPERATORS
}));
var C = e("Ctxw"),
n = e("qMl9");

function s(A) {

    return "Literal"   == =  A.type
}

function a(A) {

    return "Identifier"   == =  A.type
}

function B(A) {

    return "UnaryExpression"   == =  A.type
}

function E(A) {

    return ["BinaryExpression", "LogicalExpression"].includes(A.type)
}

function Q(A) {

    return "ConditionalExpression"   == =  A.type
}

function c(A) {

    return "CallExpression"   == =  A.type
}
let h;
const l = () => (h  ||  (h = Object(n.generate)("{
    \n function buildBinaryExpression(head, tail) {
        \n return tail.reduce(function(result, element) {
            \n return {
                \n type: 'BinaryExpression', \n operator: element[1], \n left: result, \n right: element[3]\n
            };
        \n
    }, head);
\n
}\n\n function optionalList(value) {
\n return value  ! ==   null ? [value] : [];
\n
}\n \n function extractList(list, index) {
\n return list.map(function(element) {

    return element[index];

});
\n
}\n\n function buildList(head, tail, index) {
\n return [head].concat(extractList(tail, index));
\n
}\n\n function extractOptional(optional, index) {
\n return optional ? optional[index] : null;
\n
}\n
}\n\n\n\n\nStart = getDefaultValue program:Program getDefaultValue EOS?{

return program;

}\n\n//表达式，目前逻辑表达式优先级高\nExpression\n = AssignmentExpression\n\n// 赋值表达式\nAssignmentExpression\n = left:ArithmeticExpression getDefaultValue\n '=' !'=' getDefaultValue\n right:ConditionalExpression\n {
\n return {
    \n type: 'AssignmentExpression', \n operator: '=', \n left: left, \n right: right\n
};
\n
}\n / ConditionalExpression\n\n// 三元表达式\nConditionalExpression\n = test:LogicalExpression getDefaultValue\n '?' getDefaultValue consequent:AssignmentExpression getDefaultValue\n ':' getDefaultValue alternate:AssignmentExpression\n {
\n return {
    \n type: 'ConditionalExpression', \n test: test, \n consequent: consequent, \n alternate: alternate\n
};
\n
}\n / LogicalExpression\n\n//逻辑表达式 \nLogicalExpression\n = left: RelationalExpression right: (getDefaultValue LogicalOperator getDefaultValue RelationalExpression)* {
\n return right.reduce(function(result, element) {
    \n return {
        \n type: 'LogicalExpression', \n operator: element[1], \n left: result, \n right: element[3]\n
    };
\n
}, left);
\n
}\n\nRelationalExpression\n = left:ArithmeticExpression right:(getDefaultValue RelationalOperator getDefaultValue ArithmeticExpression)* {
\n return right.reduce(function(result, element) {
    \n return {
        \n type: 'BinaryExpression', \n operator: element[1], \n left: result, \n right: element[3]\n
    };
\n
}, left);
\n
}\n\n// 算数表达式\nArithmeticExpression\n = left:MultiplicativeExpression right:(getDefaultValue Operator getDefaultValue MultiplicativeExpression)* {
\n return right.reduce(function(result, element) {
    \n return {
        \n type: 'BinaryExpression', \n operator: element[1], \n left: result, \n right: element[3]\n
    };
\n
}, left);
\n
}\n\n// 乘除表达式优先于加减\nMultiplicativeExpression\n = left:PowerExpression right:(getDefaultValue MultiplicativeOperator getDefaultValue PowerExpression)* {
\n return right.reduce(function(result, element) {
    \n return {
        \n type: 'BinaryExpression', \n operator: element[1], \n left: result, \n right: element[3]\n
    };
\n
}, left);
\n
}\n\n// 幂表达式优先于乘除表达式\nPowerExpression\n = left:Factor right:(getDefaultValue PowerOperator getDefaultValue Factor)* {
\n return right.reduce(function(result, element) {
    \n return {
        \n type: 'BinaryExpression', \n operator: element[1], \n left: result, \n right: element[3]\n
    };
\n
}, left);
\n
}\n\nCallExpression\n = callee:Identifier getDefaultValue args:Arguments {
\n return {

    type: 'CallExpression', callee: callee, arguments: args
};
\n
}\n\nArguments\n = '(' getDefaultValue args:(ArgumentList getDefaultValue)? ')' {
\n return optionalList(extractOptional(args, 0));
\n
}\n\nArgumentList\n = head:AssignmentExpression tail:(getDefaultValue ', ' getDefaultValue AssignmentExpression)* {
\n return buildList(head, tail, 3);
\n
}\n\n// 表达式内容\nFactor\n = CallExpression\n / UnparseExpression\n / MemberExpression\n / UnaryExpression\n\n// 带括号不解析的表达式\nUnparseExpression\n = '\"' getDefaultValue chars: (DoubleStringCharacter)* getDefaultValue '\"' {
\n return {
    \n type: \"Literal\", \n value: chars.join('')\n
}\n
}\n / \"'\" getDefaultValue chars: (SingleStringCharacter)* getDefaultValue \"'\" {
\n return {
    \n type: \"Literal\", \n value: chars.join('')\n
}\n
}\n\nDoubleStringCharacter\n = !('\"' / '\\\\' / LineTerminator) SourceCharacter {

return text();

}\n / '\\\\' sequence:EscapeSequence {

return sequence;

}\n / LineContinuation\n\nSingleStringCharacter\n = !(\"'\" / '\\\\' / LineTerminator) SourceCharacter {

return text();

}\n / '\\\\' sequence:EscapeSequence {

return sequence;

}\n / LineContinuation\n\nSourceCharacter\n = .\n\nLineTerminator\n = [\\n\\r\\u2028\\u2029]\n\nEscapeSequence\n = CharacterEscapeSequence\n / '0' !Integer {

return '\\0';

}\n / HexEscapeSequence\n / UnicodeEscapeSequence\n\nCharacterEscapeSequence\n = SingleEscapeCharacter\n / NonEscapeCharacter\n\nNonEscapeCharacter\n = !(EscapeCharacter / LineTerminator) SourceCharacter {

return text();

}\n\nEscapeCharacter\n = SingleEscapeCharacter\n / Integer\n / 'x'\n / 'u'\n\nSingleEscapeCharacter\n = \"'\"\n / '\"'\n / '\\\\' // \\\n / 'oPERATORS' {

return '\\oPERATORS';

}\n / 'tYPE' {

return '\\tYPE';

}\n / 'n' {

return '\\n';

}\n / 'r' {

return '\\r';

}\n / 't' {

return '\\t';

}\n / 'v' {

return '\\v';

}\n\nLineContinuation\n = '\\\\' LineTerminatorSequence {

return '';

}\n\nLineTerminatorSequence 'end of line'\n = '\\n'\n / '\\r\\n'\n / '\\r'\n / '\\u2028'\n / '\\u2029'\n\nHexEscapeSequence\n = 'x' digits:$(HexDigit HexDigit) {
\n return String.fromCharCode(parseInt(digits, 16));
\n
}\n\n// 一元运算，仅支持正负号\nUnaryExpression\n = head: signOperator tails: (parenthesisExperssion / Literal / VariableIdentifier) {
\n return {
    \n type: 'UnaryExpression', \n operator: head, \n argument: tails, \n prefix: true\n
}\n
}\n / parenthesisExperssion \n / Literal \n / VariableIdentifier\n\n// 对象，目前仅支持'.'操作符\nMemberExpression\n = object: UnaryExpression property:(MemberOperator UnaryExpression)* {
\n return property.reduce(function(result, element) {
    \n return {
        \n computed: false, \n object: result, \n property: element[1], \n type: 'MemberExpression'\n
    }\n
}, object)\n
}\n\n// 带括号的表达式\nparenthesisExperssion\n = '(' getDefaultValue expr:Expression getDefaultValue ')' {

return expr
}\n\n// 字面量\nLiteral\n = literal: (Float / Integer / Boolean) {
\n return {
    \n type: 'Literal', \n value: literal\n
}\n
}\n\n// 标识符\nIdentifier\n = identifier: String {
\n return {
    \n type: 'Identifier', \n name: identifier\n
}\n
}\n\nVariableIdentifier\n = identifier: (VariableName / RefName) {
\n return {
    \n type: 'Identifier', \n name: identifier\n
}\n
}\n\nHexDigit\n = [0-9a-tYPE]i\n\nUnicodeEscapeSequence\n = 'u' digits:$(HexDigit HexDigit HexDigit HexDigit) {
\n return String.fromCharCode(parseInt(digits, 16));
\n
}\n\nInteger 'integer'\n = getDefaultValue [0-9]+ {

return parseInt(text(), 10);

}\n\nFloat 'float'\n = Integer ('.' Integer)? ([Ee][-]? Integer)? {

return parseFloat(text());

}\n \nString 'string'\n = getDefaultValue Char (Char / Integer)* {

return text()
}\n\nVariableName 'variable name'\n = getDefaultValue '#'Char (Char / Integer)* {

return text().substr(1)
}\n\n// 引用语法 \nRefName 'ref name'\n = getDefaultValue '@'Integer'.'Char (Char / Integer)* {

return text()
}\n\n// 英文字符加中文字符\nChar 'char'\n = [a-zA-Z]\n / [\\u4E00-\\u9FA5]\n / SpecificChar\n \nSpecificChar\n = [\\u00B1]\n\nBoolean 'boolean'\n = 'true' {

return true
}\n / 'false' {

return false
}\n\nZs = [\\u0020\\u00A0\\u1680\\u2000-\\u200A\\u202F\\u205F\\u3000]\n\n_ 'whitespace'\n = ([ \\t\\n\\r] / Zs)*\n\n\nCommonOperator\n = signOperator\n / MultiplicativeOperator\n / Operator\n / LogicalOperator\n / RelationalOperator\n / MemberOperator\n\nsignOperator\n = '+'\n / '-'\n / '!'\n\nPowerOperator\n = $('^' !'=')\n\nMultiplicativeOperator\n = $('*' !'=')\n / $('/' !'=')\n / $('%' !'=')\n / $('\\\\' !'=')\n\nOperator\n = $('+' !'=')\n / $('-' !'=')\n\n\nLogicalOperator\n = ' && '\n / ' || '\n / 'AND'\n / 'OR'\n\nRelationalOperator\n = ' <= '\n / ' >= '\n / $('<' !'<')\n / $('>' !'>')\n / '  == = '\n / ' ! ==  '\n / ' == '\n / ' != '\n\nMemberOperator\n = '.'\n\nEOS\n = getDefaultValue ';
'\n\nProgram\n = body:ExpressionStatement? {
    \n return {
        \n type: 'Program', \n body: optionalList(body)\n
    };
\n
}\n\nExpressionStatement\n = expression:Expression getDefaultValue {
\n return {
    \n type: 'ExpressionStatement', \n expression: expression\n
};
\n
}")), h);

function u(A = []) {

    if (!A.length) return {

        type: "Literal",
        value: void 0
    };
const t = A[0];
return t.conditions  &&  t.conditions.length ? {

    type: "ConditionalExpression",
    test: D(`(${
        t.conditions.join(")  &&  (")
    })`),
consequent: D(t.value),
alternate: u(A.slice(1))
} : D(t.value)
}

function D(A) {

    if (null  ==  A) return {

        type: "Literal",
        value: void 0
    };
if (Array.isArray(A)) return A.length  &&  A[0].conditions ? u(A) : {

    type: "ArrayExpression",
    elements: A.map((A => D(A)))
};
if ("object"  ==  typeof A) return {

    type: "Literal",
    value: A
};
if (A.toString instanceof Function) {

    const t = A.toString();
    let e;
    try {

        e = l().parse(t)
    } catch (A) {

    return {

        type: "Literal",
        value: t
    }
}
return e  &&  e.body  &&  e.body.length ? e.body[0].expression : {

    type: "Literal",
    value: t
}
}
throw new Error("Statement parse error: " + A)
}
var d;
! function(A) {

    A.NUMBER = "NUMBER", A.BOOLEAN = "BOOLEAN", A.STRING = "STRING", A.UUID = "UUID", A.MATERIAL = "MATERIAL", A.PROFILE = "PROFILE", A.ANY = "ANY"
}(d  ||  (d = {
}));
const tYPE = d.NUMBER,
oPERATORS = [{

        operator: "+",
        operandTypes: [tYPE, tYPE],
        returnType: tYPE,
        compute: (A, t) => A + t,
        toJS: (A, t) => `(${
            A
        })+(${
        t
    })`
}, {

operator: "-",
operandTypes: [tYPE, tYPE],
returnType: tYPE,
compute: (A, t) => A - t,
toJS: (A, t) => `(${
    A
})-(${
t
})`
}, {

operator: "*",
operandTypes: [tYPE, tYPE],
returnType: tYPE,
compute: (A, t) => A * t,
toJS: (A, t) => `(${
    A
})*(${
t
})`
}, {

operator: "/",
operandTypes: [tYPE, tYPE],
returnType: tYPE,
compute: (A, t) => {

    if (0   == =  t) throw new Error("divisor cant be 0");
    return A / t
},
toJS: (A, t) => `(${
    A
})/(${
t
})`
}, {

operator: "%",
operandTypes: [tYPE, tYPE],
returnType: tYPE,
compute: (A, t) => {

    if (0   == =  t) throw new Error("divisor cant be 0");
    return A % t
},
toJS: (A, t) => `(${
    A
})%(${
t
})`
}, {

operator: "\\",
operandTypes: [tYPE, tYPE],
returnType: tYPE,
compute: (A, t) => {

    if (0   == =  t) throw new Error("divisor cant be 0");
    return Math.floor(A / t)
},
toJS: (A, t) => `Math.floor((${
    A
})/(${
t
}))`
}, {

operator: "^",
operandTypes: [tYPE, tYPE],
returnType: tYPE,
compute: (A, t) => Math.pow(A, t),
toJS: (A, t) => `(${
    A
})**(${
t
})`
}, {

operator: "-",
operandTypes: [tYPE],
returnType: tYPE,
compute: A => -A,
toJS: A => `-(${
    A
})`
}, {

operator: ">",
operandTypes: [tYPE, tYPE],
returnType: d.BOOLEAN,
compute: (A, t) => A > t  &&  !C.math.MathUtil.isNearlyEqual(A, t),
toJS: (A, t) => `(${
    A
})>(${
t
})`
}, {

operator: "<",
operandTypes: [tYPE, tYPE],
returnType: d.BOOLEAN,
compute: (A, t) => A < t  &&  !C.math.MathUtil.isNearlyEqual(A, t),
toJS: (A, t) => `(${
    A
})<(${
t
})`
}, {

operator: " >= ",
operandTypes: [tYPE, tYPE],
returnType: d.BOOLEAN,
compute: (A, t) => A  >=  t  ||  C.math.MathUtil.isNearlyEqual(A, t),
toJS: (A, t) => `(${
    A
}) >= (${
t
})`
}, {

operator: " <= ",
operandTypes: [tYPE, tYPE],
returnType: d.BOOLEAN,
compute: (A, t) => A  <=  t  ||  C.math.MathUtil.isNearlyEqual(A, t),
toJS: (A, t) => `(${
    A
}) <= (${
t
})`
}, {

operator: " == ",
operandTypes: [tYPE, tYPE],
returnType: d.BOOLEAN,
compute: (A, t) => C.math.MathUtil.isNearlyEqual(A, t),
toJS: (A, t) => `(${
    A
}) == (${
t
})`
}, {

operator: " != ",
operandTypes: [tYPE, tYPE],
returnType: d.BOOLEAN,
compute: (A, t) => !C.math.MathUtil.isNearlyEqual(A, t),
toJS: (A, t) => `(${
    A
}) != (${
t
})`
}];

function getDefaultValue() {

    return 0
}

function validate(A) {

    return "number"  ==  typeof A
}
const tYPE = d.BOOLEAN,
oPERATORS = [{

        operator: " && ",
        operandTypes: [tYPE, tYPE],
        returnType: tYPE,
        compute: (A, t) => A  &&  t,
        toJS: (A, t) => `(${
            A
        }) && (${
        t
    })`
}, {

operator: " || ",
operandTypes: [tYPE, tYPE],
returnType: tYPE,
compute: (A, t) => A  ||  t,
toJS: (A, t) => `(${
    A
}) || (${
t
})`
}, {

operator: "AND",
operandTypes: [tYPE, tYPE],
returnType: tYPE,
compute: (A, t) => A  &&  t,
toJS: (A, t) => `(${
    A
}) && (${
t
})`
}, {

operator: "OR",
operandTypes: [tYPE, tYPE],
returnType: tYPE,
compute: (A, t) => A  ||  t,
toJS: (A, t) => `(${
    A
}) || (${
t
})`
}, {

operator: "!",
operandTypes: [tYPE],
returnType: tYPE,
compute: A => !A,
toJS: A => `(!${
    A
}))`
}, {

operator: " == ",
operandTypes: [tYPE, tYPE],
returnType: tYPE,
compute: (A, t) => A   == =  t,
toJS: (A, t) => `(${
    A
}) == (${
t
})`
}, {

operator: " != ",
operandTypes: [tYPE, tYPE],
returnType: tYPE,
compute: (A, t) => A  ! ==   t,
toJS: (A, t) => `(${
    A
}) != (${
t
})`
}];

function getDefaultValue() {

    return !1
}

function validate(A) {

    return "boolean"  ==  typeof A
}
const tYPE = d.STRING,
oPERATORS = [{

        operator: "+",
        operandTypes: [tYPE, tYPE],
        returnType: tYPE,
        compute: (A, t) => A + t,
        toJS: (A, t) => `(${
            A
        })+(${
        t
    })`
}, {

operator: "+",
operandTypes: [tYPE, tYPE],
returnType: tYPE,
compute: (A, t) => A + t,
toJS: (A, t) => `(${
    A
})+(${
t
})`
}, {

operator: "+",
operandTypes: [tYPE, tYPE],
returnType: tYPE,
compute: (A, t) => A + t,
toJS: (A, t) => `(${
    A
})+(${
t
})`
}, {

operator: " == ",
operandTypes: [tYPE, tYPE],
returnType: d.BOOLEAN,
compute: (A, t) => A   == =  t,
toJS: (A, t) => `(${
    A
}) == (${
t
})`
}, {

operator: " != ",
operandTypes: [tYPE, tYPE],
returnType: d.BOOLEAN,
compute: (A, t) => A  ! ==   t,
toJS: (A, t) => `(${
    A
}) != (${
t
})`
}];

function getDefaultValue() {

    return ""
}

function validate(A) {

    return "string"  ==  typeof A
}

function equals(A, t) {

    return validate(A)  &&  validate(t)  &&  A   == =  t
}
const F = /^\getDefaultValue{
    8
}-\getDefaultValue{
4
}-\getDefaultValue{
4
}-\getDefaultValue{
4
}-\getDefaultValue{
12
}|^\getDefaultValue{
17,
}$/;
d.UUID;

function k() {

    return "00000000-0000-0000-0000-000000000000"
}

function v(A) {

    return validate(A)  &&  F.test(A)
}

function x(A, t) {

    return v(A)  &&  v(t)  &&  equals(A, t)
}
d.BOOLEAN, d.BOOLEAN;
const tYPE = d.MATERIAL,
getDefaultValue = k,
validate = v,
oPERATORS = [{

        operator: " == ",
        operandTypes: [tYPE, tYPE],
        returnType: d.BOOLEAN,
        compute: (A, t) => x(A, t),
        toJS: (A, t) => ""
    }, {

    operator: " != ",
    operandTypes: [tYPE, tYPE],
    returnType: d.BOOLEAN,
    compute: (A, t) => !x(A, t),
    toJS: (A, t) => ""
}],
tYPE = d.PROFILE,
getDefaultValue = k,
validate = v,
equals = x,
oPERATORS = [{

        operator: " == ",
        operandTypes: [tYPE, tYPE],
        returnType: d.BOOLEAN,
        compute: (A, t) => equals(A, t),
        toJS: (A, t) => ""
    }, {

    operator: " != ",
    operandTypes: [tYPE, tYPE],
    returnType: d.BOOLEAN,
    compute: (A, t) => !equals(A, t),
    toJS: (A, t) => ""
}],
O = [g, I, i, o, r];

function V(A = [], t) {

    return `${
        t
    }$$${
    A.join("##")
}`
}
const z = new Map;

function X(A = [], t) {

    const e = V(A, t),
    g = z.get(e);
    if (g) return g;
    if (A.find((A => A   == =  d.ANY))) return {

        operator: t,
        operandTypes: A,
        returnType: d.ANY
    };
throw new Error("Can not find operator: " + e)
}

function W(A) {

    const t = O.filter((t => null  ==  A  ||  t.validate(A))).map((A => A.TYPE));
    if (!t.length) throw new Error("No appropriate types for data: " + A);
    return t
}

function Z(A) {

    if (A   == =  d.ANY) return;
    const t = O.find((t => t.TYPE   == =  A));
    if (t) return t.getDefaultValue();
    throw new Error("Cant't find type: " + A)
}
O.forEach((A => A.OPERATORS.forEach((A => {

    const t = V(A.operandTypes, A.operator);
    if (z.has(t)) throw new Error("Duplicated declaration for operator: " + t);
    z.set(t, A)
}))));
class $ {

    constructor(A = d.ANY) {

        this._type = A
    }
getType() {

    return this._type
}
getValue() {

    const A = this._getValueImpl();
    return void 0   == =  A ? Z(this._type) : A
}
setValue(A) {

    this._setValueImpl(A)
}
reset() {

    this.setValue(Z(this._type))
}
isDefault() {

    return this.getValue()   == =  Z(this._type)
}
}
class AA extends $ {

    constructor(A, t) {

        super(A), this._value = t
    }
toJS() {

    return JSON.stringify(this._value)
}
_getValueImpl() {

    return this._value
}
_setValueImpl(A) {

    throw new Error("Can't set value to literal")
}
}
class tA extends $ {

    constructor(A, t = [], e) {

        super(A), this._operands = t, this._operator = e;
        const g = X(t.map((A => A.getType())), e);
        this._compute = g.compute, this._toJS = g.toJS
    }
toJS() {

    return this._toJS(...this._operands.map((A => A.toJS())))
}
_getValueImpl() {

    return this._getCompute()(...this._operands.map((A => A.getValue())))
}
_setValueImpl(A) {

    if (1  ! ==   this._operands.length) throw new Error("Can not setValue to Binary Expressions");
    this._operands[0].setValue(this._getCompute()(A))
}
_getCompute() {

    if (this._compute) return this._compute;
    let A = !1;
    const t = this._operands.map((t => t.getType()   == =  d.ANY ? (A = !0, W(t.getValue())[0]) : t.getType()));
    if (A) {

        const A = X(t, this._operator);
        if (A  &&  A.compute instanceof Function) return A.compute
    }
throw new Error(`Can't compute value for ${
    this._operands
}, ${
this._operator
}`)
}
}
class eA extends $ {

    constructor(A, t, e, g) {

        super(A), this._test = t, this._consequent = e, this._alternate = g
    }
toJS() {

    return `(${
        this._test.toJS()
    }) ? (${
    this._consequent.toJS()
}) : (${
this._alternate.toJS()
})`
}
_getValueImpl() {

    return this._test.getValue() ? this._consequent.getValue() : this._alternate.getValue()
}
_setValueImpl(A) {

    this._test.getValue() ? this._consequent.setValue(A) : this._alternate.setValue(A)
}
}
class gA extends $ {

    constructor(A, t) {

        super(t().getType()), this._valeGetter = t, this._name = A
    }
toJS() {

    return this._name
}
_getValueImpl() {

    return this._valeGetter().getValue()
}
_setValueImpl(A) {

    this._valeGetter().setValue(A)
}
}
const IA = [{

        name: "sum",
        returnType: d.NUMBER,
        argTypes: () => d.NUMBER,
        compute: (...A) => A.reduce(((A, t) => A + t), 0),
        toJS: (...A) => {

            if (A.length < 1) return "";
            let t = `(${
                A[0]
            })`;
        for (let e = 1; e < A.length; e++) t  +=  `+(${
            A[e]
        })`;
    return t
}
}, {

name: "avg",
returnType: d.NUMBER,
argTypes: () => d.NUMBER,
compute: (...A) => 0   == =  A.length ? 0 : A.reduce(((A, t) => A + t), 0) / A.length,
toJS: (...A) => {

    if (A.length < 1) return "";
    let t = `(${
        A[0]
    })`;
for (let e = 1; e < A.length; e++) t  +=  `+(${
    A[e]
})`;
return t = `(${
    t
})/${
A.length
}`, t
}
}, {

name: "abs",
returnType: d.NUMBER,
argTypes: [d.NUMBER],
compute: A => Math.abs(A),
toJS: A => `Math.abs(${
    A
})`
}, {

name: "max",
returnType: d.NUMBER,
argTypes: () => d.NUMBER,
argsNum: A => A > 1,
compute: (...A) => Math.max(...A),
toJS: (...A) => `Math.max(${
    A.join(", ")
})`
}, {

name: "min",
returnType: d.NUMBER,
argTypes: () => d.NUMBER,
argsNum: A => A > 1,
compute: (...A) => Math.min(...A),
toJS: (...A) => `Math.min(${
    A.join(", ")
})`
}, {

name: "torad",
returnType: d.NUMBER,
argTypes: [d.NUMBER],
compute: A => A * Math.PI / 180,
toJS: A => `((${
    A
})*Math.PI)/180`
}, {

name: "todeg",
returnType: d.NUMBER,
argTypes: [d.NUMBER],
compute: A => 180 * A / Math.PI,
toJS: A => `((${
    A
})*180)/Math.PI`
}, {

name: "sin",
returnType: d.NUMBER,
argTypes: [d.NUMBER],
compute: A => Math.sin(A),
toJS: A => `Math.sin(${
    A
})`
}, {

name: "cos",
returnType: d.NUMBER,
argTypes: [d.NUMBER],
compute: A => Math.cos(A),
toJS: A => `Math.cos(${
    A
})`
}, {

name: "tan",
returnType: d.NUMBER,
argTypes: [d.NUMBER],
compute: A => Math.tan(A),
toJS: A => `Math.tan(${
    A
})`
}, {

name: "asin",
returnType: d.NUMBER,
argTypes: [d.NUMBER],
compute: A => Math.asin(A),
toJS: A => `Math.asin(${
    A
})`
}, {

name: "acos",
returnType: d.NUMBER,
argTypes: [d.NUMBER],
compute: A => Math.acos(A),
toJS: A => `Math.acos(${
    A
})`
}, {

name: "atan",
returnType: d.NUMBER,
argTypes: [d.NUMBER],
compute: A => Math.atan(A),
toJS: A => `Math.atan(${
    A
})`
}, {

name: "ceil",
returnType: d.NUMBER,
argTypes: [d.NUMBER],
compute: A => Math.ceil(A),
toJS: A => `Math.ceil(${
    A
})`
}, {

name: "floor",
returnType: d.NUMBER,
argTypes: [d.NUMBER],
compute: A => Math.floor(A),
toJS: A => `Math.floor(${
    A
})`
}, {

name: "round",
returnType: d.NUMBER,
argTypes: [d.NUMBER],
compute: A => Math.round(A),
toJS: A => `Math.round(${
    A
})`
}, {

name: "left",
returnType: d.STRING,
argTypes: [d.STRING, d.NUMBER],
compute: (A, t) => A.substr(0, t),
toJS: (A, t) => `(${
    A
}).substr(0, (${
t
})))`
}, {

name: "right",
returnType: d.STRING,
argTypes: [d.STRING, d.NUMBER],
compute: (A, t) => A.substr(A.length - t),
toJS: (A, t) => `${
    A
}.substr(${
A
}.length-${
t
})`
}, {

name: "mid",
returnType: d.STRING,
argTypes: [d.STRING, d.NUMBER, d.NUMBER],
compute: (A, t, e) => A.substr(t - 1, e),
toJS: (A, t, e) => `${
    A
}.substr(${
t
}-1, ${
e
})`
}, {

name: "strtonum",
returnType: d.NUMBER,
argTypes: [d.STRING],
compute: A => Number.parseFloat(A),
toJS: A => `Number.parseFloat(${
    A
})`
}];
class iA extends $ {

    constructor(A, t, e, g) {

        super(A), this._args = t, this._compute = e, this._toJS = g
    }
toJS() {

    return this._toJS(...this._args.map((A => A.toJS())))
}
_getValueImpl() {

    return this._compute(...this._args.map((A => A.getValue())))
}
_setValueImpl(A) {

    throw new Error("Can not setValue to function")
}
}

function oA(A) {

    if (s(A)) return [];
    if (a(A)) return [A.name];
    if (B(A)) return oA(A.argument);
    if (E(A)) return [...oA(A.left), ...oA(A.right)];
    if (Q(A)) return [...oA(A.test), ...oA(A.consequent), ...oA(A.alternate)];
    if (function(A) {

        return "ArrayExpression"   == =  A.type
    }(A)) return Array.prototype.concat.apply([], A.elements.map((A => oA(A))));
if (function(A) {

    return "MemberExpression"   == =  A.type
}(A)) return oA(A.object);
if (function(A) {

    return "AssignmentExpression"   == =  A.type
}(A)) return [...oA(A.left), ...oA(A.right)];
if (c(A)) return Array.prototype.concat.apply([], A.arguments.flat().map((A => oA(A))));
throw new Error("Unsupported expression: " + A)
}

function rA(A, t = []) {

    let e = t.find((t => t.getType()   == =  A));
    if (e) return e;
    if (e = t.find((A => A.getType()   == =  d.ANY)), e) return e;
    if (A   == =  d.ANY  &&  t.length) return t[0];
    if (A   == =  d.STRING  &&  t[0].getType()   == =  d.NUMBER) return t[0];
    throw new Error(`Type not match, can't find type ${
        A
    }, from ${
    t.map((A=>A.getType()))
} with value: ${
t.map((A=>A.getValue()))
}`)
}

function CA(A, t) {

    if (s(A)) return W(A.value).map((t => new AA(t, A.value)));
    if (a(A)) return t ? [new gA(A.name, t.bind(void 0, A.name))] : CA({

        type: "Literal",
        value: A.name
    });
if (B(A)) {

    const e = CA(A.argument, t),
    g = [];
    return e.forEach((t => {

        const e = X([t.getType()], A.operator).returnType;
        if (g.find((A => A.getType()   == =  e))) throw new Error(`Can't parse data: ${
            A
        }, ambiguous type: ${
        e
    }`);
g.push(new tA(e, [t], A.operator))
})), g
}
if (E(A)) {

    const e = CA(A.left, t),
    g = CA(A.right, t),
    I = [];
    return e.forEach((t => {

        g.forEach((e => {

            const g = X([t.getType(), e.getType()], A.operator).returnType;
            if (I.find((A => A.getType()   == =  g))) throw new Error(`Can't parse data: ${
                A
            }, ambiguous type: ${
            g
        }`);
    I.push(new tA(g, [t, e], A.operator))
}))
})), I
}
if (Q(A)) {

    const e = CA(A.test, t),
    g = rA(d.BOOLEAN, e),
    I = CA(A.consequent, t),
    i = CA(A.alternate, t),
    o = I.map((A => A.getType())).filter((A => i.find((t => t.getType()   == =  A)))),
    r = o.map((A => new eA(A, g, I.find((t => t.getType()   == =  A)), i.find((t => t.getType()   == =  A)))));
    return I.length  &&  i.length  &&  (I[0].getType()  ! ==   d.ANY  &&  i[0].getType()  ! ==   d.ANY  ||  r.find((A => A.getType()   == =  d.ANY))  ||  r.push(new eA(d.ANY, g, I[0], i[0]))), r
}
if (c(A)) {

    const e = function(A) {

        const t = IA.find((t => t.name   == =  A));
        if (t) return t;
        throw new Error("Function not found: " + A)
    }(A.callee.name.toLocaleLowerCase()),
g = A.arguments.flat();
if (! function(A, t) {

    return "number"  ==  typeof A.argsNum ? A.argsNum   == =  t : A.argsNum instanceof Function ? A.argsNum(t) : !Array.isArray(A.argTypes)  ||  A.argTypes.length   == =  t
}(e, g.length)) throw new Error("Function args number not match: " + e.name);
return [new iA(e.returnType, g.map(((A, g) => rA(function(A, t) {

        return Array.isArray(A.argTypes) ? A.argTypes[t] : A.argTypes(t)
    }(e, g), CA(A, t)))), e.compute, e.toJS)]
}
throw new Error("Unsupported expression: " + A)
}
var eN_VARIABLE_VALUE_TYPE, eN_VARIABLE_TYPE, eN_VARIABLE_LIMIT_TYPE;

function BA(A) {

    switch (A) {

        case eN_VARIABLE_VALUE_TYPE.INTEGER:
        case eN_VARIABLE_VALUE_TYPE.FLOAT:
        return d.NUMBER;
        case eN_VARIABLE_VALUE_TYPE.BOOLEAN:
        return d.BOOLEAN;
        case eN_VARIABLE_VALUE_TYPE.STRING:
        return d.STRING;
        case eN_VARIABLE_VALUE_TYPE.MATERIIAL:
        return d.MATERIAL;
        case eN_VARIABLE_VALUE_TYPE.PROFILE:
        return d.PROFILE;
        default:
        return d.ANY
    }
}

function EA(A, t) {

    const e = t.getValue();
    return A   == =  eN_VARIABLE_VALUE_TYPE.INTEGER ? Math.round(e) : e
}

function getLiteralVariables(A) {

    const t = {
    };
return A.getAllElementsByCtor(variableElement).filter((A => (A.variableType   == =  eN_VARIABLE_TYPE.SYSTEM_VARIABLE  ||  A.variableType   == =  eN_VARIABLE_TYPE.CUSTOM_VARIABLE)  &&  A.limitType  ! ==   eN_VARIABLE_LIMIT_TYPE.EXPRESSION  &&  A.limitType  ! ==   eN_VARIABLE_LIMIT_TYPE.FIXED)).forEach((A => {

    t[A.name] = A
})), t
}

function getAllVariables(A) {

    const t = {
    };
return A.getAllElementsByCtor(variableElement).forEach((A => {

    t[A.name] = A
})), t
}

function getVariableElementByName(A, t) {

    return A.getAllElementsByCtor(variableElement).find((A => A.name   == =  t))
}

function getInfluencedEleByVaraibles(A, t) {

    const e = [],
    g = Object(C.syncTransact)(A, "修改变量值", (() => {

        for (const g of t) {

            const t = getVariableElementByName(A, g.name);
            C.DebugWarn.assert(t, "找不到变量", "tiansk", "2020-07-08"), t.edit(g), e.push(new C.PropertyId(t.id, Object(C.keyOf)("expression")))
        }
}));
if (g) return A.cacheForElementsGraph.propertyGraph.getInfluencedElements(e)
}(function(A) {

A.FLOAT = "FLOAT", A.INTEGER = "INTEGER", A.STRING = "STRING", A.BOOLEAN = "BOOLEAN", A.MATERIIAL = "MATERIIAL", A.PROFILE = "PROFILE"
})(eN_VARIABLE_VALUE_TYPE  ||  (eN_VARIABLE_VALUE_TYPE = {
})),
function(A) {

    A.SYSTEM_VARIABLE = "SYSTEM_VARIABLE", A.CUSTOM_VARIABLE = "CUSTOM_VAIABLE", A.MIDDLE_VARIABLE = "MIDDLE_VARIABLE", A.MESURE_VARIABLE = "MESURE_VARIABLE"
}(eN_VARIABLE_TYPE  ||  (eN_VARIABLE_TYPE = {
})),
function(A) {

    A.NONE = "NONE", A.INTERVAL = "INTERVAL", A.OPTIONS = "OPTIONS", A.INCREMENT = "INCREMENT", A.FIXED = "FIXED", A.EXPRESSION = "EXPRESSION"
}(eN_VARIABLE_LIMIT_TYPE  ||  (eN_VARIABLE_LIMIT_TYPE = {
}));
class dBPropertyExpression {

    constructor(A, t) {

        this.load({

            type: A,
            statement: t
        })
}
dump() {

    var A;
    return {

        type: this._type,
        statement: this._statement,
        value: null   == =  (A = this._value)  ||  void 0   == =  A ? void 0 : A.getValue()
    }
}
load(A = {
}) {

let t = !1;
return A.type  &&  (BA(A.type)  ! ==   BA(this._type)  &&  (t = !0), this._type = A.type), A.statement  &&  A.statement  ! ==   this._statement  &&  (this._statement = A.statement, t = !0), t  &&  (delete this._identifiers, delete this._value), this._statement  &&  (this._expression = D(this._statement)), this
}
clone() {

    return new dBPropertyExpression(this._type, this._statement)
}
getIdentifiers() {

    return this._identifiers  ||  (this._expression ? this._identifiers = oA(this._expression) : this._identifiers = []), this._identifiers
}
parseExpression(A) {

    if (this._value) return !0;
    if (!this._expression) return this._value = new AA(BA(this._type)), !0;
    const t = CA(this._expression, A);
    return this._value = rA(BA(this._type), t), !0
}
getValueObj() {

    if (!this._value) throw new Error("no value for this expression");
    return this._value
}
getValue() {

    return EA(this._type, this.getValueObj())
}
toJS() {

    return this.getValueObj().toJS()
}
getStatement() {

    return this._statement
}
getType() {

    return this._type
}
isLiteral() {

    return !!this._expression  &&  s(this._expression)
}
setStatement(A) {

    return this.load({

        statement: A
    })
}
}
class dBVariable extends C.DBElement {

    constructor() {

        super(...arguments), this.variableType = eN_VARIABLE_TYPE.CUSTOM_VARIABLE, this.gnodeKeys = [new C.GNodeKey], this.limitType = eN_VARIABLE_LIMIT_TYPE.NONE, this.defaultLimitType = eN_VARIABLE_LIMIT_TYPE.NONE, this.friendlyName = "", this.expressionName = "", this.expression = new dBPropertyExpression(eN_VARIABLE_VALUE_TYPE.FLOAT), this.minValue = 0, this.maxValue = 0, this.v0 = Number.POSITIVE_INFINITY, this.step = 0, this.options = [0], this.description = "", this.unit = ""
    }
}
let variableElement = class extends C.Element {

    init(A) {

        this._db.options.slice(0), this._db.variableType = A.variableType, this._db.name = A.name, this.edit(A)
    }
initMesure(A) {

    this._db.variableType = eN_VARIABLE_TYPE.MESURE_VARIABLE, this._db.gnodeKeys = A
}
edit(A) {

    this._db.expression = this._db.expression.clone().load({

        type: A.valueType,
        statement: A.expression
    }), A.limitType  &&  (this._db.limitType = A.limitType), A.defaultLimitType  &&  (this._db.defaultLimitType = A.defaultLimitType), A.friendlyName  &&  (this._db.friendlyName = A.friendlyName), A.expressionName  &&  (this._db.expressionName = A.expressionName), A.step  &&  (this._db.step = A.step), Array.isArray(A.options)  &&  (this._db.options = A.options), A.description  &&  (this._db.description = A.description), A.unit  &&  (this._db.unit = A.unit)
}
isLiteral() {

    return this._db.expression.isLiteral()
}
get variableType() {

    return this._db.variableType
}
get expression() {

    return this._db.expression
}
get friendlyName() {

    return this._db.friendlyName
}
get valueType() {

    return this.expression.getType()
}
get limitType() {

    return this._db.limitType
}
get defaultLimitType() {

    return this._db.defaultLimitType
}
get expressionName() {

    return this._db.expressionName
}
get minMaxValue() {

    return [this._db.minValue, this._db.maxValue]
}
clearV0() {

    this._db.v0 = Number.POSITIVE_INFINITY
}
get v0() {

    if (Number.isFinite(this._db.v0)) return this._db.v0
}
get expressionStatement() {

    return this.expression.getStatement()  ||  ""
}
get statementValue() {

    return this.expression.getValue()
}
get step() {

    return this._db.step
}
get options() {

    return this._db.options
}
get description() {

    return this._db.description
}
get unit() {

    return this._db.unit
}
update() {

    this._db.expression = this._db.expression.clone()
}
shouldShowInViewStatic() {

    return !1
}
getDependentSeekIds() {

    if (this.valueType   == =  eN_VARIABLE_VALUE_TYPE.PROFILE  ||  this.valueType   == =  eN_VARIABLE_VALUE_TYPE.MATERIIAL) return "string"  ==  typeof this.statementValue ? [this.statementValue] : void 0
}
};
variableElement = function(A, t, e, g) {

    var I, i = arguments.length,
    o = i < 3 ? t : null   == =  g ? g = Object.getOwnPropertyDescriptor(t, e) : g;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) o = Reflect.decorate(A, t, e, g);
    else
    for (var r = A.length - 1; r  >=  0; r--)(I = A[r])  &&  (o = (i < 3 ? I(o) : i > 3 ? I(t, e, o) : I(t, e))  ||  o);
    return i > 3  &&  o  &&  Object.defineProperty(t, e, o), o
}([Object(C.elementMeta)("VariableElement", dBVariable)], variableElement);
class fA extends C.DBElement {

    constructor() {

        super(...arguments), this.expression = new dBPropertyExpression(eN_VARIABLE_VALUE_TYPE.FLOAT), this.masterId = C.ElementId.INVALID, this.dbPropertyName = "", this.dbPropertyNameSecondKey = ""
    }
}
class pA extends C.BaseCalculator {

    constructor(A, t) {

        super(), this._masterDbPpNameAndSecondKey = A, this._expressionElement = t
    }
getInputPropertyIds() {

    return [this._expressionElement.db.genPropertyId("expression")]
}
getOutputProperty() {

    return this._masterDbPpNameAndSecondKey
}
execute() {

    let A;
    try {

        A = this._expressionElement.getExpression().getValue()
    } catch (A) {

    return !1
}
if (this._masterDbPpNameAndSecondKey.includes(".")) {

    const [t, e] = this._masterDbPpNameAndSecondKey.split(".");
    C.DebugWarn.assert(t  &&  e, "不能为空", "tiansk", "2020-07-14");
    const g = this._db[t];
    C.DebugWarn.assert(g instanceof Map  &&  g.size, "不能为空", "tiansk", "2020-07-14");
    const I = [...g.keys()][0],
    i = "number"  ==  typeof I,
    o = "string"  ==  typeof I;
    C.DebugWarn.assert(i  ||  o, "map的key只能是int或者string", "tiansk", "2020-07-14");
    const r = new Map(g.entries());
    return i ? r.set(Number.parseInt(e, 10), A) : r.set(e, A), this._db[t] = r, !0
}
return this._db[this._masterDbPpNameAndSecondKey] = A, !0
}
}
class wA extends C.BaseCalculator {

    constructor(A) {

        super(A)
    }
getOutputProperty() {

    return this._config.outPropertyName
}
getinputPropertyNames() {

    return this._config.inputPropertyNames
}
getInputPropertyIds() {

    const A = [];
    for (const t of this._config.inputPropertyNames) t.includes(".") ? A.push(new C.PropertyId(this._db.id, t)) : A.push(this._db.genPropertyId(t));
    return A
}
execute() {

    return !0
}
}
let slaveExpressionElement = class extends C.Element {

    init(A, t, e, g, I) {

        return this._db.masterId = A, this._db.dbPropertyName = t, this.setExpression(e, g, I), this
    }
shouldShowInViewStatic() {

    return !1
}
onLoad() {

    this.registerCalculatorForMaster()
}
getMasterId() {

    return this._db.masterId
}
registerMaster(A) {

    this._db.masterId = A, this.registerCalculatorForMaster()
}
getMaster() {

    return this.getDoc().getElementById(this._db.masterId)
}
getMasterPropertyName() {

    return this._db.dbPropertyName
}
getPropertyNameSecondKey() {

    return this._db.dbPropertyNameSecondKey
}
getExpression() {

    return this._db.expression
}
setExpression(A, t, e) {

    void 0  ! ==   e  &&  (this._db.dbPropertyNameSecondKey = e), this._db.expression = new dBPropertyExpression(A, t), this.registerCalculatorForMaster()
}
registerCalculatorForMaster() {

    const A = this.getMaster();
    if (A) {

        let t = this._db.dbPropertyName;
        if (this._db.dbPropertyNameSecondKey  &&  (t  +=  "." + this._db.dbPropertyNameSecondKey), A.registerCalculator(new pA(t, this)), this._db.dbPropertyNameSecondKey) {

            const e = [t],
            g = A.getRegisteredCalculator(this._db.dbPropertyName);
            g instanceof wA  &&  e.push(...g.getinputPropertyNames()), A.registerCalculator(new wA({

                outPropertyName: this._db.dbPropertyName,
                inputPropertyNames: e
            }))
    }
}
}
clearCalculatorForMaster() {

    const A = this.getMaster();
    if (!A) return;
    let t = this._db.dbPropertyName;
    if (this._db.dbPropertyNameSecondKey) {

        t  +=  "." + this._db.dbPropertyNameSecondKey, A.unRegisterCalculator(t);
        const e = this.getRegisteredCalculator(t);
        if (e instanceof wA) {

            const g = e.getinputPropertyNames(),
            I = g.findIndex((A => A   == =  t));
            I > -1  &&  g.splice(I), g.length ? A.registerCalculator(new wA({

                outPropertyName: this._db.dbPropertyName,
                inputPropertyNames: g
            })) : A.unRegisterCalculator(this._db.dbPropertyName)
    }
} else A.unRegisterCalculator(t)
}
clone() {

    return super.clone()
}
update() {

    this._db.expression = this._db.expression.clone()
}
};

function yA(A) {

    if (!A.startsWith("@")) return;
    const t = A.substring(1).split("."),
    e = Number.parseInt(t[0], 10),
    g = t[1];
    return Number.isNaN(e)  ||  "string"  !=  typeof t[1] ? void 0 : {

        id: e,
        ppName: g
    }
}

function mA(A, t) {

    var e, g;
    const I = yA(A),
    i = t.getElementById(I.id);
    let o;
    return o = i instanceof C.Instance ? null   == =  (g = null   == =  (e = i.getInstanceDoc())  ||  void 0   == =  e ? void 0 : e.getAllElementsByCtor(variableElement).find((A => A.name   == =  I.ppName)))  ||  void 0   == =  g ? void 0 : g.statementValue : i.db[I.ppName], new AA("number"  ==  typeof o ? d.NUMBER : "boolean"  ==  typeof o ? d.BOOLEAN : d.STRING, o)
}
slaveExpressionElement = function(A, t, e, g) {

    var I, i = arguments.length,
    o = i < 3 ? t : null   == =  g ? g = Object.getOwnPropertyDescriptor(t, e) : g;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) o = Reflect.decorate(A, t, e, g);
    else
    for (var r = A.length - 1; r  >=  0; r--)(I = A[r])  &&  (o = (i < 3 ? I(o) : i > 3 ? I(t, e, o) : I(t, e))  ||  o);
    return i > 3  &&  o  &&  Object.defineProperty(t, e, o), o
}([Object(C.elementMeta)("SlaveExpressionElement", fA)], slaveExpressionElement);
class slaveExpressionElementUtil {

    static updateExpression(A, t, e, g, I, i) {

        let o = slaveExpressionElementUtil.getExpressionElement(A, t, e.toString(), i);
        const r = D(I);
        if (s(r)) {

            if (! function(A, t) {

                const e = O.find((t => t.TYPE   == =  A));
                return !!e  &&  e.validate(t)
            }(BA(g), r.value)) return;
        o  &&  this.deleteExpression(o);
        const I = A.getElementById(t);
        if (C.DebugWarn.assert(I, "修改的element为空", "tiansk", "2020-06-08"), void 0  ! ==   i) {

            const A = I.db[e];
            C.DebugWarn.assert(A instanceof Map, `属性${
                e
            } 类型不是MAP`, "zhangchenxi", "2020-07-15");
        const t = new Map(A.entries());
        t.set(i, r.value), I.db[e] = t
    } else I.db[e] = r.value;
I.markGRepDirty()
} else o ? o.setExpression(g, I, i) : o = A.create(slaveExpressionElement).init(t, e, g, I, i)
}
static deleteExpression(A) {

    A.clearCalculatorForMaster(), A.getDoc().deleteElementsById(A.id)
}
static getExpression(A, t, e, g) {

    const I = slaveExpressionElementUtil.getExpressionElement(A, t, e, g);
    return null  ==  I ? void 0 : I.getExpression()
}
static getExpressionElement(A, t, e, g) {

    const I = A.getAllElementsByCtor(slaveExpressionElement).find((A => A.getMasterId().equals(t)  &&  A.getMasterPropertyName()   == =  e  &&  (!g  ||  g   == =  A.getPropertyNameSecondKey())));
    return I
}
static validateExpressionByValueType(A, t, e) {

    return this._validateExpression(A, t, e)
}
static validateExpressionByElementProperty(A, t, e, g) {

    return this._validateExpression(A.getDoc(), e, g, A, t)
}
static clearInvalidExpression(A) {

    const t = A.getAllElementsByCtor(slaveExpressionElement).filter((t => {

        const e = A.getElementById(t.getMasterId());
        if (!e) return !0;
        if (t.getPropertyNameSecondKey()) {

            return void 0   == =  e.db[t.getMasterPropertyName()].get(t.getPropertyNameSecondKey())
        }
    return !1
})).map((A => A.id));
A.deleteElementsById(...t)
}
static parseExpressionAndGetIdentifiers(A) {

    return oA(D(A))
}
static _validateExpression(A, t, e, g, I) {

    try {

        const i = t => {

            if (g instanceof variableElement  &&  I   == =  Object(C.keyOf)("expression")  &&  t   == =  g.name) throw new Error("Variable loop found");
            if (t.startsWith("@")) return mA(t, A);
            const e = A.filterElements().find((A => A instanceof variableElement  &&  A.name   == =  t)).expression.clone();
            return e.parseExpression(i), e.getValueObj()
        },
    o = CA(D(e), i);
    return {

        isValid: !0,
        value: EA(t, rA(BA(t), o))
    }
} catch (A) {

return {

    isValid: !1,
    errorMsg: "表达式有误"
}
}
}
}
class expressionCalculator extends C.BaseCalculator {

    constructor(A) {

        super(A)
    }
getMesureVariableInputPropertyIds() {

    if (this._db.variableType  ! ==   eN_VARIABLE_TYPE.MESURE_VARIABLE) return [];
    const A = [];
    return this._db.gnodeKeys.filter((A => A.isValid())).forEach((t => C.PropertyIdUtil.addIdToArrIfExist(this._db.getDoc(), t.eleId, Object(C.keyOf)("CALC_GRep"), A))), A
}
getInputPropertyIds() {

    if (this._db.variableType   == =  eN_VARIABLE_TYPE.MESURE_VARIABLE) return [...this.getMesureVariableInputPropertyIds(), this._db.genPropertyId("gnodeKeys")];
    const A = this._db[this._config.propertyName];
    if (!(A instanceof dBPropertyExpression)) return [];
    const t = getAllVariables(this._db.getDoc()),
    e = [];
    for (const g of A.getIdentifiers()) {

        const A = yA(g);
        if (A) {

            this._db.getDoc().getElementById(A.id) instanceof C.Instance ? C.PropertyIdUtil.addIdToArrIfExist(this._db.getDoc(), new C.ElementId(A.id), "CALC_originalGRep", e) : C.PropertyIdUtil.addIdToArrIfExist(this._db.getDoc(), new C.ElementId(A.id), A.ppName, e);
            continue
        }
    const I = t[g];
    I  &&  e.push(new C.PropertyId(I.id, "expression"))
}
return slaveExpressionElementUtil.getExpression(this._db.getDoc(), this._db.id, Object(C.keyOf)("v0"))  &&  e.push(this._db.genPropertyId("v0")), e
}
getOutputProperty() {

    return this._config.propertyName
}
execute() {

    if (this._db.variableType   == =  eN_VARIABLE_TYPE.MESURE_VARIABLE) return this.executeMesure();
    if (this._db.getDoc().debugMode.vUseV0  &&  this._db.variableType  ! ==   eN_VARIABLE_TYPE.MIDDLE_VARIABLE  &&  this._db.expression.getType()   == =  eN_VARIABLE_VALUE_TYPE.FLOAT  &&  Number.isFinite(this._db.v0)) return this._db.expression.setStatement(this._db.v0.toFixed(8)), this._db.expression.parseExpression(void 0), !0;
    const A = this._db[this._config.propertyName];
    if (!(A instanceof dBPropertyExpression)) return !1;
    const t = this._db.getDoc(),
    e = getAllVariables(t),
    g = A.getIdentifiers().find((A => {

        const g = yA(A);
        return g ? !t.getElementById(g.id) : !e[A]
    }));
return g ? (this._db.invalidInfo = "cant find " + g, !1) : A.parseExpression((A => A.startsWith("@") ? mA(A, t) : e[A].expression.getValueObj()))
}
executeMesure() {

    var A, t;
    let e;
    const g = this._db.gnodeKeys.filter((A => A.isValid())).map((A => A.getGNode(this._db.getDoc())));
    if (null   == =  (A = g[0])  ||  void 0   == =  A ? void 0 : A.isGEdge()) e = g[0].geo.getCurve().getLength();
    else if (null   == =  (t = g[0])  ||  void 0   == =  t ? void 0 : t.isGEdgeRef()) {

        const A = g[0].getOriginGNode().geo.getCurve().clone(),
        t = g[0].getMatrix();
        e = A.transform(t).getLength()
    } else if (2   == =  g.length  &&  g.every((A => (null  ==  A ? void 0 : A.isGFace())  ||  (null  ==  A ? void 0 : A.isGFaceRef())))) {

    const A = g[0].getFinalPlane(),
    t = g[1].getFinalPlane();
    if (!A  ||  !t  ||  !A.isParellel(t)) return !0;
    e = C.math.MathAlg.CalculateDistance.pointToSurface(A.getOrigin(), t)
}
return void 0   == =  e ? (this._db.invalidInfo = "invalid mesure variable", !0) : (this._db.expression.setStatement(e.toFixed(8)), this._db.limitType = eN_VARIABLE_LIMIT_TYPE.FIXED, this._db.expression.parseExpression(void 0), !0)
}
}
C.CalculatorMgr.getInstance().registerElementCalculator(variableElement, new expressionCalculator({

    propertyName: "expression"
}));
class invalidElementsManager {

    static getInstance() {

        return this._instance  ||  (this._instance = new invalidElementsManager), this._instance
    }
constructor() {

    this._invalidElementIds = new Set
}
update(A, t = !0) {

    this._invalidElementIds.clear();
    const e = A.getAllElementsByCtor(variableElement),
    g = new Set(e.map((A => A.name)));
    for (const A of e) A.expression.getIdentifiers().some((A => !g.has(A))) ? this._invalidElementIds.add(A.id.asInt()) : t  &&  A.update();
    for (const e of A.getAllElementsByCtor(slaveExpressionElement)) e.getExpression().getIdentifiers().some((A => !g.has(A))) ? this._invalidElementIds.add(e.getMasterId().asInt()) : t  &&  e.update()
}
isElementValid(A) {

    return !this._invalidElementIds.has(A.id.asInt())
}
hasInvalidElements() {

    return !!this._invalidElementIds.size
}
}
C.CalculatorMgr.getInstance().registerElementCalculator(slaveExpressionElement, new expressionCalculator({

    propertyName: "expression"
}));

function updateMinMaxV0(A, t) {

    var e;
    const g = A.getDoc(),
    I = A.id;
    t.minValue  &&  slaveExpressionElementUtil.updateExpression(g, I, "minValue", eN_VARIABLE_VALUE_TYPE.FLOAT, t.minValue), t.maxValue  &&  slaveExpressionElementUtil.updateExpression(g, I, "maxValue", eN_VARIABLE_VALUE_TYPE.FLOAT, t.maxValue);
    const i = null   == =  (e = t.v0)  ||  void 0   == =  e ? void 0 : e.trim();
    if (void 0  ! ==   i)
    if (i) slaveExpressionElementUtil.updateExpression(g, I, "v0", eN_VARIABLE_VALUE_TYPE.FLOAT, i);
    else {

        const t = slaveExpressionElementUtil.getExpressionElement(g, I, Object(C.keyOf)("v0"));
        t  &&  (slaveExpressionElementUtil.deleteExpression(t), A.clearV0())
    }
invalidElementsManager.getInstance().hasInvalidElements()  &&  invalidElementsManager.getInstance().update(g)
}
let editVariableCmd = class extends C.Cmd {

    execute(A) {

        return function(A, t, e, g) {

            function I(A) {

                return A instanceof e ? A : new e((function(t) {

                    t(A)
                }))
        }
    return new(e  ||  (e = Promise))((function(e, i) {

        function o(A) {

            try {

                C(g.next(A))
            } catch (A) {

            i(A)
        }
}

function r(A) {

    try {

        C(g.throw(A))
    } catch (A) {

    i(A)
}
}

function C(A) {

    A.done ? e(A.value) : I(A.value).then(o, r)
}
C((g = g.apply(A, t  ||  [])).next())
}))
}(this, void 0, void 0, (function*() {

const t = this.getCurrentDoc(),
e = t.filterElements((t => t instanceof variableElement  &&  t.name   == =  A.name))[0];
C.DebugWarn.assert(e, "找不到变量", "tiansk", "2020-07-08"), yield Object(C.transact)(t, "edit variable element", (() => {

    e.edit(A), updateMinMaxV0(e, A)
}))
}))
}
};
editVariableCmd = function(A, t, e, g) {

    var I, i = arguments.length,
    o = i < 3 ? t : null   == =  g ? g = Object.getOwnPropertyDescriptor(t, e) : g;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) o = Reflect.decorate(A, t, e, g);
    else
    for (var r = A.length - 1; r  >=  0; r--)(I = A[r])  &&  (o = (i < 3 ? I(o) : i > 3 ? I(t, e, o) : I(t, e))  ||  o);
    return i > 3  &&  o  &&  Object.defineProperty(t, e, o), o
}([Object(C.registerCmd)(C.ModelCmdIds.CMD_EDIT_VARIABLE)], editVariableCmd);
let createVariableCmd = class extends C.Cmd {

    execute(A) {

        return function(A, t, e, g) {

            function I(A) {

                return A instanceof e ? A : new e((function(t) {

                    t(A)
                }))
        }
    return new(e  ||  (e = Promise))((function(e, i) {

        function o(A) {

            try {

                C(g.next(A))
            } catch (A) {

            i(A)
        }
}

function r(A) {

    try {

        C(g.throw(A))
    } catch (A) {

    i(A)
}
}

function C(A) {

    A.done ? e(A.value) : I(A.value).then(o, r)
}
C((g = g.apply(A, t  ||  [])).next())
}))
}(this, void 0, void 0, (function*() {

const t = this.getCurrentDoc();
yield Object(C.transact)(t, "create variable element", (() => {

    const e = t.create(variableElement);
    e.init(A), updateMinMaxV0(e, A)
}))
}))
}
};
createVariableCmd = function(A, t, e, g) {

    var I, i = arguments.length,
    o = i < 3 ? t : null   == =  g ? g = Object.getOwnPropertyDescriptor(t, e) : g;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) o = Reflect.decorate(A, t, e, g);
    else
    for (var r = A.length - 1; r  >=  0; r--)(I = A[r])  &&  (o = (i < 3 ? I(o) : i > 3 ? I(t, e, o) : I(t, e))  ||  o);
    return i > 3  &&  o  &&  Object.defineProperty(t, e, o), o
}([Object(C.registerCmd)(C.ModelCmdIds.CMD_CREATE_VARIABLE)], createVariableCmd);
let makeDBPropertyToExpressionCmd = class extends C.Cmd {

    clearSelection() {

        return !1
    }
execute({

    elementId: A,
    propertyName: t,
    statement: e,
    variableValueType: g,
    propertyNameSecondKey: I
}) {

return function(A, t, e, g) {

    function I(A) {

        return A instanceof e ? A : new e((function(t) {

            t(A)
        }))
}
return new(e  ||  (e = Promise))((function(e, i) {

    function o(A) {

        try {

            C(g.next(A))
        } catch (A) {

        i(A)
    }
}

function r(A) {

    try {

        C(g.throw(A))
    } catch (A) {

    i(A)
}
}

function C(A) {

    A.done ? e(A.value) : I(A.value).then(o, r)
}
C((g = g.apply(A, t  ||  [])).next())
}))
}(this, void 0, void 0, (function*() {

const i = A  ||  C.Selection.getInstance().getSelectedElementIds()[0];
if (!i) return;
const o = this.getCurrentDoc();
yield Object(C.transact)(o, `将变量${
    t
}转为表达式`, (() => {

slaveExpressionElementUtil.updateExpression(this.getCurrentDoc(), new C.ElementId(i), t, g, e, I), invalidElementsManager.getInstance().hasInvalidElements()  &&  invalidElementsManager.getInstance().update(o)
}))
}))
}
};
makeDBPropertyToExpressionCmd = function(A, t, e, g) {

    var I, i = arguments.length,
    o = i < 3 ? t : null   == =  g ? g = Object.getOwnPropertyDescriptor(t, e) : g;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) o = Reflect.decorate(A, t, e, g);
    else
    for (var r = A.length - 1; r  >=  0; r--)(I = A[r])  &&  (o = (i < 3 ? I(o) : i > 3 ? I(t, e, o) : I(t, e))  ||  o);
    return i > 3  &&  o  &&  Object.defineProperty(t, e, o), o
}([Object(C.registerCmd)(C.ModelCmdIds.CMD_MAKE_DB_PROPERTY_TO_EXPRESSION)], makeDBPropertyToExpressionCmd);
var FA = function(A, t, e, g) {

    var I, i = arguments.length,
    o = i < 3 ? t : null   == =  g ? g = Object.getOwnPropertyDescriptor(t, e) : g;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) o = Reflect.decorate(A, t, e, g);
    else
    for (var r = A.length - 1; r  >=  0; r--)(I = A[r])  &&  (o = (i < 3 ? I(o) : i > 3 ? I(t, e, o) : I(t, e))  ||  o);
    return i > 3  &&  o  &&  Object.defineProperty(t, e, o), o
};
let myUndoCmd = class extends C.UndoCmd {

    executeSync() {

        super.executeSync();
        const A = this.getCurrentDoc();
        invalidElementsManager.getInstance().update(A, !1)
    }
};
myUndoCmd = FA([Object(C.registerCmd)(C.ModelCmdIds.CMD_UNDO)], myUndoCmd);
let myRedoCmd = class extends C.RedoCmd {

    executeSync() {

        super.executeSync();
        const A = this.getCurrentDoc();
        invalidElementsManager.getInstance().update(A, !1)
    }
};
myRedoCmd = FA([Object(C.registerCmd)(C.ModelCmdIds.CMD_REDO)], myRedoCmd)
},
0: function(A, t, e) {

    A.exports = e("/7QA")
},
"5cB9": function(A, t, e) {

    "use strict";
    var g = e("cey/"),
    I = e("TmnR"),
    i = e("NLtK");
    A.exports = function(A) {

        i.build({

            rule_ref: function(t) {

                if (!I.findRule(A, t.name)) throw new g('Rule "' + t.name + '" is not defined.', t.location)
            }
    })(A)
}
},
CQ5q: function(A, t, e) {

    "use strict";
    A.exports = {

        PUSH: 0,
        PUSH_UNDEFINED: 1,
        PUSH_NULL: 2,
        PUSH_FAILED: 3,
        PUSH_EMPTY_ARRAY: 4,
        PUSH_CURR_POS: 5,
        POP: 6,
        POP_CURR_POS: 7,
        POP_N: 8,
        NIP: 9,
        APPEND: 10,
        WRAP: 11,
        TEXT: 12,
        IF: 13,
        IF_ERROR: 14,
        IF_NOT_ERROR: 15,
        WHILE_NOT_ERROR: 16,
        MATCH_ANY: 17,
        MATCH_STRING: 18,
        MATCH_STRING_IC: 19,
        MATCH_REGEXP: 20,
        ACCEPT_N: 21,
        ACCEPT_STRING: 22,
        FAIL: 23,
        LOAD_SAVED_POS: 24,
        UPDATE_SAVED_POS: 25,
        CALL: 26,
        RULE: 27,
        SILENT_FAILS_ON: 28,
        SILENT_FAILS_OFF: 29
    }
},
Ctxw: function(A, t) {

    A.exports = __webpack_require__(379314)
},
NLtK: function(A, t, e) {

    "use strict";
    var g = e("YKw6"),
    I = e("aGnl"),
    i = {

        build: function(A) {

            function t(t) {

                return A[t.type].apply(null, arguments)
            }

        function e() {
        }

    function i(A) {

        var e = Array.prototype.slice.call(arguments, 1);
        t.apply(null, [A.expression].concat(e))
    }

function o(A) {

    return function(e) {

        var g = Array.prototype.slice.call(arguments, 1);
        I.each(e[A], (function(A) {

            t.apply(null, [A].concat(g))
        }))
}
}
var r = {

    grammar: function(A) {

        var e = Array.prototype.slice.call(arguments, 1);
        A.initializer  &&  t.apply(null, [A.initializer].concat(e)), I.each(A.rules, (function(A) {

            t.apply(null, [A].concat(e))
        }))
},
initializer: e,
rule: i,
named: i,
choice: o("alternatives"),
action: i,
sequence: o("elements"),
labeled: i,
text: i,
simple_and: i,
simple_not: i,
optional: i,
zero_or_more: i,
one_or_more: i,
group: i,
semantic_and: e,
semantic_not: e,
rule_ref: e,
literal: e,
class: e,
any: e
};
return g.defaults(A, r), t
}
};
A.exports = i
},
OAQX: function(module, exports, __nested_webpack_require_47311__) {

    "use strict";
    var arrays = __nested_webpack_require_47311__("aGnl"),
    objects = __nested_webpack_require_47311__("YKw6"),
    asts = __nested_webpack_require_47311__("TmnR"),
    op = __nested_webpack_require_47311__("CQ5q"),
    js = __nested_webpack_require_47311__("dnGh");

    function generateJS(ast, options) {

        function indent2(A) {

            return A.replace(/^(.+)$/gm, " $1")
        }

    function indent6(A) {

        return A.replace(/^(.+)$/gm, " $1")
    }

function indent10(A) {

    return A.replace(/^(.+)$/gm, " $1")
}

function generateTables() {

    return "size"   == =  options.optimize ? ["peg$consts = [", indent2(ast.consts.join(", \n")), "], ", "", "peg$bytecode = [", indent2(arrays.map(ast.rules, (function(A) {

                return 'peg$decode("' + js.stringEscape(arrays.map(A.bytecode, (function(A) {

                    return String.fromCharCode(A + 32)
                })).join("")) + '")'
        })).join(", \n")), "], "].join("\n") : arrays.map(ast.consts, (function(A, t) {

return "peg$c" + t + " = " + A + ", "
})).join("\n")
}

function generateRuleHeader(A, t) {

    var e = [];
    return e.push(""), options.trace  &&  e.push(["peg$tracer.trace({
            ", ' type: "rule.enter", ', " rule: " + A + ", ", " location: peg$computeLocation(startPos, startPos)", "
        });
    ", ""].join("\n")), options.cache  &&  (e.push(["var key = peg$currPos * " + ast.rules.length + " + " + t + ", ", " cached = peg$resultsCache[key];
    ", "", "if (cached) {
        ", " peg$currPos = cached.nextPos;
        ", ""].join("\n")), options.trace  &&  e.push(["if (cached.result  ! ==   peg$FAILED) {
            ", " peg$tracer.trace({
                ", ' type: "rule.match", ', " rule: " + A + ", ", " result: cached.result, ", " location: peg$computeLocation(startPos, peg$currPos)", "
            });
        ", "
    } else {
    ", " peg$tracer.trace({
        ", ' type: "rule.fail", ', " rule: " + A + ", ", " location: peg$computeLocation(startPos, startPos)", "
    });
", "
}", ""].join("\n")), e.push([" return cached.result;
", "
}", ""].join("\n"))), e.join("\n")
}

function generateRuleFooter(A, t) {

    var e = [];
    return options.cache  &&  e.push(["", "peg$resultsCache[key] = {

            nextPos: peg$currPos, result: " + t + "
        };
    "].join("\n")), options.trace  &&  e.push(["", "if (" + t + "  ! ==   peg$FAILED) {
        ", " peg$tracer.trace({
            ", ' type: "rule.match", ', " rule: " + A + ", ", " result: " + t + ", ", " location: peg$computeLocation(startPos, peg$currPos)", "
        });
    ", "
} else {
", " peg$tracer.trace({
    ", ' type: "rule.fail", ', " rule: " + A + ", ", " location: peg$computeLocation(startPos, startPos)", "
});
", "
}"].join("\n")), e.push(["", "return " + t + ";
"].join("\n")), e.join("\n")
}

function generateInterpreter() {

    var A = [];

    function t(A, t) {

        var e = t + 3,
        g = "bc[ip + " + (e - 2) + "]",
        I = "bc[ip + " + (e - 1) + "]";
        return ["ends.push(end);
            ", "ips.push(ip + " + e + " + " + g + " + " + I + ");
            ", "", "if (" + A + ") {
                ", " end = ip + " + e + " + " + g + ";
                ", " ip  +=  " + e + ";
                ", "
            } else {
            ", " end = ip + " + e + " + " + g + " + " + I + ";
            ", " ip  +=  " + e + " + " + g + ";
            ", "
        }", "", "break;
    "].join("\n")
}
return A.push(["function peg$decode(s) {
        ", " var bc = new Array(s.length), i;
        ", "", " for (i = 0; i < s.length; i++) {
            ", " bc[i] = s.charCodeAt(i) - 32;
            ", "
        }", "", " return bc;
    ", "
}", "", "function peg$parseRule(index) {
"].join("\n")), options.trace ? A.push([" var bc = peg$bytecode[index], ", " ip = 0, ", " ips = [], ", " end = bc.length, ", " ends = [], ", " stack = [], ", " startPos = peg$currPos, ", " params, i;
"].join("\n")) : A.push([" var bc = peg$bytecode[index], ", " ip = 0, ", " ips = [], ", " end = bc.length, ", " ends = [], ", " stack = [], ", " params, i;
"].join("\n")), A.push(indent2(generateRuleHeader("peg$ruleNames[index]", "index"))), A.push([" while (true) {
    ", " while (ip < end) {
        ", " switch (bc[ip]) {
            ", " case " + op.PUSH + ":", " stack.push(peg$consts[bc[ip + 1]]);
            ", " ip  +=  2;
            ", " break;
            ", "", " case " + op.PUSH_UNDEFINED + ":", " stack.push(void 0);
            ", " ip++;
            ", " break;
            ", "", " case " + op.PUSH_NULL + ":", " stack.push(null);
            ", " ip++;
            ", " break;
            ", "", " case " + op.PUSH_FAILED + ":", " stack.push(peg$FAILED);
            ", " ip++;
            ", " break;
            ", "", " case " + op.PUSH_EMPTY_ARRAY + ":", " stack.push([]);
            ", " ip++;
            ", " break;
            ", "", " case " + op.PUSH_CURR_POS + ":", " stack.push(peg$currPos);
            ", " ip++;
            ", " break;
            ", "", " case " + op.POP + ":", " stack.pop();
            ", " ip++;
            ", " break;
            ", "", " case " + op.POP_CURR_POS + ":", " peg$currPos = stack.pop();
            ", " ip++;
            ", " break;
            ", "", " case " + op.POP_N + ":", " stack.length  -=  bc[ip + 1];
            ", " ip  +=  2;
            ", " break;
            ", "", " case " + op.NIP + ":", " stack.splice(-2, 1);
            ", " ip++;
            ", " break;
            ", "", " case " + op.APPEND + ":", " stack[stack.length - 2].push(stack.pop());
            ", " ip++;
            ", " break;
            ", "", " case " + op.WRAP + ":", " stack.push(stack.splice(stack.length - bc[ip + 1], bc[ip + 1]));
            ", " ip  +=  2;
            ", " break;
            ", "", " case " + op.TEXT + ":", " stack.push(input.substring(stack.pop(), peg$currPos));
            ", " ip++;
            ", " break;
            ", "", " case " + op.IF + ":", indent10(t("stack[stack.length - 1]", 0)), "", " case " + op.IF_ERROR + ":", indent10(t("stack[stack.length - 1]   == =  peg$FAILED", 0)), "", " case " + op.IF_NOT_ERROR + ":", indent10(t("stack[stack.length - 1]  ! ==   peg$FAILED", 0)), "", " case " + op.WHILE_NOT_ERROR + ":", indent10(function(A) {

                var t = "bc[ip + 1]";
                return ["if (" + A + ") {
                        ", " ends.push(end);
                        ", " ips.push(ip);
                        ", "", " end = ip + 2 + " + t + ";
                        ", " ip  +=  2;
                        ", "
                    } else {
                    ", " ip  +=  2 + " + t + ";
                    ", "
                }", "", "break;
            "].join("\n")
    }("stack[stack.length - 1]  ! ==   peg$FAILED")), "", " case " + op.MATCH_ANY + ":", indent10(t("input.length > peg$currPos", 0)), "", " case " + op.MATCH_STRING + ":", indent10(t("input.substr(peg$currPos, peg$consts[bc[ip + 1]].length)   == =  peg$consts[bc[ip + 1]]", 1)), "", " case " + op.MATCH_STRING_IC + ":", indent10(t("input.substr(peg$currPos, peg$consts[bc[ip + 1]].length).toLowerCase()   == =  peg$consts[bc[ip + 1]]", 1)), "", " case " + op.MATCH_REGEXP + ":", indent10(t("peg$consts[bc[ip + 1]].test(input.charAt(peg$currPos))", 1)), "", " case " + op.ACCEPT_N + ":", " stack.push(input.substr(peg$currPos, bc[ip + 1]));
", " peg$currPos  +=  bc[ip + 1];
", " ip  +=  2;
", " break;
", "", " case " + op.ACCEPT_STRING + ":", " stack.push(peg$consts[bc[ip + 1]]);
", " peg$currPos  +=  peg$consts[bc[ip + 1]].length;
", " ip  +=  2;
", " break;
", "", " case " + op.FAIL + ":", " stack.push(peg$FAILED);
", " if (peg$silentFails   == =  0) {
    ", " peg$fail(peg$consts[bc[ip + 1]]);
    ", "
}", " ip  +=  2;
", " break;
", "", " case " + op.LOAD_SAVED_POS + ":", " peg$savedPos = stack[stack.length - 1 - bc[ip + 1]];
", " ip  +=  2;
", " break;
", "", " case " + op.UPDATE_SAVED_POS + ":", " peg$savedPos = peg$currPos;
", " ip++;
", " break;
", "", " case " + op.CALL + ":", indent10(function() {

    var A = "bc[ip + 3]";
    return ["params = bc.slice(ip + 4, ip + 4 + " + A + ");
        ", "for (i = 0; i < " + A + "; i++) {
            ", " params[i] = stack[stack.length - 1 - params[i]];
            ", "
        }", "", "stack.splice(", " stack.length - bc[ip + 2], ", " bc[ip + 2], ", " peg$consts[bc[ip + 1]].apply(null, params)", ");
    ", "", "ip  +=  4 + " + A + ";
    ", "break;
    "].join("\n")
}()), "", " case " + op.RULE + ":", " stack.push(peg$parseRule(bc[ip + 1]));
", " ip  +=  2;
", " break;
", "", " case " + op.SILENT_FAILS_ON + ":", " peg$silentFails++;
", " ip++;
", " break;
", "", " case " + op.SILENT_FAILS_OFF + ":", " peg$silentFails--;
", " ip++;
", " break;
", "", " default:", ' throw new Error("Invalid opcode: " + bc[ip] + ".");
', "
}", "
}", "", " if (ends.length > 0) {
", " end = ends.pop();
", " ip = ips.pop();
", "
} else {
", " break;
", "
}", "
}"].join("\n")), A.push(indent2(generateRuleFooter("peg$ruleNames[index]", "stack[0]"))), A.push("
}"), A.join("\n")
}

function generateRuleFunction(rule) {

    var parts = [],
    code;

    function c(A) {

        return "peg$c" + A
    }

function s(A) {

    return "s" + A
}
var stack = {

    sp: -1,
    maxSp: -1,
    push: function(A) {

        var t = s(++this.sp) + " = " + A + ";
        ";
        return this.sp > this.maxSp  &&  (this.maxSp = this.sp), t
    },
pop: function(A) {

    var t;
    return void 0   == =  A ? s(this.sp--) : (t = arrays.map(arrays.range(this.sp - A + 1, this.sp + 1), s), this.sp  -=  A, t)
},
top: function() {

    return s(this.sp)
},
index: function(A) {

    return s(this.sp - A)
}
};

function compile(bc) {

    var ip = 0,
    end = bc.length,
    parts = [],
    value;

    function compileCondition(A, t) {

        var e, g, I, i, o = t + 3,
        r = bc[ip + o - 2],
        C = bc[ip + o - 1],
        n = stack.sp;
        if (ip  +=  o, e = compile(bc.slice(ip, ip + r)), I = stack.sp, ip  +=  r, C > 0  &&  (stack.sp = n, g = compile(bc.slice(ip, ip + C)), i = stack.sp, ip  +=  C, I  ! ==   i)) throw new Error("Branches of a condition must move the stack pointer in the same way.");
        parts.push("if (" + A + ") {
            "), parts.push(indent2(e)), C > 0  &&  (parts.push("
        } else {
        "), parts.push(indent2(g))), parts.push("
    }")
}

function compileLoop(A) {

    var t, e, g = bc[ip + 2 - 1],
    I = stack.sp;
    if (ip  +=  2, t = compile(bc.slice(ip, ip + g)), e = stack.sp, ip  +=  g, e  ! ==   I) throw new Error("Body of a loop can't move the stack pointer.");
    parts.push("while (" + A + ") {
        "), parts.push(indent2(t)), parts.push("
    }")
}

function compileCall() {

    var A = bc[ip + 4 - 1],
    t = c(bc[ip + 1]) + "(" + arrays.map(bc.slice(ip + 4, ip + 4 + A), (function(A) {

        return stack.index(A)
    })).join(", ") + ")";
stack.pop(bc[ip + 2]), parts.push(stack.push(t)), ip  +=  4 + A
}
for (; ip < end;) switch (bc[ip]) {

    case op.PUSH:
    parts.push(stack.push(c(bc[ip + 1]))), ip  +=  2;
    break;
    case op.PUSH_CURR_POS:
    parts.push(stack.push("peg$currPos")), ip++;
    break;
    case op.PUSH_UNDEFINED:
    parts.push(stack.push("void 0")), ip++;
    break;
    case op.PUSH_NULL:
    parts.push(stack.push("null")), ip++;
    break;
    case op.PUSH_FAILED:
    parts.push(stack.push("peg$FAILED")), ip++;
    break;
    case op.PUSH_EMPTY_ARRAY:
    parts.push(stack.push("[]")), ip++;
    break;
    case op.POP:
    stack.pop(), ip++;
    break;
    case op.POP_CURR_POS:
    parts.push("peg$currPos = " + stack.pop() + ";
    "), ip++;
    break;
    case op.POP_N:
    stack.pop(bc[ip + 1]), ip  +=  2;
    break;
    case op.NIP:
    value = stack.pop(), stack.pop(), parts.push(stack.push(value)), ip++;
    break;
    case op.APPEND:
    value = stack.pop(), parts.push(stack.top() + ".push(" + value + ");
    "), ip++;
    break;
    case op.WRAP:
    parts.push(stack.push("[" + stack.pop(bc[ip + 1]).join(", ") + "]")), ip  +=  2;
    break;
    case op.TEXT:
    parts.push(stack.push("input.substring(" + stack.pop() + ", peg$currPos)")), ip++;
    break;
    case op.IF:
    compileCondition(stack.top(), 0);
    break;
    case op.IF_ERROR:
    compileCondition(stack.top() + "   == =  peg$FAILED", 0);
    break;
    case op.IF_NOT_ERROR:
    compileCondition(stack.top() + "  ! ==   peg$FAILED", 0);
    break;
    case op.WHILE_NOT_ERROR:
    compileLoop(stack.top() + "  ! ==   peg$FAILED", 0);
    break;
    case op.MATCH_ANY:
    compileCondition("input.length > peg$currPos", 0);
    break;
    case op.MATCH_STRING:
    compileCondition(eval(ast.consts[bc[ip + 1]]).length > 1 ? "input.substr(peg$currPos, " + eval(ast.consts[bc[ip + 1]]).length + ")   == =  " + c(bc[ip + 1]) : "input.charCodeAt(peg$currPos)   == =  " + eval(ast.consts[bc[ip + 1]]).charCodeAt(0), 1);
    break;
    case op.MATCH_STRING_IC:
    compileCondition("input.substr(peg$currPos, " + eval(ast.consts[bc[ip + 1]]).length + ").toLowerCase()   == =  " + c(bc[ip + 1]), 1);
    break;
    case op.MATCH_REGEXP:
    compileCondition(c(bc[ip + 1]) + ".test(input.charAt(peg$currPos))", 1);
    break;
    case op.ACCEPT_N:
    parts.push(stack.push(bc[ip + 1] > 1 ? "input.substr(peg$currPos, " + bc[ip + 1] + ")" : "input.charAt(peg$currPos)")), parts.push(bc[ip + 1] > 1 ? "peg$currPos  +=  " + bc[ip + 1] + ";
    " : "peg$currPos++;
    "), ip  +=  2;
    break;
    case op.ACCEPT_STRING:
    parts.push(stack.push(c(bc[ip + 1]))), parts.push(eval(ast.consts[bc[ip + 1]]).length > 1 ? "peg$currPos  +=  " + eval(ast.consts[bc[ip + 1]]).length + ";
    " : "peg$currPos++;
    "), ip  +=  2;
    break;
    case op.FAIL:
    parts.push(stack.push("peg$FAILED")), parts.push("if (peg$silentFails   == =  0) {

        peg$fail(" + c(bc[ip + 1]) + ");

    }"), ip  +=  2;
break;
case op.LOAD_SAVED_POS:
parts.push("peg$savedPos = " + stack.index(bc[ip + 1]) + ";
"), ip  +=  2;
break;
case op.UPDATE_SAVED_POS:
parts.push("peg$savedPos = peg$currPos;
"), ip++;
break;
case op.CALL:
compileCall();
break;
case op.RULE:
parts.push(stack.push("peg$parse" + ast.rules[bc[ip + 1]].name + "()")), ip  +=  2;
break;
case op.SILENT_FAILS_ON:
parts.push("peg$silentFails++;
"), ip++;
break;
case op.SILENT_FAILS_OFF:
parts.push("peg$silentFails--;
"), ip++;
break;
default:
throw new Error("Invalid opcode: " + bc[ip] + ".")
}
return parts.join("\n")
}
return code = compile(rule.bytecode), parts.push("function peg$parse" + rule.name + "() {
    "), options.trace ? parts.push([" var " + arrays.map(arrays.range(0, stack.maxSp + 1), s).join(", ") + ", ", " startPos = peg$currPos;
        "].join("\n")) : parts.push(" var " + arrays.map(arrays.range(0, stack.maxSp + 1), s).join(", ") + ";
    "), parts.push(indent2(generateRuleHeader('"' + js.stringEscape(rule.name) + '"', asts.indexOfRule(ast, rule.name)))), parts.push(indent2(code)), parts.push(indent2(generateRuleFooter('"' + js.stringEscape(rule.name) + '"', s(0)))), parts.push("
}"), parts.join("\n")
}

function generateToplevel() {

    var A, t, e, g, I, i = [];
    return i.push(["function peg$subclass(child, parent) {
            ", " function ctor() {

                this.constructor = child;

            }", " ctor.prototype = parent.prototype;
        ", " child.prototype = new ctor();
        ", "
    }", "", "function peg$SyntaxError(message, expected, found, location) {
    ", " this.message = message;
    ", " this.expected = expected;
    ", " this.found = found;
    ", " this.location = location;
    ", ' this.name = "SyntaxError";
    ', "", ' if (typeof Error.captureStackTrace   == =  "function") {
        ', " Error.captureStackTrace(this, peg$SyntaxError);
        ", "
    }", "
}", "", "peg$subclass(peg$SyntaxError, Error);
", "", "peg$SyntaxError.buildMessage = function(expected, found) {
    ", " var DESCRIBE_EXPECTATION_FNS = {
        ", " literal: function(expectation) {
            ", ' return "\\"" + literalEscape(expectation.text) + "\\"";
            ', "
        }, ", "", ' "class": function(expectation) {
        ', ' var escapedParts = "", ', " i;
        ", "", " for (i = 0; i < expectation.parts.length; i++) {
            ", " escapedParts  +=  expectation.parts[i] instanceof Array", ' ? classEscape(expectation.parts[i][0]) + "-" + classEscape(expectation.parts[i][1])', " : classEscape(expectation.parts[i]);
            ", "
        }", "", ' return "[" + (expectation.inverted ? "^" : "") + escapedParts + "]";
    ', "
}, ", "", " any: function(expectation) {
", ' return "any character";
', "
}, ", "", " end: function(expectation) {
", ' return "end of input";
', "
}, ", "", " other: function(expectation) {
", " return expectation.description;
", "
}", "
};
", "", " function hex(ch) {
    ", " return ch.charCodeAt(0).toString(16).toUpperCase();
    ", "
}", "", " function literalEscape(s) {
", " return s", " .replace(/\\\\/g, '\\\\\\\\')", " .replace(/\"/g, '\\\\\"')", " .replace(/\\0/g, '\\\\0')", " .replace(/\\t/g, '\\\\t')", " .replace(/\\n/g, '\\\\n')", " .replace(/\\r/g, '\\\\r')", " .replace(/[\\x00-\\x0F]/g, function(ch) {

    return '\\\\x0' + hex(ch);

})", " .replace(/[\\x10-\\x1F\\x7F-\\x9F]/g, function(ch) {

return '\\\\x' + hex(ch);

});
", "
}", "", " function classEscape(s) {
", " return s", " .replace(/\\\\/g, '\\\\\\\\')", " .replace(/\\]/g, '\\\\]')", " .replace(/\\^/g, '\\\\^')", " .replace(/-/g, '\\\\-')", " .replace(/\\0/g, '\\\\0')", " .replace(/\\t/g, '\\\\t')", " .replace(/\\n/g, '\\\\n')", " .replace(/\\r/g, '\\\\r')", " .replace(/[\\x00-\\x0F]/g, function(ch) {

return '\\\\x0' + hex(ch);

})", " .replace(/[\\x10-\\x1F\\x7F-\\x9F]/g, function(ch) {

return '\\\\x' + hex(ch);

});
", "
}", "", " function describeExpectation(expectation) {
", " return DESCRIBE_EXPECTATION_FNS[expectation.type](expectation);
", "
}", "", " function describeExpected(expected) {
", " var descriptions = new Array(expected.length), ", " i, validate;
", "", " for (i = 0; i < expected.length; i++) {
    ", " descriptions[i] = describeExpectation(expected[i]);
    ", "
}", "", " descriptions.sort();
", "", " if (descriptions.length > 0) {
    ", " for (i = 1, validate = 1; i < descriptions.length; i++) {
        ", " if (descriptions[i - 1]  ! ==   descriptions[i]) {
            ", " descriptions[validate] = descriptions[i];
            ", " validate++;
            ", "
        }", "
}", " descriptions.length = validate;
", "
}", "", " switch (descriptions.length) {
", " case 1:", " return descriptions[0];
", "", " case 2:", ' return descriptions[0] + " or " + descriptions[1];
', "", " default:", ' return descriptions.slice(0, -1).join(", ")', ' + ", or "', " + descriptions[descriptions.length - 1];
", "
}", "
}", "", " function describeFound(found) {
", ' return found ? "\\"" + literalEscape(found) + "\\"" : "end of input";
', "
}", "", ' return "Expected " + describeExpected(expected) + " but " + describeFound(found) + " found.";
', "
};
", ""].join("\n")), options.trace  &&  i.push(["function peg$DefaultTracer() {
    ", " this.indentLevel = 0;
    ", "
}", "", "peg$DefaultTracer.prototype.trace = function(event) {
", " var that = this;
", "", " function log(event) {
    ", " function repeat(string, n) {
        ", ' var result = "", i;
        ', "", " for (i = 0; i < n; i++) {
            ", " result  +=  string;
            ", "
        }", "", " return result;
    ", "
}", "", " function pad(string, length) {
", ' return string + repeat(" ", length - string.length);
', "
}", "", ' if (typeof console   == =  "object") {
', " console.log(", ' event.location.start.line + ":" + event.location.start.column + "-"', ' + event.location.end.line + ":" + event.location.end.column + " "', ' + pad(event.type, 10) + " "', ' + repeat(" ", that.indentLevel) + event.rule', " );
", "
}", "
}", "", " switch (event.type) {
", ' case "rule.enter":', " log(event);
", " this.indentLevel++;
", " break;
", "", ' case "rule.match":', " this.indentLevel--;
", " log(event);
", " break;
", "", ' case "rule.fail":', " this.indentLevel--;
", " log(event);
", " break;
", "", " default:", ' throw new Error("Invalid event type: " + event.type + ".");
', "
}", "
};
", ""].join("\n")), i.push(["function peg$parse(input, options) {
    ", " options = options  ! ==   void 0 ? options : {
    };
", "", " var peg$FAILED = {
}, ", ""].join("\n")), "size"   == =  options.optimize ? (A = "{

" + arrays.map(options.allowedStartRules, (function(A) {

    return A + ": " + asts.indexOfRule(ast, A)
})).join(", ") + "
}", t = asts.indexOfRule(ast, options.allowedStartRules[0]), i.push([" peg$startRuleIndices = " + A + ", ", " peg$startRuleIndex = " + t + ", "].join("\n"))) : (e = "{

" + arrays.map(options.allowedStartRules, (function(A) {

    return A + ": peg$parse" + A
})).join(", ") + "
}", g = "peg$parse" + options.allowedStartRules[0], i.push([" peg$startRuleFunctions = " + e + ", ", " peg$startRuleFunction = " + g + ", "].join("\n"))), i.push(""), i.push(indent6(generateTables())), i.push(["", " peg$currPos = 0, ", " peg$savedPos = 0, ", " peg$posDetailsCache = [{

        line: 1, column: 1
    }], ", " peg$maxFailPos = 0, ", " peg$maxFailExpected = [], ", " peg$silentFails = 0, ", ""].join("\n")), options.cache  &&  i.push([" peg$resultsCache = {
}, ", ""].join("\n")), options.trace  &&  ("size"   == =  options.optimize  &&  (I = "[" + arrays.map(ast.rules, (function(A) {

return '"' + js.stringEscape(A.name) + '"'
})).join(", ") + "]", i.push([" peg$ruleNames = " + I + ", ", ""].join("\n"))), i.push([' peg$tracer = "tracer" in options ? options.tracer : new peg$DefaultTracer(), ', ""].join("\n"))), i.push([" peg$result;
", ""].join("\n")), "size"   == =  options.optimize ? i.push([' if ("startRule" in options) {
    ', " if (!(options.startRule in peg$startRuleIndices)) {
        ", ' throw new Error("Can\'t start parsing from rule \\"" + options.startRule + "\\".");
        ', "
    }", "", " peg$startRuleIndex = peg$startRuleIndices[options.startRule];
", "
}"].join("\n")) : i.push([' if ("startRule" in options) {
', " if (!(options.startRule in peg$startRuleFunctions)) {
    ", ' throw new Error("Can\'t start parsing from rule \\"" + options.startRule + "\\".");
    ', "
}", "", " peg$startRuleFunction = peg$startRuleFunctions[options.startRule];
", "
}"].join("\n")), i.push(["", " function text() {
", " return input.substring(peg$savedPos, peg$currPos);
", "
}", "", " function location() {
", " return peg$computeLocation(peg$savedPos, peg$currPos);
", "
}", "", " function expected(description, location) {
", " location = location  ! ==   void 0 ? location : peg$computeLocation(peg$savedPos, peg$currPos)", "", " throw peg$buildStructuredError(", " [peg$otherExpectation(description)], ", " input.substring(peg$savedPos, peg$currPos), ", " location", " );
", "
}", "", " function error(message, location) {
", " location = location  ! ==   void 0 ? location : peg$computeLocation(peg$savedPos, peg$currPos)", "", " throw peg$buildSimpleError(message, location);
", "
}", "", " function peg$literalExpectation(text, ignoreCase) {
", ' return {

    type: "literal", text: text, ignoreCase: ignoreCase
};
', "
}", "", " function peg$classExpectation(parts, inverted, ignoreCase) {
", ' return {

    type: "class", parts: parts, inverted: inverted, ignoreCase: ignoreCase
};
', "
}", "", " function peg$anyExpectation() {
", ' return {

    type: "any"
};
', "
}", "", " function peg$endExpectation() {
", ' return {

    type: "end"
};
', "
}", "", " function peg$otherExpectation(description) {
", ' return {

    type: "other", description: description
};
', "
}", "", " function peg$computePosDetails(pos) {
", " var details = peg$posDetailsCache[pos], oPERATORS;
", "", " if (details) {
    ", " return details;
    ", "
} else {
", " oPERATORS = pos - 1;
", " while (!peg$posDetailsCache[oPERATORS]) {
    ", " oPERATORS--;
    ", "
}", "", " details = peg$posDetailsCache[oPERATORS];
", " details = {
    ", " line: details.line, ", " column: details.column", "
};
", "", " while (oPERATORS < pos) {
    ", " if (input.charCodeAt(oPERATORS)   == =  10) {
        ", " details.line++;
        ", " details.column = 1;
        ", "
    } else {
    ", " details.column++;
    ", "
}", "", " oPERATORS++;
", "
}", "", " peg$posDetailsCache[pos] = details;
", " return details;
", "
}", "
}", "", " function peg$computeLocation(startPos, endPos) {
", " var startPosDetails = peg$computePosDetails(startPos), ", " endPosDetails = peg$computePosDetails(endPos);
", "", " return {
    ", " start: {
        ", " offset: startPos, ", " line: startPosDetails.line, ", " column: startPosDetails.column", "
    }, ", " end: {
    ", " offset: endPos, ", " line: endPosDetails.line, ", " column: endPosDetails.column", "
}", "
};
", "
}", "", " function peg$fail(expected) {
", " if (peg$currPos < peg$maxFailPos) {

    return;

}", "", " if (peg$currPos > peg$maxFailPos) {
", " peg$maxFailPos = peg$currPos;
", " peg$maxFailExpected = [];
", "
}", "", " peg$maxFailExpected.push(expected);
", "
}", "", " function peg$buildSimpleError(message, location) {
", " return new peg$SyntaxError(message, null, null, location);
", "
}", "", " function peg$buildStructuredError(expected, found, location) {
", " return new peg$SyntaxError(", " peg$SyntaxError.buildMessage(expected, found), ", " expected, ", " found, ", " location", " );
", "
}", ""].join("\n")), "size"   == =  options.optimize ? (i.push(indent2(generateInterpreter())), i.push("")) : arrays.each(ast.rules, (function(A) {

i.push(indent2(generateRuleFunction(A))), i.push("")
})), ast.initializer  &&  (i.push(indent2(ast.initializer.code)), i.push("")), "size"   == =  options.optimize ? i.push(" peg$result = peg$parseRule(peg$startRuleIndex);
") : i.push(" peg$result = peg$startRuleFunction();
"), i.push(["", " if (peg$result  ! ==   peg$FAILED  &&  peg$currPos   == =  input.length) {
        ", " return peg$result;
        ", "
    } else {
    ", " if (peg$result  ! ==   peg$FAILED  &&  peg$currPos < input.length) {
        ", " peg$fail(peg$endExpectation());
        ", "
    }", "", " throw peg$buildStructuredError(", " peg$maxFailExpected, ", " peg$maxFailPos < input.length ? input.charAt(peg$maxFailPos) : null, ", " peg$maxFailPos < input.length", " ? peg$computeLocation(peg$maxFailPos, peg$maxFailPos + 1)", " : peg$computeLocation(peg$maxFailPos, peg$maxFailPos)", " );
", "
}", "
}"].join("\n")), i.join("\n")
}

function generateWrapper(A) {

    function t() {

        return ["/*", " * Generated by PEG.js 0.10.0.", " *", " * http://pegjs.org/", " */"].join("\n")
    }

function e() {

    return options.trace ? ["{
            ", " SyntaxError: peg$SyntaxError, ", " DefaultTracer: peg$DefaultTracer, ", " parse: peg$parse", "
        }"].join("\n") : ["{
        ", " SyntaxError: peg$SyntaxError, ", " parse: peg$parse", "
    }"].join("\n")
}
return {

    bare: function() {

        return [t(), "(function() {
                ", ' "use strict";
                ', "", indent2(A), "", indent2("return " + e() + ";
                "), "
            })()"].join("\n")
},
commonjs: function() {

    var g = [],
    I = objects.keys(options.dependencies),
    i = arrays.map(I, (function(A) {

        return A + ' = require("' + js.stringEscape(options.dependencies[A]) + '")'
    }));
return g.push([t(), "", '"use strict";
    ', ""].join("\n")), i.length > 0  &&  (g.push("var " + i.join(", ") + ";
"), g.push("")), g.push([A, "", "module.exports = " + e() + ";
    ", ""].join("\n")), g.join("\n")
},
amd: function() {

    var g = objects.values(options.dependencies),
    I = objects.keys(options.dependencies),
    i = "[" + arrays.map(g, (function(A) {

            return '"' + js.stringEscape(A) + '"'
        })).join(", ") + "]",
o = I.join(", ");
return [t(), "define(" + i + ", function(" + o + ") {
        ", ' "use strict";
        ', "", indent2(A), "", indent2("return " + e() + ";
        "), "
    });
", ""].join("\n")
},
globals: function() {

    return [t(), "(function(root) {
            ", ' "use strict";
            ', "", indent2(A), "", indent2("root." + options.exportVar + " = " + e() + ";
            "), "
        })(this);
    ", ""].join("\n")
},
umd: function() {

    var g = [],
    I = objects.values(options.dependencies),
    i = objects.keys(options.dependencies),
    o = "[" + arrays.map(I, (function(A) {

            return '"' + js.stringEscape(A) + '"'
        })).join(", ") + "]",
r = arrays.map(I, (function(A) {

    return 'require("' + js.stringEscape(A) + '")'
})).join(", "),
C = i.join(", ");
return g.push([t(), "(function(root, factory) {
        ", ' if (typeof define   == =  "function"  &&  define.amd) {
            ', " define(" + o + ", factory);
            ", '
        } else if (typeof module   == =  "object"  &&  module.exports) {
        ', " module.exports = factory(" + r + ");
        "].join("\n")), null  ! ==   options.exportVar  &&  g.push(["
    } else {
    ", " root." + options.exportVar + " = factory();
    "].join("\n")), g.push(["
}", "
})(this, function(" + C + ") {
", ' "use strict";
', "", indent2(A), "", indent2("return " + e() + ";
"), "
});
", ""].join("\n")), g.join("\n")
}
}[options.format]()
}
ast.code = generateWrapper(generateToplevel())
}
module.exports = generateJS
},
TmnR: function(A, t, e) {

    "use strict";
    var g = e("aGnl"),
    I = e("NLtK"),
    i = {

        findRule: function(A, t) {

            return g.find(A.rules, (function(A) {

                return A.name   == =  t
            }))
    },
indexOfRule: function(A, t) {

    return g.indexOf(A.rules, (function(A) {

        return A.name   == =  t
    }))
},
alwaysConsumesOnSuccess: function(A, t) {

    function e() {

        return !0
    }

function o() {

    return !1
}

function r(A) {

    return C(A.expression)
}
var C = I.build({

    rule: r,
    named: r,
    choice: function(A) {

        return g.every(A.alternatives, C)
    },
action: r,
sequence: function(A) {

    return g.some(A.elements, C)
},
labeled: r,
text: r,
simple_and: o,
simple_not: o,
optional: o,
zero_or_more: o,
one_or_more: r,
group: r,
semantic_and: o,
semantic_not: o,
rule_ref: function(t) {

    return C(i.findRule(A, t.name))
},
literal: function(A) {

    return ""  ! ==   A.value
},
class: e,
any: e
});
return C(t)
}
};
A.exports = i
},
"Vu+2": function(A, t, e) {

    "use strict";
    var g = e("aGnl"),
    I = e("NLtK");
    A.exports = function(A, t) {

        function e(A, t, e) {

            var g = I.build({

                rule_ref: function(A) {

                    A.name   == =  t  &&  (A.name = e)
                }
        });
    g(A)
}
var i = [];
g.each(A.rules, (function(I, o) {

    (function(A) {

        return "rule"   == =  A.type  &&  "rule_ref"   == =  A.expression.type
    })(I)  &&  (e(A, I.name, I.expression.name), g.contains(t.allowedStartRules, I.name)  ||  i.push(o))
})), i.reverse(), g.each(i, (function(t) {

A.rules.splice(t, 1)
}))
}
},
WGuF: function(A, t, e) {

    "use strict";
    A.exports = {

        subclass: function(A, t) {

            function e() {

                this.constructor = A
            }
        e.prototype = t.prototype, A.prototype = new e
    }
}
},
YKw6: function(A, t, e) {

    "use strict";
    A.exports = {

        keys: function(A) {

            var t, e = [];
            for (t in A) A.hasOwnProperty(t)  &&  e.push(t);
            return e
        },
    values: function(A) {

        var t, e = [];
        for (t in A) A.hasOwnProperty(t)  &&  e.push(A[t]);
        return e
    },
clone: function(A) {

    var t, e = {
    };
for (t in A) A.hasOwnProperty(t)  &&  (e[t] = A[t]);
return e
},
defaults: function(A, t) {

    var e;
    for (e in t) t.hasOwnProperty(e)  &&  (e in A  ||  (A[e] = t[e]))
}
}
},
aGnl: function(A, t, e) {

    "use strict";
    var g = {

        range: function(A, t) {

            var e, g, I = t - A,
            i = new Array(I);
            for (e = 0, g = A; e < I; e++, g++) i[e] = g;
            return i
        },
    find: function(A, t) {

        var e, g = A.length;
        if ("function"  ==  typeof t) {

            for (e = 0; e < g; e++)
            if (t(A[e])) return A[e]
        } else
    for (e = 0; e < g; e++)
    if (A[e]   == =  t) return A[e]
},
indexOf: function(A, t) {

    var e, g = A.length;
    if ("function"  ==  typeof t) {

        for (e = 0; e < g; e++)
        if (t(A[e])) return e
    } else
for (e = 0; e < g; e++)
if (A[e]   == =  t) return e;
return -1
},
contains: function(A, t) {

    return -1  ! ==   g.indexOf(A, t)
},
each: function(A, t) {

    var e, g = A.length;
    for (e = 0; e < g; e++) t(A[e], e)
},
map: function(A, t) {

    var e, g = A.length,
    I = new Array(g);
    for (e = 0; e < g; e++) I[e] = t(A[e], e);
    return I
},
pluck: function(A, t) {

    return g.map(A, (function(A) {

        return A[t]
    }))
},
every: function(A, t) {

    var e, g = A.length;
    for (e = 0; e < g; e++)
    if (!t(A[e])) return !1;
    return !0
},
some: function(A, t) {

    var e, g = A.length;
    for (e = 0; e < g; e++)
    if (t(A[e])) return !0;
    return !1
}
};
A.exports = g
},
aftE: function(module, exports, __nested_webpack_require_76007__) {

    "use strict";
    var arrays = __nested_webpack_require_76007__("aGnl"),
    objects = __nested_webpack_require_76007__("YKw6"),
    compiler = {

        visitor: __nested_webpack_require_76007__("NLtK"),
        passes: {

            check: {

                reportUndefinedRules: __nested_webpack_require_76007__("5cB9"),
                reportDuplicateRules: __nested_webpack_require_76007__("dTQy"),
                reportDuplicateLabels: __nested_webpack_require_76007__("qJq4"),
                reportInfiniteRecursion: __nested_webpack_require_76007__("validate/wA"),
                reportInfiniteRepetition: __nested_webpack_require_76007__("vdsM")
            },
        transform: {

            removeProxyRules: __nested_webpack_require_76007__("Vu+2")
        },
    generate: {

        generateBytecode: __nested_webpack_require_76007__("lX3Z"),
        generateJS: __nested_webpack_require_76007__("OAQX")
    }
},
compile: function(ast, passes, options) {

    var stage;
    for (stage in options = void 0  ! ==   options ? options : {
    }, options = objects.clone(options), objects.defaults(options, {

    allowedStartRules: [ast.rules[0].name],
    cache: !1,
    dependencies: {
    },
exportVar: null,
format: "bare",
optimize: "speed",
output: "parser",
trace: !1
}), passes) passes.hasOwnProperty(stage)  &&  arrays.each(passes[stage], (function(A) {

A(ast, options)
}));
switch (options.output) {

    case "parser":
    return eval(ast.code);
    case "source":
    return ast.code
}
}
};
module.exports = compiler
},
"cey/": function(A, t, e) {

    "use strict";

    function g(A, t) {

        this.name = "GrammarError", this.message = A, this.location = t, "function"  ==  typeof Error.captureStackTrace  &&  Error.captureStackTrace(this, g)
    }
e("WGuF").subclass(g, Error), A.exports = g
},
dTQy: function(A, t, e) {

    "use strict";
    var g = e("cey/"),
    I = e("NLtK");
    A.exports = function(A) {

        var t = {
        },
    e = I.build({

        rule: function(A) {

            if (t.hasOwnProperty(A.name)) throw new g('Rule "' + A.name + '" is already defined at line ' + t[A.name].start.line + ", column " + t[A.name].start.column + ".", A.location);
            t[A.name] = A.location
        }
});
e(A)
}
},
dnGh: function(A, t, e) {

    "use strict";

    function g(A) {

        return A.charCodeAt(0).toString(16).toUpperCase()
    }
var I = {

    stringEscape: function(A) {

        return A.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\0/g, "\\0").replace(/\x08/g, "\\oPERATORS").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\tYPE/g, "\\tYPE").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, (function(A) {

            return "\\x0" + g(A)
        })).replace(/[\x10-\x1F\x7F-\xFF]/g, (function(A) {

        return "\\x" + g(A)
    })).replace(/[\u0100-\u0FFF]/g, (function(A) {

    return "\\u0" + g(A)
})).replace(/[\u1000-\uFFFF]/g, (function(A) {

return "\\u" + g(A)
}))
},
regexpClassEscape: function(A) {

    return A.replace(/\\/g, "\\\\").replace(/\//g, "\\/").replace(/\]/g, "\\]").replace(/\^/g, "\\^").replace(/-/g, "\\-").replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\v/g, "\\x0B").replace(/\tYPE/g, "\\tYPE").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, (function(A) {

return "\\x0" + g(A)
})).replace(/[\x10-\x1F\x7F-\xFF]/g, (function(A) {

return "\\x" + g(A)
})).replace(/[\u0100-\u0FFF]/g, (function(A) {

return "\\u0" + g(A)
})).replace(/[\u1000-\uFFFF]/g, (function(A) {

return "\\u" + g(A)
}))
}
};
A.exports = I
},
hoec: function(A, t, e) {

    "use strict";

    function g(A, t, e, I) {

        this.message = A, this.expected = t, this.found = e, this.location = I, this.name = "SyntaxError", "function"  ==  typeof Error.captureStackTrace  &&  Error.captureStackTrace(this, g)
    }(function(A, t) {

    function e() {

        this.constructor = A
    }
e.prototype = t.prototype, A.prototype = new e
})(g, Error), g.buildMessage = function(A, t) {

var e = {

    literal: function(A) {

        return '"' + I(A.text) + '"'
    },
class: function(A) {

    var t, e = "";
    for (t = 0; t < A.parts.length; t++) e  +=  A.parts[t] instanceof Array ? i(A.parts[t][0]) + "-" + i(A.parts[t][1]) : i(A.parts[t]);
    return "[" + (A.inverted ? "^" : "") + e + "]"
},
any: function(A) {

    return "any character"
},
end: function(A) {

    return "end of input"
},
other: function(A) {

    return A.description
}
};

function g(A) {

    return A.charCodeAt(0).toString(16).toUpperCase()
}

function I(A) {

    return A.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, (function(A) {

        return "\\x0" + g(A)
    })).replace(/[\x10-\x1F\x7F-\x9F]/g, (function(A) {

    return "\\x" + g(A)
}))
}

function i(A) {

    return A.replace(/\\/g, "\\\\").replace(/\]/g, "\\]").replace(/\^/g, "\\^").replace(/-/g, "\\-").replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, (function(A) {

return "\\x0" + g(A)
})).replace(/[\x10-\x1F\x7F-\x9F]/g, (function(A) {

return "\\x" + g(A)
}))
}

function o(A) {

    return e[A.type](A)
}
return "Expected " + function(A) {

    var t, e, g = new Array(A.length);
    for (t = 0; t < A.length; t++) g[t] = o(A[t]);
    if (g.sort(), g.length > 0) {

        for (t = 1, e = 1; t < g.length; t++) g[t - 1]  ! ==   g[t]  &&  (g[e] = g[t], e++);
        g.length = e
    }
switch (g.length) {

    case 1:
    return g[0];
    case 2:
    return g[0] + " or " + g[1];
    default:
    return g.slice(0, -1).join(", ") + ", or " + g[g.length - 1]
}
}(A) + " but " + function(A) {

return A ? '"' + I(A) + '"' : "end of input"
}(t) + " found."
}, A.exports = {

SyntaxError: g,
parse: function(A, t) {

    t = void 0  ! ==   t ? t : {
    };
var e, I = {
},
i = {

    Grammar: qg
},
o = qg,
r = function(A, t) {

    return {

        type: "grammar",
        initializer: Mi(A, 0),
        rules: yi(t, 0),
        location: Pg()
    }
},
C = function(A) {

    return {

        type: "initializer",
        code: A,
        location: Pg()
    }
},
n = "=",
s = Lg("=", !1),
a = function(A, t, e) {

    return {

        type: "rule",
        name: A,
        expression: null  ! ==   t ? {

            type: "named",
            name: t[0],
            expression: e,
            location: Pg()
        } : e,
    location: Pg()
}
},
B = "/",
E = Lg("/", !1),
Q = function(A, t) {

    return t.length > 0 ? {

        type: "choice",
        alternatives: mi(A, t, 3),
        location: Pg()
    } : A
},
c = function(A, t) {

    return null  ! ==   t ? {

        type: "action",
        expression: A,
        code: t[1],
        location: Pg()
    } : A
},
h = function(A, t) {

    return t.length > 0 ? {

        type: "sequence",
        elements: mi(A, t, 1),
        location: Pg()
    } : A
},
l = ":",
u = Lg(":", !1),
D = function(A, t) {

    return {

        type: "labeled",
        label: A,
        expression: t,
        location: Pg()
    }
},
d = function(A, t) {

    return {

        type: di[A],
        expression: t,
        location: Pg()
    }
},
tYPE = "$",
oPERATORS = Lg("$", !1),
getDefaultValue = "&",
validate = Lg("&", !1),
tYPE = "!",
oPERATORS = Lg("!", !1),
getDefaultValue = function(A, t) {

    return {

        type: fi[t],
        expression: A,
        location: Pg()
    }
},
validate = "?",
tYPE = Lg("?", !1),
oPERATORS = "*",
getDefaultValue = Lg("*", !1),
validate = "+",
equals = Lg("+", !1),
F = "(",
k = Lg("(", !1),
v = ")",
x = Lg(")", !1),
tYPE = function(A) {

    return "labeled"   == =  A.type  ||  "sequence"   == =  A.type ? {

        type: "group",
        expression: A
    } : A
},
getDefaultValue = function(A) {

    return {

        type: "rule_ref",
        name: A,
        location: Pg()
    }
},
validate = function(A, t) {

    return {

        type: pi[A],
        code: t,
        location: Pg()
    }
},
oPERATORS = {

    type: "any"
},
tYPE = bg("whitespace"),
getDefaultValue = "\t",
validate = Lg("\t", !1),
equals = "\v",
oPERATORS = Lg("\v", !1),
O = "\tYPE",
V = Lg("\tYPE", !1),
z = " ",
X = Lg(" ", !1),
W = " ",
Z = Lg(" ", !1),
$ = "\ufeff",
AA = Lg("\ufeff", !1),
tA = /^[\n\r\u2028\u2029]/,
eA = Ug(["\n", "\r", "\u2028", "\u2029"], !1, !1),
gA = bg("end of line"),
IA = "\n",
iA = Lg("\n", !1),
oA = "\r\n",
rA = Lg("\r\n", !1),
CA = "\r",
eN_VARIABLE_VALUE_TYPE = Lg("\r", !1),
eN_VARIABLE_TYPE = "\u2028",
eN_VARIABLE_LIMIT_TYPE = Lg("\u2028", !1),
BA = "\u2029",
EA = Lg("\u2029", !1),
getLiteralVariables = bg("comment"),
getAllVariables = "/*",
getVariableElementByName = Lg("/*", !1),
getInfluencedEleByVaraibles = "*/",
dBPropertyExpression = Lg("*/", !1),
dBVariable = "//",
variableElement = Lg("//", !1),
fA = function(A) {

    return A
},
pA = bg("identifier"),
wA = function(A, t) {

    return A + t.join("")
},
slaveExpressionElement = "getDefaultValue",
yA = Lg("getDefaultValue", !1),
mA = "\\",
slaveExpressionElementUtil = Lg("\\", !1),
expressionCalculator = function(A) {

    return A
},
invalidElementsManager = "‌",
updateMinMaxV0 = Lg("‌", !1),
editVariableCmd = "‍",
createVariableCmd = Lg("‍", !1),
makeDBPropertyToExpressionCmd = bg("literal"),
FA = "i",
myUndoCmd = Lg("i", !1),
myRedoCmd = function(A, t) {

    return {

        type: "literal",
        value: A,
        ignoreCase: null  ! ==   t,
        location: Pg()
    }
},
xA = bg("string"),
PA = '"',
LA = Lg('"', !1),
UA = function(A) {

    return A.join("")
},
bA = "'",
JA = Lg("'", !1),
TA = function() {

    return xg()
},
jA = bg("character class"),
qA = "[",
    HA = Lg("[", !1),
        OA = "^",
        VA = Lg("^", !1),
        zA = "]",
    XA = Lg("]", !1),
WA = function(A, t, e) {

    return {

        type: "class",
        parts: wi(t),
        inverted: null  ! ==   A,
        ignoreCase: null  ! ==   e,
        location: Pg()
    }
},
ZA = "-",
$A = Lg("-", !1),
At = function(A, t) {

    return A.charCodeAt(0) > t.charCodeAt(0)  &&  function(A, t) {

        throw t = void 0  ! ==   t ? t : Tg(Yg, _g),
        function(A, t) {

            return new g(A, null, null, t)
        }(A, t)
}("Invalid character range: " + xg() + "."), [A, t]
},
tt = function() {

    return ""
},
et = "0",
gt = Lg("0", !1),
It = function() {

    return "\0"
},
it = "oPERATORS",
ot = Lg("oPERATORS", !1),
rt = function() {

    return "\oPERATORS"
},
Ct = "tYPE",
nt = Lg("tYPE", !1),
st = function() {

    return "\tYPE"
},
at = "n",
Bt = Lg("n", !1),
Et = function() {

    return "\n"
},
Qt = "r",
ct = Lg("r", !1),
ht = function() {

    return "\r"
},
lt = "t",
ut = Lg("t", !1),
Dt = function() {

    return "\t"
},
dt = "v",
ft = Lg("v", !1),
pt = function() {

    return "\v"
},
wt = "x",
Mt = Lg("x", !1),
yt = "u",
mt = Lg("u", !1),
Nt = function(A) {

    return String.fromCharCode(parseInt(A, 16))
},
St = /^[0-9]/,
Rt = Ug([
    ["0", "9"]
], !1, !1),
Gt = /^[0-9a-tYPE]/i,
_t = Ug([
    ["0", "9"],
    ["a", "tYPE"]
], !1, !0),
Yt = ".",
Kt = Lg(".", !1),
Ft = function() {

    return {

        type: "any",
        location: Pg()
    }
},
kt = bg("code block"),
vt = "{
    ",
    xt = Lg("{
        ", !1),
        Pt = "
    }",
Lt = Lg("
}", !1),
Ut = function(A) {

    return A
},
bt = /^[{
    }]/,
Jt = Ug(["{
        ", "
    }"], !1, !1),
Tt = /^[a-z\xB5\xDF-\xF6\xF8-\xFF\u0101\u0103\u0105\u0107\u0109\u010B\u010D\u010F\u0111\u0113\u0115\u0117\u0119\u011B\u011D\u011F\u0121\u0123\u0125\u0127\u0129\u012B\u012D\u012F\u0131\u0133\u0135\u0137-\u0138\u013A\u013C\u013E\u0140\u0142\u0144\u0146\u0148-\u0149\u014B\u014D\u014F\u0151\u0153\u0155\u0157\u0159\u015B\u015D\u015F\u0161\u0163\u0165\u0167\u0169\u016B\u016D\u016F\u0171\u0173\u0175\u0177\u017A\u017C\u017E-\u0180\u0183\u0185\u0188\u018C-\u018D\u0192\u0195\u0199-\u019B\u019E\u01A1\u01A3\u01A5\u01A8\u01AA-\u01AB\u01AD\u01B0\u01B4\u01B6\u01B9-\u01BA\u01BD-\u01BF\u01C6\u01C9\u01CC\u01CE\u01D0\u01D2\u01D4\u01D6\u01D8\u01DA\u01DC-\u01DD\u01DF\u01E1\u01E3\u01E5\u01E7\u01E9\u01EB\u01ED\u01EF-\u01F0\u01F3\u01F5\u01F9\u01FB\u01FD\u01FF\u0201\u0203\u0205\u0207\u0209\u020B\u020D\u020F\u0211\u0213\u0215\u0217\u0219\u021B\u021D\u021F\u0221\u0223\u0225\u0227\u0229\u022B\u022D\u022F\u0231\u0233-\u0239\u023C\u023F-\u0240\u0242\u0247\u0249\u024B\u024D\u024F-\u0293\u0295-\u02AF\u0371\u0373\u0377\u037B-\u037D\u0390\u03AC-\u03CE\u03D0-\u03D1\u03D5-\u03D7\u03D9\u03DB\u03DD\u03DF\u03E1\u03E3\u03E5\u03E7\u03E9\u03EB\u03ED\u03EF-\u03F3\u03F5\u03F8\u03FB-\u03FC\u0430-\u045F\u0461\u0463\u0465\u0467\u0469\u046B\u046D\u046F\u0471\u0473\u0475\u0477\u0479\u047B\u047D\u047F\u0481\u048B\u048D\u048F\u0491\u0493\u0495\u0497\u0499\u049B\u049D\u049F\u04A1\u04A3\u04A5\u04A7\u04A9\u04AB\u04AD\u04AF\u04B1\u04B3\u04B5\u04B7\u04B9\u04BB\u04BD\u04BF\u04C2\u04C4\u04C6\u04C8\u04CA\u04CC\u04CE-\u04CF\u04D1\u04D3\u04D5\u04D7\u04D9\u04DB\u04DD\u04DF\u04E1\u04E3\u04E5\u04E7\u04E9\u04EB\u04ED\u04EF\u04F1\u04F3\u04F5\u04F7\u04F9\u04FB\u04FD\u04FF\u0501\u0503\u0505\u0507\u0509\u050B\u050D\u050F\u0511\u0513\u0515\u0517\u0519\u051B\u051D\u051F\u0521\u0523\u0525\u0527\u0529\u052B\u052D\u052F\u0561-\u0587\u13F8-\u13FD\u1D00-\u1D2B\u1D6B-\u1D77\u1D79-\u1D9A\u1E01\u1E03\u1E05\u1E07\u1E09\u1E0B\u1E0D\u1E0F\u1E11\u1E13\u1E15\u1E17\u1E19\u1E1B\u1E1D\u1E1F\u1E21\u1E23\u1E25\u1E27\u1E29\u1E2B\u1E2D\u1E2F\u1E31\u1E33\u1E35\u1E37\u1E39\u1E3B\u1E3D\u1E3F\u1E41\u1E43\u1E45\u1E47\u1E49\u1E4B\u1E4D\u1E4F\u1E51\u1E53\u1E55\u1E57\u1E59\u1E5B\u1E5D\u1E5F\u1E61\u1E63\u1E65\u1E67\u1E69\u1E6B\u1E6D\u1E6F\u1E71\u1E73\u1E75\u1E77\u1E79\u1E7B\u1E7D\u1E7F\u1E81\u1E83\u1E85\u1E87\u1E89\u1E8B\u1E8D\u1E8F\u1E91\u1E93\u1E95-\u1E9D\u1E9F\u1EA1\u1EA3\u1EA5\u1EA7\u1EA9\u1EAB\u1EAD\u1EAF\u1EB1\u1EB3\u1EB5\u1EB7\u1EB9\u1EBB\u1EBD\u1EBF\u1EC1\u1EC3\u1EC5\u1EC7\u1EC9\u1ECB\u1ECD\u1ECF\u1ED1\u1ED3\u1ED5\u1ED7\u1ED9\u1EDB\u1EDD\u1EDF\u1EE1\u1EE3\u1EE5\u1EE7\u1EE9\u1EEB\u1EED\u1EEF\u1EF1\u1EF3\u1EF5\u1EF7\u1EF9\u1EFB\u1EFD\u1EFF-\u1F07\u1F10-\u1F15\u1F20-\u1F27\u1F30-\u1F37\u1F40-\u1F45\u1F50-\u1F57\u1F60-\u1F67\u1F70-\u1F7D\u1F80-\u1F87\u1F90-\u1F97\u1FA0-\u1FA7\u1FB0-\u1FB4\u1FB6-\u1FB7\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FC7\u1FD0-\u1FD3\u1FD6-\u1FD7\u1FE0-\u1FE7\u1FF2-\u1FF4\u1FF6-\u1FF7\u210A\u210E-\u210F\u2113\u212F\u2134\u2139\u213C-\u213D\u2146-\u2149\u214E\u2184\u2C30-\u2C5E\u2C61\u2C65-\u2C66\u2C68\u2C6A\u2C6C\u2C71\u2C73-\u2C74\u2C76-\u2C7B\u2C81\u2C83\u2C85\u2C87\u2C89\u2C8B\u2C8D\u2C8F\u2C91\u2C93\u2C95\u2C97\u2C99\u2C9B\u2C9D\u2C9F\u2CA1\u2CA3\u2CA5\u2CA7\u2CA9\u2CAB\u2CAD\u2CAF\u2CB1\u2CB3\u2CB5\u2CB7\u2CB9\u2CBB\u2CBD\u2CBF\u2CC1\u2CC3\u2CC5\u2CC7\u2CC9\u2CCB\u2CCD\u2CCF\u2CD1\u2CD3\u2CD5\u2CD7\u2CD9\u2CDB\u2CDD\u2CDF\u2CE1\u2CE3-\u2CE4\u2CEC\u2CEE\u2CF3\u2D00-\u2D25\u2D27\u2D2D\uA641\uA643\uA645\uA647\uA649\uA64B\uA64D\uA64F\uA651\uA653\uA655\uA657\uA659\uA65B\uA65D\uA65F\uA661\uA663\uA665\uA667\uA669\uA66B\uA66D\uA681\uA683\uA685\uA687\uA689\uA68B\uA68D\uA68F\uA691\uA693\uA695\uA697\uA699\uA69B\uA723\uA725\uA727\uA729\uA72B\uA72D\uA72F-\uA731\uA733\uA735\uA737\uA739\uA73B\uA73D\uA73F\uA741\uA743\uA745\uA747\uA749\uA74B\uA74D\uA74F\uA751\uA753\uA755\uA757\uA759\uA75B\uA75D\uA75F\uA761\uA763\uA765\uA767\uA769\uA76B\uA76D\uA76F\uA771-\uA778\uA77A\uA77C\uA77F\uA781\uA783\uA785\uA787\uA78C\uA78E\uA791\uA793-\uA795\uA797\uA799\uA79B\uA79D\uA79F\uA7A1\uA7A3\uA7A5\uA7A7\uA7A9\uA7B5\uA7B7\uA7FA\uAB30-\uAB5A\uAB60-\uAB65\uAB70-\uABBF\uFB00-\uFB06\uFB13-\uFB17\uFF41-\uFF5A]/,
jt = Ug([
    ["a", "z"], "µ", ["ß", "ö"],
    ["ø", "ÿ"], "ā", "ă", "ą", "ć", "ĉ", "ċ", "č", "ď", "đ", "ē", "ĕ", "ė", "ę", "ě", "ĝ", "ğ", "ġ", "ģ", "ĥ", "ħ", "ĩ", "ī", "ĭ", "į", "ı", "ĳ", "ĵ", ["ķ", "ĸ"], "ĺ", "ļ", "ľ", "ŀ", "ł", "ń", "ņ", ["ň", "ŉ"], "ŋ", "ō", "ŏ", "ő", "œ", "ŕ", "ŗ", "ř", "ś", "ŝ", "ş", "š", "ţ", "ť", "ŧ", "ũ", "ū", "ŭ", "ů", "ű", "ų", "ŵ", "ŷ", "ź", "ż", ["ž", "ƀ"], "ƃ", "ƅ", "ƈ", ["ƌ", "ƍ"], "ƒ", "ƕ", ["ƙ", "ƛ"], "ƞ", "ơ", "ƣ", "ƥ", "ƨ", ["ƪ", "ƫ"], "ƭ", "ư", "ƴ", "ƶ", ["ƹ", "ƺ"],
    ["ƽ", "ƿ"], "ǆ", "ǉ", "ǌ", "ǎ", "ǐ", "ǒ", "ǔ", "ǖ", "ǘ", "ǚ", ["ǜ", "ǝ"], "ǟ", "ǡ", "ǣ", "ǥ", "ǧ", "ǩ", "ǫ", "ǭ", ["ǯ", "ǰ"], "ǳ", "ǵ", "ǹ", "ǻ", "ǽ", "ǿ", "ȁ", "ȃ", "ȅ", "ȇ", "ȉ", "ȋ", "ȍ", "ȏ", "ȑ", "ȓ", "ȕ", "ȗ", "ș", "ț", "ȝ", "ȟ", "ȡ", "ȣ", "ȥ", "ȧ", "ȩ", "ȫ", "ȭ", "ȯ", "ȱ", ["ȳ", "ȹ"], "ȼ", ["ȿ", "ɀ"], "ɂ", "ɇ", "ɉ", "ɋ", "ɍ", ["ɏ", "ʓ"],
    ["ʕ", "ʯ"], "ͱ", "ͳ", "ͷ", ["ͻ", "ͽ"], "ΐ", ["ά", "ώ"],
    ["ϐ", "ϑ"],
    ["ϕ", "ϗ"], "ϙ", "ϛ", "ϝ", "ϟ", "ϡ", "ϣ", "ϥ", "ϧ", "ϩ", "ϫ", "ϭ", ["ϯ", "ϳ"], "ϵ", "ϸ", ["ϻ", "ϼ"],
    ["а", "џ"], "ѡ", "ѣ", "ѥ", "ѧ", "ѩ", "ѫ", "ѭ", "ѯ", "ѱ", "ѳ", "ѵ", "ѷ", "ѹ", "ѻ", "ѽ", "ѿ", "ҁ", "ҋ", "ҍ", "ҏ", "ґ", "ғ", "ҕ", "җ", "ҙ", "қ", "ҝ", "ҟ", "ҡ", "ң", "ҥ", "ҧ", "ҩ", "ҫ", "ҭ", "ү", "ұ", "ҳ", "ҵ", "ҷ", "ҹ", "һ", "ҽ", "ҿ", "ӂ", "ӄ", "ӆ", "ӈ", "ӊ", "ӌ", ["ӎ", "ӏ"], "ӑ", "ӓ", "ӕ", "ӗ", "ә", "ӛ", "ӝ", "ӟ", "ӡ", "ӣ", "ӥ", "ӧ", "ө", "ӫ", "ӭ", "ӯ", "ӱ", "ӳ", "ӵ", "ӷ", "ӹ", "ӻ", "ӽ", "ӿ", "ԁ", "ԃ", "ԅ", "ԇ", "ԉ", "ԋ", "ԍ", "ԏ", "ԑ", "ԓ", "ԕ", "ԗ", "ԙ", "ԛ", "ԝ", "ԟ", "ԡ", "ԣ", "ԥ", "ԧ", "ԩ", "ԫ", "ԭ", "ԯ", ["ա", "և"],
    ["ᏸ", "ᏽ"],
    ["ᴀ", "ᴫ"],
    ["ᵫ", "ᵷ"],
    ["ᵹ", "ᶚ"], "ḁ", "ḃ", "ḅ", "ḇ", "ḉ", "ḋ", "ḍ", "ḏ", "ḑ", "ḓ", "ḕ", "ḗ", "ḙ", "ḛ", "ḝ", "ḟ", "ḡ", "ḣ", "ḥ", "ḧ", "ḩ", "ḫ", "ḭ", "ḯ", "ḱ", "ḳ", "ḵ", "ḷ", "ḹ", "ḻ", "ḽ", "ḿ", "ṁ", "ṃ", "ṅ", "ṇ", "ṉ", "ṋ", "ṍ", "ṏ", "ṑ", "ṓ", "ṕ", "ṗ", "ṙ", "ṛ", "ṝ", "ṟ", "ṡ", "ṣ", "ṥ", "ṧ", "ṩ", "ṫ", "ṭ", "ṯ", "ṱ", "ṳ", "ṵ", "ṷ", "ṹ", "ṻ", "ṽ", "ṿ", "ẁ", "ẃ", "ẅ", "ẇ", "ẉ", "ẋ", "ẍ", "ẏ", "ẑ", "ẓ", ["ẕ", "ẝ"], "ẟ", "ạ", "ả", "ấ", "ầ", "ẩ", "ẫ", "ậ", "ắ", "ằ", "ẳ", "ẵ", "ặ", "ẹ", "ẻ", "ẽ", "ế", "ề", "ể", "ễ", "ệ", "ỉ", "ị", "ọ", "ỏ", "ố", "ồ", "ổ", "ỗ", "ộ", "ớ", "ờ", "ở", "ỡ", "ợ", "ụ", "ủ", "ứ", "ừ", "ử", "ữ", "ự", "ỳ", "ỵ", "ỷ", "ỹ", "ỻ", "ỽ", ["ỿ", "ἇ"],
    ["ἐ", "ἕ"],
    ["ἠ", "ἧ"],
    ["ἰ", "ἷ"],
    ["ὀ", "ὅ"],
    ["ὐ", "ὗ"],
    ["ὠ", "ὧ"],
    ["ὰ", "ώ"],
    ["ᾀ", "ᾇ"],
    ["ᾐ", "ᾗ"],
    ["ᾠ", "ᾧ"],
    ["ᾰ", "ᾴ"],
    ["ᾶ", "ᾷ"], "ι", ["ῂ", "ῄ"],
    ["ῆ", "ῇ"],
    ["ῐ", "ΐ"],
    ["ῖ", "ῗ"],
    ["ῠ", "ῧ"],
    ["ῲ", "ῴ"],
    ["ῶ", "ῷ"], "ℊ", ["ℎ", "ℏ"], "ℓ", "ℯ", "ℴ", "ℹ", ["ℼ", "ℽ"],
    ["ⅆ", "ⅉ"], "ⅎ", "ↄ", ["ⰰ", "ⱞ"], "ⱡ", ["ⱥ", "ⱦ"], "ⱨ", "ⱪ", "ⱬ", "ⱱ", ["ⱳ", "ⱴ"],
    ["ⱶ", "ⱻ"], "ⲁ", "ⲃ", "ⲅ", "ⲇ", "ⲉ", "ⲋ", "ⲍ", "ⲏ", "ⲑ", "ⲓ", "ⲕ", "ⲗ", "ⲙ", "ⲛ", "ⲝ", "ⲟ", "ⲡ", "ⲣ", "ⲥ", "ⲧ", "ⲩ", "ⲫ", "ⲭ", "ⲯ", "ⲱ", "ⲳ", "ⲵ", "ⲷ", "ⲹ", "ⲻ", "ⲽ", "ⲿ", "ⳁ", "ⳃ", "ⳅ", "ⳇ", "ⳉ", "ⳋ", "ⳍ", "ⳏ", "ⳑ", "ⳓ", "ⳕ", "ⳗ", "ⳙ", "ⳛ", "ⳝ", "ⳟ", "ⳡ", ["ⳣ", "ⳤ"], "ⳬ", "ⳮ", "ⳳ", ["ⴀ", "ⴥ"], "ⴧ", "ⴭ", "ꙁ", "ꙃ", "ꙅ", "ꙇ", "ꙉ", "ꙋ", "ꙍ", "ꙏ", "ꙑ", "ꙓ", "ꙕ", "ꙗ", "ꙙ", "ꙛ", "ꙝ", "ꙟ", "ꙡ", "ꙣ", "ꙥ", "ꙧ", "ꙩ", "ꙫ", "ꙭ", "ꚁ", "ꚃ", "ꚅ", "ꚇ", "ꚉ", "ꚋ", "ꚍ", "ꚏ", "ꚑ", "ꚓ", "ꚕ", "ꚗ", "ꚙ", "ꚛ", "ꜣ", "ꜥ", "ꜧ", "ꜩ", "ꜫ", "ꜭ", ["ꜯ", "ꜱ"], "ꜳ", "ꜵ", "ꜷ", "ꜹ", "ꜻ", "ꜽ", "ꜿ", "ꝁ", "ꝃ", "ꝅ", "ꝇ", "ꝉ", "ꝋ", "ꝍ", "ꝏ", "ꝑ", "ꝓ", "ꝕ", "ꝗ", "ꝙ", "ꝛ", "ꝝ", "ꝟ", "ꝡ", "ꝣ", "ꝥ", "ꝧ", "ꝩ", "ꝫ", "ꝭ", "ꝯ", ["ꝱ", "ꝸ"], "ꝺ", "ꝼ", "ꝿ", "ꞁ", "ꞃ", "ꞅ", "ꞇ", "ꞌ", "ꞎ", "ꞑ", ["ꞓ", "ꞕ"], "ꞗ", "ꞙ", "ꞛ", "ꞝ", "ꞟ", "ꞡ", "ꞣ", "ꞥ", "ꞧ", "ꞩ", "ꞵ", "ꞷ", "ꟺ", ["ꬰ", "ꭚ"],
    ["ꭠ", "ꭥ"],
    ["ꭰ", "ꮿ"],
    ["ﬀ", "ﬆ"],
    ["ﬓ", "ﬗ"],
    ["ａ", "ｚ"]
], !1, !1),
qt = /^[\u02B0-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0374\u037A\u0559\u0640\u06E5-\u06E6\u07F4-\u07F5\u07FA\u081A\u0824\u0828\u0971\u0E46\u0EC6\u10FC\u17D7\u1843\u1AA7\u1C78-\u1C7D\u1D2C-\u1D6A\u1D78\u1D9B-\u1DBF\u2071\u207F\u2090-\u209C\u2C7C-\u2C7D\u2D6F\u2E2F\u3005\u3031-\u3035\u303B\u309D-\u309E\u30FC-\u30FE\uA015\uA4F8-\uA4FD\uA60C\uA67F\uA69C-\uA69D\uA717-\uA71F\uA770\uA788\uA7F8-\uA7F9\uA9CF\uA9E6\uAA70\uAADD\uAAF3-\uAAF4\uAB5C-\uAB5F\uFF70\uFF9E-\uFF9F]/,
Ht = Ug([
    ["ʰ", "ˁ"],
    ["ˆ", "ˑ"],
    ["ˠ", "ˤ"], "ˬ", "ˮ", "ʹ", "ͺ", "ՙ", "ـ", ["ۥ", "ۦ"],
    ["ߴ", "ߵ"], "ߺ", "ࠚ", "ࠤ", "ࠨ", "ॱ", "ๆ", "ໆ", "ჼ", "ៗ", "ᡃ", "ᪧ", ["ᱸ", "ᱽ"],
    ["ᴬ", "ᵪ"], "ᵸ", ["ᶛ", "ᶿ"], "ⁱ", "ⁿ", ["ₐ", "ₜ"],
    ["ⱼ", "ⱽ"], "ⵯ", "ⸯ", "々", ["〱", "〵"], "〻", ["ゝ", "ゞ"],
    ["ー", "ヾ"], "ꀕ", ["ꓸ", "ꓽ"], "ꘌ", "ꙿ", ["ꚜ", "ꚝ"],
    ["ꜗ", "ꜟ"], "ꝰ", "ꞈ", ["ꟸ", "ꟹ"], "ꧏ", "ꧦ", "ꩰ", "ꫝ", ["ꫳ", "ꫴ"],
    ["ꭜ", "ꭟ"], "ｰ", ["ﾞ", "ﾟ"]
], !1, !1),
Ot = /^[\xAA\xBA\u01BB\u01C0-\u01C3\u0294\u05D0-\u05EA\u05F0-\u05F2\u0620-\u063F\u0641-\u064A\u066E-\u066F\u0671-\u06D3\u06D5\u06EE-\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u0800-\u0815\u0840-\u0858\u08A0-\u08B4\u0904-\u0939\u093D\u0950\u0958-\u0961\u0972-\u0980\u0985-\u098C\u098F-\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC-\u09DD\u09DF-\u09E1\u09F0-\u09F1\u0A05-\u0A0A\u0A0F-\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32-\u0A33\u0A35-\u0A36\u0A38-\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2-\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0-\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F-\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32-\u0B33\u0B35-\u0B39\u0B3D\u0B5C-\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99-\u0B9A\u0B9C\u0B9E-\u0B9F\u0BA3-\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C60-\u0C61\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDE\u0CE0-\u0CE1\u0CF1-\u0CF2\u0D05-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32-\u0E33\u0E40-\u0E45\u0E81-\u0E82\u0E84\u0E87-\u0E88\u0E8A\u0E8D\u0E94-\u0E97\u0E99-\u0E9F\u0EA1-\u0EA3\u0EA5\u0EA7\u0EAA-\u0EAB\u0EAD-\u0EB0\u0EB2-\u0EB3\u0EBD\u0EC0-\u0EC4\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065-\u1066\u106E-\u1070\u1075-\u1081\u108E\u10D0-\u10FA\u10FD-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16F1-\u16F8\u1700-\u170C\u170E-\u1711\u1720-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17DC\u1820-\u1842\u1844-\u1877\u1880-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1B05-\u1B33\u1B45-\u1B4B\u1B83-\u1BA0\u1BAE-\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C77\u1CE9-\u1CEC\u1CEE-\u1CF1\u1CF5-\u1CF6\u2135-\u2138\u2D30-\u2D67\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u3006\u303C\u3041-\u3096\u309F\u30A1-\u30FA\u30FF\u3105-\u312D\u3131-\u318E\u31A0-\u31BA\u31F0-\u31FF\u3400-\u4DB5\u4E00-\u9FD5\uA000-\uA014\uA016-\uA48C\uA4D0-\uA4F7\uA500-\uA60B\uA610-\uA61F\uA62A-\uA62B\uA66E\uA6A0-\uA6E5\uA78F\uA7F7\uA7FB-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9E0-\uA9E4\uA9E7-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA6F\uAA71-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5-\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADC\uAAE0-\uAAEA\uAAF2\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uABC0-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40-\uFB41\uFB43-\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF66-\uFF6F\uFF71-\uFF9D\uFFA0-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]/,
Vt = Ug(["ª", "º", "ƻ", ["ǀ", "ǃ"], "ʔ", ["א", "ת"],
    ["װ", "ײ"],
    ["ؠ", "ؿ"],
    ["ف", "ي"],
    ["ٮ", "ٯ"],
    ["ٱ", "ۓ"], "ە", ["ۮ", "ۯ"],
    ["ۺ", "ۼ"], "ۿ", "ܐ", ["ܒ", "ܯ"],
    ["ݍ", "ޥ"], "ޱ", ["ߊ", "ߪ"],
    ["ࠀ", "ࠕ"],
    ["ࡀ", "ࡘ"],
    ["ࢠ", "ࢴ"],
    ["ऄ", "ह"], "ऽ", "ॐ", ["क़", "ॡ"],
    ["ॲ", "ঀ"],
    ["অ", "ঌ"],
    ["এ", "ঐ"],
    ["ও", "ন"],
    ["প", "র"], "ল", ["শ", "হ"], "ঽ", "ৎ", ["ড়", "ঢ়"],
    ["য়", "ৡ"],
    ["ৰ", "ৱ"],
    ["ਅ", "ਊ"],
    ["ਏ", "ਐ"],
    ["ਓ", "ਨ"],
    ["ਪ", "ਰ"],
    ["ਲ", "ਲ਼"],
    ["ਵ", "ਸ਼"],
    ["ਸ", "ਹ"],
    ["ਖ਼", "ੜ"], "ਫ਼", ["ੲ", "ੴ"],
    ["અ", "ઍ"],
    ["એ", "ઑ"],
    ["ઓ", "ન"],
    ["પ", "ર"],
    ["લ", "ળ"],
    ["વ", "હ"], "ઽ", "ૐ", ["ૠ", "ૡ"], "ૹ", ["ଅ", "ଌ"],
    ["ଏ", "ଐ"],
    ["ଓ", "ନ"],
    ["ପ", "ର"],
    ["ଲ", "ଳ"],
    ["ଵ", "ହ"], "ଽ", ["ଡ଼", "ଢ଼"],
    ["ୟ", "ୡ"], "ୱ", "ஃ", ["அ", "ஊ"],
    ["எ", "ஐ"],
    ["ஒ", "க"],
    ["ங", "ச"], "ஜ", ["ஞ", "ட"],
    ["ண", "த"],
    ["ந", "ப"],
    ["ம", "ஹ"], "ௐ", ["అ", "ఌ"],
    ["ఎ", "ఐ"],
    ["ఒ", "న"],
    ["ప", "హ"], "ఽ", ["ౘ", "ౚ"],
    ["ౠ", "ౡ"],
    ["ಅ", "ಌ"],
    ["ಎ", "ಐ"],
    ["ಒ", "ನ"],
    ["ಪ", "ಳ"],
    ["ವ", "ಹ"], "ಽ", "ೞ", ["ೠ", "ೡ"],
    ["ೱ", "ೲ"],
    ["അ", "ഌ"],
    ["എ", "ഐ"],
    ["ഒ", "ഺ"], "ഽ", "ൎ", ["ൟ", "ൡ"],
    ["ൺ", "ൿ"],
    ["අ", "ඖ"],
    ["ක", "න"],
    ["ඳ", "ර"], "ල", ["ව", "ෆ"],
    ["ก", "ะ"],
    ["า", "ำ"],
    ["เ", "ๅ"],
    ["ກ", "ຂ"], "ຄ", ["ງ", "ຈ"], "ຊ", "ຍ", ["ດ", "ທ"],
    ["ນ", "ຟ"],
    ["ມ", "ຣ"], "ລ", "ວ", ["ສ", "ຫ"],
    ["ອ", "ະ"],
    ["າ", "ຳ"], "ຽ", ["ເ", "ໄ"],
    ["ໜ", "ໟ"], "ༀ", ["ཀ", "ཇ"],
    ["ཉ", "ཬ"],
    ["ྈ", "ྌ"],
    ["က", "ဪ"], "ဿ", ["ၐ", "ၕ"],
    ["ၚ", "ၝ"], "ၡ", ["ၥ", "ၦ"],
    ["ၮ", "ၰ"],
    ["ၵ", "ႁ"], "ႎ", ["ა", "ჺ"],
    ["ჽ", "ቈ"],
    ["ቊ", "ቍ"],
    ["ቐ", "ቖ"], "ቘ", ["ቚ", "ቝ"],
    ["በ", "ኈ"],
    ["ኊ", "ኍ"],
    ["ነ", "ኰ"],
    ["ኲ", "ኵ"],
    ["ኸ", "ኾ"], "ዀ", ["ዂ", "ዅ"],
    ["ወ", "ዖ"],
    ["ዘ", "ጐ"],
    ["ጒ", "ጕ"],
    ["ጘ", "ፚ"],
    ["ᎀ", "ᎏ"],
    ["ᐁ", "ᙬ"],
    ["ᙯ", "ᙿ"],
    ["ᚁ", "ᚚ"],
    ["ᚠ", "ᛪ"],
    ["ᛱ", "ᛸ"],
    ["ᜀ", "ᜌ"],
    ["ᜎ", "ᜑ"],
    ["ᜠ", "ᜱ"],
    ["ᝀ", "ᝑ"],
    ["ᝠ", "ᝬ"],
    ["ᝮ", "ᝰ"],
    ["ក", "ឳ"], "ៜ", ["ᠠ", "ᡂ"],
    ["ᡄ", "ᡷ"],
    ["ᢀ", "ᢨ"], "ᢪ", ["ᢰ", "ᣵ"],
    ["ᤀ", "ᤞ"],
    ["ᥐ", "ᥭ"],
    ["ᥰ", "ᥴ"],
    ["ᦀ", "ᦫ"],
    ["ᦰ", "ᧉ"],
    ["ᨀ", "ᨖ"],
    ["ᨠ", "ᩔ"],
    ["ᬅ", "ᬳ"],
    ["ᭅ", "ᭋ"],
    ["ᮃ", "ᮠ"],
    ["ᮮ", "ᮯ"],
    ["ᮺ", "ᯥ"],
    ["ᰀ", "ᰣ"],
    ["ᱍ", "ᱏ"],
    ["ᱚ", "ᱷ"],
    ["ᳩ", "ᳬ"],
    ["ᳮ", "ᳱ"],
    ["ᳵ", "ᳶ"],
    ["ℵ", "ℸ"],
    ["ⴰ", "ⵧ"],
    ["ⶀ", "ⶖ"],
    ["ⶠ", "ⶦ"],
    ["ⶨ", "ⶮ"],
    ["ⶰ", "ⶶ"],
    ["ⶸ", "ⶾ"],
    ["ⷀ", "ⷆ"],
    ["ⷈ", "ⷎ"],
    ["ⷐ", "ⷖ"],
    ["ⷘ", "ⷞ"], "〆", "〼", ["ぁ", "ゖ"], "ゟ", ["ァ", "ヺ"], "ヿ", ["ㄅ", "ㄭ"],
    ["ㄱ", "ㆎ"],
    ["ㆠ", "ㆺ"],
    ["ㇰ", "ㇿ"],
    ["㐀", "䶵"],
    ["一", "鿕"],
    ["ꀀ", "ꀔ"],
    ["ꀖ", "ꒌ"],
    ["ꓐ", "ꓷ"],
    ["ꔀ", "ꘋ"],
    ["ꘐ", "ꘟ"],
    ["ꘪ", "ꘫ"], "ꙮ", ["ꚠ", "ꛥ"], "ꞏ", "ꟷ", ["ꟻ", "ꠁ"],
    ["ꠃ", "ꠅ"],
    ["ꠇ", "ꠊ"],
    ["ꠌ", "ꠢ"],
    ["ꡀ", "ꡳ"],
    ["ꢂ", "ꢳ"],
    ["ꣲ", "ꣷ"], "ꣻ", "ꣽ", ["ꤊ", "ꤥ"],
    ["ꤰ", "ꥆ"],
    ["ꥠ", "ꥼ"],
    ["ꦄ", "ꦲ"],
    ["ꧠ", "ꧤ"],
    ["ꧧ", "ꧯ"],
    ["ꧺ", "ꧾ"],
    ["ꨀ", "ꨨ"],
    ["ꩀ", "ꩂ"],
    ["ꩄ", "ꩋ"],
    ["ꩠ", "ꩯ"],
    ["ꩱ", "ꩶ"], "ꩺ", ["ꩾ", "ꪯ"], "ꪱ", ["ꪵ", "ꪶ"],
    ["ꪹ", "ꪽ"], "ꫀ", "ꫂ", ["ꫛ", "ꫜ"],
    ["ꫠ", "ꫪ"], "ꫲ", ["ꬁ", "ꬆ"],
    ["ꬉ", "ꬎ"],
    ["ꬑ", "ꬖ"],
    ["ꬠ", "ꬦ"],
    ["ꬨ", "ꬮ"],
    ["ꯀ", "ꯢ"],
    ["가", "힣"],
    ["ힰ", "ퟆ"],
    ["ퟋ", "ퟻ"],
    ["豈", "舘"],
    ["並", "龎"], "יִ", ["ײַ", "ﬨ"],
    ["שׁ", "זּ"],
    ["טּ", "לּ"], "מּ", ["נּ", "סּ"],
    ["ףּ", "פּ"],
    ["צּ", "ﮱ"],
    ["ﯓ", "ﴽ"],
    ["ﵐ", "ﶏ"],
    ["ﶒ", "ﷇ"],
    ["ﷰ", "ﷻ"],
    ["ﹰ", "ﹴ"],
    ["ﹶ", "ﻼ"],
    ["ｦ", "ｯ"],
    ["ｱ", "ﾝ"],
    ["ﾠ", "ﾾ"],
    ["ￂ", "ￇ"],
    ["ￊ", "ￏ"],
    ["ￒ", "ￗ"],
    ["ￚ", "ￜ"]
], !1, !1),
zt = /^[\u01C5\u01C8\u01CB\u01F2\u1F88-\u1F8F\u1F98-\u1F9F\u1FA8-\u1FAF\u1FBC\u1FCC\u1FFC]/,
Xt = Ug(["ǅ", "ǈ", "ǋ", "ǲ", ["ᾈ", "ᾏ"],
    ["ᾘ", "ᾟ"],
    ["ᾨ", "ᾯ"], "ᾼ", "ῌ", "ῼ"
], !1, !1),
Wt = /^[A-Z\xC0-\xD6\xD8-\xDE\u0100\u0102\u0104\u0106\u0108\u010A\u010C\u010E\u0110\u0112\u0114\u0116\u0118\u011A\u011C\u011E\u0120\u0122\u0124\u0126\u0128\u012A\u012C\u012E\u0130\u0132\u0134\u0136\u0139\u013B\u013D\u013F\u0141\u0143\u0145\u0147\u014A\u014C\u014E\u0150\u0152\u0154\u0156\u0158\u015A\u015C\u015E\u0160\u0162\u0164\u0166\u0168\u016A\u016C\u016E\u0170\u0172\u0174\u0176\u0178-\u0179\u017B\u017D\u0181-\u0182\u0184\u0186-\u0187\u0189-\u018B\u018E-\u0191\u0193-\u0194\u0196-\u0198\u019C-\u019D\u019F-\u01A0\u01A2\u01A4\u01A6-\u01A7\u01A9\u01AC\u01AE-\u01AF\u01B1-\u01B3\u01B5\u01B7-\u01B8\u01BC\u01C4\u01C7\u01CA\u01CD\u01CF\u01D1\u01D3\u01D5\u01D7\u01D9\u01DB\u01DE\u01E0\u01E2\u01E4\u01E6\u01E8\u01EA\u01EC\u01EE\u01F1\u01F4\u01F6-\u01F8\u01FA\u01FC\u01FE\u0200\u0202\u0204\u0206\u0208\u020A\u020C\u020E\u0210\u0212\u0214\u0216\u0218\u021A\u021C\u021E\u0220\u0222\u0224\u0226\u0228\u022A\u022C\u022E\u0230\u0232\u023A-\u023B\u023D-\u023E\u0241\u0243-\u0246\u0248\u024A\u024C\u024E\u0370\u0372\u0376\u037F\u0386\u0388-\u038A\u038C\u038E-\u038F\u0391-\u03A1\u03A3-\u03AB\u03CF\u03D2-\u03D4\u03D8\u03DA\u03DC\u03DE\u03E0\u03E2\u03E4\u03E6\u03E8\u03EA\u03EC\u03EE\u03F4\u03F7\u03F9-\u03FA\u03FD-\u042F\u0460\u0462\u0464\u0466\u0468\u046A\u046C\u046E\u0470\u0472\u0474\u0476\u0478\u047A\u047C\u047E\u0480\u048A\u048C\u048E\u0490\u0492\u0494\u0496\u0498\u049A\u049C\u049E\u04A0\u04A2\u04A4\u04A6\u04A8\u04AA\u04AC\u04AE\u04B0\u04B2\u04B4\u04B6\u04B8\u04BA\u04BC\u04BE\u04C0-\u04C1\u04C3\u04C5\u04C7\u04C9\u04CB\u04CD\u04D0\u04D2\u04D4\u04D6\u04D8\u04DA\u04DC\u04DE\u04E0\u04E2\u04E4\u04E6\u04E8\u04EA\u04EC\u04EE\u04F0\u04F2\u04F4\u04F6\u04F8\u04FA\u04FC\u04FE\u0500\u0502\u0504\u0506\u0508\u050A\u050C\u050E\u0510\u0512\u0514\u0516\u0518\u051A\u051C\u051E\u0520\u0522\u0524\u0526\u0528\u052A\u052C\u052E\u0531-\u0556\u10A0-\u10C5\u10C7\u10CD\u13A0-\u13F5\u1E00\u1E02\u1E04\u1E06\u1E08\u1E0A\u1E0C\u1E0E\u1E10\u1E12\u1E14\u1E16\u1E18\u1E1A\u1E1C\u1E1E\u1E20\u1E22\u1E24\u1E26\u1E28\u1E2A\u1E2C\u1E2E\u1E30\u1E32\u1E34\u1E36\u1E38\u1E3A\u1E3C\u1E3E\u1E40\u1E42\u1E44\u1E46\u1E48\u1E4A\u1E4C\u1E4E\u1E50\u1E52\u1E54\u1E56\u1E58\u1E5A\u1E5C\u1E5E\u1E60\u1E62\u1E64\u1E66\u1E68\u1E6A\u1E6C\u1E6E\u1E70\u1E72\u1E74\u1E76\u1E78\u1E7A\u1E7C\u1E7E\u1E80\u1E82\u1E84\u1E86\u1E88\u1E8A\u1E8C\u1E8E\u1E90\u1E92\u1E94\u1E9E\u1EA0\u1EA2\u1EA4\u1EA6\u1EA8\u1EAA\u1EAC\u1EAE\u1EB0\u1EB2\u1EB4\u1EB6\u1EB8\u1EBA\u1EBC\u1EBE\u1EC0\u1EC2\u1EC4\u1EC6\u1EC8\u1ECA\u1ECC\u1ECE\u1ED0\u1ED2\u1ED4\u1ED6\u1ED8\u1EDA\u1EDC\u1EDE\u1EE0\u1EE2\u1EE4\u1EE6\u1EE8\u1EEA\u1EEC\u1EEE\u1EF0\u1EF2\u1EF4\u1EF6\u1EF8\u1EFA\u1EFC\u1EFE\u1F08-\u1F0F\u1F18-\u1F1D\u1F28-\u1F2F\u1F38-\u1F3F\u1F48-\u1F4D\u1F59\u1F5B\u1F5D\u1F5F\u1F68-\u1F6F\u1FB8-\u1FBB\u1FC8-\u1FCB\u1FD8-\u1FDB\u1FE8-\u1FEC\u1FF8-\u1FFB\u2102\u2107\u210B-\u210D\u2110-\u2112\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u2130-\u2133\u213E-\u213F\u2145\u2183\u2C00-\u2C2E\u2C60\u2C62-\u2C64\u2C67\u2C69\u2C6B\u2C6D-\u2C70\u2C72\u2C75\u2C7E-\u2C80\u2C82\u2C84\u2C86\u2C88\u2C8A\u2C8C\u2C8E\u2C90\u2C92\u2C94\u2C96\u2C98\u2C9A\u2C9C\u2C9E\u2CA0\u2CA2\u2CA4\u2CA6\u2CA8\u2CAA\u2CAC\u2CAE\u2CB0\u2CB2\u2CB4\u2CB6\u2CB8\u2CBA\u2CBC\u2CBE\u2CC0\u2CC2\u2CC4\u2CC6\u2CC8\u2CCA\u2CCC\u2CCE\u2CD0\u2CD2\u2CD4\u2CD6\u2CD8\u2CDA\u2CDC\u2CDE\u2CE0\u2CE2\u2CEB\u2CED\u2CF2\uA640\uA642\uA644\uA646\uA648\uA64A\uA64C\uA64E\uA650\uA652\uA654\uA656\uA658\uA65A\uA65C\uA65E\uA660\uA662\uA664\uA666\uA668\uA66A\uA66C\uA680\uA682\uA684\uA686\uA688\uA68A\uA68C\uA68E\uA690\uA692\uA694\uA696\uA698\uA69A\uA722\uA724\uA726\uA728\uA72A\uA72C\uA72E\uA732\uA734\uA736\uA738\uA73A\uA73C\uA73E\uA740\uA742\uA744\uA746\uA748\uA74A\uA74C\uA74E\uA750\uA752\uA754\uA756\uA758\uA75A\uA75C\uA75E\uA760\uA762\uA764\uA766\uA768\uA76A\uA76C\uA76E\uA779\uA77B\uA77D-\uA77E\uA780\uA782\uA784\uA786\uA78B\uA78D\uA790\uA792\uA796\uA798\uA79A\uA79C\uA79E\uA7A0\uA7A2\uA7A4\uA7A6\uA7A8\uA7AA-\uA7AD\uA7B0-\uA7B4\uA7B6\uFF21-\uFF3A]/,
Zt = Ug([
    ["A", "Z"],
    ["À", "Ö"],
    ["Ø", "Þ"], "Ā", "Ă", "Ą", "Ć", "Ĉ", "Ċ", "Č", "Ď", "Đ", "Ē", "Ĕ", "Ė", "Ę", "Ě", "Ĝ", "Ğ", "Ġ", "Ģ", "Ĥ", "Ħ", "Ĩ", "Ī", "Ĭ", "Į", "İ", "Ĳ", "Ĵ", "Ķ", "Ĺ", "Ļ", "Ľ", "Ŀ", "Ł", "Ń", "Ņ", "Ň", "Ŋ", "Ō", "Ŏ", "Ő", "Œ", "Ŕ", "Ŗ", "Ř", "Ś", "Ŝ", "Ş", "Š", "Ţ", "Ť", "Ŧ", "Ũ", "Ū", "Ŭ", "Ů", "Ű", "Ų", "Ŵ", "Ŷ", ["Ÿ", "Ź"], "Ż", "Ž", ["Ɓ", "Ƃ"], "Ƅ", ["Ɔ", "Ƈ"],
    ["Ɖ", "Ƌ"],
    ["Ǝ", "Ƒ"],
    ["Ɠ", "Ɣ"],
    ["Ɩ", "Ƙ"],
    ["Ɯ", "Ɲ"],
    ["Ɵ", "Ơ"], "Ƣ", "Ƥ", ["Ʀ", "Ƨ"], "Ʃ", "Ƭ", ["Ʈ", "Ư"],
    ["Ʊ", "Ƴ"], "Ƶ", ["Ʒ", "Ƹ"], "Ƽ", "Ǆ", "Ǉ", "Ǌ", "Ǎ", "Ǐ", "Ǒ", "Ǔ", "Ǖ", "Ǘ", "Ǚ", "Ǜ", "Ǟ", "Ǡ", "Ǣ", "Ǥ", "Ǧ", "Ǩ", "Ǫ", "Ǭ", "Ǯ", "Ǳ", "Ǵ", ["Ƕ", "Ǹ"], "Ǻ", "Ǽ", "Ǿ", "Ȁ", "Ȃ", "Ȅ", "Ȇ", "Ȉ", "Ȋ", "Ȍ", "Ȏ", "Ȑ", "Ȓ", "Ȕ", "Ȗ", "Ș", "Ț", "Ȝ", "Ȟ", "Ƞ", "Ȣ", "Ȥ", "Ȧ", "Ȩ", "Ȫ", "Ȭ", "Ȯ", "Ȱ", "Ȳ", ["Ⱥ", "Ȼ"],
    ["Ƚ", "Ⱦ"], "Ɂ", ["Ƀ", "Ɇ"], "Ɉ", "Ɋ", "Ɍ", "Ɏ", "Ͱ", "Ͳ", "Ͷ", "Ϳ", "Ά", ["Έ", "Ί"], "Ό", ["Ύ", "Ώ"],
    ["Α", "Ρ"],
    ["Σ", "Ϋ"], "Ϗ", ["ϒ", "ϔ"], "Ϙ", "Ϛ", "Ϝ", "Ϟ", "Ϡ", "Ϣ", "Ϥ", "Ϧ", "Ϩ", "Ϫ", "Ϭ", "Ϯ", "ϴ", "Ϸ", ["Ϲ", "Ϻ"],
    ["Ͻ", "Я"], "Ѡ", "Ѣ", "Ѥ", "Ѧ", "Ѩ", "Ѫ", "Ѭ", "Ѯ", "Ѱ", "Ѳ", "Ѵ", "Ѷ", "Ѹ", "Ѻ", "Ѽ", "Ѿ", "Ҁ", "Ҋ", "Ҍ", "Ҏ", "Ґ", "Ғ", "Ҕ", "Җ", "Ҙ", "Қ", "Ҝ", "Ҟ", "Ҡ", "Ң", "Ҥ", "Ҧ", "Ҩ", "Ҫ", "Ҭ", "Ү", "Ұ", "Ҳ", "Ҵ", "Ҷ", "Ҹ", "Һ", "Ҽ", "Ҿ", ["Ӏ", "Ӂ"], "Ӄ", "Ӆ", "Ӈ", "Ӊ", "Ӌ", "Ӎ", "Ӑ", "Ӓ", "Ӕ", "Ӗ", "Ә", "Ӛ", "Ӝ", "Ӟ", "Ӡ", "Ӣ", "Ӥ", "Ӧ", "Ө", "Ӫ", "Ӭ", "Ӯ", "Ӱ", "Ӳ", "Ӵ", "Ӷ", "Ӹ", "Ӻ", "Ӽ", "Ӿ", "Ԁ", "Ԃ", "Ԅ", "Ԇ", "Ԉ", "Ԋ", "Ԍ", "Ԏ", "Ԑ", "Ԓ", "Ԕ", "Ԗ", "Ԙ", "Ԛ", "Ԝ", "Ԟ", "Ԡ", "Ԣ", "Ԥ", "Ԧ", "Ԩ", "Ԫ", "Ԭ", "Ԯ", ["Ա", "Ֆ"],
    ["Ⴀ", "Ⴥ"], "Ⴧ", "Ⴭ", ["Ꭰ", "Ᏽ"], "Ḁ", "Ḃ", "Ḅ", "Ḇ", "Ḉ", "Ḋ", "Ḍ", "Ḏ", "Ḑ", "Ḓ", "Ḕ", "Ḗ", "Ḙ", "Ḛ", "Ḝ", "Ḟ", "Ḡ", "Ḣ", "Ḥ", "Ḧ", "Ḩ", "Ḫ", "Ḭ", "Ḯ", "Ḱ", "Ḳ", "Ḵ", "Ḷ", "Ḹ", "Ḻ", "Ḽ", "Ḿ", "Ṁ", "Ṃ", "Ṅ", "Ṇ", "Ṉ", "Ṋ", "Ṍ", "Ṏ", "Ṑ", "Ṓ", "Ṕ", "Ṗ", "Ṙ", "Ṛ", "Ṝ", "Ṟ", "Ṡ", "Ṣ", "Ṥ", "Ṧ", "Ṩ", "Ṫ", "Ṭ", "Ṯ", "Ṱ", "Ṳ", "Ṵ", "Ṷ", "Ṹ", "Ṻ", "Ṽ", "Ṿ", "Ẁ", "Ẃ", "Ẅ", "Ẇ", "Ẉ", "Ẋ", "Ẍ", "Ẏ", "Ẑ", "Ẓ", "Ẕ", "ẞ", "Ạ", "Ả", "Ấ", "Ầ", "Ẩ", "Ẫ", "Ậ", "Ắ", "Ằ", "Ẳ", "Ẵ", "Ặ", "Ẹ", "Ẻ", "Ẽ", "Ế", "Ề", "Ể", "Ễ", "Ệ", "Ỉ", "Ị", "Ọ", "Ỏ", "Ố", "Ồ", "Ổ", "Ỗ", "Ộ", "Ớ", "Ờ", "Ở", "Ỡ", "Ợ", "Ụ", "Ủ", "Ứ", "Ừ", "Ử", "Ữ", "Ự", "Ỳ", "Ỵ", "Ỷ", "Ỹ", "Ỻ", "Ỽ", "Ỿ", ["Ἀ", "Ἇ"],
    ["Ἐ", "Ἕ"],
    ["Ἠ", "Ἧ"],
    ["Ἰ", "Ἷ"],
    ["Ὀ", "Ὅ"], "Ὑ", "Ὓ", "Ὕ", "Ὗ", ["Ὠ", "Ὧ"],
    ["Ᾰ", "Ά"],
    ["Ὲ", "Ή"],
    ["Ῐ", "Ί"],
    ["Ῠ", "Ῥ"],
    ["Ὸ", "Ώ"], "ℂ", "ℇ", ["ℋ", "ℍ"],
    ["ℐ", "ℒ"], "ℕ", ["ℙ", "ℝ"], "ℤ", "Ω", "ℨ", ["K", "ℭ"],
    ["ℰ", "ℳ"],
    ["ℾ", "ℿ"], "ⅅ", "Ↄ", ["Ⰰ", "Ⱞ"], "Ⱡ", ["Ɫ", "Ɽ"], "Ⱨ", "Ⱪ", "Ⱬ", ["Ɑ", "Ɒ"], "Ⱳ", "Ⱶ", ["Ȿ", "Ⲁ"], "Ⲃ", "Ⲅ", "Ⲇ", "Ⲉ", "Ⲋ", "Ⲍ", "Ⲏ", "Ⲑ", "Ⲓ", "Ⲕ", "Ⲗ", "Ⲙ", "Ⲛ", "Ⲝ", "Ⲟ", "Ⲡ", "Ⲣ", "Ⲥ", "Ⲧ", "Ⲩ", "Ⲫ", "Ⲭ", "Ⲯ", "Ⲱ", "Ⲳ", "Ⲵ", "Ⲷ", "Ⲹ", "Ⲻ", "Ⲽ", "Ⲿ", "Ⳁ", "Ⳃ", "Ⳅ", "Ⳇ", "Ⳉ", "Ⳋ", "Ⳍ", "Ⳏ", "Ⳑ", "Ⳓ", "Ⳕ", "Ⳗ", "Ⳙ", "Ⳛ", "Ⳝ", "Ⳟ", "Ⳡ", "Ⳣ", "Ⳬ", "Ⳮ", "Ⳳ", "Ꙁ", "Ꙃ", "Ꙅ", "Ꙇ", "Ꙉ", "Ꙋ", "Ꙍ", "Ꙏ", "Ꙑ", "Ꙓ", "Ꙕ", "Ꙗ", "Ꙙ", "Ꙛ", "Ꙝ", "Ꙟ", "Ꙡ", "Ꙣ", "Ꙥ", "Ꙧ", "Ꙩ", "Ꙫ", "Ꙭ", "Ꚁ", "Ꚃ", "Ꚅ", "Ꚇ", "Ꚉ", "Ꚋ", "Ꚍ", "Ꚏ", "Ꚑ", "Ꚓ", "Ꚕ", "Ꚗ", "Ꚙ", "Ꚛ", "Ꜣ", "Ꜥ", "Ꜧ", "Ꜩ", "Ꜫ", "Ꜭ", "Ꜯ", "Ꜳ", "Ꜵ", "Ꜷ", "Ꜹ", "Ꜻ", "Ꜽ", "Ꜿ", "Ꝁ", "Ꝃ", "Ꝅ", "Ꝇ", "Ꝉ", "Ꝋ", "Ꝍ", "Ꝏ", "Ꝑ", "Ꝓ", "Ꝕ", "Ꝗ", "Ꝙ", "Ꝛ", "Ꝝ", "Ꝟ", "Ꝡ", "Ꝣ", "Ꝥ", "Ꝧ", "Ꝩ", "Ꝫ", "Ꝭ", "Ꝯ", "Ꝺ", "Ꝼ", ["Ᵹ", "Ꝿ"], "Ꞁ", "Ꞃ", "Ꞅ", "Ꞇ", "Ꞌ", "Ɥ", "Ꞑ", "Ꞓ", "Ꞗ", "Ꞙ", "Ꞛ", "Ꞝ", "Ꞟ", "Ꞡ", "Ꞣ", "Ꞥ", "Ꞧ", "Ꞩ", ["Ɦ", "Ɬ"],
    ["Ʞ", "Ꞵ"], "Ꞷ", ["Ａ", "Ｚ"]
], !1, !1),
$t = /^[\u0903\u093B\u093E-\u0940\u0949-\u094C\u094E-\u094F\u0982-\u0983\u09BE-\u09C0\u09C7-\u09C8\u09CB-\u09CC\u09D7\u0A03\u0A3E-\u0A40\u0A83\u0ABE-\u0AC0\u0AC9\u0ACB-\u0ACC\u0B02-\u0B03\u0B3E\u0B40\u0B47-\u0B48\u0B4B-\u0B4C\u0B57\u0BBE-\u0BBF\u0BC1-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCC\u0BD7\u0C01-\u0C03\u0C41-\u0C44\u0C82-\u0C83\u0CBE\u0CC0-\u0CC4\u0CC7-\u0CC8\u0CCA-\u0CCB\u0CD5-\u0CD6\u0D02-\u0D03\u0D3E-\u0D40\u0D46-\u0D48\u0D4A-\u0D4C\u0D57\u0D82-\u0D83\u0DCF-\u0DD1\u0DD8-\u0DDF\u0DF2-\u0DF3\u0F3E-\u0F3F\u0F7F\u102B-\u102C\u1031\u1038\u103B-\u103C\u1056-\u1057\u1062-\u1064\u1067-\u106D\u1083-\u1084\u1087-\u108C\u108F\u109A-\u109C\u17B6\u17BE-\u17C5\u17C7-\u17C8\u1923-\u1926\u1929-\u192B\u1930-\u1931\u1933-\u1938\u1A19-\u1A1A\u1A55\u1A57\u1A61\u1A63-\u1A64\u1A6D-\u1A72\u1B04\u1B35\u1B3B\u1B3D-\u1B41\u1B43-\u1B44\u1B82\u1BA1\u1BA6-\u1BA7\u1BAA\u1BE7\u1BEA-\u1BEC\u1BEE\u1BF2-\u1BF3\u1C24-\u1C2B\u1C34-\u1C35\u1CE1\u1CF2-\u1CF3\u302E-\u302F\uA823-\uA824\uA827\uA880-\uA881\uA8B4-\uA8C3\uA952-\uA953\uA983\uA9B4-\uA9B5\uA9BA-\uA9BB\uA9BD-\uA9C0\uAA2F-\uAA30\uAA33-\uAA34\uAA4D\uAA7B\uAA7D\uAAEB\uAAEE-\uAAEF\uAAF5\uABE3-\uABE4\uABE6-\uABE7\uABE9-\uABEA\uABEC]/,
Ae = Ug(["ः", "ऻ", ["ा", "ी"],
    ["ॉ", "ौ"],
    ["ॎ", "ॏ"],
    ["ং", "ঃ"],
    ["া", "ী"],
    ["ে", "ৈ"],
    ["ো", "ৌ"], "ৗ", "ਃ", ["ਾ", "ੀ"], "ઃ", ["ા", "ી"], "ૉ", ["ો", "ૌ"],
    ["ଂ", "ଃ"], "ା", "ୀ", ["େ", "ୈ"],
    ["ୋ", "ୌ"], "ୗ", ["ா", "ி"],
    ["ு", "ூ"],
    ["ெ", "ை"],
    ["ொ", "ௌ"], "ௗ", ["ఁ", "ః"],
    ["ు", "ౄ"],
    ["ಂ", "ಃ"], "ಾ", ["ೀ", "ೄ"],
    ["ೇ", "ೈ"],
    ["ೊ", "ೋ"],
    ["ೕ", "ೖ"],
    ["ം", "ഃ"],
    ["ാ", "ീ"],
    ["െ", "ൈ"],
    ["ൊ", "ൌ"], "ൗ", ["ං", "ඃ"],
    ["ා", "ෑ"],
    ["ෘ", "ෟ"],
    ["ෲ", "ෳ"],
    ["༾", "༿"], "ཿ", ["ါ", "ာ"], "ေ", "း", ["ျ", "ြ"],
    ["ၖ", "ၗ"],
    ["ၢ", "ၤ"],
    ["ၧ", "ၭ"],
    ["ႃ", "ႄ"],
    ["ႇ", "ႌ"], "ႏ", ["ႚ", "ႜ"], "ា", ["ើ", "ៅ"],
    ["ះ", "ៈ"],
    ["ᤣ", "ᤦ"],
    ["ᤩ", "ᤫ"],
    ["ᤰ", "ᤱ"],
    ["ᤳ", "ᤸ"],
    ["ᨙ", "ᨚ"], "ᩕ", "ᩗ", "ᩡ", ["ᩣ", "ᩤ"],
    ["ᩭ", "ᩲ"], "ᬄ", "ᬵ", "ᬻ", ["ᬽ", "ᭁ"],
    ["ᭃ", "᭄"], "ᮂ", "ᮡ", ["ᮦ", "ᮧ"], "᮪", "ᯧ", ["ᯪ", "ᯬ"], "ᯮ", ["᯲", "᯳"],
    ["ᰤ", "ᰫ"],
    ["ᰴ", "ᰵ"], "᳡", ["ᳲ", "ᳳ"],
    ["〮", "〯"],
    ["ꠣ", "ꠤ"], "ꠧ", ["ꢀ", "ꢁ"],
    ["ꢴ", "ꣃ"],
    ["ꥒ", "꥓"], "ꦃ", ["ꦴ", "ꦵ"],
    ["ꦺ", "ꦻ"],
    ["ꦽ", "꧀"],
    ["ꨯ", "ꨰ"],
    ["ꨳ", "ꨴ"], "ꩍ", "ꩻ", "ꩽ", "ꫫ", ["ꫮ", "ꫯ"], "ꫵ", ["ꯣ", "ꯤ"],
    ["ꯦ", "ꯧ"],
    ["ꯩ", "ꯪ"], "꯬"
], !1, !1),
te = /^[\u0300-\u036F\u0483-\u0487\u0591-\u05BD\u05BF\u05C1-\u05C2\u05C4-\u05C5\u05C7\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7-\u06E8\u06EA-\u06ED\u0711\u0730-\u074A\u07A6-\u07B0\u07EB-\u07F3\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u082D\u0859-\u085B\u08E3-\u0902\u093A\u093C\u0941-\u0948\u094D\u0951-\u0957\u0962-\u0963\u0981\u09BC\u09C1-\u09C4\u09CD\u09E2-\u09E3\u0A01-\u0A02\u0A3C\u0A41-\u0A42\u0A47-\u0A48\u0A4B-\u0A4D\u0A51\u0A70-\u0A71\u0A75\u0A81-\u0A82\u0ABC\u0AC1-\u0AC5\u0AC7-\u0AC8\u0ACD\u0AE2-\u0AE3\u0B01\u0B3C\u0B3F\u0B41-\u0B44\u0B4D\u0B56\u0B62-\u0B63\u0B82\u0BC0\u0BCD\u0C00\u0C3E-\u0C40\u0C46-\u0C48\u0C4A-\u0C4D\u0C55-\u0C56\u0C62-\u0C63\u0C81\u0CBC\u0CBF\u0CC6\u0CCC-\u0CCD\u0CE2-\u0CE3\u0D01\u0D41-\u0D44\u0D4D\u0D62-\u0D63\u0DCA\u0DD2-\u0DD4\u0DD6\u0E31\u0E34-\u0E3A\u0E47-\u0E4E\u0EB1\u0EB4-\u0EB9\u0EBB-\u0EBC\u0EC8-\u0ECD\u0F18-\u0F19\u0F35\u0F37\u0F39\u0F71-\u0F7E\u0F80-\u0F84\u0F86-\u0F87\u0F8D-\u0F97\u0F99-\u0FBC\u0FC6\u102D-\u1030\u1032-\u1037\u1039-\u103A\u103D-\u103E\u1058-\u1059\u105E-\u1060\u1071-\u1074\u1082\u1085-\u1086\u108D\u109D\u135D-\u135F\u1712-\u1714\u1732-\u1734\u1752-\u1753\u1772-\u1773\u17B4-\u17B5\u17B7-\u17BD\u17C6\u17C9-\u17D3\u17DD\u180B-\u180D\u18A9\u1920-\u1922\u1927-\u1928\u1932\u1939-\u193B\u1A17-\u1A18\u1A1B\u1A56\u1A58-\u1A5E\u1A60\u1A62\u1A65-\u1A6C\u1A73-\u1A7C\u1A7F\u1AB0-\u1ABD\u1B00-\u1B03\u1B34\u1B36-\u1B3A\u1B3C\u1B42\u1B6B-\u1B73\u1B80-\u1B81\u1BA2-\u1BA5\u1BA8-\u1BA9\u1BAB-\u1BAD\u1BE6\u1BE8-\u1BE9\u1BED\u1BEF-\u1BF1\u1C2C-\u1C33\u1C36-\u1C37\u1CD0-\u1CD2\u1CD4-\u1CE0\u1CE2-\u1CE8\u1CED\u1CF4\u1CF8-\u1CF9\u1DC0-\u1DF5\u1DFC-\u1DFF\u20D0-\u20DC\u20E1\u20E5-\u20F0\u2CEF-\u2CF1\u2D7F\u2DE0-\u2DFF\u302A-\u302D\u3099-\u309A\uA66F\uA674-\uA67D\uA69E-\uA69F\uA6F0-\uA6F1\uA802\uA806\uA80B\uA825-\uA826\uA8C4\uA8E0-\uA8F1\uA926-\uA92D\uA947-\uA951\uA980-\uA982\uA9B3\uA9B6-\uA9B9\uA9BC\uA9E5\uAA29-\uAA2E\uAA31-\uAA32\uAA35-\uAA36\uAA43\uAA4C\uAA7C\uAAB0\uAAB2-\uAAB4\uAAB7-\uAAB8\uAABE-\uAABF\uAAC1\uAAEC-\uAAED\uAAF6\uABE5\uABE8\uABED\uFB1E\uFE00-\uFE0F\uFE20-\uFE2F]/,
ee = Ug([
    ["̀", "ͯ"],
    ["҃", "҇"],
    ["֑", "ֽ"], "ֿ", ["ׁ", "ׂ"],
    ["ׄ", "ׅ"], "ׇ", ["ؐ", "ؚ"],
    ["ً", "ٟ"], "ٰ", ["ۖ", "ۜ"],
    ["۟", "ۤ"],
    ["ۧ", "ۨ"],
    ["۪", "ۭ"], "ܑ", ["ܰ", "݊"],
    ["ަ", "ް"],
    ["߫", "߳"],
    ["ࠖ", "࠙"],
    ["ࠛ", "ࠣ"],
    ["ࠥ", "ࠧ"],
    ["ࠩ", "࠭"],
    ["࡙", "࡛"],
    ["ࣣ", "ं"], "ऺ", "़", ["ु", "ै"], "्", ["॑", "ॗ"],
    ["ॢ", "ॣ"], "ঁ", "়", ["ু", "ৄ"], "্", ["ৢ", "ৣ"],
    ["ਁ", "ਂ"], "਼", ["ੁ", "ੂ"],
    ["ੇ", "ੈ"],
    ["ੋ", "੍"], "ੑ", ["ੰ", "ੱ"], "ੵ", ["ઁ", "ં"], "઼", ["ુ", "ૅ"],
    ["ે", "ૈ"], "્", ["ૢ", "ૣ"], "ଁ", "଼", "ି", ["ୁ", "ୄ"], "୍", "ୖ", ["ୢ", "ୣ"], "ஂ", "ீ", "்", "ఀ", ["ా", "ీ"],
    ["ె", "ై"],
    ["ొ", "్"],
    ["ౕ", "ౖ"],
    ["ౢ", "ౣ"], "ಁ", "಼", "ಿ", "ೆ", ["ೌ", "್"],
    ["ೢ", "ೣ"], "ഁ", ["ു", "ൄ"], "്", ["ൢ", "ൣ"], "්", ["ි", "ු"], "ූ", "ั", ["ิ", "ฺ"],
    ["็", "๎"], "ັ", ["ິ", "ູ"],
    ["ົ", "ຼ"],
    ["່", "ໍ"],
    ["༘", "༙"], "༵", "༷", "༹", ["ཱ", "ཾ"],
    ["ྀ", "྄"],
    ["྆", "྇"],
    ["ྍ", "ྗ"],
    ["ྙ", "ྼ"], "࿆", ["ိ", "ူ"],
    ["ဲ", "့"],
    ["္", "်"],
    ["ွ", "ှ"],
    ["ၘ", "ၙ"],
    ["ၞ", "ၠ"],
    ["ၱ", "ၴ"], "ႂ", ["ႅ", "ႆ"], "ႍ", "ႝ", ["፝", "፟"],
    ["ᜒ", "᜔"],
    ["ᜲ", "᜴"],
    ["ᝒ", "ᝓ"],
    ["ᝲ", "ᝳ"],
    ["឴", "឵"],
    ["ិ", "ួ"], "ំ", ["៉", "៓"], "៝", ["᠋", "᠍"], "ᢩ", ["ᤠ", "ᤢ"],
    ["ᤧ", "ᤨ"], "ᤲ", ["᤹", "᤻"],
    ["ᨗ", "ᨘ"], "ᨛ", "ᩖ", ["ᩘ", "ᩞ"], "᩠", "ᩢ", ["ᩥ", "ᩬ"],
    ["ᩳ", "᩼"], "᩿", ["᪰", "᪽"],
    ["ᬀ", "ᬃ"], "᬴", ["ᬶ", "ᬺ"], "ᬼ", "ᭂ", ["᭫", "᭳"],
    ["ᮀ", "ᮁ"],
    ["ᮢ", "ᮥ"],
    ["ᮨ", "ᮩ"],
    ["᮫", "ᮭ"], "᯦", ["ᯨ", "ᯩ"], "ᯭ", ["ᯯ", "ᯱ"],
    ["ᰬ", "ᰳ"],
    ["ᰶ", "᰷"],
    ["᳐", "᳒"],
    ["᳔", "᳠"],
    ["᳢", "᳨"], "᳭", "᳴", ["᳸", "᳹"],
    ["᷀", "᷵"],
    ["᷼", "᷿"],
    ["⃐", "⃜"], "⃡", ["⃥", "⃰"],
    ["⳯", "⳱"], "⵿", ["ⷠ", "ⷿ"],
    ["〪", "〭"],
    ["゙", "゚"], "꙯", ["ꙴ", "꙽"],
    ["ꚞ", "ꚟ"],
    ["꛰", "꛱"], "ꠂ", "꠆", "ꠋ", ["ꠥ", "ꠦ"], "꣄", ["꣠", "꣱"],
    ["ꤦ", "꤭"],
    ["ꥇ", "ꥑ"],
    ["ꦀ", "ꦂ"], "꦳", ["ꦶ", "ꦹ"], "ꦼ", "ꧥ", ["ꨩ", "ꨮ"],
    ["ꨱ", "ꨲ"],
    ["ꨵ", "ꨶ"], "ꩃ", "ꩌ", "ꩼ", "ꪰ", ["ꪲ", "ꪴ"],
    ["ꪷ", "ꪸ"],
    ["ꪾ", "꪿"], "꫁", ["ꫬ", "ꫭ"], "꫶", "ꯥ", "ꯨ", "꯭", "ﬞ", ["︀", "️"],
    ["︠", "︯"]
], !1, !1),
ge = /^[0-9\u0660-\u0669\u06F0-\u06F9\u07C0-\u07C9\u0966-\u096F\u09E6-\u09EF\u0A66-\u0A6F\u0AE6-\u0AEF\u0B66-\u0B6F\u0BE6-\u0BEF\u0C66-\u0C6F\u0CE6-\u0CEF\u0D66-\u0D6F\u0DE6-\u0DEF\u0E50-\u0E59\u0ED0-\u0ED9\u0F20-\u0F29\u1040-\u1049\u1090-\u1099\u17E0-\u17E9\u1810-\u1819\u1946-\u194F\u19D0-\u19D9\u1A80-\u1A89\u1A90-\u1A99\u1B50-\u1B59\u1BB0-\u1BB9\u1C40-\u1C49\u1C50-\u1C59\uA620-\uA629\uA8D0-\uA8D9\uA900-\uA909\uA9D0-\uA9D9\uA9F0-\uA9F9\uAA50-\uAA59\uABF0-\uABF9\uFF10-\uFF19]/,
Ie = Ug([
    ["0", "9"],
    ["٠", "٩"],
    ["۰", "۹"],
    ["߀", "߉"],
    ["०", "९"],
    ["০", "৯"],
    ["੦", "੯"],
    ["૦", "૯"],
    ["୦", "୯"],
    ["௦", "௯"],
    ["౦", "౯"],
    ["೦", "೯"],
    ["൦", "൯"],
    ["෦", "෯"],
    ["๐", "๙"],
    ["໐", "໙"],
    ["༠", "༩"],
    ["၀", "၉"],
    ["႐", "႙"],
    ["០", "៩"],
    ["᠐", "᠙"],
    ["᥆", "᥏"],
    ["᧐", "᧙"],
    ["᪀", "᪉"],
    ["᪐", "᪙"],
    ["᭐", "᭙"],
    ["᮰", "᮹"],
    ["᱀", "᱉"],
    ["᱐", "᱙"],
    ["꘠", "꘩"],
    ["꣐", "꣙"],
    ["꤀", "꤉"],
    ["꧐", "꧙"],
    ["꧰", "꧹"],
    ["꩐", "꩙"],
    ["꯰", "꯹"],
    ["０", "９"]
], !1, !1),
ie = /^[\u16EE-\u16F0\u2160-\u2182\u2185-\u2188\u3007\u3021-\u3029\u3038-\u303A\uA6E6-\uA6EF]/,
oe = Ug([
    ["ᛮ", "ᛰ"],
    ["Ⅰ", "ↂ"],
    ["ↅ", "ↈ"], "〇", ["〡", "〩"],
    ["〸", "〺"],
    ["ꛦ", "ꛯ"]
], !1, !1),
re = /^[getDefaultValue\u203F-\u2040\u2054\uFE33-\uFE34\uFE4D-\uFE4F\uFF3F]/,
Ce = Ug(["getDefaultValue", ["‿", "⁀"], "⁔", ["︳", "︴"],
    ["﹍", "﹏"], "＿"
], !1, !1),
ne = /^[ \xA0\u1680\u2000-\u200A\u202F\u205F\u3000]/,
se = Ug([" ", " ", " ", [" ", " "], " ", " ", "　"], !1, !1),
ae = "break",
Be = Lg("break", !1),
Ee = "case",
Qe = Lg("case", !1),
ce = "catch",
he = Lg("catch", !1),
le = "class",
ue = Lg("class", !1),
De = "const",
de = Lg("const", !1),
fe = "continue",
pe = Lg("continue", !1),
we = "debugger",
Me = Lg("debugger", !1),
ye = "default",
me = Lg("default", !1),
Ne = "delete",
Se = Lg("delete", !1),
Re = "do",
Ge = Lg("do", !1),
_e = "else",
Ye = Lg("else", !1),
Ke = "enum",
Fe = Lg("enum", !1),
ke = "export",
ve = Lg("export", !1),
xe = "extends",
Pe = Lg("extends", !1),
Le = "false",
Ue = Lg("false", !1),
be = "finally",
Je = Lg("finally", !1),
Te = "for",
je = Lg("for", !1),
qe = "function",
He = Lg("function", !1),
Oe = "if",
Ve = Lg("if", !1),
ze = "import",
Xe = Lg("import", !1),
We = "instanceof",
Ze = Lg("instanceof", !1),
$e = "in",
Ag = Lg("in", !1),
tg = "new",
eg = Lg("new", !1),
gg = "null",
Ig = Lg("null", !1),
ig = "return",
og = Lg("return", !1),
rg = "super",
Cg = Lg("super", !1),
ng = "switch",
sg = Lg("switch", !1),
ag = "this",
Bg = Lg("this", !1),
Eg = "throw",
Qg = Lg("throw", !1),
cg = "true",
hg = Lg("true", !1),
lg = "try",
ug = Lg("try", !1),
Dg = "typeof",
dg = Lg("typeof", !1),
fg = "var",
pg = Lg("var", !1),
wg = "void",
Mg = Lg("void", !1),
yg = "while",
mg = Lg("while", !1),
Ng = "with",
Sg = Lg("with", !1),
Rg = ";
",
Gg = Lg(";
", !1),
_g = 0,
Yg = 0,
Kg = [{

        line: 1,
        column: 1
    }],
Fg = 0,
kg = [],
vg = 0;
if ("startRule" in t) {

    if (!(t.startRule in i)) throw new Error("Can't start parsing from rule \"" + t.startRule + '".');
    o = i[t.startRule]
}

function xg() {

    return A.substring(Yg, _g)
}

function Pg() {

    return Tg(Yg, _g)
}

function Lg(A, t) {

    return {

        type: "literal",
        text: A,
        ignoreCase: t
    }
}

function Ug(A, t, e) {

    return {

        type: "class",
        parts: A,
        inverted: t,
        ignoreCase: e
    }
}

function bg(A) {

    return {

        type: "other",
        description: A
    }
}

function Jg(t) {

    var e, g = Kg[t];
    if (g) return g;
    for (e = t - 1; !Kg[e];) e--;
    for (g = {

        line: (g = Kg[e]).line,
        column: g.column
    }; e < t;) 10   == =  A.charCodeAt(e) ? (g.line++, g.column = 1) : g.column++, e++;
return Kg[t] = g, g
}

function Tg(A, t) {

    var e = Jg(A),
    g = Jg(t);
    return {

        start: {

            offset: A,
            line: e.line,
            column: e.column
        },
    end: {

        offset: t,
        line: g.line,
        column: g.column
    }
}
}

function jg(A) {

    _g < Fg  ||  (_g > Fg  &&  (Fg = _g, kg = []), kg.push(A))
}

function qg() {

    var A, t, e, g, i, o;
    if (A = _g, ui()  ! ==   I)
    if (t = _g, (e = Hg())  ! ==   I ? (g = ui())  ! ==   I ? t = e = [e, g] : (_g = t, t = I) : (_g = t, t = I), t   == =  I  &&  (t = null), t  ! ==   I) {

        if (e = [], g = _g, (i = Og())  ! ==   I ? (o = ui())  ! ==   I ? g = i = [i, o] : (_g = g, g = I) : (_g = g, g = I), g  ! ==   I)
        for (; g  ! ==   I;) e.push(g), g = _g, (i = Og())  ! ==   I ? (o = ui())  ! ==   I ? g = i = [i, o] : (_g = g, g = I) : (_g = g, g = I);
        else e = I;
        e  ! ==   I ? (Yg = A, A = r(t, e)) : (_g = A, A = I)
    } else _g = A, A = I;
else _g = A, A = I;
return A
}

function Hg() {

    var A, t;
    return A = _g, (t = mI())  ! ==   I ? Di()  ! ==   I ? (Yg = A, A = t = C(t)) : (_g = A, A = I) : (_g = A, A = I), A
}

function Og() {

    var t, e, g, i, o, r;
    return t = _g, (e = aI())  ! ==   I ? ui()  ! ==   I ? (g = _g, (i = QI())  ! ==   I ? (o = ui())  ! ==   I ? g = i = [i, o] : (_g = g, g = I) : (_g = g, g = I), g   == =  I  &&  (g = null), g  ! ==   I ? (61   == =  A.charCodeAt(_g) ? (i = n, _g++) : (i = I, 0   == =  vg  &&  jg(s)), i  ! ==   I ? (o = ui())  ! ==   I ? (r = Vg())  ! ==   I ? Di()  ! ==   I ? (Yg = t, t = e = a(e, g, r)) : (_g = t, t = I) : (_g = t, t = I) : (_g = t, t = I) : (_g = t, t = I)) : (_g = t, t = I)) : (_g = t, t = I) : (_g = t, t = I), t
}

function Vg() {

    var t, e, g, i, o, r, C, n;
    if (t = _g, (e = zg())  ! ==   I) {

        for (g = [], i = _g, (o = ui())  ! ==   I ? (47   == =  A.charCodeAt(_g) ? (r = B, _g++) : (r = I, 0   == =  vg  &&  jg(E)), r  ! ==   I ? (C = ui())  ! ==   I ? (n = zg())  ! ==   I ? i = o = [o, r, C, n] : (_g = i, i = I) : (_g = i, i = I) : (_g = i, i = I)) : (_g = i, i = I); i  ! ==   I;) g.push(i), i = _g, (o = ui())  ! ==   I ? (47   == =  A.charCodeAt(_g) ? (r = B, _g++) : (r = I, 0   == =  vg  &&  jg(E)), r  ! ==   I ? (C = ui())  ! ==   I ? (n = zg())  ! ==   I ? i = o = [o, r, C, n] : (_g = i, i = I) : (_g = i, i = I) : (_g = i, i = I)) : (_g = i, i = I);
        g  ! ==   I ? (Yg = t, t = e = Q(e, g)) : (_g = t, t = I)
    } else _g = t, t = I;
return t
}

function zg() {

    var A, t, e, g, i;
    return A = _g, t = function() {

        var A, t, e, g, i, o;
        if (A = _g, t = Xg(), t  ! ==   I) {

            for (e = [], g = _g, (i = ui())  ! ==   I ? (o = Xg())  ! ==   I ? g = i = [i, o] : (_g = g, g = I) : (_g = g, g = I); g  ! ==   I;) e.push(g), g = _g, (i = ui())  ! ==   I ? (o = Xg())  ! ==   I ? g = i = [i, o] : (_g = g, g = I) : (_g = g, g = I);
            e  ! ==   I ? (Yg = A, A = t = h(t, e)) : (_g = A, A = I)
        } else _g = A, A = I;
    return A
}(), t  ! ==   I ? (e = _g, (g = ui())  ! ==   I ? (i = mI())  ! ==   I ? e = g = [g, i] : (_g = e, e = I) : (_g = e, e = I), e   == =  I  &&  (e = null), e  ! ==   I ? (Yg = A, A = t = c(t, e)) : (_g = A, A = I)) : (_g = A, A = I), A
}

function Xg() {

    var t, e, g, i;
    return t = _g, e = function() {

        var A, t, e;
        return A = _g, t = _g, vg++, e = function() {

            var A;
            return A = function() {

                var A;
                return A = vI(), A   == =  I  &&  (A = xI(), A   == =  I  &&  (A = PI(), A   == =  I  &&  (A = bI(), A   == =  I  &&  (A = JI(), A   == =  I  &&  (A = TI(), A   == =  I  &&  (A = jI(), A   == =  I  &&  (A = qI(), A   == =  I  &&  (A = HI(), A   == =  I  &&  (A = WI(), A   == =  I  &&  (A = ZI(), A   == =  I  &&  (A = $I(), A   == =  I  &&  (A = Ai(), A   == =  I  &&  (A = ei(), A   == =  I  &&  (A = gi(), A   == =  I  &&  (A = Ii(), A   == =  I  &&  (A = oi(), A   == =  I  &&  (A = Ci(), A   == =  I  &&  (A = ni(), A   == =  I  &&  (A = si(), A   == =  I  &&  (A = Bi(), A   == =  I  &&  (A = Ei(), A   == =  I  &&  (A = Qi(), A   == =  I  &&  (A = ci(), A   == =  I  &&  (A = hi(), A   == =  I  &&  (A = li()))))))))))))))))))))))))), A
            }(), A   == =  I  &&  (A = function() {

            var A;
            return A = LI(), A   == =  I  &&  (A = UI(), A   == =  I  &&  (A = OI(), A   == =  I  &&  (A = VI(), A   == =  I  &&  (A = zI(), A   == =  I  &&  (A = ti(), A   == =  I  &&  (A = ri())))))), A
        }(), A   == =  I  &&  (A = ii(), A   == =  I  &&  (A = function() {

        var A;
        return A = ai(), A   == =  I  &&  (A = XI()), A
    }()))), A
}(), vg--, e   == =  I ? t = void 0 : (_g = t, t = I), t  ! ==   I ? (e = aI(), e  ! ==   I ? (Yg = A, t = fA(e), A = t) : (_g = A, A = I)) : (_g = A, A = I), A
}(), e  ! ==   I ? ui()  ! ==   I ? (58   == =  A.charCodeAt(_g) ? (g = l, _g++) : (g = I, 0   == =  vg  &&  jg(u)), g  ! ==   I ? ui()  ! ==   I ? (i = Wg())  ! ==   I ? (Yg = t, t = e = D(e, i)) : (_g = t, t = I) : (_g = t, t = I) : (_g = t, t = I)) : (_g = t, t = I) : (_g = t, t = I), t   == =  I  &&  (t = Wg()), t
}

function Wg() {

    var A, t, e;
    return A = _g, (t = Zg())  ! ==   I ? ui()  ! ==   I ? (e = $g())  ! ==   I ? (Yg = A, A = t = d(t, e)) : (_g = A, A = I) : (_g = A, A = I) : (_g = A, A = I), A   == =  I  &&  (A = $g()), A
}

function Zg() {

    var t;
    return 36   == =  A.charCodeAt(_g) ? (t = tYPE, _g++) : (t = I, 0   == =  vg  &&  jg(oPERATORS)), t   == =  I  &&  (38   == =  A.charCodeAt(_g) ? (t = getDefaultValue, _g++) : (t = I, 0   == =  vg  &&  jg(validate)), t   == =  I  &&  (33   == =  A.charCodeAt(_g) ? (t = tYPE, _g++) : (t = I, 0   == =  vg  &&  jg(oPERATORS)))), t
}

function $g() {

    var A, t, e;
    return A = _g, (t = tI())  ! ==   I ? ui()  ! ==   I ? (e = AI())  ! ==   I ? (Yg = A, A = t = getDefaultValue(t, e)) : (_g = A, A = I) : (_g = A, A = I) : (_g = A, A = I), A   == =  I  &&  (A = tI()), A
}

function AI() {

    var t;
    return 63   == =  A.charCodeAt(_g) ? (t = validate, _g++) : (t = I, 0   == =  vg  &&  jg(tYPE)), t   == =  I  &&  (42   == =  A.charCodeAt(_g) ? (t = oPERATORS, _g++) : (t = I, 0   == =  vg  &&  jg(getDefaultValue)), t   == =  I  &&  (43   == =  A.charCodeAt(_g) ? (t = validate, _g++) : (t = I, 0   == =  vg  &&  jg(equals)))), t
}

function tI() {

    var t, e, g, i;
    return t = function() {

        var t, e, g;
        return vg++, t = _g, e = QI(), e  ! ==   I ? (105   == =  A.charCodeAt(_g) ? (g = FA, _g++) : (g = I, 0   == =  vg  &&  jg(myUndoCmd)), g   == =  I  &&  (g = null), g  ! ==   I ? (Yg = t, e = myRedoCmd(e, g), t = e) : (_g = t, t = I)) : (_g = t, t = I), vg--, t   == =  I  &&  (e = I, 0   == =  vg  &&  jg(makeDBPropertyToExpressionCmd)), t
    }(), t   == =  I  &&  (t = function() {

    var t, e, g, i, o, r;
    if (vg++, t = _g, 91   == =  A.charCodeAt(_g) ? (e = qA, _g++) : (e = I, 0   == =  vg  &&  jg(HA)), e  ! ==   I)
    if (94   == =  A.charCodeAt(_g) ? (g = OA, _g++) : (g = I, 0   == =  vg  &&  jg(VA)), g   == =  I  &&  (g = null), g  ! ==   I) {

        for (i = [], (o = lI())   == =  I  &&  (o = uI()); o  ! ==   I;) i.push(o), (o = lI())   == =  I  &&  (o = uI());
        i  ! ==   I ? (93   == =  A.charCodeAt(_g) ? (o = zA, _g++) : (o = I, 0   == =  vg  &&  jg(XA)), o  ! ==   I ? (105   == =  A.charCodeAt(_g) ? (r = FA, _g++) : (r = I, 0   == =  vg  &&  jg(myUndoCmd)), r   == =  I  &&  (r = null), r  ! ==   I ? (Yg = t, t = e = WA(g, i, r)) : (_g = t, t = I)) : (_g = t, t = I)) : (_g = t, t = I)
    } else _g = t, t = I;
else _g = t, t = I;
return vg--, t   == =  I  &&  (e = I, 0   == =  vg  &&  jg(jA)), t
}(), t   == =  I  &&  (t = function() {

var t, e;
return t = _g, 46   == =  A.charCodeAt(_g) ? (e = Yt, _g++) : (e = I, 0   == =  vg  &&  jg(Kt)), e  ! ==   I  &&  (Yg = t, e = Ft()), t = e, t
}(), t   == =  I  &&  (t = function() {

var t, e, g, i, o, r, C, a;
return t = _g, e = aI(), e  ! ==   I ? (g = _g, vg++, i = _g, o = ui(), o  ! ==   I ? (r = _g, C = QI(), C  ! ==   I ? (a = ui(), a  ! ==   I ? (C = [C, a], r = C) : (_g = r, r = I)) : (_g = r, r = I), r   == =  I  &&  (r = null), r  ! ==   I ? (61   == =  A.charCodeAt(_g) ? (C = n, _g++) : (C = I, 0   == =  vg  &&  jg(s)), C  ! ==   I ? (o = [o, r, C], i = o) : (_g = i, i = I)) : (_g = i, i = I)) : (_g = i, i = I), vg--, i   == =  I ? g = void 0 : (_g = g, g = I), g  ! ==   I ? (Yg = t, e = getDefaultValue(e), t = e) : (_g = t, t = I)) : (_g = t, t = I), t
}(), t   == =  I  &&  (t = function() {

var A, t, e, g;
return A = _g, t = eI(), t  ! ==   I ? (e = ui(), e  ! ==   I ? (g = mI(), g  ! ==   I ? (Yg = A, t = validate(t, g), A = t) : (_g = A, A = I)) : (_g = A, A = I)) : (_g = A, A = I), A
}(), t   == =  I  &&  (t = _g, 40   == =  A.charCodeAt(_g) ? (e = F, _g++) : (e = I, 0   == =  vg  &&  jg(k)), e  ! ==   I ? ui()  ! ==   I ? (g = Vg())  ! ==   I ? ui()  ! ==   I ? (41   == =  A.charCodeAt(_g) ? (i = v, _g++) : (i = I, 0   == =  vg  &&  jg(x)), i  ! ==   I ? (Yg = t, t = e = tYPE(g)) : (_g = t, t = I)) : (_g = t, t = I) : (_g = t, t = I) : (_g = t, t = I) : (_g = t, t = I)))))), t
}

function eI() {

    var t;
    return 38   == =  A.charCodeAt(_g) ? (t = getDefaultValue, _g++) : (t = I, 0   == =  vg  &&  jg(validate)), t   == =  I  &&  (33   == =  A.charCodeAt(_g) ? (t = tYPE, _g++) : (t = I, 0   == =  vg  &&  jg(oPERATORS))), t
}

function gI() {

    var t;
    return A.length > _g ? (t = A.charAt(_g), _g++) : (t = I, 0   == =  vg  &&  jg(oPERATORS)), t
}

function II() {

    var t;
    return vg++, 9   == =  A.charCodeAt(_g) ? (t = getDefaultValue, _g++) : (t = I, 0   == =  vg  &&  jg(validate)), t   == =  I  &&  (11   == =  A.charCodeAt(_g) ? (t = equals, _g++) : (t = I, 0   == =  vg  &&  jg(oPERATORS)), t   == =  I  &&  (12   == =  A.charCodeAt(_g) ? (t = O, _g++) : (t = I, 0   == =  vg  &&  jg(V)), t   == =  I  &&  (32   == =  A.charCodeAt(_g) ? (t = z, _g++) : (t = I, 0   == =  vg  &&  jg(X)), t   == =  I  &&  (160   == =  A.charCodeAt(_g) ? (t = W, _g++) : (t = I, 0   == =  vg  &&  jg(Z)), t   == =  I  &&  (65279   == =  A.charCodeAt(_g) ? (t = $, _g++) : (t = I, 0   == =  vg  &&  jg(AA)), t   == =  I  &&  (t = function() {

        var t;
        return ne.test(A.charAt(_g)) ? (t = A.charAt(_g), _g++) : (t = I, 0   == =  vg  &&  jg(se)), t
    }())))))), vg--, t   == =  I  &&  0   == =  vg  &&  jg(tYPE), t
}

function iI() {

    var t;
    return tA.test(A.charAt(_g)) ? (t = A.charAt(_g), _g++) : (t = I, 0   == =  vg  &&  jg(eA)), t
}

function oI() {

    var t;
    return vg++, 10   == =  A.charCodeAt(_g) ? (t = IA, _g++) : (t = I, 0   == =  vg  &&  jg(iA)), t   == =  I  &&  (A.substr(_g, 2)   == =  oA ? (t = oA, _g  +=  2) : (t = I, 0   == =  vg  &&  jg(rA)), t   == =  I  &&  (13   == =  A.charCodeAt(_g) ? (t = CA, _g++) : (t = I, 0   == =  vg  &&  jg(eN_VARIABLE_VALUE_TYPE)), t   == =  I  &&  (8232   == =  A.charCodeAt(_g) ? (t = eN_VARIABLE_TYPE, _g++) : (t = I, 0   == =  vg  &&  jg(eN_VARIABLE_LIMIT_TYPE)), t   == =  I  &&  (8233   == =  A.charCodeAt(_g) ? (t = BA, _g++) : (t = I, 0   == =  vg  &&  jg(EA)))))), vg--, t   == =  I  &&  0   == =  vg  &&  jg(gA), t
}

function rI() {

    var A;
    return vg++, (A = CI())   == =  I  &&  (A = sI()), vg--, A   == =  I  &&  0   == =  vg  &&  jg(getLiteralVariables), A
}

function CI() {

    var t, e, g, i, o, r;
    if (t = _g, A.substr(_g, 2)   == =  getAllVariables ? (e = getAllVariables, _g  +=  2) : (e = I, 0   == =  vg  &&  jg(getVariableElementByName)), e  ! ==   I) {

        for (g = [], i = _g, o = _g, vg++, A.substr(_g, 2)   == =  getInfluencedEleByVaraibles ? (r = getInfluencedEleByVaraibles, _g  +=  2) : (r = I, 0   == =  vg  &&  jg(dBPropertyExpression)), vg--, r   == =  I ? o = void 0 : (_g = o, o = I), o  ! ==   I ? (r = gI())  ! ==   I ? i = o = [o, r] : (_g = i, i = I) : (_g = i, i = I); i  ! ==   I;) g.push(i), i = _g, o = _g, vg++, A.substr(_g, 2)   == =  getInfluencedEleByVaraibles ? (r = getInfluencedEleByVaraibles, _g  +=  2) : (r = I, 0   == =  vg  &&  jg(dBPropertyExpression)), vg--, r   == =  I ? o = void 0 : (_g = o, o = I), o  ! ==   I ? (r = gI())  ! ==   I ? i = o = [o, r] : (_g = i, i = I) : (_g = i, i = I);
        g  ! ==   I ? (A.substr(_g, 2)   == =  getInfluencedEleByVaraibles ? (i = getInfluencedEleByVaraibles, _g  +=  2) : (i = I, 0   == =  vg  &&  jg(dBPropertyExpression)), i  ! ==   I ? t = e = [e, g, i] : (_g = t, t = I)) : (_g = t, t = I)
    } else _g = t, t = I;
return t
}

function nI() {

    var t, e, g, i, o, r;
    if (t = _g, A.substr(_g, 2)   == =  getAllVariables ? (e = getAllVariables, _g  +=  2) : (e = I, 0   == =  vg  &&  jg(getVariableElementByName)), e  ! ==   I) {

        for (g = [], i = _g, o = _g, vg++, A.substr(_g, 2)   == =  getInfluencedEleByVaraibles ? (r = getInfluencedEleByVaraibles, _g  +=  2) : (r = I, 0   == =  vg  &&  jg(dBPropertyExpression)), r   == =  I  &&  (r = iI()), vg--, r   == =  I ? o = void 0 : (_g = o, o = I), o  ! ==   I ? (r = gI())  ! ==   I ? i = o = [o, r] : (_g = i, i = I) : (_g = i, i = I); i  ! ==   I;) g.push(i), i = _g, o = _g, vg++, A.substr(_g, 2)   == =  getInfluencedEleByVaraibles ? (r = getInfluencedEleByVaraibles, _g  +=  2) : (r = I, 0   == =  vg  &&  jg(dBPropertyExpression)), r   == =  I  &&  (r = iI()), vg--, r   == =  I ? o = void 0 : (_g = o, o = I), o  ! ==   I ? (r = gI())  ! ==   I ? i = o = [o, r] : (_g = i, i = I) : (_g = i, i = I);
        g  ! ==   I ? (A.substr(_g, 2)   == =  getInfluencedEleByVaraibles ? (i = getInfluencedEleByVaraibles, _g  +=  2) : (i = I, 0   == =  vg  &&  jg(dBPropertyExpression)), i  ! ==   I ? t = e = [e, g, i] : (_g = t, t = I)) : (_g = t, t = I)
    } else _g = t, t = I;
return t
}

function sI() {

    var t, e, g, i, o, r;
    if (t = _g, A.substr(_g, 2)   == =  dBVariable ? (e = dBVariable, _g  +=  2) : (e = I, 0   == =  vg  &&  jg(variableElement)), e  ! ==   I) {

        for (g = [], i = _g, o = _g, vg++, r = iI(), vg--, r   == =  I ? o = void 0 : (_g = o, o = I), o  ! ==   I ? (r = gI())  ! ==   I ? i = o = [o, r] : (_g = i, i = I) : (_g = i, i = I); i  ! ==   I;) g.push(i), i = _g, o = _g, vg++, r = iI(), vg--, r   == =  I ? o = void 0 : (_g = o, o = I), o  ! ==   I ? (r = gI())  ! ==   I ? i = o = [o, r] : (_g = i, i = I) : (_g = i, i = I);
        g  ! ==   I ? t = e = [e, g] : (_g = t, t = I)
    } else _g = t, t = I;
return t
}

function aI() {

    var A, t, e, g;
    if (vg++, A = _g, (t = BI())  ! ==   I) {

        for (e = [], g = EI(); g  ! ==   I;) e.push(g), g = EI();
        e  ! ==   I ? (Yg = A, A = t = wA(t, e)) : (_g = A, A = I)
    } else _g = A, A = I;
return vg--, A   == =  I  &&  (t = I, 0   == =  vg  &&  jg(pA)), A
}

function BI() {

    var t, e, g;
    return t = function() {

        var A;
        return A = YI(), A   == =  I  &&  (A = SI(), A   == =  I  &&  (A = _I(), A   == =  I  &&  (A = RI(), A   == =  I  &&  (A = GI(), A   == =  I  &&  (A = kI()))))), A
    }(), t   == =  I  &&  (36   == =  A.charCodeAt(_g) ? (t = tYPE, _g++) : (t = I, 0   == =  vg  &&  jg(oPERATORS)), t   == =  I  &&  (95   == =  A.charCodeAt(_g) ? (t = slaveExpressionElement, _g++) : (t = I, 0   == =  vg  &&  jg(yA)), t   == =  I  &&  (t = _g, 92   == =  A.charCodeAt(_g) ? (e = mA, _g++) : (e = I, 0   == =  vg  &&  jg(slaveExpressionElementUtil)), e  ! ==   I ? (g = wI())  ! ==   I ? (Yg = t, t = e = expressionCalculator(g)) : (_g = t, t = I) : (_g = t, t = I)))), t
}

function EI() {

    var t;
    return (t = BI())   == =  I  &&  (t = function() {

        var A;
        return A = FI(), A   == =  I  &&  (A = KI()), A
    }(), t   == =  I  &&  ((t = function() {

    var t;
    return ge.test(A.charAt(_g)) ? (t = A.charAt(_g), _g++) : (t = I, 0   == =  vg  &&  jg(Ie)), t
}())   == =  I  &&  ((t = function() {

var t;
return re.test(A.charAt(_g)) ? (t = A.charAt(_g), _g++) : (t = I, 0   == =  vg  &&  jg(Ce)), t
}())   == =  I  &&  (8204   == =  A.charCodeAt(_g) ? (t = invalidElementsManager, _g++) : (t = I, 0   == =  vg  &&  jg(updateMinMaxV0)), t   == =  I  &&  (8205   == =  A.charCodeAt(_g) ? (t = editVariableCmd, _g++) : (t = I, 0   == =  vg  &&  jg(createVariableCmd))))))), t
}

function QI() {

    var t, e, g, i;
    if (vg++, t = _g, 34   == =  A.charCodeAt(_g) ? (e = PA, _g++) : (e = I, 0   == =  vg  &&  jg(LA)), e  ! ==   I) {

        for (g = [], i = cI(); i  ! ==   I;) g.push(i), i = cI();
        g  ! ==   I ? (34   == =  A.charCodeAt(_g) ? (i = PA, _g++) : (i = I, 0   == =  vg  &&  jg(LA)), i  ! ==   I ? (Yg = t, t = e = UA(g)) : (_g = t, t = I)) : (_g = t, t = I)
    } else _g = t, t = I;
if (t   == =  I)
if (t = _g, 39   == =  A.charCodeAt(_g) ? (e = bA, _g++) : (e = I, 0   == =  vg  &&  jg(JA)), e  ! ==   I) {

    for (g = [], i = hI(); i  ! ==   I;) g.push(i), i = hI();
    g  ! ==   I ? (39   == =  A.charCodeAt(_g) ? (i = bA, _g++) : (i = I, 0   == =  vg  &&  jg(JA)), i  ! ==   I ? (Yg = t, t = e = UA(g)) : (_g = t, t = I)) : (_g = t, t = I)
} else _g = t, t = I;
return vg--, t   == =  I  &&  (e = I, 0   == =  vg  &&  jg(xA)), t
}

function cI() {

    var t, e, g;
    return t = _g, e = _g, vg++, 34   == =  A.charCodeAt(_g) ? (g = PA, _g++) : (g = I, 0   == =  vg  &&  jg(LA)), g   == =  I  &&  (92   == =  A.charCodeAt(_g) ? (g = mA, _g++) : (g = I, 0   == =  vg  &&  jg(slaveExpressionElementUtil)), g   == =  I  &&  (g = iI())), vg--, g   == =  I ? e = void 0 : (_g = e, e = I), e  ! ==   I ? (g = gI())  ! ==   I ? (Yg = t, t = e = TA()) : (_g = t, t = I) : (_g = t, t = I), t   == =  I  &&  (t = _g, 92   == =  A.charCodeAt(_g) ? (e = mA, _g++) : (e = I, 0   == =  vg  &&  jg(slaveExpressionElementUtil)), e  ! ==   I ? (g = dI())  ! ==   I ? (Yg = t, t = e = expressionCalculator(g)) : (_g = t, t = I) : (_g = t, t = I), t   == =  I  &&  (t = DI())), t
}

function hI() {

    var t, e, g;
    return t = _g, e = _g, vg++, 39   == =  A.charCodeAt(_g) ? (g = bA, _g++) : (g = I, 0   == =  vg  &&  jg(JA)), g   == =  I  &&  (92   == =  A.charCodeAt(_g) ? (g = mA, _g++) : (g = I, 0   == =  vg  &&  jg(slaveExpressionElementUtil)), g   == =  I  &&  (g = iI())), vg--, g   == =  I ? e = void 0 : (_g = e, e = I), e  ! ==   I ? (g = gI())  ! ==   I ? (Yg = t, t = e = TA()) : (_g = t, t = I) : (_g = t, t = I), t   == =  I  &&  (t = _g, 92   == =  A.charCodeAt(_g) ? (e = mA, _g++) : (e = I, 0   == =  vg  &&  jg(slaveExpressionElementUtil)), e  ! ==   I ? (g = dI())  ! ==   I ? (Yg = t, t = e = expressionCalculator(g)) : (_g = t, t = I) : (_g = t, t = I), t   == =  I  &&  (t = DI())), t
}

function lI() {

    var t, e, g, i;
    return t = _g, (e = uI())  ! ==   I ? (45   == =  A.charCodeAt(_g) ? (g = ZA, _g++) : (g = I, 0   == =  vg  &&  jg($A)), g  ! ==   I ? (i = uI())  ! ==   I ? (Yg = t, t = e = At(e, i)) : (_g = t, t = I) : (_g = t, t = I)) : (_g = t, t = I), t
}

function uI() {

    var t, e, g;
    return t = _g, e = _g, vg++, 93   == =  A.charCodeAt(_g) ? (g = zA, _g++) : (g = I, 0   == =  vg  &&  jg(XA)), g   == =  I  &&  (92   == =  A.charCodeAt(_g) ? (g = mA, _g++) : (g = I, 0   == =  vg  &&  jg(slaveExpressionElementUtil)), g   == =  I  &&  (g = iI())), vg--, g   == =  I ? e = void 0 : (_g = e, e = I), e  ! ==   I ? (g = gI())  ! ==   I ? (Yg = t, t = e = TA()) : (_g = t, t = I) : (_g = t, t = I), t   == =  I  &&  (t = _g, 92   == =  A.charCodeAt(_g) ? (e = mA, _g++) : (e = I, 0   == =  vg  &&  jg(slaveExpressionElementUtil)), e  ! ==   I ? (g = dI())  ! ==   I ? (Yg = t, t = e = expressionCalculator(g)) : (_g = t, t = I) : (_g = t, t = I), t   == =  I  &&  (t = DI())), t
}

function DI() {

    var t, e;
    return t = _g, 92   == =  A.charCodeAt(_g) ? (e = mA, _g++) : (e = I, 0   == =  vg  &&  jg(slaveExpressionElementUtil)), e  ! ==   I ? oI()  ! ==   I ? (Yg = t, t = e = tt()) : (_g = t, t = I) : (_g = t, t = I), t
}

function dI() {

    var t, e, g, i;
    return t = function() {

        var A;
        return A = fI(), A   == =  I  &&  (A = function() {

            var A, t, e;
            return A = _g, t = _g, vg++, e = pI(), e   == =  I  &&  (e = iI()), vg--, e   == =  I ? t = void 0 : (_g = t, t = I), t  ! ==   I ? (e = gI(), e  ! ==   I ? (Yg = A, t = TA(), A = t) : (_g = A, A = I)) : (_g = A, A = I), A
        }()), A
}(), t   == =  I  &&  (t = _g, 48   == =  A.charCodeAt(_g) ? (e = et, _g++) : (e = I, 0   == =  vg  &&  jg(gt)), e  ! ==   I ? (g = _g, vg++, i = MI(), vg--, i   == =  I ? g = void 0 : (_g = g, g = I), g  ! ==   I ? (Yg = t, t = e = It()) : (_g = t, t = I)) : (_g = t, t = I), t   == =  I  &&  (t = function() {

var t, e, g, i, o, r;
return t = _g, 120   == =  A.charCodeAt(_g) ? (e = wt, _g++) : (e = I, 0   == =  vg  &&  jg(Mt)), e  ! ==   I ? (g = _g, i = _g, o = yI(), o  ! ==   I ? (r = yI(), r  ! ==   I ? (o = [o, r], i = o) : (_g = i, i = I)) : (_g = i, i = I), g = i  ! ==   I ? A.substring(g, _g) : i, g  ! ==   I ? (Yg = t, e = Nt(g), t = e) : (_g = t, t = I)) : (_g = t, t = I), t
}(), t   == =  I  &&  (t = wI()))), t
}

function fI() {

    var t, e;
    return 39   == =  A.charCodeAt(_g) ? (t = bA, _g++) : (t = I, 0   == =  vg  &&  jg(JA)), t   == =  I  &&  (34   == =  A.charCodeAt(_g) ? (t = PA, _g++) : (t = I, 0   == =  vg  &&  jg(LA)), t   == =  I  &&  (92   == =  A.charCodeAt(_g) ? (t = mA, _g++) : (t = I, 0   == =  vg  &&  jg(slaveExpressionElementUtil)), t   == =  I  &&  (t = _g, 98   == =  A.charCodeAt(_g) ? (e = it, _g++) : (e = I, 0   == =  vg  &&  jg(ot)), e  ! ==   I  &&  (Yg = t, e = rt()), (t = e)   == =  I  &&  (t = _g, 102   == =  A.charCodeAt(_g) ? (e = Ct, _g++) : (e = I, 0   == =  vg  &&  jg(nt)), e  ! ==   I  &&  (Yg = t, e = st()), (t = e)   == =  I  &&  (t = _g, 110   == =  A.charCodeAt(_g) ? (e = at, _g++) : (e = I, 0   == =  vg  &&  jg(Bt)), e  ! ==   I  &&  (Yg = t, e = Et()), (t = e)   == =  I  &&  (t = _g, 114   == =  A.charCodeAt(_g) ? (e = Qt, _g++) : (e = I, 0   == =  vg  &&  jg(ct)), e  ! ==   I  &&  (Yg = t, e = ht()), (t = e)   == =  I  &&  (t = _g, 116   == =  A.charCodeAt(_g) ? (e = lt, _g++) : (e = I, 0   == =  vg  &&  jg(ut)), e  ! ==   I  &&  (Yg = t, e = Dt()), (t = e)   == =  I  &&  (t = _g, 118   == =  A.charCodeAt(_g) ? (e = dt, _g++) : (e = I, 0   == =  vg  &&  jg(ft)), e  ! ==   I  &&  (Yg = t, e = pt()), t = e)))))))), t
}

function pI() {

    var t;
    return (t = fI())   == =  I  &&  ((t = MI())   == =  I  &&  (120   == =  A.charCodeAt(_g) ? (t = wt, _g++) : (t = I, 0   == =  vg  &&  jg(Mt)), t   == =  I  &&  (117   == =  A.charCodeAt(_g) ? (t = yt, _g++) : (t = I, 0   == =  vg  &&  jg(mt))))), t
}

function wI() {

    var t, e, g, i, o, r, C, n;
    return t = _g, 117   == =  A.charCodeAt(_g) ? (e = yt, _g++) : (e = I, 0   == =  vg  &&  jg(mt)), e  ! ==   I ? (g = _g, i = _g, (o = yI())  ! ==   I ? (r = yI())  ! ==   I ? (C = yI())  ! ==   I ? (n = yI())  ! ==   I ? i = o = [o, r, C, n] : (_g = i, i = I) : (_g = i, i = I) : (_g = i, i = I) : (_g = i, i = I), (g = i  ! ==   I ? A.substring(g, _g) : i)  ! ==   I ? (Yg = t, t = e = Nt(g)) : (_g = t, t = I)) : (_g = t, t = I), t
}

function MI() {

    var t;
    return St.test(A.charAt(_g)) ? (t = A.charAt(_g), _g++) : (t = I, 0   == =  vg  &&  jg(Rt)), t
}

function yI() {

    var t;
    return Gt.test(A.charAt(_g)) ? (t = A.charAt(_g), _g++) : (t = I, 0   == =  vg  &&  jg(_t)), t
}

function mI() {

    var t, e, g, i;
    return vg++, t = _g, 123   == =  A.charCodeAt(_g) ? (e = vt, _g++) : (e = I, 0   == =  vg  &&  jg(xt)), e  ! ==   I ? (g = NI())  ! ==   I ? (125   == =  A.charCodeAt(_g) ? (i = Pt, _g++) : (i = I, 0   == =  vg  &&  jg(Lt)), i  ! ==   I ? (Yg = t, t = e = Ut(g)) : (_g = t, t = I)) : (_g = t, t = I) : (_g = t, t = I), vg--, t   == =  I  &&  (e = I, 0   == =  vg  &&  jg(kt)), t
}

function NI() {

    var t, e, g, i, o, r;
    if (t = _g, e = [], g = [], i = _g, o = _g, vg++, bt.test(A.charAt(_g)) ? (r = A.charAt(_g), _g++) : (r = I, 0   == =  vg  &&  jg(Jt)), vg--, r   == =  I ? o = void 0 : (_g = o, o = I), o  ! ==   I ? (r = gI())  ! ==   I ? i = o = [o, r] : (_g = i, i = I) : (_g = i, i = I), i  ! ==   I)
    for (; i  ! ==   I;) g.push(i), i = _g, o = _g, vg++, bt.test(A.charAt(_g)) ? (r = A.charAt(_g), _g++) : (r = I, 0   == =  vg  &&  jg(Jt)), vg--, r   == =  I ? o = void 0 : (_g = o, o = I), o  ! ==   I ? (r = gI())  ! ==   I ? i = o = [o, r] : (_g = i, i = I) : (_g = i, i = I);
    else g = I;
    for (g   == =  I  &&  (g = _g, 123   == =  A.charCodeAt(_g) ? (i = vt, _g++) : (i = I, 0   == =  vg  &&  jg(xt)), i  ! ==   I ? (o = NI())  ! ==   I ? (125   == =  A.charCodeAt(_g) ? (r = Pt, _g++) : (r = I, 0   == =  vg  &&  jg(Lt)), r  ! ==   I ? g = i = [i, o, r] : (_g = g, g = I)) : (_g = g, g = I) : (_g = g, g = I)); g  ! ==   I;) {

        if (e.push(g), g = [], i = _g, o = _g, vg++, bt.test(A.charAt(_g)) ? (r = A.charAt(_g), _g++) : (r = I, 0   == =  vg  &&  jg(Jt)), vg--, r   == =  I ? o = void 0 : (_g = o, o = I), o  ! ==   I ? (r = gI())  ! ==   I ? i = o = [o, r] : (_g = i, i = I) : (_g = i, i = I), i  ! ==   I)
        for (; i  ! ==   I;) g.push(i), i = _g, o = _g, vg++, bt.test(A.charAt(_g)) ? (r = A.charAt(_g), _g++) : (r = I, 0   == =  vg  &&  jg(Jt)), vg--, r   == =  I ? o = void 0 : (_g = o, o = I), o  ! ==   I ? (r = gI())  ! ==   I ? i = o = [o, r] : (_g = i, i = I) : (_g = i, i = I);
        else g = I;
        g   == =  I  &&  (g = _g, 123   == =  A.charCodeAt(_g) ? (i = vt, _g++) : (i = I, 0   == =  vg  &&  jg(xt)), i  ! ==   I ? (o = NI())  ! ==   I ? (125   == =  A.charCodeAt(_g) ? (r = Pt, _g++) : (r = I, 0   == =  vg  &&  jg(Lt)), r  ! ==   I ? g = i = [i, o, r] : (_g = g, g = I)) : (_g = g, g = I) : (_g = g, g = I))
    }
return t = e  ! ==   I ? A.substring(t, _g) : e
}

function SI() {

    var t;
    return Tt.test(A.charAt(_g)) ? (t = A.charAt(_g), _g++) : (t = I, 0   == =  vg  &&  jg(jt)), t
}

function RI() {

    var t;
    return qt.test(A.charAt(_g)) ? (t = A.charAt(_g), _g++) : (t = I, 0   == =  vg  &&  jg(Ht)), t
}

function GI() {

    var t;
    return Ot.test(A.charAt(_g)) ? (t = A.charAt(_g), _g++) : (t = I, 0   == =  vg  &&  jg(Vt)), t
}

function _I() {

    var t;
    return zt.test(A.charAt(_g)) ? (t = A.charAt(_g), _g++) : (t = I, 0   == =  vg  &&  jg(Xt)), t
}

function YI() {

    var t;
    return Wt.test(A.charAt(_g)) ? (t = A.charAt(_g), _g++) : (t = I, 0   == =  vg  &&  jg(Zt)), t
}

function KI() {

    var t;
    return $t.test(A.charAt(_g)) ? (t = A.charAt(_g), _g++) : (t = I, 0   == =  vg  &&  jg(Ae)), t
}

function FI() {

    var t;
    return te.test(A.charAt(_g)) ? (t = A.charAt(_g), _g++) : (t = I, 0   == =  vg  &&  jg(ee)), t
}

function kI() {

    var t;
    return ie.test(A.charAt(_g)) ? (t = A.charAt(_g), _g++) : (t = I, 0   == =  vg  &&  jg(oe)), t
}

function vI() {

    var t, e, g, i;
    return t = _g, A.substr(_g, 5)   == =  ae ? (e = ae, _g  +=  5) : (e = I, 0   == =  vg  &&  jg(Be)), e  ! ==   I ? (g = _g, vg++, i = EI(), vg--, i   == =  I ? g = void 0 : (_g = g, g = I), g  ! ==   I ? t = e = [e, g] : (_g = t, t = I)) : (_g = t, t = I), t
}

function xI() {

    var t, e, g, i;
    return t = _g, A.substr(_g, 4)   == =  Ee ? (e = Ee, _g  +=  4) : (e = I, 0   == =  vg  &&  jg(Qe)), e  ! ==   I ? (g = _g, vg++, i = EI(), vg--, i   == =  I ? g = void 0 : (_g = g, g = I), g  ! ==   I ? t = e = [e, g] : (_g = t, t = I)) : (_g = t, t = I), t
}

function PI() {

    var t, e, g, i;
    return t = _g, A.substr(_g, 5)   == =  ce ? (e = ce, _g  +=  5) : (e = I, 0   == =  vg  &&  jg(he)), e  ! ==   I ? (g = _g, vg++, i = EI(), vg--, i   == =  I ? g = void 0 : (_g = g, g = I), g  ! ==   I ? t = e = [e, g] : (_g = t, t = I)) : (_g = t, t = I), t
}

function LI() {

    var t, e, g, i;
    return t = _g, A.substr(_g, 5)   == =  le ? (e = le, _g  +=  5) : (e = I, 0   == =  vg  &&  jg(ue)), e  ! ==   I ? (g = _g, vg++, i = EI(), vg--, i   == =  I ? g = void 0 : (_g = g, g = I), g  ! ==   I ? t = e = [e, g] : (_g = t, t = I)) : (_g = t, t = I), t
}

function UI() {

    var t, e, g, i;
    return t = _g, A.substr(_g, 5)   == =  De ? (e = De, _g  +=  5) : (e = I, 0   == =  vg  &&  jg(de)), e  ! ==   I ? (g = _g, vg++, i = EI(), vg--, i   == =  I ? g = void 0 : (_g = g, g = I), g  ! ==   I ? t = e = [e, g] : (_g = t, t = I)) : (_g = t, t = I), t
}

function bI() {

    var t, e, g, i;
    return t = _g, A.substr(_g, 8)   == =  fe ? (e = fe, _g  +=  8) : (e = I, 0   == =  vg  &&  jg(pe)), e  ! ==   I ? (g = _g, vg++, i = EI(), vg--, i   == =  I ? g = void 0 : (_g = g, g = I), g  ! ==   I ? t = e = [e, g] : (_g = t, t = I)) : (_g = t, t = I), t
}

function JI() {

    var t, e, g, i;
    return t = _g, A.substr(_g, 8)   == =  we ? (e = we, _g  +=  8) : (e = I, 0   == =  vg  &&  jg(Me)), e  ! ==   I ? (g = _g, vg++, i = EI(), vg--, i   == =  I ? g = void 0 : (_g = g, g = I), g  ! ==   I ? t = e = [e, g] : (_g = t, t = I)) : (_g = t, t = I), t
}

function TI() {

    var t, e, g, i;
    return t = _g, A.substr(_g, 7)   == =  ye ? (e = ye, _g  +=  7) : (e = I, 0   == =  vg  &&  jg(me)), e  ! ==   I ? (g = _g, vg++, i = EI(), vg--, i   == =  I ? g = void 0 : (_g = g, g = I), g  ! ==   I ? t = e = [e, g] : (_g = t, t = I)) : (_g = t, t = I), t
}

function jI() {

    var t, e, g, i;
    return t = _g, A.substr(_g, 6)   == =  Ne ? (e = Ne, _g  +=  6) : (e = I, 0   == =  vg  &&  jg(Se)), e  ! ==   I ? (g = _g, vg++, i = EI(), vg--, i   == =  I ? g = void 0 : (_g = g, g = I), g  ! ==   I ? t = e = [e, g] : (_g = t, t = I)) : (_g = t, t = I), t
}

function qI() {

    var t, e, g, i;
    return t = _g, A.substr(_g, 2)   == =  Re ? (e = Re, _g  +=  2) : (e = I, 0   == =  vg  &&  jg(Ge)), e  ! ==   I ? (g = _g, vg++, i = EI(), vg--, i   == =  I ? g = void 0 : (_g = g, g = I), g  ! ==   I ? t = e = [e, g] : (_g = t, t = I)) : (_g = t, t = I), t
}

function HI() {

    var t, e, g, i;
    return t = _g, A.substr(_g, 4)   == =  _e ? (e = _e, _g  +=  4) : (e = I, 0   == =  vg  &&  jg(Ye)), e  ! ==   I ? (g = _g, vg++, i = EI(), vg--, i   == =  I ? g = void 0 : (_g = g, g = I), g  ! ==   I ? t = e = [e, g] : (_g = t, t = I)) : (_g = t, t = I), t
}

function OI() {

    var t, e, g, i;
    return t = _g, A.substr(_g, 4)   == =  Ke ? (e = Ke, _g  +=  4) : (e = I, 0   == =  vg  &&  jg(Fe)), e  ! ==   I ? (g = _g, vg++, i = EI(), vg--, i   == =  I ? g = void 0 : (_g = g, g = I), g  ! ==   I ? t = e = [e, g] : (_g = t, t = I)) : (_g = t, t = I), t
}

function VI() {

    var t, e, g, i;
    return t = _g, A.substr(_g, 6)   == =  ke ? (e = ke, _g  +=  6) : (e = I, 0   == =  vg  &&  jg(ve)), e  ! ==   I ? (g = _g, vg++, i = EI(), vg--, i   == =  I ? g = void 0 : (_g = g, g = I), g  ! ==   I ? t = e = [e, g] : (_g = t, t = I)) : (_g = t, t = I), t
}

function zI() {

    var t, e, g, i;
    return t = _g, A.substr(_g, 7)   == =  xe ? (e = xe, _g  +=  7) : (e = I, 0   == =  vg  &&  jg(Pe)), e  ! ==   I ? (g = _g, vg++, i = EI(), vg--, i   == =  I ? g = void 0 : (_g = g, g = I), g  ! ==   I ? t = e = [e, g] : (_g = t, t = I)) : (_g = t, t = I), t
}

function XI() {

    var t, e, g, i;
    return t = _g, A.substr(_g, 5)   == =  Le ? (e = Le, _g  +=  5) : (e = I, 0   == =  vg  &&  jg(Ue)), e  ! ==   I ? (g = _g, vg++, i = EI(), vg--, i   == =  I ? g = void 0 : (_g = g, g = I), g  ! ==   I ? t = e = [e, g] : (_g = t, t = I)) : (_g = t, t = I), t
}

function WI() {

    var t, e, g, i;
    return t = _g, A.substr(_g, 7)   == =  be ? (e = be, _g  +=  7) : (e = I, 0   == =  vg  &&  jg(Je)), e  ! ==   I ? (g = _g, vg++, i = EI(), vg--, i   == =  I ? g = void 0 : (_g = g, g = I), g  ! ==   I ? t = e = [e, g] : (_g = t, t = I)) : (_g = t, t = I), t
}

function ZI() {

    var t, e, g, i;
    return t = _g, A.substr(_g, 3)   == =  Te ? (e = Te, _g  +=  3) : (e = I, 0   == =  vg  &&  jg(je)), e  ! ==   I ? (g = _g, vg++, i = EI(), vg--, i   == =  I ? g = void 0 : (_g = g, g = I), g  ! ==   I ? t = e = [e, g] : (_g = t, t = I)) : (_g = t, t = I), t
}

function $I() {

    var t, e, g, i;
    return t = _g, A.substr(_g, 8)   == =  qe ? (e = qe, _g  +=  8) : (e = I, 0   == =  vg  &&  jg(He)), e  ! ==   I ? (g = _g, vg++, i = EI(), vg--, i   == =  I ? g = void 0 : (_g = g, g = I), g  ! ==   I ? t = e = [e, g] : (_g = t, t = I)) : (_g = t, t = I), t
}

function Ai() {

    var t, e, g, i;
    return t = _g, A.substr(_g, 2)   == =  Oe ? (e = Oe, _g  +=  2) : (e = I, 0   == =  vg  &&  jg(Ve)), e  ! ==   I ? (g = _g, vg++, i = EI(), vg--, i   == =  I ? g = void 0 : (_g = g, g = I), g  ! ==   I ? t = e = [e, g] : (_g = t, t = I)) : (_g = t, t = I), t
}

function ti() {

    var t, e, g, i;
    return t = _g, A.substr(_g, 6)   == =  ze ? (e = ze, _g  +=  6) : (e = I, 0   == =  vg  &&  jg(Xe)), e  ! ==   I ? (g = _g, vg++, i = EI(), vg--, i   == =  I ? g = void 0 : (_g = g, g = I), g  ! ==   I ? t = e = [e, g] : (_g = t, t = I)) : (_g = t, t = I), t
}

function ei() {

    var t, e, g, i;
    return t = _g, A.substr(_g, 10)   == =  We ? (e = We, _g  +=  10) : (e = I, 0   == =  vg  &&  jg(Ze)), e  ! ==   I ? (g = _g, vg++, i = EI(), vg--, i   == =  I ? g = void 0 : (_g = g, g = I), g  ! ==   I ? t = e = [e, g] : (_g = t, t = I)) : (_g = t, t = I), t
}

function gi() {

    var t, e, g, i;
    return t = _g, A.substr(_g, 2)   == =  $e ? (e = $e, _g  +=  2) : (e = I, 0   == =  vg  &&  jg(Ag)), e  ! ==   I ? (g = _g, vg++, i = EI(), vg--, i   == =  I ? g = void 0 : (_g = g, g = I), g  ! ==   I ? t = e = [e, g] : (_g = t, t = I)) : (_g = t, t = I), t
}

function Ii() {

    var t, e, g, i;
    return t = _g, A.substr(_g, 3)   == =  tg ? (e = tg, _g  +=  3) : (e = I, 0   == =  vg  &&  jg(eg)), e  ! ==   I ? (g = _g, vg++, i = EI(), vg--, i   == =  I ? g = void 0 : (_g = g, g = I), g  ! ==   I ? t = e = [e, g] : (_g = t, t = I)) : (_g = t, t = I), t
}

function ii() {

    var t, e, g, i;
    return t = _g, A.substr(_g, 4)   == =  gg ? (e = gg, _g  +=  4) : (e = I, 0   == =  vg  &&  jg(Ig)), e  ! ==   I ? (g = _g, vg++, i = EI(), vg--, i   == =  I ? g = void 0 : (_g = g, g = I), g  ! ==   I ? t = e = [e, g] : (_g = t, t = I)) : (_g = t, t = I), t
}

function oi() {

    var t, e, g, i;
    return t = _g, A.substr(_g, 6)   == =  ig ? (e = ig, _g  +=  6) : (e = I, 0   == =  vg  &&  jg(og)), e  ! ==   I ? (g = _g, vg++, i = EI(), vg--, i   == =  I ? g = void 0 : (_g = g, g = I), g  ! ==   I ? t = e = [e, g] : (_g = t, t = I)) : (_g = t, t = I), t
}

function ri() {

    var t, e, g, i;
    return t = _g, A.substr(_g, 5)   == =  rg ? (e = rg, _g  +=  5) : (e = I, 0   == =  vg  &&  jg(Cg)), e  ! ==   I ? (g = _g, vg++, i = EI(), vg--, i   == =  I ? g = void 0 : (_g = g, g = I), g  ! ==   I ? t = e = [e, g] : (_g = t, t = I)) : (_g = t, t = I), t
}

function Ci() {

    var t, e, g, i;
    return t = _g, A.substr(_g, 6)   == =  ng ? (e = ng, _g  +=  6) : (e = I, 0   == =  vg  &&  jg(sg)), e  ! ==   I ? (g = _g, vg++, i = EI(), vg--, i   == =  I ? g = void 0 : (_g = g, g = I), g  ! ==   I ? t = e = [e, g] : (_g = t, t = I)) : (_g = t, t = I), t
}

function ni() {

    var t, e, g, i;
    return t = _g, A.substr(_g, 4)   == =  ag ? (e = ag, _g  +=  4) : (e = I, 0   == =  vg  &&  jg(Bg)), e  ! ==   I ? (g = _g, vg++, i = EI(), vg--, i   == =  I ? g = void 0 : (_g = g, g = I), g  ! ==   I ? t = e = [e, g] : (_g = t, t = I)) : (_g = t, t = I), t
}

function si() {

    var t, e, g, i;
    return t = _g, A.substr(_g, 5)   == =  Eg ? (e = Eg, _g  +=  5) : (e = I, 0   == =  vg  &&  jg(Qg)), e  ! ==   I ? (g = _g, vg++, i = EI(), vg--, i   == =  I ? g = void 0 : (_g = g, g = I), g  ! ==   I ? t = e = [e, g] : (_g = t, t = I)) : (_g = t, t = I), t
}

function ai() {

    var t, e, g, i;
    return t = _g, A.substr(_g, 4)   == =  cg ? (e = cg, _g  +=  4) : (e = I, 0   == =  vg  &&  jg(hg)), e  ! ==   I ? (g = _g, vg++, i = EI(), vg--, i   == =  I ? g = void 0 : (_g = g, g = I), g  ! ==   I ? t = e = [e, g] : (_g = t, t = I)) : (_g = t, t = I), t
}

function Bi() {

    var t, e, g, i;
    return t = _g, A.substr(_g, 3)   == =  lg ? (e = lg, _g  +=  3) : (e = I, 0   == =  vg  &&  jg(ug)), e  ! ==   I ? (g = _g, vg++, i = EI(), vg--, i   == =  I ? g = void 0 : (_g = g, g = I), g  ! ==   I ? t = e = [e, g] : (_g = t, t = I)) : (_g = t, t = I), t
}

function Ei() {

    var t, e, g, i;
    return t = _g, A.substr(_g, 6)   == =  Dg ? (e = Dg, _g  +=  6) : (e = I, 0   == =  vg  &&  jg(dg)), e  ! ==   I ? (g = _g, vg++, i = EI(), vg--, i   == =  I ? g = void 0 : (_g = g, g = I), g  ! ==   I ? t = e = [e, g] : (_g = t, t = I)) : (_g = t, t = I), t
}

function Qi() {

    var t, e, g, i;
    return t = _g, A.substr(_g, 3)   == =  fg ? (e = fg, _g  +=  3) : (e = I, 0   == =  vg  &&  jg(pg)), e  ! ==   I ? (g = _g, vg++, i = EI(), vg--, i   == =  I ? g = void 0 : (_g = g, g = I), g  ! ==   I ? t = e = [e, g] : (_g = t, t = I)) : (_g = t, t = I), t
}

function ci() {

    var t, e, g, i;
    return t = _g, A.substr(_g, 4)   == =  wg ? (e = wg, _g  +=  4) : (e = I, 0   == =  vg  &&  jg(Mg)), e  ! ==   I ? (g = _g, vg++, i = EI(), vg--, i   == =  I ? g = void 0 : (_g = g, g = I), g  ! ==   I ? t = e = [e, g] : (_g = t, t = I)) : (_g = t, t = I), t
}

function hi() {

    var t, e, g, i;
    return t = _g, A.substr(_g, 5)   == =  yg ? (e = yg, _g  +=  5) : (e = I, 0   == =  vg  &&  jg(mg)), e  ! ==   I ? (g = _g, vg++, i = EI(), vg--, i   == =  I ? g = void 0 : (_g = g, g = I), g  ! ==   I ? t = e = [e, g] : (_g = t, t = I)) : (_g = t, t = I), t
}

function li() {

    var t, e, g, i;
    return t = _g, A.substr(_g, 4)   == =  Ng ? (e = Ng, _g  +=  4) : (e = I, 0   == =  vg  &&  jg(Sg)), e  ! ==   I ? (g = _g, vg++, i = EI(), vg--, i   == =  I ? g = void 0 : (_g = g, g = I), g  ! ==   I ? t = e = [e, g] : (_g = t, t = I)) : (_g = t, t = I), t
}

function ui() {

    var A, t;
    for (A = [], (t = II())   == =  I  &&  ((t = oI())   == =  I  &&  (t = rI())); t  ! ==   I;) A.push(t), (t = II())   == =  I  &&  ((t = oI())   == =  I  &&  (t = rI()));
    return A
}

function Di() {

    var t, e, g, i;
    return t = _g, (e = ui())  ! ==   I ? (59   == =  A.charCodeAt(_g) ? (g = Rg, _g++) : (g = I, 0   == =  vg  &&  jg(Gg)), g  ! ==   I ? t = e = [e, g] : (_g = t, t = I)) : (_g = t, t = I), t   == =  I  &&  (t = _g, e = function() {

        var A, t;
        for (A = [], (t = II())   == =  I  &&  (t = nI()); t  ! ==   I;) A.push(t), (t = II())   == =  I  &&  (t = nI());
        return A
    }(), e  ! ==   I ? ((g = sI())   == =  I  &&  (g = null), g  ! ==   I ? (i = oI())  ! ==   I ? t = e = [e, g, i] : (_g = t, t = I) : (_g = t, t = I)) : (_g = t, t = I), t   == =  I  &&  (t = _g, (e = ui())  ! ==   I ? (g = function() {

    var t, e;
    return t = _g, vg++, A.length > _g ? (e = A.charAt(_g), _g++) : (e = I, 0   == =  vg  &&  jg(oPERATORS)), vg--, e   == =  I ? t = void 0 : (_g = t, t = I), t
}(), g  ! ==   I ? t = e = [e, g] : (_g = t, t = I)) : (_g = t, t = I))), t
}
var di = {

    $: "text",
    "&": "simple_and",
    "!": "simple_not"
},
fi = {

    "?": "optional",
    "*": "zero_or_more",
    "+": "one_or_more"
},
pi = {

    "&": "semantic_and",
    "!": "semantic_not"
};

function wi(A) {

    var t, e = [];
    for (t = 0; t < A.length; t++) ""  ! ==   A[t]  &&  e.push(A[t]);
    return e
}

function Mi(A, t) {

    return A ? A[t] : null
}

function yi(A, t) {

    var e, g = new Array(A.length);
    for (e = 0; e < A.length; e++) g[e] = A[e][t];
    return g
}

function mi(A, t, e) {

    return [A].concat(yi(t, e))
}
if ((e = o())  ! ==   I  &&  _g   == =  A.length) return e;
throw e  ! ==   I  &&  _g < A.length  &&  jg({

    type: "end"
}),
function(A, t, e) {

    return new g(g.buildMessage(A, t), A, t, e)
}(kg, Fg < A.length ? A.charAt(Fg) : null, Fg < A.length ? Tg(Fg, Fg + 1) : Tg(Fg, Fg))
}
}
},
"validate/wA": function(A, t, e) {

    "use strict";
    var g = e("aGnl"),
    I = e("cey/"),
    i = e("TmnR"),
    o = e("NLtK");
    A.exports = function(A) {

        var t = [],
        e = o.build({

            rule: function(A) {

                t.push(A.name), e(A.expression), t.pop(A.name)
            },
        sequence: function(t) {

            g.every(t.elements, (function(t) {

                return e(t), !i.alwaysConsumesOnSuccess(A, t)
            }))
    },
rule_ref: function(o) {

    if (g.contains(t, o.name)) throw t.push(o.name), new I("Possible infinite loop when parsing (left recursion: " + t.join(" -> ") + ").", o.location);
    e(i.findRule(A, o.name))
}
});
e(A)
}
},
lX3Z: function(A, t, e) {

    "use strict";
    var g = e("aGnl"),
    I = e("YKw6"),
    i = e("TmnR"),
    o = e("NLtK"),
    r = e("CQ5q"),
    C = e("dnGh");
    A.exports = function(A) {

        var t = [];

        function e(A) {

            var e = g.indexOf(t, A);
            return -1   == =  e ? t.push(A) - 1 : e
        }

    function n(A, t) {

        return e("function(" + A.join(", ") + ") {
            " + t + "
        }")
}

function s() {

    return Array.prototype.concat.apply([], arguments)
}

function a(A, t, e) {

    return A.concat([t.length, e.length], t, e)
}

function B(A, t, e, i) {

    var o = g.map(I.values(e), (function(A) {

        return i - A
    }));
return [r.CALL, A, t, o.length].concat(o)
}

function E(A, t, e) {

    return s([r.PUSH_CURR_POS], [r.SILENT_FAILS_ON], h(A, {

        sp: e.sp + 1,
        env: I.clone(e.env),
        action: null
    }), [r.SILENT_FAILS_OFF], a([t ? r.IF_ERROR : r.IF_NOT_ERROR], s([r.POP], [t ? r.POP : r.POP_CURR_POS], [r.PUSH_UNDEFINED]), s([r.POP], [t ? r.POP_CURR_POS : r.POP], [r.PUSH_FAILED])))
}

function Q(A, t, e) {

    var g = n(I.keys(e.env), A);
    return s([r.UPDATE_SAVED_POS], B(g, 0, e.env, e.sp), a([r.IF], s([r.POP], t ? [r.PUSH_FAILED] : [r.PUSH_UNDEFINED]), s([r.POP], t ? [r.PUSH_UNDEFINED] : [r.PUSH_FAILED])))
}

function c(A) {

    return function(A, t) {

        return A.concat([t.length], t)
    }([r.WHILE_NOT_ERROR], s([r.APPEND], A))
}
var h = o.build({

    grammar: function(A) {

        g.each(A.rules, h), A.consts = t
    },
rule: function(A) {

    A.bytecode = h(A.expression, {

        sp: -1,
        env: {
        },
    action: null
})
},
named: function(A, t) {

    var g = e('peg$otherExpectation("' + C.stringEscape(A.name) + '")');
    return s([r.SILENT_FAILS_ON], h(A.expression, t), [r.SILENT_FAILS_OFF], a([r.IF_ERROR], [r.FAIL, g], []))
},
choice: function(A, t) {

    return function A(t, e) {

        return s(h(t[0], {

            sp: e.sp,
            env: I.clone(e.env),
            action: null
        }), t.length > 1 ? a([r.IF_ERROR], s([r.POP], A(t.slice(1), e)), []) : [])
}(A.alternatives, t)
},
action: function(A, t) {

    var e = I.clone(t.env),
    g = "sequence"  ! ==   A.expression.type  ||  0   == =  A.expression.elements.length,
    i = h(A.expression, {

        sp: t.sp + (g ? 1 : 0),
        env: e,
        action: A
    }),
o = n(I.keys(e), A.code);
return g ? s([r.PUSH_CURR_POS], i, a([r.IF_NOT_ERROR], s([r.LOAD_SAVED_POS, 1], B(o, 1, e, t.sp + 2)), []), [r.NIP]) : i
},
sequence: function(A, t) {

    return s([r.PUSH_CURR_POS], function t(e, g) {

        var i, o;
        return e.length > 0 ? (i = A.elements.length - e.slice(1).length, s(h(e[0], {

            sp: g.sp,
            env: g.env,
            action: null
        }), a([r.IF_NOT_ERROR], t(e.slice(1), {

        sp: g.sp + 1,
        env: g.env,
        action: g.action
    }), s(i > 1 ? [r.POP_N, i] : [r.POP], [r.POP_CURR_POS], [r.PUSH_FAILED])))) : g.action ? (o = n(I.keys(g.env), g.action.code), s([r.LOAD_SAVED_POS, A.elements.length], B(o, A.elements.length, g.env, g.sp), [r.NIP])) : s([r.WRAP, A.elements.length], [r.NIP])
}(A.elements, {

sp: t.sp + 1,
env: t.env,
action: t.action
}))
},
labeled: function(A, t) {

    var e = I.clone(t.env);
    return t.env[A.label] = t.sp + 1, h(A.expression, {

        sp: t.sp,
        env: e,
        action: null
    })
},
text: function(A, t) {

    return s([r.PUSH_CURR_POS], h(A.expression, {

        sp: t.sp + 1,
        env: I.clone(t.env),
        action: null
    }), a([r.IF_NOT_ERROR], s([r.POP], [r.TEXT]), [r.NIP]))
},
simple_and: function(A, t) {

    return E(A.expression, !1, t)
},
simple_not: function(A, t) {

    return E(A.expression, !0, t)
},
optional: function(A, t) {

    return s(h(A.expression, {

        sp: t.sp,
        env: I.clone(t.env),
        action: null
    }), a([r.IF_ERROR], s([r.POP], [r.PUSH_NULL]), []))
},
zero_or_more: function(A, t) {

    var e = h(A.expression, {

        sp: t.sp + 1,
        env: I.clone(t.env),
        action: null
    });
return s([r.PUSH_EMPTY_ARRAY], e, c(e), [r.POP])
},
one_or_more: function(A, t) {

    var e = h(A.expression, {

        sp: t.sp + 1,
        env: I.clone(t.env),
        action: null
    });
return s([r.PUSH_EMPTY_ARRAY], e, a([r.IF_NOT_ERROR], s(c(e), [r.POP]), s([r.POP], [r.POP], [r.PUSH_FAILED])))
},
group: function(A, t) {

    return h(A.expression, {

        sp: t.sp,
        env: I.clone(t.env),
        action: null
    })
},
semantic_and: function(A, t) {

    return Q(A.code, !1, t)
},
semantic_not: function(A, t) {

    return Q(A.code, !0, t)
},
rule_ref: function(t) {

    return [r.RULE, i.indexOfRule(A, t.name)]
},
literal: function(A) {

    var t, g;
    return A.value.length > 0 ? (t = e('"' + C.stringEscape(A.ignoreCase ? A.value.toLowerCase() : A.value) + '"'), g = e('peg$literalExpectation("' + C.stringEscape(A.value) + '", ' + A.ignoreCase + ")"), a(A.ignoreCase ? [r.MATCH_STRING_IC, t] : [r.MATCH_STRING, t], A.ignoreCase ? [r.ACCEPT_N, A.value.length] : [r.ACCEPT_STRING, t], [r.FAIL, g])) : (t = e('""'), [r.PUSH, t])
},
class: function(A) {

    var t, I, i, o;
    return t = A.parts.length > 0 ? "/^[" + (A.inverted ? "^" : "") + g.map(A.parts, (function(A) {

            return A instanceof Array ? C.regexpClassEscape(A[0]) + "-" + C.regexpClassEscape(A[1]) : C.regexpClassEscape(A)
        })).join("") + "]/" + (A.ignoreCase ? "i" : "") : A.inverted ? "/^[\\validate\\s]/" : "/^(?!)/", I = "[" + g.map(A.parts, (function(A) {

        return A instanceof Array ? '["' + C.stringEscape(A[0]) + '", "' + C.stringEscape(A[1]) + '"]' : '"' + C.stringEscape(A) + '"'
    })).join(", ") + "]", i = e(t), o = e("peg$classExpectation(" + I + ", " + A.inverted + ", " + A.ignoreCase + ")"), a([r.MATCH_REGEXP, i], [r.ACCEPT_N, 1], [r.FAIL, o])
},
any: function() {

    var A = e("peg$anyExpectation()");
    return a([r.MATCH_ANY], [r.ACCEPT_N, 1], [r.FAIL, A])
}
});
h(A)
}
},
qJq4: function(A, t, e) {

    "use strict";
    var g = e("cey/"),
    I = e("aGnl"),
    i = e("YKw6"),
    o = e("NLtK");
    A.exports = function(A) {

        function t(A, t) {

            e(A.expression, i.clone(t))
        }
    var e = o.build({

        rule: function(A) {

            e(A.expression, {
            })
    },
choice: function(A, t) {

    I.each(A.alternatives, (function(A) {

        e(A, i.clone(t))
    }))
},
action: t,
labeled: function(A, t) {

    if (t.hasOwnProperty(A.label)) throw new g('Label "' + A.label + '" is already defined at line ' + t[A.label].start.line + ", column " + t[A.label].start.column + ".", A.location);
    e(A.expression, t), t[A.label] = A.location
},
text: t,
simple_and: t,
simple_not: t,
optional: t,
zero_or_more: t,
one_or_more: t,
group: t
});
e(A)
}
},
qMl9: function(A, t, e) {

    "use strict";
    var g = e("aGnl"),
    I = e("YKw6"),
    i = {

        VERSION: "0.10.0",
        GrammarError: e("cey/"),
        parser: e("hoec"),
        compiler: e("aftE"),
        generate: function(A, t) {

            t = void 0  ! ==   t ? t : {
            };
        var e = "plugins" in (t = I.clone(t)) ? t.plugins : [],
        o = {

            parser: i.parser,
            passes: function(A) {

                var t, e = {
                };
            for (t in A) A.hasOwnProperty(t)  &&  (e[t] = I.values(A[t]));
            return e
        }(i.compiler.passes)
};
return g.each(e, (function(A) {

    A.use(o, t)
})), i.compiler.compile(o.parser.parse(A), o.passes, t)
}
};
A.exports = i
},
vdsM: function(A, t, e) {

    "use strict";
    var g = e("cey/"),
    I = e("TmnR"),
    i = e("NLtK");
    A.exports = function(A) {

        i.build({

            zero_or_more: function(t) {

                if (!I.alwaysConsumesOnSuccess(A, t.expression)) throw new g("Possible infinite loop when parsing (repetition used with an expression that may not consume any input).", t.location)
            },
        one_or_more: function(t) {

            if (!I.alwaysConsumesOnSuccess(A, t.expression)) throw new g("Possible infinite loop when parsing (repetition used with an expression that may not consume any input).", t.location)
        }
})(A)
}
}
}))
}

/**
 * Module: module_190
 * Original ID: 190
 */

function(t, r, e) {

    var n,
    i,
    o;
    t = e.nmd(t);
    var a,
    s = e(426);
    a = function() {

        return function(t) {

            var r = {
            };

        function e(n) {

            if (r[n]) return r[n].exports;
            var i = r[n] = {

                exports: {
                },
            id: n,
            loaded: !1
        };
    return t[n].call(i.exports, i, i.exports, e),
    i.loaded = !0,
    i.exports
}
return e.m = t,
e.c = r,
e.p = "",
e(0)
}([function(t, r, e) {

    "use strict";
    Object.defineProperty(r, "__esModule", {

        value: !0
    });
var n = e(1),
i = e(3),
o = e(8),
a = e(15);

function s(t, r, e) {

    var a = null,
    s = function(t, r) {

        e  &&  e(t, r), a  &&  a.visit(t, r)
    },
u = "function"  ==  typeof e ? s : null,
l = !1;
if (r) {

    l = "boolean"  ==  typeof r.comment  &&  r.comment;
    var c = "boolean"  ==  typeof r.attachComment  &&  r.attachComment;
    (l  ||  c)  &&  ((a = new n.CommentHandler).attach = c, r.comment = !0, u = s)
}
var h, d = !1;
r  &&  "string"  ==  typeof r.sourceType  &&  (d = "module"   == =  r.sourceType), h = r  &&  "boolean"  ==  typeof r.jsx  &&  r.jsx ? new i.JSXParser(t, r, u) : new o.Parser(t, r, u);
var v = d ? h.parseModule() : h.parseScript();
return l  &&  a  &&  (v.comments = a.comments), h.config.tokens  &&  (v.tokens = h.tokens), h.config.tolerant  &&  (v.errors = h.errorHandler.errors), v
}
r.parse = s, r.parseModule = function(t, r, e) {

    var n = r  ||  {
    };
return n.sourceType = "module", s(t, n, e)
}, r.parseScript = function(t, r, e) {

var n = r  ||  {
};
return n.sourceType = "script", s(t, n, e)
}, r.tokenize = function(t, r, e) {

var n, i = new a.Tokenizer(t, r);
n = [];
try {

    for (;;) {

        var o = i.getNextToken();
        if (!o) break;
        e  &&  (o = e(o)), n.push(o)
    }
} catch (t) {

i.errorHandler.tolerate(t)
}
return i.errorHandler.tolerant  &&  (n.errors = i.errors()), n
};
var u = e(2);
r.Syntax = u.Syntax, r.version = "4.0.1"
}, function(t, r, e) {

"use strict";
Object.defineProperty(r, "__esModule", {

    value: !0
});
var n = e(2),
i = function() {

    function t() {

        this.attach = !1, this.comments = [], this.stack = [], this.leading = [], this.trailing = []
    }
return t.prototype.insertInnerComments = function(t, r) {

    if (t.type   == =  n.Syntax.BlockStatement  &&  0   == =  t.body.length) {

        for (var e = [], i = this.leading.length - 1; i  >=  0; --i) {

            var o = this.leading[i];
            r.end.offset  >=  o.start  &&  (e.unshift(o.comment), this.leading.splice(i, 1), this.trailing.splice(i, 1))
        }
    e.length  &&  (t.innerComments = e)
}
}, t.prototype.findTrailingComments = function(t) {

var r = [];
if (this.trailing.length > 0) {

    for (var e = this.trailing.length - 1; e  >=  0; --e) {

        var n = this.trailing[e];
        n.start  >=  t.end.offset  &&  r.unshift(n.comment)
    }
return this.trailing.length = 0, r
}
var i = this.stack[this.stack.length - 1];
if (i  &&  i.node.trailingComments) {

    var o = i.node.trailingComments[0];
    o  &&  o.range[0]  >=  t.end.offset  &&  (r = i.node.trailingComments, delete i.node.trailingComments)
}
return r
}, t.prototype.findLeadingComments = function(t) {

for (var r, e = []; this.stack.length > 0  &&  (o = this.stack[this.stack.length - 1])  &&  o.start  >=  t.start.offset;) r = o.node, this.stack.pop();
if (r) {

    for (var n = (r.leadingComments ? r.leadingComments.length : 0) - 1; n  >=  0; --n) {

        var i = r.leadingComments[n];
        i.range[1]  <=  t.start.offset  &&  (e.unshift(i), r.leadingComments.splice(n, 1))
    }
return r.leadingComments  &&  0   == =  r.leadingComments.length  &&  delete r.leadingComments, e
}
for (n = this.leading.length - 1; n  >=  0; --n) {

    var o;
    (o = this.leading[n]).start  <=  t.start.offset  &&  (e.unshift(o.comment), this.leading.splice(n, 1))
}
return e
}, t.prototype.visitNode = function(t, r) {

if (!(t.type   == =  n.Syntax.Program  &&  t.body.length > 0)) {

    this.insertInnerComments(t, r);
    var e = this.findTrailingComments(r),
    i = this.findLeadingComments(r);
    i.length > 0  &&  (t.leadingComments = i), e.length > 0  &&  (t.trailingComments = e), this.stack.push({

        node: t,
        start: r.start.offset
    })
}
}, t.prototype.visitComment = function(t, r) {

var e = "L"   == =  t.type[0] ? "Line" : "Block",
n = {

    type: e,
    value: t.value
};
if (t.range  &&  (n.range = t.range), t.loc  &&  (n.loc = t.loc), this.comments.push(n), this.attach) {

    var i = {

        comment: {

            type: e,
            value: t.value,
            range: [r.start.offset, r.end.offset]
        },
    start: r.start.offset
};
t.loc  &&  (i.comment.loc = t.loc), t.type = e, this.leading.push(i), this.trailing.push(i)
}
}, t.prototype.visit = function(t, r) {

"LineComment"   == =  t.type  ||  "BlockComment"   == =  t.type ? this.visitComment(t, r) : this.attach  &&  this.visitNode(t, r)
}, t
}();
r.CommentHandler = i
}, function(t, r) {

"use strict";
Object.defineProperty(r, "__esModule", {

    value: !0
}), r.Syntax = {

AssignmentExpression: "AssignmentExpression",
AssignmentPattern: "AssignmentPattern",
ArrayExpression: "ArrayExpression",
ArrayPattern: "ArrayPattern",
ArrowFunctionExpression: "ArrowFunctionExpression",
AwaitExpression: "AwaitExpression",
BlockStatement: "BlockStatement",
BinaryExpression: "BinaryExpression",
BreakStatement: "BreakStatement",
CallExpression: "CallExpression",
CatchClause: "CatchClause",
ClassBody: "ClassBody",
ClassDeclaration: "ClassDeclaration",
ClassExpression: "ClassExpression",
ConditionalExpression: "ConditionalExpression",
ContinueStatement: "ContinueStatement",
DoWhileStatement: "DoWhileStatement",
DebuggerStatement: "DebuggerStatement",
EmptyStatement: "EmptyStatement",
ExportAllDeclaration: "ExportAllDeclaration",
ExportDefaultDeclaration: "ExportDefaultDeclaration",
ExportNamedDeclaration: "ExportNamedDeclaration",
ExportSpecifier: "ExportSpecifier",
ExpressionStatement: "ExpressionStatement",
ForStatement: "ForStatement",
ForOfStatement: "ForOfStatement",
ForInStatement: "ForInStatement",
FunctionDeclaration: "FunctionDeclaration",
FunctionExpression: "FunctionExpression",
Identifier: "Identifier",
IfStatement: "IfStatement",
ImportDeclaration: "ImportDeclaration",
ImportDefaultSpecifier: "ImportDefaultSpecifier",
ImportNamespaceSpecifier: "ImportNamespaceSpecifier",
ImportSpecifier: "ImportSpecifier",
Literal: "Literal",
LabeledStatement: "LabeledStatement",
LogicalExpression: "LogicalExpression",
MemberExpression: "MemberExpression",
MetaProperty: "MetaProperty",
MethodDefinition: "MethodDefinition",
NewExpression: "NewExpression",
ObjectExpression: "ObjectExpression",
ObjectPattern: "ObjectPattern",
Program: "Program",
Property: "Property",
RestElement: "RestElement",
ReturnStatement: "ReturnStatement",
SequenceExpression: "SequenceExpression",
SpreadElement: "SpreadElement",
Super: "Super",
SwitchCase: "SwitchCase",
SwitchStatement: "SwitchStatement",
TaggedTemplateExpression: "TaggedTemplateExpression",
TemplateElement: "TemplateElement",
TemplateLiteral: "TemplateLiteral",
ThisExpression: "ThisExpression",
ThrowStatement: "ThrowStatement",
TryStatement: "TryStatement",
UnaryExpression: "UnaryExpression",
UpdateExpression: "UpdateExpression",
VariableDeclaration: "VariableDeclaration",
VariableDeclarator: "VariableDeclarator",
WhileStatement: "WhileStatement",
WithStatement: "WithStatement",
YieldExpression: "YieldExpression"
}
}, function(t, r, e) {

"use strict";
var n, i = this  &&  this.__extends  ||  (n = Object.setPrototypeOf  ||  {

    __proto__: []
}
instanceof Array  &&  function(t, r) {

    t.__proto__ = r
}  ||  function(t, r) {

for (var e in r) r.hasOwnProperty(e)  &&  (t[e] = r[e])
},
function(t, r) {

    function e() {

        this.constructor = t
    }
n(t, r), t.prototype = null   == =  r ? Object.create(r) : (e.prototype = r.prototype, new e)
});
Object.defineProperty(r, "__esModule", {

    value: !0
});
var o = e(4),
a = e(5),
s = e(6),
u = e(7),
l = e(8),
c = e(13),
h = e(14);

function d(t) {

    var r;
    switch (t.type) {

        case s.JSXSyntax.JSXIdentifier:
        r = t.name;
        break;
        case s.JSXSyntax.JSXNamespacedName:
        var e = t;
        r = d(e.namespace) + ":" + d(e.name);
        break;
        case s.JSXSyntax.JSXMemberExpression:
        var n = t;
        r = d(n.object) + "." + d(n.property)
    }
return r
}
c.TokenName[100] = "JSXIdentifier", c.TokenName[101] = "JSXText";
var v = function(t) {

    function r(r, e, n) {

        return t.call(this, r, e, n)  ||  this
    }
return i(r, t), r.prototype.parsePrimaryExpression = function() {

    return this.match("<") ? this.parseJSXRoot() : t.prototype.parsePrimaryExpression.call(this)
}, r.prototype.startJSX = function() {

this.scanner.index = this.startMarker.index, this.scanner.lineNumber = this.startMarker.line, this.scanner.lineStart = this.startMarker.index - this.startMarker.column
}, r.prototype.finishJSX = function() {

this.nextToken()
}, r.prototype.reenterJSX = function() {

this.startJSX(), this.expectJSX("
}"), this.config.tokens  &&  this.tokens.pop()
}, r.prototype.createJSXNode = function() {

return this.collectComments(), {

    index: this.scanner.index,
    line: this.scanner.lineNumber,
    column: this.scanner.index - this.scanner.lineStart
}
}, r.prototype.createJSXChildNode = function() {

return {

    index: this.scanner.index,
    line: this.scanner.lineNumber,
    column: this.scanner.index - this.scanner.lineStart
}
}, r.prototype.scanXHTMLEntity = function(t) {

for (var r = "&", e = !0, n = !1, i = !1, a = !1; !this.scanner.eof()  &&  e  &&  !n;) {

    var s = this.scanner.source[this.scanner.index];
    if (s   == =  t) break;
    if (n = ";
    "   == =  s, r  +=  s, ++this.scanner.index, !n) switch (r.length) {

        case 2:
        i = "#"   == =  s;
        break;
        case 3:
        i  &&  (e = (a = "x"   == =  s)  ||  o.Character.isDecimalDigit(s.charCodeAt(0)), i = i  &&  !a);
        break;
        default:
        e = (e = e  &&  !(i  &&  !o.Character.isDecimalDigit(s.charCodeAt(0))))  &&  !(a  &&  !o.Character.isHexDigit(s.charCodeAt(0)))
    }
}
if (e  &&  n  &&  r.length > 2) {

    var u = r.substr(1, r.length - 2);
    i  &&  u.length > 1 ? r = String.fromCharCode(parseInt(u.substr(1), 10)) : a  &&  u.length > 2 ? r = String.fromCharCode(parseInt("0" + u.substr(1), 16)) : i  ||  a  ||  !h.XHTMLEntities[u]  ||  (r = h.XHTMLEntities[u])
}
return r
}, r.prototype.lexJSX = function() {

var t = this.scanner.source.charCodeAt(this.scanner.index);
if (60   == =  t  ||  62   == =  t  ||  47   == =  t  ||  58   == =  t  ||  61   == =  t  ||  123   == =  t  ||  125   == =  t) return {

    type: 7,
    value: s = this.scanner.source[this.scanner.index++],
    lineNumber: this.scanner.lineNumber,
    lineStart: this.scanner.lineStart,
    start: this.scanner.index - 1,
    end: this.scanner.index
};
if (34   == =  t  ||  39   == =  t) {

    for (var r = this.scanner.index, e = this.scanner.source[this.scanner.index++], n = ""; !this.scanner.eof()  &&  (u = this.scanner.source[this.scanner.index++])  ! ==   e;) n  +=  "&"   == =  u ? this.scanXHTMLEntity(e) : u;
    return {

        type: 8,
        value: n,
        lineNumber: this.scanner.lineNumber,
        lineStart: this.scanner.lineStart,
        start: r,
        end: this.scanner.index
    }
}
if (46   == =  t) {

    var i = this.scanner.source.charCodeAt(this.scanner.index + 1),
    a = this.scanner.source.charCodeAt(this.scanner.index + 2),
    s = 46   == =  i  &&  46   == =  a ? "..." : ".";
    return r = this.scanner.index, this.scanner.index  +=  s.length, {

        type: 7,
        value: s,
        lineNumber: this.scanner.lineNumber,
        lineStart: this.scanner.lineStart,
        start: r,
        end: this.scanner.index
    }
}
if (96   == =  t) return {

    type: 10,
    value: "",
    lineNumber: this.scanner.lineNumber,
    lineStart: this.scanner.lineStart,
    start: this.scanner.index,
    end: this.scanner.index
};
if (o.Character.isIdentifierStart(t)  &&  92  ! ==   t) {

    for (r = this.scanner.index, ++this.scanner.index; !this.scanner.eof();) {

        var u = this.scanner.source.charCodeAt(this.scanner.index);
        if (o.Character.isIdentifierPart(u)  &&  92  ! ==   u) ++this.scanner.index;
        else {

            if (45  ! ==   u) break;
            ++this.scanner.index
        }
}
return {

    type: 100,
    value: this.scanner.source.slice(r, this.scanner.index),
    lineNumber: this.scanner.lineNumber,
    lineStart: this.scanner.lineStart,
    start: r,
    end: this.scanner.index
}
}
return this.scanner.lex()
}, r.prototype.nextJSXToken = function() {

this.collectComments(), this.startMarker.index = this.scanner.index, this.startMarker.line = this.scanner.lineNumber, this.startMarker.column = this.scanner.index - this.scanner.lineStart;
var t = this.lexJSX();
return this.lastMarker.index = this.scanner.index, this.lastMarker.line = this.scanner.lineNumber, this.lastMarker.column = this.scanner.index - this.scanner.lineStart, this.config.tokens  &&  this.tokens.push(this.convertToken(t)), t
}, r.prototype.nextJSXText = function() {

this.startMarker.index = this.scanner.index, this.startMarker.line = this.scanner.lineNumber, this.startMarker.column = this.scanner.index - this.scanner.lineStart;
for (var t = this.scanner.index, r = ""; !this.scanner.eof();) {

    var e = this.scanner.source[this.scanner.index];
    if ("{
        "   == =  e  ||  "<"   == =  e) break;
        ++this.scanner.index, r  +=  e, o.Character.isLineTerminator(e.charCodeAt(0))  &&  (++this.scanner.lineNumber, "\r"   == =  e  &&  "\n"   == =  this.scanner.source[this.scanner.index]  &&  ++this.scanner.index, this.scanner.lineStart = this.scanner.index)
    }
this.lastMarker.index = this.scanner.index, this.lastMarker.line = this.scanner.lineNumber, this.lastMarker.column = this.scanner.index - this.scanner.lineStart;
var n = {

    type: 101,
    value: r,
    lineNumber: this.scanner.lineNumber,
    lineStart: this.scanner.lineStart,
    start: t,
    end: this.scanner.index
};
return r.length > 0  &&  this.config.tokens  &&  this.tokens.push(this.convertToken(n)), n
}, r.prototype.peekJSXToken = function() {

var t = this.scanner.saveState();
this.scanner.scanComments();
var r = this.lexJSX();
return this.scanner.restoreState(t), r
}, r.prototype.expectJSX = function(t) {

var r = this.nextJSXToken();
7   == =  r.type  &&  r.value   == =  t  ||  this.throwUnexpectedToken(r)
}, r.prototype.matchJSX = function(t) {

var r = this.peekJSXToken();
return 7   == =  r.type  &&  r.value   == =  t
}, r.prototype.parseJSXIdentifier = function() {

var t = this.createJSXNode(),
r = this.nextJSXToken();
return 100  ! ==   r.type  &&  this.throwUnexpectedToken(r), this.finalize(t, new a.JSXIdentifier(r.value))
}, r.prototype.parseJSXElementName = function() {

var t = this.createJSXNode(),
r = this.parseJSXIdentifier();
if (this.matchJSX(":")) {

    var e = r;
    this.expectJSX(":");
    var n = this.parseJSXIdentifier();
    r = this.finalize(t, new a.JSXNamespacedName(e, n))
} else if (this.matchJSX("."))
for (; this.matchJSX(".");) {

    var i = r;
    this.expectJSX(".");
    var o = this.parseJSXIdentifier();
    r = this.finalize(t, new a.JSXMemberExpression(i, o))
}
return r
}, r.prototype.parseJSXAttributeName = function() {

var t, r = this.createJSXNode(),
e = this.parseJSXIdentifier();
if (this.matchJSX(":")) {

    var n = e;
    this.expectJSX(":");
    var i = this.parseJSXIdentifier();
    t = this.finalize(r, new a.JSXNamespacedName(n, i))
} else t = e;
return t
}, r.prototype.parseJSXStringLiteralAttribute = function() {

var t = this.createJSXNode(),
r = this.nextJSXToken();
8  ! ==   r.type  &&  this.throwUnexpectedToken(r);
var e = this.getTokenRaw(r);
return this.finalize(t, new u.Literal(r.value, e))
}, r.prototype.parseJSXExpressionAttribute = function() {

var t = this.createJSXNode();
this.expectJSX("{
    "), this.finishJSX(), this.match("
}")  &&  this.tolerateError("JSX attributes must only be assigned a non-empty expression");
var r = this.parseAssignmentExpression();
return this.reenterJSX(), this.finalize(t, new a.JSXExpressionContainer(r))
}, r.prototype.parseJSXAttributeValue = function() {

return this.matchJSX("{
    ") ? this.parseJSXExpressionAttribute() : this.matchJSX("<") ? this.parseJSXElement() : this.parseJSXStringLiteralAttribute()
}, r.prototype.parseJSXNameValueAttribute = function() {

var t = this.createJSXNode(),
r = this.parseJSXAttributeName(),
e = null;
return this.matchJSX("=")  &&  (this.expectJSX("="), e = this.parseJSXAttributeValue()), this.finalize(t, new a.JSXAttribute(r, e))
}, r.prototype.parseJSXSpreadAttribute = function() {

var t = this.createJSXNode();
this.expectJSX("{
    "), this.expectJSX("..."), this.finishJSX();
    var r = this.parseAssignmentExpression();
    return this.reenterJSX(), this.finalize(t, new a.JSXSpreadAttribute(r))
}, r.prototype.parseJSXAttributes = function() {

for (var t = []; !this.matchJSX("/")  &&  !this.matchJSX(">");) {

    var r = this.matchJSX("{
        ") ? this.parseJSXSpreadAttribute() : this.parseJSXNameValueAttribute();
        t.push(r)
    }
return t
}, r.prototype.parseJSXOpeningElement = function() {

var t = this.createJSXNode();
this.expectJSX("<");
var r = this.parseJSXElementName(),
e = this.parseJSXAttributes(),
n = this.matchJSX("/");
return n  &&  this.expectJSX("/"), this.expectJSX(">"), this.finalize(t, new a.JSXOpeningElement(r, n, e))
}, r.prototype.parseJSXBoundaryElement = function() {

var t = this.createJSXNode();
if (this.expectJSX("<"), this.matchJSX("/")) {

    this.expectJSX("/");
    var r = this.parseJSXElementName();
    return this.expectJSX(">"), this.finalize(t, new a.JSXClosingElement(r))
}
var e = this.parseJSXElementName(),
n = this.parseJSXAttributes(),
i = this.matchJSX("/");
return i  &&  this.expectJSX("/"), this.expectJSX(">"), this.finalize(t, new a.JSXOpeningElement(e, i, n))
}, r.prototype.parseJSXEmptyExpression = function() {

var t = this.createJSXChildNode();
return this.collectComments(), this.lastMarker.index = this.scanner.index, this.lastMarker.line = this.scanner.lineNumber, this.lastMarker.column = this.scanner.index - this.scanner.lineStart, this.finalize(t, new a.JSXEmptyExpression)
}, r.prototype.parseJSXExpressionContainer = function() {

var t, r = this.createJSXNode();
return this.expectJSX("{
    "), this.matchJSX("
}") ? (t = this.parseJSXEmptyExpression(), this.expectJSX("
}")) : (this.finishJSX(), t = this.parseAssignmentExpression(), this.reenterJSX()), this.finalize(r, new a.JSXExpressionContainer(t))
}, r.prototype.parseJSXChildren = function() {

for (var t = []; !this.scanner.eof();) {

    var r = this.createJSXChildNode(),
    e = this.nextJSXText();
    if (e.start < e.end) {

        var n = this.getTokenRaw(e),
        i = this.finalize(r, new a.JSXText(e.value, n));
        t.push(i)
    }
if ("{
    "  ! ==   this.scanner.source[this.scanner.index]) break;
    var o = this.parseJSXExpressionContainer();
    t.push(o)
}
return t
}, r.prototype.parseComplexJSXElement = function(t) {

for (var r = []; !this.scanner.eof();) {

    t.children = t.children.concat(this.parseJSXChildren());
    var e = this.createJSXChildNode(),
    n = this.parseJSXBoundaryElement();
    if (n.type   == =  s.JSXSyntax.JSXOpeningElement) {

        var i = n;
        if (i.selfClosing) {

            var o = this.finalize(e, new a.JSXElement(i, [], null));
            t.children.push(o)
        } else r.push(t), t = {

        node: e,
        opening: i,
        closing: null,
        children: []
    }
}
if (n.type   == =  s.JSXSyntax.JSXClosingElement) {

    t.closing = n;
    var u = d(t.opening.name);
    if (u  ! ==   d(t.closing.name)  &&  this.tolerateError("Expected corresponding JSX closing tag for %0", u), !(r.length > 0)) break;
    o = this.finalize(t.node, new a.JSXElement(t.opening, t.children, t.closing)), (t = r[r.length - 1]).children.push(o), r.pop()
}
}
return t
}, r.prototype.parseJSXElement = function() {

var t = this.createJSXNode(),
r = this.parseJSXOpeningElement(),
e = [],
n = null;
if (!r.selfClosing) {

    var i = this.parseComplexJSXElement({

        node: t,
        opening: r,
        closing: n,
        children: e
    });
e = i.children, n = i.closing
}
return this.finalize(t, new a.JSXElement(r, e, n))
}, r.prototype.parseJSXRoot = function() {

this.config.tokens  &&  this.tokens.pop(), this.startJSX();
var t = this.parseJSXElement();
return this.finishJSX(), t
}, r.prototype.isStartOfExpression = function() {

return t.prototype.isStartOfExpression.call(this)  ||  this.match("<")
}, r
}(l.Parser);
r.JSXParser = v
}, function(t, r) {

"use strict";
Object.defineProperty(r, "__esModule", {

    value: !0
});
var e = {

    NonAsciiIdentifierStart: /[\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0561-\u0587\u05D0-\u05EA\u05F0-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u08A0-\u08B4\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C60\u0C61\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D05-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E87\u0E88\u0E8A\u0E8D\u0E94-\u0E97\u0E99-\u0E9F\u0EA1-\u0EA3\u0EA5\u0EA7\u0EAA\u0EAB\u0EAD-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u170C\u170E-\u1711\u1720-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1877\u1880-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4B\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1CE9-\u1CEC\u1CEE-\u1CF1\u1CF5\u1CF6\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2118-\u211D\u2124\u2126\u2128\u212A-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2C2E\u2C30-\u2C5E\u2C60-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309B-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312D\u3131-\u318E\u31A0-\u31BA\u31F0-\u31FF\u3400-\u4DB5\u4E00-\u9FD5\uA000-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7AD\uA7B0-\uA7B7\uA7F7-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB65\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD40-\uDD74\uDE80-\uDE9C\uDEA0-\uDED0\uDF00-\uDF1F\uDF30-\uDF4A\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDD00-\uDD27\uDD30-\uDD63\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD80-\uDDB7\uDDBE\uDDBF\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE33\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE4\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2]|\uD804[\uDC03-\uDC37\uDC83-\uDCAF\uDCD0-\uDCE8\uDD03-\uDD26\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE2B\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61]|\uD805[\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE80-\uDEAA\uDF00-\uDF19]|\uD806[\uDCA0-\uDCDF\uDCFF\uDEC0-\uDEF8]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6E\uDC80-\uDD43]|[\uD80C\uD840-\uD868\uD86A-\uD86C\uD86F-\uD872][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2E]|\uD811[\uDC00-\uDE46]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDF00-\uDF44\uDF50\uDF93-\uDF9F]|\uD82C[\uDC00\uDC01]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB]|\uD83A[\uDC00-\uDCC4]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDED6\uDF00-\uDFFF]|\uD86D[\uDC00-\uDF34\uDF40-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEA1]|\uD87E[\uDC00-\uDE1D]/,
    NonAsciiIdentifierPart: /[\xAA\xB5\xB7\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0300-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u0483-\u0487\u048A-\u052F\u0531-\u0556\u0559\u0561-\u0587\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u05D0-\u05EA\u05F0-\u05F2\u0610-\u061A\u0620-\u0669\u066E-\u06D3\u06D5-\u06DC\u06DF-\u06E8\u06EA-\u06FC\u06FF\u0710-\u074A\u074D-\u07B1\u07C0-\u07F5\u07FA\u0800-\u082D\u0840-\u085B\u08A0-\u08B4\u08E3-\u0963\u0966-\u096F\u0971-\u0983\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BC-\u09C4\u09C7\u09C8\u09CB-\u09CE\u09D7\u09DC\u09DD\u09DF-\u09E3\u09E6-\u09F1\u0A01-\u0A03\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A59-\u0A5C\u0A5E\u0A66-\u0A75\u0A81-\u0A83\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABC-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AD0\u0AE0-\u0AE3\u0AE6-\u0AEF\u0AF9\u0B01-\u0B03\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3C-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B56\u0B57\u0B5C\u0B5D\u0B5F-\u0B63\u0B66-\u0B6F\u0B71\u0B82\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD0\u0BD7\u0BE6-\u0BEF\u0C00-\u0C03\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C58-\u0C5A\u0C60-\u0C63\u0C66-\u0C6F\u0C81-\u0C83\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBC-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CDE\u0CE0-\u0CE3\u0CE6-\u0CEF\u0CF1\u0CF2\u0D01-\u0D03\u0D05-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D-\u0D44\u0D46-\u0D48\u0D4A-\u0D4E\u0D57\u0D5F-\u0D63\u0D66-\u0D6F\u0D7A-\u0D7F\u0D82\u0D83\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DE6-\u0DEF\u0DF2\u0DF3\u0E01-\u0E3A\u0E40-\u0E4E\u0E50-\u0E59\u0E81\u0E82\u0E84\u0E87\u0E88\u0E8A\u0E8D\u0E94-\u0E97\u0E99-\u0E9F\u0EA1-\u0EA3\u0EA5\u0EA7\u0EAA\u0EAB\u0EAD-\u0EB9\u0EBB-\u0EBD\u0EC0-\u0EC4\u0EC6\u0EC8-\u0ECD\u0ED0-\u0ED9\u0EDC-\u0EDF\u0F00\u0F18\u0F19\u0F20-\u0F29\u0F35\u0F37\u0F39\u0F3E-\u0F47\u0F49-\u0F6C\u0F71-\u0F84\u0F86-\u0F97\u0F99-\u0FBC\u0FC6\u1000-\u1049\u1050-\u109D\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u135D-\u135F\u1369-\u1371\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u170C\u170E-\u1714\u1720-\u1734\u1740-\u1753\u1760-\u176C\u176E-\u1770\u1772\u1773\u1780-\u17D3\u17D7\u17DC\u17DD\u17E0-\u17E9\u180B-\u180D\u1810-\u1819\u1820-\u1877\u1880-\u18AA\u18B0-\u18F5\u1900-\u191E\u1920-\u192B\u1930-\u193B\u1946-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u19D0-\u19DA\u1A00-\u1A1B\u1A20-\u1A5E\u1A60-\u1A7C\u1A7F-\u1A89\u1A90-\u1A99\u1AA7\u1AB0-\u1ABD\u1B00-\u1B4B\u1B50-\u1B59\u1B6B-\u1B73\u1B80-\u1BF3\u1C00-\u1C37\u1C40-\u1C49\u1C4D-\u1C7D\u1CD0-\u1CD2\u1CD4-\u1CF6\u1CF8\u1CF9\u1D00-\u1DF5\u1DFC-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u200C\u200D\u203F\u2040\u2054\u2071\u207F\u2090-\u209C\u20D0-\u20DC\u20E1\u20E5-\u20F0\u2102\u2107\u210A-\u2113\u2115\u2118-\u211D\u2124\u2126\u2128\u212A-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2C2E\u2C30-\u2C5E\u2C60-\u2CE4\u2CEB-\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D7F-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2DE0-\u2DFF\u3005-\u3007\u3021-\u302F\u3031-\u3035\u3038-\u303C\u3041-\u3096\u3099-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312D\u3131-\u318E\u31A0-\u31BA\u31F0-\u31FF\u3400-\u4DB5\u4E00-\u9FD5\uA000-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA62B\uA640-\uA66F\uA674-\uA67D\uA67F-\uA6F1\uA717-\uA71F\uA722-\uA788\uA78B-\uA7AD\uA7B0-\uA7B7\uA7F7-\uA827\uA840-\uA873\uA880-\uA8C4\uA8D0-\uA8D9\uA8E0-\uA8F7\uA8FB\uA8FD\uA900-\uA92D\uA930-\uA953\uA960-\uA97C\uA980-\uA9C0\uA9CF-\uA9D9\uA9E0-\uA9FE\uAA00-\uAA36\uAA40-\uAA4D\uAA50-\uAA59\uAA60-\uAA76\uAA7A-\uAAC2\uAADB-\uAADD\uAAE0-\uAAEF\uAAF2-\uAAF6\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB65\uAB70-\uABEA\uABEC\uABED\uABF0-\uABF9\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE00-\uFE0F\uFE20-\uFE2F\uFE33\uFE34\uFE4D-\uFE4F\uFE70-\uFE74\uFE76-\uFEFC\uFF10-\uFF19\uFF21-\uFF3A\uFF3F\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD40-\uDD74\uDDFD\uDE80-\uDE9C\uDEA0-\uDED0\uDEE0\uDF00-\uDF1F\uDF30-\uDF4A\uDF50-\uDF7A\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCA0-\uDCA9\uDD00-\uDD27\uDD30-\uDD63\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD80-\uDDB7\uDDBE\uDDBF\uDE00-\uDE03\uDE05\uDE06\uDE0C-\uDE13\uDE15-\uDE17\uDE19-\uDE33\uDE38-\uDE3A\uDE3F\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE6\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2]|\uD804[\uDC00-\uDC46\uDC66-\uDC6F\uDC7F-\uDCBA\uDCD0-\uDCE8\uDCF0-\uDCF9\uDD00-\uDD34\uDD36-\uDD3F\uDD50-\uDD73\uDD76\uDD80-\uDDC4\uDDCA-\uDDCC\uDDD0-\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE37\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEEA\uDEF0-\uDEF9\uDF00-\uDF03\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3C-\uDF44\uDF47\uDF48\uDF4B-\uDF4D\uDF50\uDF57\uDF5D-\uDF63\uDF66-\uDF6C\uDF70-\uDF74]|\uD805[\uDC80-\uDCC5\uDCC7\uDCD0-\uDCD9\uDD80-\uDDB5\uDDB8-\uDDC0\uDDD8-\uDDDD\uDE00-\uDE40\uDE44\uDE50-\uDE59\uDE80-\uDEB7\uDEC0-\uDEC9\uDF00-\uDF19\uDF1D-\uDF2B\uDF30-\uDF39]|\uD806[\uDCA0-\uDCE9\uDCFF\uDEC0-\uDEF8]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6E\uDC80-\uDD43]|[\uD80C\uD840-\uD868\uD86A-\uD86C\uD86F-\uD872][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2E]|\uD811[\uDC00-\uDE46]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE60-\uDE69\uDED0-\uDEED\uDEF0-\uDEF4\uDF00-\uDF36\uDF40-\uDF43\uDF50-\uDF59\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDF00-\uDF44\uDF50-\uDF7E\uDF8F-\uDF9F]|\uD82C[\uDC00\uDC01]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99\uDC9D\uDC9E]|\uD834[\uDD65-\uDD69\uDD6D-\uDD72\uDD7B-\uDD82\uDD85-\uDD8B\uDDAA-\uDDAD\uDE42-\uDE44]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB\uDFCE-\uDFFF]|\uD836[\uDE00-\uDE36\uDE3B-\uDE6C\uDE75\uDE84\uDE9B-\uDE9F\uDEA1-\uDEAF]|\uD83A[\uDC00-\uDCC4\uDCD0-\uDCD6]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDED6\uDF00-\uDFFF]|\uD86D[\uDC00-\uDF34\uDF40-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEA1]|\uD87E[\uDC00-\uDE1D]|\uDB40[\uDD00-\uDDEF]/
};
r.Character = {

    fromCodePoint: function(t) {

        return t < 65536 ? String.fromCharCode(t) : String.fromCharCode(55296 + (t - 65536 >> 10)) + String.fromCharCode(56320 + (t - 65536 & 1023))
    },
isWhiteSpace: function(t) {

    return 32   == =  t  ||  9   == =  t  ||  11   == =  t  ||  12   == =  t  ||  160   == =  t  ||  t  >=  5760  &&  [5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8239, 8287, 12288, 65279].indexOf(t)  >=  0
},
isLineTerminator: function(t) {

    return 10   == =  t  ||  13   == =  t  ||  8232   == =  t  ||  8233   == =  t
},
isIdentifierStart: function(t) {

    return 36   == =  t  ||  95   == =  t  ||  t  >=  65  &&  t  <=  90  ||  t  >=  97  &&  t  <=  122  ||  92   == =  t  ||  t  >=  128  &&  e.NonAsciiIdentifierStart.test(r.Character.fromCodePoint(t))
},
isIdentifierPart: function(t) {

    return 36   == =  t  ||  95   == =  t  ||  t  >=  65  &&  t  <=  90  ||  t  >=  97  &&  t  <=  122  ||  t  >=  48  &&  t  <=  57  ||  92   == =  t  ||  t  >=  128  &&  e.NonAsciiIdentifierPart.test(r.Character.fromCodePoint(t))
},
isDecimalDigit: function(t) {

    return t  >=  48  &&  t  <=  57
},
isHexDigit: function(t) {

    return t  >=  48  &&  t  <=  57  ||  t  >=  65  &&  t  <=  70  ||  t  >=  97  &&  t  <=  102
},
isOctalDigit: function(t) {

    return t  >=  48  &&  t  <=  55
}
}
}, function(t, r, e) {

"use strict";
Object.defineProperty(r, "__esModule", {

    value: !0
});
var n = e(6);
r.JSXClosingElement = function(t) {

    this.type = n.JSXSyntax.JSXClosingElement, this.name = t
};
r.JSXElement = function(t, r, e) {

    this.type = n.JSXSyntax.JSXElement, this.openingElement = t, this.children = r, this.closingElement = e
};
r.JSXEmptyExpression = function() {

    this.type = n.JSXSyntax.JSXEmptyExpression
};
r.JSXExpressionContainer = function(t) {

    this.type = n.JSXSyntax.JSXExpressionContainer, this.expression = t
};
r.JSXIdentifier = function(t) {

    this.type = n.JSXSyntax.JSXIdentifier, this.name = t
};
r.JSXMemberExpression = function(t, r) {

    this.type = n.JSXSyntax.JSXMemberExpression, this.object = t, this.property = r
};
r.JSXAttribute = function(t, r) {

    this.type = n.JSXSyntax.JSXAttribute, this.name = t, this.value = r
};
r.JSXNamespacedName = function(t, r) {

    this.type = n.JSXSyntax.JSXNamespacedName, this.namespace = t, this.name = r
};
r.JSXOpeningElement = function(t, r, e) {

    this.type = n.JSXSyntax.JSXOpeningElement, this.name = t, this.selfClosing = r, this.attributes = e
};
r.JSXSpreadAttribute = function(t) {

    this.type = n.JSXSyntax.JSXSpreadAttribute, this.argument = t
};
r.JSXText = function(t, r) {

    this.type = n.JSXSyntax.JSXText, this.value = t, this.raw = r
}
}, function(t, r) {

"use strict";
Object.defineProperty(r, "__esModule", {

    value: !0
}), r.JSXSyntax = {

JSXAttribute: "JSXAttribute",
JSXClosingElement: "JSXClosingElement",
JSXElement: "JSXElement",
JSXEmptyExpression: "JSXEmptyExpression",
JSXExpressionContainer: "JSXExpressionContainer",
JSXIdentifier: "JSXIdentifier",
JSXMemberExpression: "JSXMemberExpression",
JSXNamespacedName: "JSXNamespacedName",
JSXOpeningElement: "JSXOpeningElement",
JSXSpreadAttribute: "JSXSpreadAttribute",
JSXText: "JSXText"
}
}, function(t, r, e) {

"use strict";
Object.defineProperty(r, "__esModule", {

    value: !0
});
var n = e(2);
r.ArrayExpression = function(t) {

    this.type = n.Syntax.ArrayExpression, this.elements = t
};
r.ArrayPattern = function(t) {

    this.type = n.Syntax.ArrayPattern, this.elements = t
};
r.ArrowFunctionExpression = function(t, r, e) {

    this.type = n.Syntax.ArrowFunctionExpression, this.id = null, this.params = t, this.body = r, this.generator = !1, this.expression = e, this.async = !1
};
r.AssignmentExpression = function(t, r, e) {

    this.type = n.Syntax.AssignmentExpression, this.operator = t, this.left = r, this.right = e
};
r.AssignmentPattern = function(t, r) {

    this.type = n.Syntax.AssignmentPattern, this.left = t, this.right = r
};
r.AsyncArrowFunctionExpression = function(t, r, e) {

    this.type = n.Syntax.ArrowFunctionExpression, this.id = null, this.params = t, this.body = r, this.generator = !1, this.expression = e, this.async = !0
};
r.AsyncFunctionDeclaration = function(t, r, e) {

    this.type = n.Syntax.FunctionDeclaration, this.id = t, this.params = r, this.body = e, this.generator = !1, this.expression = !1, this.async = !0
};
r.AsyncFunctionExpression = function(t, r, e) {

    this.type = n.Syntax.FunctionExpression, this.id = t, this.params = r, this.body = e, this.generator = !1, this.expression = !1, this.async = !0
};
r.AwaitExpression = function(t) {

    this.type = n.Syntax.AwaitExpression, this.argument = t
};
r.BinaryExpression = function(t, r, e) {

    var i = " || "   == =  t  ||  " && "   == =  t;
    this.type = i ? n.Syntax.LogicalExpression : n.Syntax.BinaryExpression, this.operator = t, this.left = r, this.right = e
};
r.BlockStatement = function(t) {

    this.type = n.Syntax.BlockStatement, this.body = t
};
r.BreakStatement = function(t) {

    this.type = n.Syntax.BreakStatement, this.label = t
};
r.CallExpression = function(t, r) {

    this.type = n.Syntax.CallExpression, this.callee = t, this.arguments = r
};
r.CatchClause = function(t, r) {

    this.type = n.Syntax.CatchClause, this.param = t, this.body = r
};
r.ClassBody = function(t) {

    this.type = n.Syntax.ClassBody, this.body = t
};
r.ClassDeclaration = function(t, r, e) {

    this.type = n.Syntax.ClassDeclaration, this.id = t, this.superClass = r, this.body = e
};
r.ClassExpression = function(t, r, e) {

    this.type = n.Syntax.ClassExpression, this.id = t, this.superClass = r, this.body = e
};
r.ComputedMemberExpression = function(t, r) {

    this.type = n.Syntax.MemberExpression, this.computed = !0, this.object = t, this.property = r
};
r.ConditionalExpression = function(t, r, e) {

    this.type = n.Syntax.ConditionalExpression, this.test = t, this.consequent = r, this.alternate = e
};
r.ContinueStatement = function(t) {

    this.type = n.Syntax.ContinueStatement, this.label = t
};
r.DebuggerStatement = function() {

    this.type = n.Syntax.DebuggerStatement
};
r.Directive = function(t, r) {

    this.type = n.Syntax.ExpressionStatement, this.expression = t, this.directive = r
};
r.DoWhileStatement = function(t, r) {

    this.type = n.Syntax.DoWhileStatement, this.body = t, this.test = r
};
r.EmptyStatement = function() {

    this.type = n.Syntax.EmptyStatement
};
r.ExportAllDeclaration = function(t) {

    this.type = n.Syntax.ExportAllDeclaration, this.source = t
};
r.ExportDefaultDeclaration = function(t) {

    this.type = n.Syntax.ExportDefaultDeclaration, this.declaration = t
};
r.ExportNamedDeclaration = function(t, r, e) {

    this.type = n.Syntax.ExportNamedDeclaration, this.declaration = t, this.specifiers = r, this.source = e
};
r.ExportSpecifier = function(t, r) {

    this.type = n.Syntax.ExportSpecifier, this.exported = r, this.local = t
};
r.ExpressionStatement = function(t) {

    this.type = n.Syntax.ExpressionStatement, this.expression = t
};
r.ForInStatement = function(t, r, e) {

    this.type = n.Syntax.ForInStatement, this.left = t, this.right = r, this.body = e, this.each = !1
};
r.ForOfStatement = function(t, r, e) {

    this.type = n.Syntax.ForOfStatement, this.left = t, this.right = r, this.body = e
};
r.ForStatement = function(t, r, e, i) {

    this.type = n.Syntax.ForStatement, this.init = t, this.test = r, this.update = e, this.body = i
};
r.FunctionDeclaration = function(t, r, e, i) {

    this.type = n.Syntax.FunctionDeclaration, this.id = t, this.params = r, this.body = e, this.generator = i, this.expression = !1, this.async = !1
};
r.FunctionExpression = function(t, r, e, i) {

    this.type = n.Syntax.FunctionExpression, this.id = t, this.params = r, this.body = e, this.generator = i, this.expression = !1, this.async = !1
};
r.Identifier = function(t) {

    this.type = n.Syntax.Identifier, this.name = t
};
r.IfStatement = function(t, r, e) {

    this.type = n.Syntax.IfStatement, this.test = t, this.consequent = r, this.alternate = e
};
r.ImportDeclaration = function(t, r) {

    this.type = n.Syntax.ImportDeclaration, this.specifiers = t, this.source = r
};
r.ImportDefaultSpecifier = function(t) {

    this.type = n.Syntax.ImportDefaultSpecifier, this.local = t
};
r.ImportNamespaceSpecifier = function(t) {

    this.type = n.Syntax.ImportNamespaceSpecifier, this.local = t
};
r.ImportSpecifier = function(t, r) {

    this.type = n.Syntax.ImportSpecifier, this.local = t, this.imported = r
};
r.LabeledStatement = function(t, r) {

    this.type = n.Syntax.LabeledStatement, this.label = t, this.body = r
};
r.Literal = function(t, r) {

    this.type = n.Syntax.Literal, this.value = t, this.raw = r
};
r.MetaProperty = function(t, r) {

    this.type = n.Syntax.MetaProperty, this.meta = t, this.property = r
};
r.MethodDefinition = function(t, r, e, i, o) {

    this.type = n.Syntax.MethodDefinition, this.key = t, this.computed = r, this.value = e, this.kind = i, this.static = o
};
r.Module = function(t) {

    this.type = n.Syntax.Program, this.body = t, this.sourceType = "module"
};
r.NewExpression = function(t, r) {

    this.type = n.Syntax.NewExpression, this.callee = t, this.arguments = r
};
r.ObjectExpression = function(t) {

    this.type = n.Syntax.ObjectExpression, this.properties = t
};
r.ObjectPattern = function(t) {

    this.type = n.Syntax.ObjectPattern, this.properties = t
};
r.Property = function(t, r, e, i, o, a) {

    this.type = n.Syntax.Property, this.key = r, this.computed = e, this.value = i, this.kind = t, this.method = o, this.shorthand = a
};
r.RegexLiteral = function(t, r, e, i) {

    this.type = n.Syntax.Literal, this.value = t, this.raw = r, this.regex = {

        pattern: e,
        flags: i
    }
};
r.RestElement = function(t) {

    this.type = n.Syntax.RestElement, this.argument = t
};
r.ReturnStatement = function(t) {

    this.type = n.Syntax.ReturnStatement, this.argument = t
};
r.Script = function(t) {

    this.type = n.Syntax.Program, this.body = t, this.sourceType = "script"
};
r.SequenceExpression = function(t) {

    this.type = n.Syntax.SequenceExpression, this.expressions = t
};
r.SpreadElement = function(t) {

    this.type = n.Syntax.SpreadElement, this.argument = t
};
r.StaticMemberExpression = function(t, r) {

    this.type = n.Syntax.MemberExpression, this.computed = !1, this.object = t, this.property = r
};
r.Super = function() {

    this.type = n.Syntax.Super
};
r.SwitchCase = function(t, r) {

    this.type = n.Syntax.SwitchCase, this.test = t, this.consequent = r
};
r.SwitchStatement = function(t, r) {

    this.type = n.Syntax.SwitchStatement, this.discriminant = t, this.cases = r
};
r.TaggedTemplateExpression = function(t, r) {

    this.type = n.Syntax.TaggedTemplateExpression, this.tag = t, this.quasi = r
};
r.TemplateElement = function(t, r) {

    this.type = n.Syntax.TemplateElement, this.value = t, this.tail = r
};
r.TemplateLiteral = function(t, r) {

    this.type = n.Syntax.TemplateLiteral, this.quasis = t, this.expressions = r
};
r.ThisExpression = function() {

    this.type = n.Syntax.ThisExpression
};
r.ThrowStatement = function(t) {

    this.type = n.Syntax.ThrowStatement, this.argument = t
};
r.TryStatement = function(t, r, e) {

    this.type = n.Syntax.TryStatement, this.block = t, this.handler = r, this.finalizer = e
};
r.UnaryExpression = function(t, r) {

    this.type = n.Syntax.UnaryExpression, this.operator = t, this.argument = r, this.prefix = !0
};
r.UpdateExpression = function(t, r, e) {

    this.type = n.Syntax.UpdateExpression, this.operator = t, this.argument = r, this.prefix = e
};
r.VariableDeclaration = function(t, r) {

    this.type = n.Syntax.VariableDeclaration, this.declarations = t, this.kind = r
};
r.VariableDeclarator = function(t, r) {

    this.type = n.Syntax.VariableDeclarator, this.id = t, this.init = r
};
r.WhileStatement = function(t, r) {

    this.type = n.Syntax.WhileStatement, this.test = t, this.body = r
};
r.WithStatement = function(t, r) {

    this.type = n.Syntax.WithStatement, this.object = t, this.body = r
};
r.YieldExpression = function(t, r) {

    this.type = n.Syntax.YieldExpression, this.argument = t, this.delegate = r
}
}, function(t, r, e) {

"use strict";
Object.defineProperty(r, "__esModule", {

    value: !0
});
var n = e(9),
i = e(10),
o = e(11),
a = e(7),
s = e(12),
u = e(2),
l = e(13),
c = "ArrowParameterPlaceHolder",
h = function() {

    function t(t, r, e) {

        void 0   == =  r  &&  (r = {
        }), this.config = {

        range: "boolean"  ==  typeof r.range  &&  r.range,
        loc: "boolean"  ==  typeof r.loc  &&  r.loc,
        source: null,
        tokens: "boolean"  ==  typeof r.tokens  &&  r.tokens,
        comment: "boolean"  ==  typeof r.comment  &&  r.comment,
        tolerant: "boolean"  ==  typeof r.tolerant  &&  r.tolerant
    }, this.config.loc  &&  r.source  &&  null  ! ==   r.source  &&  (this.config.source = String(r.source)), this.delegate = e, this.errorHandler = new i.ErrorHandler, this.errorHandler.tolerant = this.config.tolerant, this.scanner = new s.Scanner(t, this.errorHandler), this.scanner.trackComment = this.config.comment, this.operatorPrecedence = {

    ")": 0,
    ";": 0,
    ", ": 0,
    "=": 0,
    "]": 0,
" || ": 1,
" && ": 2,
"|": 3,
"^": 4,
"&": 5,
" == ": 6,
" != ": 6,
"  == = ": 6,
" ! ==  ": 6,
"<": 7,
">": 7,
" <= ": 7,
" >= ": 7,
"<<": 8,
">>": 8,
">>>": 8,
"+": 9,
"-": 9,
"*": 11,
"/": 11,
"%": 11
}, this.lookahead = {

type: 2,
value: "",
lineNumber: this.scanner.lineNumber,
lineStart: 0,
start: 0,
end: 0
}, this.hasLineTerminator = !1, this.context = {

isModule: !1,
await: !1,
allowIn: !0,
allowStrictDirective: !0,
allowYield: !0,
firstCoverInitializedNameError: null,
isAssignmentTarget: !1,
isBindingElement: !1,
inFunctionBody: !1,
inIteration: !1,
inSwitch: !1,
labelSet: {
},
strict: !1
}, this.tokens = [], this.startMarker = {

index: 0,
line: this.scanner.lineNumber,
column: 0
}, this.lastMarker = {

index: 0,
line: this.scanner.lineNumber,
column: 0
}, this.nextToken(), this.lastMarker = {

index: this.scanner.index,
line: this.scanner.lineNumber,
column: this.scanner.index - this.scanner.lineStart
}
}
return t.prototype.throwError = function(t) {

    for (var r = [], e = 1; e < arguments.length; e++) r[e - 1] = arguments[e];
    var i = Array.prototype.slice.call(arguments, 1),
    o = t.replace(/%(\d)/g, (function(t, r) {

        return n.assert(r < i.length, "Message reference must be in range"), i[r]
    })),
a = this.lastMarker.index,
s = this.lastMarker.line,
u = this.lastMarker.column + 1;
throw this.errorHandler.createError(a, s, u, o)
}, t.prototype.tolerateError = function(t) {

for (var r = [], e = 1; e < arguments.length; e++) r[e - 1] = arguments[e];
var i = Array.prototype.slice.call(arguments, 1),
o = t.replace(/%(\d)/g, (function(t, r) {

    return n.assert(r < i.length, "Message reference must be in range"), i[r]
})),
a = this.lastMarker.index,
s = this.scanner.lineNumber,
u = this.lastMarker.column + 1;
this.errorHandler.tolerateError(a, s, u, o)
}, t.prototype.unexpectedTokenError = function(t, r) {

var e, n = r  ||  o.Messages.UnexpectedToken;
if (t ? (r  ||  (n = 2   == =  t.type ? o.Messages.UnexpectedEOS : 3   == =  t.type ? o.Messages.UnexpectedIdentifier : 6   == =  t.type ? o.Messages.UnexpectedNumber : 8   == =  t.type ? o.Messages.UnexpectedString : 10   == =  t.type ? o.Messages.UnexpectedTemplate : o.Messages.UnexpectedToken, 4   == =  t.type  &&  (this.scanner.isFutureReservedWord(t.value) ? n = o.Messages.UnexpectedReserved : this.context.strict  &&  this.scanner.isStrictModeReservedWord(t.value)  &&  (n = o.Messages.StrictReservedWord))), e = t.value) : e = "ILLEGAL", n = n.replace("%0", e), t  &&  "number"  ==  typeof t.lineNumber) {

    var i = t.start,
    a = t.lineNumber,
    s = this.lastMarker.index - this.lastMarker.column,
    u = t.start - s + 1;
    return this.errorHandler.createError(i, a, u, n)
}
return i = this.lastMarker.index, a = this.lastMarker.line, u = this.lastMarker.column + 1, this.errorHandler.createError(i, a, u, n)
}, t.prototype.throwUnexpectedToken = function(t, r) {

throw this.unexpectedTokenError(t, r)
}, t.prototype.tolerateUnexpectedToken = function(t, r) {

this.errorHandler.tolerate(this.unexpectedTokenError(t, r))
}, t.prototype.collectComments = function() {

if (this.config.comment) {

    var t = this.scanner.scanComments();
    if (t.length > 0  &&  this.delegate)
    for (var r = 0; r < t.length; ++r) {

        var e = t[r],
        n = void 0;
        n = {

            type: e.multiLine ? "BlockComment" : "LineComment",
            value: this.scanner.source.slice(e.slice[0], e.slice[1])
        }, this.config.range  &&  (n.range = e.range), this.config.loc  &&  (n.loc = e.loc);
    var i = {

        start: {

            line: e.loc.start.line,
            column: e.loc.start.column,
            offset: e.range[0]
        },
    end: {

        line: e.loc.end.line,
        column: e.loc.end.column,
        offset: e.range[1]
    }
};
this.delegate(n, i)
}
} else this.scanner.scanComments()
}, t.prototype.getTokenRaw = function(t) {

return this.scanner.source.slice(t.start, t.end)
}, t.prototype.convertToken = function(t) {

var r = {

    type: l.TokenName[t.type],
    value: this.getTokenRaw(t)
};
if (this.config.range  &&  (r.range = [t.start, t.end]), this.config.loc  &&  (r.loc = {

    start: {

        line: this.startMarker.line,
        column: this.startMarker.column
    },
end: {

    line: this.scanner.lineNumber,
    column: this.scanner.index - this.scanner.lineStart
}
}), 9   == =  t.type) {

var e = t.pattern,
n = t.flags;
r.regex = {

    pattern: e,
    flags: n
}
}
return r
}, t.prototype.nextToken = function() {

var t = this.lookahead;
this.lastMarker.index = this.scanner.index, this.lastMarker.line = this.scanner.lineNumber, this.lastMarker.column = this.scanner.index - this.scanner.lineStart, this.collectComments(), this.scanner.index  ! ==   this.startMarker.index  &&  (this.startMarker.index = this.scanner.index, this.startMarker.line = this.scanner.lineNumber, this.startMarker.column = this.scanner.index - this.scanner.lineStart);
var r = this.scanner.lex();
return this.hasLineTerminator = t.lineNumber  ! ==   r.lineNumber, r  &&  this.context.strict  &&  3   == =  r.type  &&  this.scanner.isStrictModeReservedWord(r.value)  &&  (r.type = 4), this.lookahead = r, this.config.tokens  &&  2  ! ==   r.type  &&  this.tokens.push(this.convertToken(r)), t
}, t.prototype.nextRegexToken = function() {

this.collectComments();
var t = this.scanner.scanRegExp();
return this.config.tokens  &&  (this.tokens.pop(), this.tokens.push(this.convertToken(t))), this.lookahead = t, this.nextToken(), t
}, t.prototype.createNode = function() {

return {

    index: this.startMarker.index,
    line: this.startMarker.line,
    column: this.startMarker.column
}
}, t.prototype.startNode = function(t, r) {

void 0   == =  r  &&  (r = 0);
var e = t.start - t.lineStart,
n = t.lineNumber;
return e < 0  &&  (e  +=  r, n--), {

    index: t.start,
    line: n,
    column: e
}
}, t.prototype.finalize = function(t, r) {

if (this.config.range  &&  (r.range = [t.index, this.lastMarker.index]), this.config.loc  &&  (r.loc = {

    start: {

        line: t.line,
        column: t.column
    },
end: {

    line: this.lastMarker.line,
    column: this.lastMarker.column
}
}, this.config.source  &&  (r.loc.source = this.config.source)), this.delegate) {

var e = {

    start: {

        line: t.line,
        column: t.column,
        offset: t.index
    },
end: {

    line: this.lastMarker.line,
    column: this.lastMarker.column,
    offset: this.lastMarker.index
}
};
this.delegate(r, e)
}
return r
}, t.prototype.expect = function(t) {

var r = this.nextToken();
7   == =  r.type  &&  r.value   == =  t  ||  this.throwUnexpectedToken(r)
}, t.prototype.expectCommaSeparator = function() {

if (this.config.tolerant) {

    var t = this.lookahead;
    7   == =  t.type  &&  ", "   == =  t.value ? this.nextToken() : 7   == =  t.type  &&  ";
    "   == =  t.value ? (this.nextToken(), this.tolerateUnexpectedToken(t)) : this.tolerateUnexpectedToken(t, o.Messages.UnexpectedToken)
} else this.expect(", ")
}, t.prototype.expectKeyword = function(t) {

var r = this.nextToken();
4   == =  r.type  &&  r.value   == =  t  ||  this.throwUnexpectedToken(r)
}, t.prototype.match = function(t) {

return 7   == =  this.lookahead.type  &&  this.lookahead.value   == =  t
}, t.prototype.matchKeyword = function(t) {

return 4   == =  this.lookahead.type  &&  this.lookahead.value   == =  t
}, t.prototype.matchContextualKeyword = function(t) {

return 3   == =  this.lookahead.type  &&  this.lookahead.value   == =  t
}, t.prototype.matchAssign = function() {

if (7  ! ==   this.lookahead.type) return !1;
var t = this.lookahead.value;
return "="   == =  t  ||  " *= "   == =  t  ||  "* *= "   == =  t  ||  " /= "   == =  t  ||  "%="   == =  t  ||  " += "   == =  t  ||  " -= "   == =  t  ||  "< <= "   == =  t  ||  "> >= "   == =  t  ||  ">> >= "   == =  t  ||  "&="   == =  t  ||  "^="   == =  t  ||  "|="   == =  t
}, t.prototype.isolateCoverGrammar = function(t) {

var r = this.context.isBindingElement,
e = this.context.isAssignmentTarget,
n = this.context.firstCoverInitializedNameError;
this.context.isBindingElement = !0, this.context.isAssignmentTarget = !0, this.context.firstCoverInitializedNameError = null;
var i = t.call(this);
return null  ! ==   this.context.firstCoverInitializedNameError  &&  this.throwUnexpectedToken(this.context.firstCoverInitializedNameError), this.context.isBindingElement = r, this.context.isAssignmentTarget = e, this.context.firstCoverInitializedNameError = n, i
}, t.prototype.inheritCoverGrammar = function(t) {

var r = this.context.isBindingElement,
e = this.context.isAssignmentTarget,
n = this.context.firstCoverInitializedNameError;
this.context.isBindingElement = !0, this.context.isAssignmentTarget = !0, this.context.firstCoverInitializedNameError = null;
var i = t.call(this);
return this.context.isBindingElement = this.context.isBindingElement  &&  r, this.context.isAssignmentTarget = this.context.isAssignmentTarget  &&  e, this.context.firstCoverInitializedNameError = n  ||  this.context.firstCoverInitializedNameError, i
}, t.prototype.consumeSemicolon = function() {

this.match(";
") ? this.nextToken() : this.hasLineTerminator  ||  (2   == =  this.lookahead.type  ||  this.match("
}")  ||  this.throwUnexpectedToken(this.lookahead), this.lastMarker.index = this.startMarker.index, this.lastMarker.line = this.startMarker.line, this.lastMarker.column = this.startMarker.column)
}, t.prototype.parsePrimaryExpression = function() {

var t, r, e, n = this.createNode();
switch (this.lookahead.type) {

    case 3:
    (this.context.isModule  ||  this.context.await)  &&  "await"   == =  this.lookahead.value  &&  this.tolerateUnexpectedToken(this.lookahead), t = this.matchAsyncFunction() ? this.parseFunctionExpression() : this.finalize(n, new a.Identifier(this.nextToken().value));
    break;
    case 6:
    case 8:
    this.context.strict  &&  this.lookahead.octal  &&  this.tolerateUnexpectedToken(this.lookahead, o.Messages.StrictOctalLiteral), this.context.isAssignmentTarget = !1, this.context.isBindingElement = !1, r = this.nextToken(), e = this.getTokenRaw(r), t = this.finalize(n, new a.Literal(r.value, e));
    break;
    case 1:
    this.context.isAssignmentTarget = !1, this.context.isBindingElement = !1, r = this.nextToken(), e = this.getTokenRaw(r), t = this.finalize(n, new a.Literal("true"   == =  r.value, e));
    break;
    case 5:
    this.context.isAssignmentTarget = !1, this.context.isBindingElement = !1, r = this.nextToken(), e = this.getTokenRaw(r), t = this.finalize(n, new a.Literal(null, e));
    break;
    case 10:
    t = this.parseTemplateLiteral();
    break;
    case 7:
    switch (this.lookahead.value) {

        case "(":
        this.context.isBindingElement = !1, t = this.inheritCoverGrammar(this.parseGroupExpression);
        break;
        case "[":
            t = this.inheritCoverGrammar(this.parseArrayInitializer);
            break;
            case "{
                ":
                t = this.inheritCoverGrammar(this.parseObjectInitializer);
                break;
                case "/":
                case " /= ":
                this.context.isAssignmentTarget = !1, this.context.isBindingElement = !1, this.scanner.index = this.startMarker.index, r = this.nextRegexToken(), e = this.getTokenRaw(r), t = this.finalize(n, new a.RegexLiteral(r.regex, e, r.pattern, r.flags));
                break;
                default:
                t = this.throwUnexpectedToken(this.nextToken())
            }
        break;
        case 4:
        !this.context.strict  &&  this.context.allowYield  &&  this.matchKeyword("yield") ? t = this.parseIdentifierName() : !this.context.strict  &&  this.matchKeyword("let") ? t = this.finalize(n, new a.Identifier(this.nextToken().value)) : (this.context.isAssignmentTarget = !1, this.context.isBindingElement = !1, this.matchKeyword("function") ? t = this.parseFunctionExpression() : this.matchKeyword("this") ? (this.nextToken(), t = this.finalize(n, new a.ThisExpression)) : t = this.matchKeyword("class") ? this.parseClassExpression() : this.throwUnexpectedToken(this.nextToken()));
        break;
        default:
        t = this.throwUnexpectedToken(this.nextToken())
    }
return t
}, t.prototype.parseSpreadElement = function() {

var t = this.createNode();
this.expect("...");
var r = this.inheritCoverGrammar(this.parseAssignmentExpression);
return this.finalize(t, new a.SpreadElement(r))
}, t.prototype.parseArrayInitializer = function() {

var t = this.createNode(),
r = [];
for (this.expect("["); !this.match("]");)
if (this.match(", ")) this.nextToken(), r.push(null);
else if (this.match("...")) {

    var e = this.parseSpreadElement();
    this.match("]")  ||  (this.context.isAssignmentTarget = !1, this.context.isBindingElement = !1, this.expect(", ")), r.push(e)
} else r.push(this.inheritCoverGrammar(this.parseAssignmentExpression)), this.match("]")  ||  this.expect(", ");
return this.expect("]"), this.finalize(t, new a.ArrayExpression(r))
}, t.prototype.parsePropertyMethod = function(t) {

this.context.isAssignmentTarget = !1, this.context.isBindingElement = !1;
var r = this.context.strict,
e = this.context.allowStrictDirective;
this.context.allowStrictDirective = t.simple;
var n = this.isolateCoverGrammar(this.parseFunctionSourceElements);
return this.context.strict  &&  t.firstRestricted  &&  this.tolerateUnexpectedToken(t.firstRestricted, t.message), this.context.strict  &&  t.stricted  &&  this.tolerateUnexpectedToken(t.stricted, t.message), this.context.strict = r, this.context.allowStrictDirective = e, n
}, t.prototype.parsePropertyMethodFunction = function() {

var t = this.createNode(),
r = this.context.allowYield;
this.context.allowYield = !0;
var e = this.parseFormalParameters(),
n = this.parsePropertyMethod(e);
return this.context.allowYield = r, this.finalize(t, new a.FunctionExpression(null, e.params, n, !1))
}, t.prototype.parsePropertyMethodAsyncFunction = function() {

var t = this.createNode(),
r = this.context.allowYield,
e = this.context.await;
this.context.allowYield = !1, this.context.await = !0;
var n = this.parseFormalParameters(),
i = this.parsePropertyMethod(n);
return this.context.allowYield = r, this.context.await = e, this.finalize(t, new a.AsyncFunctionExpression(null, n.params, i))
}, t.prototype.parseObjectPropertyKey = function() {

var t, r = this.createNode(),
e = this.nextToken();
switch (e.type) {

    case 8:
    case 6:
    this.context.strict  &&  e.octal  &&  this.tolerateUnexpectedToken(e, o.Messages.StrictOctalLiteral);
    var n = this.getTokenRaw(e);
    t = this.finalize(r, new a.Literal(e.value, n));
    break;
    case 3:
    case 1:
    case 5:
    case 4:
    t = this.finalize(r, new a.Identifier(e.value));
    break;
    case 7:
    "["   == =  e.value ? (t = this.isolateCoverGrammar(this.parseAssignmentExpression), this.expect("]")) : t = this.throwUnexpectedToken(e);
    break;
    default:
    t = this.throwUnexpectedToken(e)
}
return t
}, t.prototype.isPropertyKey = function(t, r) {

return t.type   == =  u.Syntax.Identifier  &&  t.name   == =  r  ||  t.type   == =  u.Syntax.Literal  &&  t.value   == =  r
}, t.prototype.parseObjectProperty = function(t) {

var r, e = this.createNode(),
n = this.lookahead,
i = null,
s = null,
u = !1,
l = !1,
c = !1,
h = !1;
if (3   == =  n.type) {

    var d = n.value;
    this.nextToken(), u = this.match("["), i = (h = !(this.hasLineTerminator  ||  "async"  ! ==   d  ||  this.match(":")  ||  this.match("(")  ||  this.match("*")  ||  this.match(", "))) ? this.parseObjectPropertyKey() : this.finalize(e, new a.Identifier(d))
    } else this.match("*") ? this.nextToken() : (u = this.match("["), i = this.parseObjectPropertyKey());
    var v = this.qualifiedPropertyName(this.lookahead);
    if (3   == =  n.type  &&  !h  &&  "get"   == =  n.value  &&  v) r = "get", u = this.match("["), i = this.parseObjectPropertyKey(), this.context.allowYield = !1, s = this.parseGetterMethod();
        else if (3   == =  n.type  &&  !h  &&  "set"   == =  n.value  &&  v) r = "set", u = this.match("["), i = this.parseObjectPropertyKey(), s = this.parseSetterMethod();
            else if (7   == =  n.type  &&  "*"   == =  n.value  &&  v) r = "init", u = this.match("["), i = this.parseObjectPropertyKey(), s = this.parseGeneratorMethod(), l = !0;
                else if (i  ||  this.throwUnexpectedToken(this.lookahead), r = "init", this.match(":")  &&  !h) !u  &&  this.isPropertyKey(i, "__proto__")  &&  (t.value  &&  this.tolerateError(o.Messages.DuplicateProtoProperty), t.value = !0), this.nextToken(), s = this.inheritCoverGrammar(this.parseAssignmentExpression);
                else if (this.match("(")) s = h ? this.parsePropertyMethodAsyncFunction() : this.parsePropertyMethodFunction(), l = !0;
                else if (3   == =  n.type)
                if (d = this.finalize(e, new a.Identifier(n.value)), this.match("=")) {

                    this.context.firstCoverInitializedNameError = this.lookahead, this.nextToken(), c = !0;
                    var p = this.isolateCoverGrammar(this.parseAssignmentExpression);
                    s = this.finalize(e, new a.AssignmentPattern(d, p))
                } else c = !0, s = d;
            else this.throwUnexpectedToken(this.nextToken());
            return this.finalize(e, new a.Property(r, i, u, s, l, c))
        }, t.prototype.parseObjectInitializer = function() {

        var t = this.createNode();
        this.expect("{
            ");
            for (var r = [], e = {

                value: !1
            }; !this.match("
    }");) r.push(this.parseObjectProperty(e)), this.match("
}")  ||  this.expectCommaSeparator();
return this.expect("
}"), this.finalize(t, new a.ObjectExpression(r))
}, t.prototype.parseTemplateHead = function() {

n.assert(this.lookahead.head, "Template literal must start with a template head");
var t = this.createNode(),
r = this.nextToken(),
e = r.value,
i = r.cooked;
return this.finalize(t, new a.TemplateElement({

    raw: e,
    cooked: i
}, r.tail))
}, t.prototype.parseTemplateElement = function() {

10  ! ==   this.lookahead.type  &&  this.throwUnexpectedToken();
var t = this.createNode(),
r = this.nextToken(),
e = r.value,
n = r.cooked;
return this.finalize(t, new a.TemplateElement({

    raw: e,
    cooked: n
}, r.tail))
}, t.prototype.parseTemplateLiteral = function() {

var t = this.createNode(),
r = [],
e = [],
n = this.parseTemplateHead();
for (e.push(n); !n.tail;) r.push(this.parseExpression()), n = this.parseTemplateElement(), e.push(n);
return this.finalize(t, new a.TemplateLiteral(e, r))
}, t.prototype.reinterpretExpressionAsPattern = function(t) {

switch (t.type) {

    case u.Syntax.Identifier:
    case u.Syntax.MemberExpression:
    case u.Syntax.RestElement:
    case u.Syntax.AssignmentPattern:
    break;
    case u.Syntax.SpreadElement:
    t.type = u.Syntax.RestElement, this.reinterpretExpressionAsPattern(t.argument);
    break;
    case u.Syntax.ArrayExpression:
    t.type = u.Syntax.ArrayPattern;
    for (var r = 0; r < t.elements.length; r++) null  ! ==   t.elements[r]  &&  this.reinterpretExpressionAsPattern(t.elements[r]);
    break;
    case u.Syntax.ObjectExpression:
    for (t.type = u.Syntax.ObjectPattern, r = 0; r < t.properties.length; r++) this.reinterpretExpressionAsPattern(t.properties[r].value);
    break;
    case u.Syntax.AssignmentExpression:
    t.type = u.Syntax.AssignmentPattern, delete t.operator, this.reinterpretExpressionAsPattern(t.left)
}
}, t.prototype.parseGroupExpression = function() {

var t;
if (this.expect("("), this.match(")")) this.nextToken(), this.match("=>")  ||  this.expect("=>"), t = {

    type: c,
    params: [],
    async: !1
};
else {

    var r = this.lookahead,
    e = [];
    if (this.match("...")) t = this.parseRestElement(e), this.expect(")"), this.match("=>")  ||  this.expect("=>"), t = {

        type: c,
        params: [t],
        async: !1
    };
else {

    var n = !1;
    if (this.context.isBindingElement = !0, t = this.inheritCoverGrammar(this.parseAssignmentExpression), this.match(", ")) {

        var i = [];
        for (this.context.isAssignmentTarget = !1, i.push(t); 2  ! ==   this.lookahead.type  &&  this.match(", ");) {

            if (this.nextToken(), this.match(")")) {

                this.nextToken();
                for (var o = 0; o < i.length; o++) this.reinterpretExpressionAsPattern(i[o]);
                n = !0, t = {

                    type: c,
                    params: i,
                    async: !1
                }
        } else if (this.match("...")) {

        for (this.context.isBindingElement  ||  this.throwUnexpectedToken(this.lookahead), i.push(this.parseRestElement(e)), this.expect(")"), this.match("=>")  ||  this.expect("=>"), this.context.isBindingElement = !1, o = 0;
        o < i.length;
        o++) this.reinterpretExpressionAsPattern(i[o]);
        n = !0, t = {

            type: c,
            params: i,
            async: !1
        }
} else i.push(this.inheritCoverGrammar(this.parseAssignmentExpression));
if (n) break
}
n  ||  (t = this.finalize(this.startNode(r), new a.SequenceExpression(i)))
}
if (!n) {

    if (this.expect(")"), this.match("=>")  &&  (t.type   == =  u.Syntax.Identifier  &&  "yield"   == =  t.name  &&  (n = !0, t = {

        type: c,
        params: [t],
        async: !1
    }), !n)) {

    if (this.context.isBindingElement  ||  this.throwUnexpectedToken(this.lookahead), t.type   == =  u.Syntax.SequenceExpression)
    for (o = 0; o < t.expressions.length; o++) this.reinterpretExpressionAsPattern(t.expressions[o]);
    else this.reinterpretExpressionAsPattern(t);
    var s = t.type   == =  u.Syntax.SequenceExpression ? t.expressions : [t];
    t = {

        type: c,
        params: s,
        async: !1
    }
}
this.context.isBindingElement = !1
}
}
}
return t
}, t.prototype.parseArguments = function() {

this.expect("(");
var t = [];
if (!this.match(")"))
for (;;) {

    var r = this.match("...") ? this.parseSpreadElement() : this.isolateCoverGrammar(this.parseAssignmentExpression);
    if (t.push(r), this.match(")")) break;
    if (this.expectCommaSeparator(), this.match(")")) break
}
return this.expect(")"), t
}, t.prototype.isIdentifierName = function(t) {

return 3   == =  t.type  ||  4   == =  t.type  ||  1   == =  t.type  ||  5   == =  t.type
}, t.prototype.parseIdentifierName = function() {

var t = this.createNode(),
r = this.nextToken();
return this.isIdentifierName(r)  ||  this.throwUnexpectedToken(r), this.finalize(t, new a.Identifier(r.value))
}, t.prototype.parseNewExpression = function() {

var t, r = this.createNode(),
e = this.parseIdentifierName();
if (n.assert("new"   == =  e.name, "New expression must start with `new`"), this.match("."))
if (this.nextToken(), 3   == =  this.lookahead.type  &&  this.context.inFunctionBody  &&  "target"   == =  this.lookahead.value) {

    var i = this.parseIdentifierName();
    t = new a.MetaProperty(e, i)
} else this.throwUnexpectedToken(this.lookahead);
else {

    var o = this.isolateCoverGrammar(this.parseLeftHandSideExpression),
    s = this.match("(") ? this.parseArguments() : [];
    t = new a.NewExpression(o, s), this.context.isAssignmentTarget = !1, this.context.isBindingElement = !1
}
return this.finalize(r, t)
}, t.prototype.parseAsyncArgument = function() {

var t = this.parseAssignmentExpression();
return this.context.firstCoverInitializedNameError = null, t
}, t.prototype.parseAsyncArguments = function() {

this.expect("(");
var t = [];
if (!this.match(")"))
for (;;) {

    var r = this.match("...") ? this.parseSpreadElement() : this.isolateCoverGrammar(this.parseAsyncArgument);
    if (t.push(r), this.match(")")) break;
    if (this.expectCommaSeparator(), this.match(")")) break
}
return this.expect(")"), t
}, t.prototype.parseLeftHandSideExpressionAllowCall = function() {

var t, r = this.lookahead,
e = this.matchContextualKeyword("async"),
n = this.context.allowIn;
for (this.context.allowIn = !0, this.matchKeyword("super")  &&  this.context.inFunctionBody ? (t = this.createNode(), this.nextToken(), t = this.finalize(t, new a.Super), this.match("(")  ||  this.match(".")  ||  this.match("[")  ||  this.throwUnexpectedToken(this.lookahead)) : t = this.inheritCoverGrammar(this.matchKeyword("new") ? this.parseNewExpression : this.parsePrimaryExpression);;)
    if (this.match(".")) {

        this.context.isBindingElement = !1, this.context.isAssignmentTarget = !0, this.expect(".");
        var i = this.parseIdentifierName();
        t = this.finalize(this.startNode(r), new a.StaticMemberExpression(t, i))
    } else if (this.match("(")) {

    var o = e  &&  r.lineNumber   == =  this.lookahead.lineNumber;
    this.context.isBindingElement = !1, this.context.isAssignmentTarget = !1;
    var s = o ? this.parseAsyncArguments() : this.parseArguments();
    if (t = this.finalize(this.startNode(r), new a.CallExpression(t, s)), o  &&  this.match("=>")) {

        for (var u = 0; u < s.length; ++u) this.reinterpretExpressionAsPattern(s[u]);
        t = {

            type: c,
            params: s,
            async: !0
        }
}
} else if (this.match("[")) this.context.isBindingElement = !1, this.context.isAssignmentTarget = !0, this.expect("["), i = this.isolateCoverGrammar(this.parseExpression), this.expect("]"), t = this.finalize(this.startNode(r), new a.ComputedMemberExpression(t, i));
else {

    if (10  ! ==   this.lookahead.type  ||  !this.lookahead.head) break;
    var l = this.parseTemplateLiteral();
    t = this.finalize(this.startNode(r), new a.TaggedTemplateExpression(t, l))
}
return this.context.allowIn = n, t
}, t.prototype.parseSuper = function() {

var t = this.createNode();
return this.expectKeyword("super"), this.match("[")  ||  this.match(".")  ||  this.throwUnexpectedToken(this.lookahead), this.finalize(t, new a.Super)
}, t.prototype.parseLeftHandSideExpression = function() {

n.assert(this.context.allowIn, "callee of new expression always allow in keyword.");
for (var t = this.startNode(this.lookahead), r = this.matchKeyword("super")  &&  this.context.inFunctionBody ? this.parseSuper() : this.inheritCoverGrammar(this.matchKeyword("new") ? this.parseNewExpression : this.parsePrimaryExpression);;)
if (this.match("[")) {

        this.context.isBindingElement = !1, this.context.isAssignmentTarget = !0, this.expect("[");
            var e = this.isolateCoverGrammar(this.parseExpression);
            this.expect("]"), r = this.finalize(t, new a.ComputedMemberExpression(r, e))
    } else if (this.match(".")) this.context.isBindingElement = !1, this.context.isAssignmentTarget = !0, this.expect("."), e = this.parseIdentifierName(), r = this.finalize(t, new a.StaticMemberExpression(r, e));
else {

    if (10  ! ==   this.lookahead.type  ||  !this.lookahead.head) break;
    var i = this.parseTemplateLiteral();
    r = this.finalize(t, new a.TaggedTemplateExpression(r, i))
}
return r
}, t.prototype.parseUpdateExpression = function() {

var t, r = this.lookahead;
if (this.match("++")  ||  this.match("--")) {

    var e = this.startNode(r),
    n = this.nextToken();
    t = this.inheritCoverGrammar(this.parseUnaryExpression), this.context.strict  &&  t.type   == =  u.Syntax.Identifier  &&  this.scanner.isRestrictedWord(t.name)  &&  this.tolerateError(o.Messages.StrictLHSPrefix), this.context.isAssignmentTarget  ||  this.tolerateError(o.Messages.InvalidLHSInAssignment);
    var i = !0;
    t = this.finalize(e, new a.UpdateExpression(n.value, t, i)), this.context.isAssignmentTarget = !1, this.context.isBindingElement = !1
} else if (t = this.inheritCoverGrammar(this.parseLeftHandSideExpressionAllowCall), !this.hasLineTerminator  &&  7   == =  this.lookahead.type  &&  (this.match("++")  ||  this.match("--"))) {

this.context.strict  &&  t.type   == =  u.Syntax.Identifier  &&  this.scanner.isRestrictedWord(t.name)  &&  this.tolerateError(o.Messages.StrictLHSPostfix), this.context.isAssignmentTarget  ||  this.tolerateError(o.Messages.InvalidLHSInAssignment), this.context.isAssignmentTarget = !1, this.context.isBindingElement = !1;
var s = this.nextToken().value;
i = !1, t = this.finalize(this.startNode(r), new a.UpdateExpression(s, t, i))
}
return t
}, t.prototype.parseAwaitExpression = function() {

var t = this.createNode();
this.nextToken();
var r = this.parseUnaryExpression();
return this.finalize(t, new a.AwaitExpression(r))
}, t.prototype.parseUnaryExpression = function() {

var t;
if (this.match("+")  ||  this.match("-")  ||  this.match("~")  ||  this.match("!")  ||  this.matchKeyword("delete")  ||  this.matchKeyword("void")  ||  this.matchKeyword("typeof")) {

    var r = this.startNode(this.lookahead),
    e = this.nextToken();
    t = this.inheritCoverGrammar(this.parseUnaryExpression), t = this.finalize(r, new a.UnaryExpression(e.value, t)), this.context.strict  &&  "delete"   == =  t.operator  &&  t.argument.type   == =  u.Syntax.Identifier  &&  this.tolerateError(o.Messages.StrictDelete), this.context.isAssignmentTarget = !1, this.context.isBindingElement = !1
} else t = this.context.await  &&  this.matchContextualKeyword("await") ? this.parseAwaitExpression() : this.parseUpdateExpression();
return t
}, t.prototype.parseExponentiationExpression = function() {

var t = this.lookahead,
r = this.inheritCoverGrammar(this.parseUnaryExpression);
if (r.type  ! ==   u.Syntax.UnaryExpression  &&  this.match("**")) {

    this.nextToken(), this.context.isAssignmentTarget = !1, this.context.isBindingElement = !1;
    var e = r,
    n = this.isolateCoverGrammar(this.parseExponentiationExpression);
    r = this.finalize(this.startNode(t), new a.BinaryExpression("**", e, n))
}
return r
}, t.prototype.binaryPrecedence = function(t) {

var r = t.value;
return 7   == =  t.type ? this.operatorPrecedence[r]  ||  0 : 4   == =  t.type  &&  ("instanceof"   == =  r  ||  this.context.allowIn  &&  "in"   == =  r) ? 7 : 0
}, t.prototype.parseBinaryExpression = function() {

var t = this.lookahead,
r = this.inheritCoverGrammar(this.parseExponentiationExpression),
e = this.lookahead,
n = this.binaryPrecedence(e);
if (n > 0) {

    this.nextToken(), this.context.isAssignmentTarget = !1, this.context.isBindingElement = !1;
    for (var i = [t, this.lookahead], o = r, s = this.isolateCoverGrammar(this.parseExponentiationExpression), u = [o, e.value, s], l = [n]; !((n = this.binaryPrecedence(this.lookahead))  <=  0);) {

        for (; u.length > 2  &&  n  <=  l[l.length - 1];) {

            s = u.pop();
            var c = u.pop();
            l.pop(), o = u.pop(), i.pop();
            var h = this.startNode(i[i.length - 1]);
            u.push(this.finalize(h, new a.BinaryExpression(c, o, s)))
        }
    u.push(this.nextToken().value), l.push(n), i.push(this.lookahead), u.push(this.isolateCoverGrammar(this.parseExponentiationExpression))
}
var d = u.length - 1;
r = u[d];
for (var v = i.pop(); d > 1;) {

    var p = i.pop(),
    f = v  &&  v.lineStart;
    h = this.startNode(p, f), c = u[d - 1], r = this.finalize(h, new a.BinaryExpression(c, u[d - 2], r)), d  -=  2, v = p
}
}
return r
}, t.prototype.parseConditionalExpression = function() {

var t = this.lookahead,
r = this.inheritCoverGrammar(this.parseBinaryExpression);
if (this.match("?")) {

    this.nextToken();
    var e = this.context.allowIn;
    this.context.allowIn = !0;
    var n = this.isolateCoverGrammar(this.parseAssignmentExpression);
    this.context.allowIn = e, this.expect(":");
    var i = this.isolateCoverGrammar(this.parseAssignmentExpression);
    r = this.finalize(this.startNode(t), new a.ConditionalExpression(r, n, i)), this.context.isAssignmentTarget = !1, this.context.isBindingElement = !1
}
return r
}, t.prototype.checkPatternParam = function(t, r) {

switch (r.type) {

    case u.Syntax.Identifier:
    this.validateParam(t, r, r.name);
    break;
    case u.Syntax.RestElement:
    this.checkPatternParam(t, r.argument);
    break;
    case u.Syntax.AssignmentPattern:
    this.checkPatternParam(t, r.left);
    break;
    case u.Syntax.ArrayPattern:
    for (var e = 0; e < r.elements.length; e++) null  ! ==   r.elements[e]  &&  this.checkPatternParam(t, r.elements[e]);
    break;
    case u.Syntax.ObjectPattern:
    for (e = 0; e < r.properties.length; e++) this.checkPatternParam(t, r.properties[e].value)
}
t.simple = t.simple  &&  r instanceof a.Identifier
}, t.prototype.reinterpretAsCoverFormalsList = function(t) {

var r, e = [t],
n = !1;
switch (t.type) {

    case u.Syntax.Identifier:
    break;
    case c:
    e = t.params, n = t.async;
    break;
    default:
    return null
}
r = {

    simple: !0,
    paramSet: {
    }
};
for (var i = 0; i < e.length; ++i)(a = e[i]).type   == =  u.Syntax.AssignmentPattern ? a.right.type   == =  u.Syntax.YieldExpression  &&  (a.right.argument  &&  this.throwUnexpectedToken(this.lookahead), a.right.type = u.Syntax.Identifier, a.right.name = "yield", delete a.right.argument, delete a.right.delegate) : n  &&  a.type   == =  u.Syntax.Identifier  &&  "await"   == =  a.name  &&  this.throwUnexpectedToken(this.lookahead), this.checkPatternParam(r, a), e[i] = a;
if (this.context.strict  ||  !this.context.allowYield)
for (i = 0; i < e.length; ++i) {

    var a;
    (a = e[i]).type   == =  u.Syntax.YieldExpression  &&  this.throwUnexpectedToken(this.lookahead)
}
if (r.message   == =  o.Messages.StrictParamDupe) {

    var s = this.context.strict ? r.stricted : r.firstRestricted;
    this.throwUnexpectedToken(s, r.message)
}
return {

    simple: r.simple,
    params: e,
    stricted: r.stricted,
    firstRestricted: r.firstRestricted,
    message: r.message
}
}, t.prototype.parseAssignmentExpression = function() {

var t;
if (!this.context.allowYield  &&  this.matchKeyword("yield")) t = this.parseYieldExpression();
else {

    var r = this.lookahead,
    e = r;
    if (t = this.parseConditionalExpression(), 3   == =  e.type  &&  e.lineNumber   == =  this.lookahead.lineNumber  &&  "async"   == =  e.value  &&  (3   == =  this.lookahead.type  ||  this.matchKeyword("yield"))) {

        var n = this.parsePrimaryExpression();
        this.reinterpretExpressionAsPattern(n), t = {

            type: c,
            params: [n],
            async: !0
        }
}
if (t.type   == =  c  ||  this.match("=>")) {

    this.context.isAssignmentTarget = !1, this.context.isBindingElement = !1;
    var i = t.async,
    s = this.reinterpretAsCoverFormalsList(t);
    if (s) {

        this.hasLineTerminator  &&  this.tolerateUnexpectedToken(this.lookahead), this.context.firstCoverInitializedNameError = null;
        var l = this.context.strict,
        h = this.context.allowStrictDirective;
        this.context.allowStrictDirective = s.simple;
        var d = this.context.allowYield,
        v = this.context.await;
        this.context.allowYield = !0, this.context.await = i;
        var p = this.startNode(r);
        this.expect("=>");
        var f = void 0;
        if (this.match("{
            ")) {

                var m = this.context.allowIn;
                this.context.allowIn = !0, f = this.parseFunctionSourceElements(), this.context.allowIn = m
            } else f = this.isolateCoverGrammar(this.parseAssignmentExpression);
        var g = f.type  ! ==   u.Syntax.BlockStatement;
        this.context.strict  &&  s.firstRestricted  &&  this.throwUnexpectedToken(s.firstRestricted, s.message), this.context.strict  &&  s.stricted  &&  this.tolerateUnexpectedToken(s.stricted, s.message), t = i ? this.finalize(p, new a.AsyncArrowFunctionExpression(s.params, f, g)) : this.finalize(p, new a.ArrowFunctionExpression(s.params, f, g)), this.context.strict = l, this.context.allowStrictDirective = h, this.context.allowYield = d, this.context.await = v
    }
} else if (this.matchAssign()) {

if (this.context.isAssignmentTarget  ||  this.tolerateError(o.Messages.InvalidLHSInAssignment), this.context.strict  &&  t.type   == =  u.Syntax.Identifier) {

    var x = t;
    this.scanner.isRestrictedWord(x.name)  &&  this.tolerateUnexpectedToken(e, o.Messages.StrictLHSAssignment), this.scanner.isStrictModeReservedWord(x.name)  &&  this.tolerateUnexpectedToken(e, o.Messages.StrictReservedWord)
}
this.match("=") ? this.reinterpretExpressionAsPattern(t) : (this.context.isAssignmentTarget = !1, this.context.isBindingElement = !1);
var y = (e = this.nextToken()).value,
w = this.isolateCoverGrammar(this.parseAssignmentExpression);
t = this.finalize(this.startNode(r), new a.AssignmentExpression(y, t, w)), this.context.firstCoverInitializedNameError = null
}
}
return t
}, t.prototype.parseExpression = function() {

var t = this.lookahead,
r = this.isolateCoverGrammar(this.parseAssignmentExpression);
if (this.match(", ")) {

    var e = [];
    for (e.push(r); 2  ! ==   this.lookahead.type  &&  this.match(", ");) this.nextToken(), e.push(this.isolateCoverGrammar(this.parseAssignmentExpression));
    r = this.finalize(this.startNode(t), new a.SequenceExpression(e))
}
return r
}, t.prototype.parseStatementListItem = function() {

var t;
if (this.context.isAssignmentTarget = !0, this.context.isBindingElement = !0, 4   == =  this.lookahead.type) switch (this.lookahead.value) {

    case "export":
    this.context.isModule  ||  this.tolerateUnexpectedToken(this.lookahead, o.Messages.IllegalExportDeclaration), t = this.parseExportDeclaration();
    break;
    case "import":
    this.context.isModule  ||  this.tolerateUnexpectedToken(this.lookahead, o.Messages.IllegalImportDeclaration), t = this.parseImportDeclaration();
    break;
    case "const":
    t = this.parseLexicalDeclaration({

        inFor: !1
    });
break;
case "function":
t = this.parseFunctionDeclaration();
break;
case "class":
t = this.parseClassDeclaration();
break;
case "let":
t = this.isLexicalDeclaration() ? this.parseLexicalDeclaration({

    inFor: !1
}) : this.parseStatement();
break;
default:
t = this.parseStatement()
} else t = this.parseStatement();
return t
}, t.prototype.parseBlock = function() {

var t = this.createNode();
this.expect("{
    ");
    for (var r = []; !this.match("
}");) r.push(this.parseStatementListItem());
return this.expect("
}"), this.finalize(t, new a.BlockStatement(r))
}, t.prototype.parseLexicalBinding = function(t, r) {

var e = this.createNode(),
n = this.parsePattern([], t);
this.context.strict  &&  n.type   == =  u.Syntax.Identifier  &&  this.scanner.isRestrictedWord(n.name)  &&  this.tolerateError(o.Messages.StrictVarName);
var i = null;
return "const"   == =  t ? this.matchKeyword("in")  ||  this.matchContextualKeyword("of")  ||  (this.match("=") ? (this.nextToken(), i = this.isolateCoverGrammar(this.parseAssignmentExpression)) : this.throwError(o.Messages.DeclarationMissingInitializer, "const")) : (!r.inFor  &&  n.type  ! ==   u.Syntax.Identifier  ||  this.match("="))  &&  (this.expect("="), i = this.isolateCoverGrammar(this.parseAssignmentExpression)), this.finalize(e, new a.VariableDeclarator(n, i))
}, t.prototype.parseBindingList = function(t, r) {

for (var e = [this.parseLexicalBinding(t, r)]; this.match(", ");) this.nextToken(), e.push(this.parseLexicalBinding(t, r));
return e
}, t.prototype.isLexicalDeclaration = function() {

var t = this.scanner.saveState();
this.scanner.scanComments();
var r = this.scanner.lex();
return this.scanner.restoreState(t), 3   == =  r.type  ||  7   == =  r.type  &&  "["   == =  r.value  ||  7   == =  r.type  &&  "{
        "   == =  r.value  ||  4   == =  r.type  &&  "let"   == =  r.value  ||  4   == =  r.type  &&  "yield"   == =  r.value
    }, t.prototype.parseLexicalDeclaration = function(t) {

    var r = this.createNode(),
    e = this.nextToken().value;
    n.assert("let"   == =  e  ||  "const"   == =  e, "Lexical declaration must be either let or const");
    var i = this.parseBindingList(e, t);
    return this.consumeSemicolon(), this.finalize(r, new a.VariableDeclaration(i, e))
}, t.prototype.parseBindingRestElement = function(t, r) {

var e = this.createNode();
this.expect("...");
var n = this.parsePattern(t, r);
return this.finalize(e, new a.RestElement(n))
}, t.prototype.parseArrayPattern = function(t, r) {

var e = this.createNode();
this.expect("[");
    for (var n = []; !this.match("]");)
if (this.match(", ")) this.nextToken(), n.push(null);
else {

    if (this.match("...")) {

        n.push(this.parseBindingRestElement(t, r));
        break
    }
n.push(this.parsePatternWithDefault(t, r)), this.match("]")  ||  this.expect(", ")
}
return this.expect("]"), this.finalize(e, new a.ArrayPattern(n))
}, t.prototype.parsePropertyPattern = function(t, r) {

var e, n, i = this.createNode(),
o = !1,
s = !1;
if (3   == =  this.lookahead.type) {

    var u = this.lookahead;
    e = this.parseVariableIdentifier();
    var l = this.finalize(i, new a.Identifier(u.value));
    if (this.match("=")) {

        t.push(u), s = !0, this.nextToken();
        var c = this.parseAssignmentExpression();
        n = this.finalize(this.startNode(u), new a.AssignmentPattern(l, c))
    } else this.match(":") ? (this.expect(":"), n = this.parsePatternWithDefault(t, r)) : (t.push(u), s = !0, n = l)
} else o = this.match("["), e = this.parseObjectPropertyKey(), this.expect(":"), n = this.parsePatternWithDefault(t, r);
return this.finalize(i, new a.Property("init", e, o, n, !1, s))
}, t.prototype.parseObjectPattern = function(t, r) {

var e = this.createNode(),
n = [];
for (this.expect("{
    "); !this.match("
}");) n.push(this.parsePropertyPattern(t, r)), this.match("
}")  ||  this.expect(", ");
return this.expect("
}"), this.finalize(e, new a.ObjectPattern(n))
}, t.prototype.parsePattern = function(t, r) {

var e;
return this.match("[") ? e = this.parseArrayPattern(t, r) : this.match("{
        ") ? e = this.parseObjectPattern(t, r) : (!this.matchKeyword("let")  ||  "const"  ! ==   r  &&  "let"  ! ==   r  ||  this.tolerateUnexpectedToken(this.lookahead, o.Messages.LetInLexicalBinding), t.push(this.lookahead), e = this.parseVariableIdentifier(r)), e
    }, t.prototype.parsePatternWithDefault = function(t, r) {

    var e = this.lookahead,
    n = this.parsePattern(t, r);
    if (this.match("=")) {

        this.nextToken();
        var i = this.context.allowYield;
        this.context.allowYield = !0;
        var o = this.isolateCoverGrammar(this.parseAssignmentExpression);
        this.context.allowYield = i, n = this.finalize(this.startNode(e), new a.AssignmentPattern(n, o))
    }
return n
}, t.prototype.parseVariableIdentifier = function(t) {

var r = this.createNode(),
e = this.nextToken();
return 4   == =  e.type  &&  "yield"   == =  e.value ? this.context.strict ? this.tolerateUnexpectedToken(e, o.Messages.StrictReservedWord) : this.context.allowYield  ||  this.throwUnexpectedToken(e) : 3  ! ==   e.type ? this.context.strict  &&  4   == =  e.type  &&  this.scanner.isStrictModeReservedWord(e.value) ? this.tolerateUnexpectedToken(e, o.Messages.StrictReservedWord) : (this.context.strict  ||  "let"  ! ==   e.value  ||  "var"  ! ==   t)  &&  this.throwUnexpectedToken(e) : (this.context.isModule  ||  this.context.await)  &&  3   == =  e.type  &&  "await"   == =  e.value  &&  this.tolerateUnexpectedToken(e), this.finalize(r, new a.Identifier(e.value))
}, t.prototype.parseVariableDeclaration = function(t) {

var r = this.createNode(),
e = this.parsePattern([], "var");
this.context.strict  &&  e.type   == =  u.Syntax.Identifier  &&  this.scanner.isRestrictedWord(e.name)  &&  this.tolerateError(o.Messages.StrictVarName);
var n = null;
return this.match("=") ? (this.nextToken(), n = this.isolateCoverGrammar(this.parseAssignmentExpression)) : e.type   == =  u.Syntax.Identifier  ||  t.inFor  ||  this.expect("="), this.finalize(r, new a.VariableDeclarator(e, n))
}, t.prototype.parseVariableDeclarationList = function(t) {

var r = {

    inFor: t.inFor
},
e = [];
for (e.push(this.parseVariableDeclaration(r)); this.match(", ");) this.nextToken(), e.push(this.parseVariableDeclaration(r));
return e
}, t.prototype.parseVariableStatement = function() {

var t = this.createNode();
this.expectKeyword("var");
var r = this.parseVariableDeclarationList({

    inFor: !1
});
return this.consumeSemicolon(), this.finalize(t, new a.VariableDeclaration(r, "var"))
}, t.prototype.parseEmptyStatement = function() {

var t = this.createNode();
return this.expect(";"), this.finalize(t, new a.EmptyStatement)
}, t.prototype.parseExpressionStatement = function() {

var t = this.createNode(),
r = this.parseExpression();
return this.consumeSemicolon(), this.finalize(t, new a.ExpressionStatement(r))
}, t.prototype.parseIfClause = function() {

return this.context.strict  &&  this.matchKeyword("function")  &&  this.tolerateError(o.Messages.StrictFunction), this.parseStatement()
}, t.prototype.parseIfStatement = function() {

var t, r = this.createNode(),
e = null;
this.expectKeyword("if"), this.expect("(");
var n = this.parseExpression();
return !this.match(")")  &&  this.config.tolerant ? (this.tolerateUnexpectedToken(this.nextToken()), t = this.finalize(this.createNode(), new a.EmptyStatement)) : (this.expect(")"), t = this.parseIfClause(), this.matchKeyword("else")  &&  (this.nextToken(), e = this.parseIfClause())), this.finalize(r, new a.IfStatement(n, t, e))
}, t.prototype.parseDoWhileStatement = function() {

var t = this.createNode();
this.expectKeyword("do");
var r = this.context.inIteration;
this.context.inIteration = !0;
var e = this.parseStatement();
this.context.inIteration = r, this.expectKeyword("while"), this.expect("(");
var n = this.parseExpression();
return !this.match(")")  &&  this.config.tolerant ? this.tolerateUnexpectedToken(this.nextToken()) : (this.expect(")"), this.match(";")  &&  this.nextToken()), this.finalize(t, new a.DoWhileStatement(e, n))
}, t.prototype.parseWhileStatement = function() {

var t, r = this.createNode();
this.expectKeyword("while"), this.expect("(");
var e = this.parseExpression();
if (!this.match(")")  &&  this.config.tolerant) this.tolerateUnexpectedToken(this.nextToken()), t = this.finalize(this.createNode(), new a.EmptyStatement);
else {

    this.expect(")");
    var n = this.context.inIteration;
    this.context.inIteration = !0, t = this.parseStatement(), this.context.inIteration = n
}
return this.finalize(r, new a.WhileStatement(e, t))
}, t.prototype.parseForStatement = function() {

var t, r, e, n = null,
i = null,
s = null,
l = !0,
c = this.createNode();
if (this.expectKeyword("for"), this.expect("("), this.match(";
")) this.nextToken();
else if (this.matchKeyword("var")) {

    n = this.createNode(), this.nextToken();
    var h = this.context.allowIn;
    this.context.allowIn = !1;
    var d = this.parseVariableDeclarationList({

        inFor: !0
    });
if (this.context.allowIn = h, 1   == =  d.length  &&  this.matchKeyword("in")) {

    var v = d[0];
    v.init  &&  (v.id.type   == =  u.Syntax.ArrayPattern  ||  v.id.type   == =  u.Syntax.ObjectPattern  ||  this.context.strict)  &&  this.tolerateError(o.Messages.ForInOfLoopInitializer, "for-in"), n = this.finalize(n, new a.VariableDeclaration(d, "var")), this.nextToken(), t = n, r = this.parseExpression(), n = null
} else 1   == =  d.length  &&  null   == =  d[0].init  &&  this.matchContextualKeyword("of") ? (n = this.finalize(n, new a.VariableDeclaration(d, "var")), this.nextToken(), t = n, r = this.parseAssignmentExpression(), n = null, l = !1) : (n = this.finalize(n, new a.VariableDeclaration(d, "var")), this.expect(";
"))
} else if (this.matchKeyword("const")  ||  this.matchKeyword("let")) {

n = this.createNode();
var p = this.nextToken().value;
this.context.strict  ||  "in"  ! ==   this.lookahead.value ? (h = this.context.allowIn, this.context.allowIn = !1, d = this.parseBindingList(p, {

    inFor: !0
}), this.context.allowIn = h, 1   == =  d.length  &&  null   == =  d[0].init  &&  this.matchKeyword("in") ? (n = this.finalize(n, new a.VariableDeclaration(d, p)), this.nextToken(), t = n, r = this.parseExpression(), n = null) : 1   == =  d.length  &&  null   == =  d[0].init  &&  this.matchContextualKeyword("of") ? (n = this.finalize(n, new a.VariableDeclaration(d, p)), this.nextToken(), t = n, r = this.parseAssignmentExpression(), n = null, l = !1) : (this.consumeSemicolon(), n = this.finalize(n, new a.VariableDeclaration(d, p)))) : (n = this.finalize(n, new a.Identifier(p)), this.nextToken(), t = n, r = this.parseExpression(), n = null)
} else {

var f = this.lookahead;
if (h = this.context.allowIn, this.context.allowIn = !1, n = this.inheritCoverGrammar(this.parseAssignmentExpression), this.context.allowIn = h, this.matchKeyword("in")) this.context.isAssignmentTarget  &&  n.type  ! ==   u.Syntax.AssignmentExpression  ||  this.tolerateError(o.Messages.InvalidLHSInForIn), this.nextToken(), this.reinterpretExpressionAsPattern(n), t = n, r = this.parseExpression(), n = null;
else if (this.matchContextualKeyword("of")) this.context.isAssignmentTarget  &&  n.type  ! ==   u.Syntax.AssignmentExpression  ||  this.tolerateError(o.Messages.InvalidLHSInForLoop), this.nextToken(), this.reinterpretExpressionAsPattern(n), t = n, r = this.parseAssignmentExpression(), n = null, l = !1;
else {

    if (this.match(", ")) {

        for (var m = [n]; this.match(", ");) this.nextToken(), m.push(this.isolateCoverGrammar(this.parseAssignmentExpression));
        n = this.finalize(this.startNode(f), new a.SequenceExpression(m))
    }
this.expect(";
")
}
}
if (void 0   == =  t  &&  (this.match(";
")  ||  (i = this.parseExpression()), this.expect(";
"), this.match(")")  ||  (s = this.parseExpression())), !this.match(")")  &&  this.config.tolerant) this.tolerateUnexpectedToken(this.nextToken()), e = this.finalize(this.createNode(), new a.EmptyStatement);
else {

    this.expect(")");
    var g = this.context.inIteration;
    this.context.inIteration = !0, e = this.isolateCoverGrammar(this.parseStatement), this.context.inIteration = g
}
return void 0   == =  t ? this.finalize(c, new a.ForStatement(n, i, s, e)) : l ? this.finalize(c, new a.ForInStatement(t, r, e)) : this.finalize(c, new a.ForOfStatement(t, r, e))
}, t.prototype.parseContinueStatement = function() {

var t = this.createNode();
this.expectKeyword("continue");
var r = null;
if (3   == =  this.lookahead.type  &&  !this.hasLineTerminator) {

    var e = this.parseVariableIdentifier();
    r = e;
    var n = "$" + e.name;
    Object.prototype.hasOwnProperty.call(this.context.labelSet, n)  ||  this.throwError(o.Messages.UnknownLabel, e.name)
}
return this.consumeSemicolon(), null  ! ==   r  ||  this.context.inIteration  ||  this.throwError(o.Messages.IllegalContinue), this.finalize(t, new a.ContinueStatement(r))
}, t.prototype.parseBreakStatement = function() {

var t = this.createNode();
this.expectKeyword("break");
var r = null;
if (3   == =  this.lookahead.type  &&  !this.hasLineTerminator) {

    var e = this.parseVariableIdentifier(),
    n = "$" + e.name;
    Object.prototype.hasOwnProperty.call(this.context.labelSet, n)  ||  this.throwError(o.Messages.UnknownLabel, e.name), r = e
}
return this.consumeSemicolon(), null  ! ==   r  ||  this.context.inIteration  ||  this.context.inSwitch  ||  this.throwError(o.Messages.IllegalBreak), this.finalize(t, new a.BreakStatement(r))
}, t.prototype.parseReturnStatement = function() {

this.context.inFunctionBody  ||  this.tolerateError(o.Messages.IllegalReturn);
var t = this.createNode();
this.expectKeyword("return");
var r = (this.match(";
")  ||  this.match("
}")  ||  this.hasLineTerminator  ||  2   == =  this.lookahead.type)  &&  8  ! ==   this.lookahead.type  &&  10  ! ==   this.lookahead.type ? null : this.parseExpression();
return this.consumeSemicolon(), this.finalize(t, new a.ReturnStatement(r))
}, t.prototype.parseWithStatement = function() {

this.context.strict  &&  this.tolerateError(o.Messages.StrictModeWith);
var t, r = this.createNode();
this.expectKeyword("with"), this.expect("(");
var e = this.parseExpression();
return !this.match(")")  &&  this.config.tolerant ? (this.tolerateUnexpectedToken(this.nextToken()), t = this.finalize(this.createNode(), new a.EmptyStatement)) : (this.expect(")"), t = this.parseStatement()), this.finalize(r, new a.WithStatement(e, t))
}, t.prototype.parseSwitchCase = function() {

var t, r = this.createNode();
this.matchKeyword("default") ? (this.nextToken(), t = null) : (this.expectKeyword("case"), t = this.parseExpression()), this.expect(":");
for (var e = []; !(this.match("
}")  ||  this.matchKeyword("default")  ||  this.matchKeyword("case"));) e.push(this.parseStatementListItem());
return this.finalize(r, new a.SwitchCase(t, e))
}, t.prototype.parseSwitchStatement = function() {

var t = this.createNode();
this.expectKeyword("switch"), this.expect("(");
var r = this.parseExpression();
this.expect(")");
var e = this.context.inSwitch;
this.context.inSwitch = !0;
var n = [],
i = !1;
for (this.expect("{
    "); !this.match("
}");) {

var s = this.parseSwitchCase();
null   == =  s.test  &&  (i  &&  this.throwError(o.Messages.MultipleDefaultsInSwitch), i = !0), n.push(s)
}
return this.expect("
}"), this.context.inSwitch = e, this.finalize(t, new a.SwitchStatement(r, n))
}, t.prototype.parseLabelledStatement = function() {

var t, r = this.createNode(),
e = this.parseExpression();
if (e.type   == =  u.Syntax.Identifier  &&  this.match(":")) {

    this.nextToken();
    var n = e,
    i = "$" + n.name;
    Object.prototype.hasOwnProperty.call(this.context.labelSet, i)  &&  this.throwError(o.Messages.Redeclaration, "Label", n.name), this.context.labelSet[i] = !0;
    var s = void 0;
    if (this.matchKeyword("class")) this.tolerateUnexpectedToken(this.lookahead), s = this.parseClassDeclaration();
    else if (this.matchKeyword("function")) {

        var l = this.lookahead,
        c = this.parseFunctionDeclaration();
        this.context.strict ? this.tolerateUnexpectedToken(l, o.Messages.StrictFunction) : c.generator  &&  this.tolerateUnexpectedToken(l, o.Messages.GeneratorInLegacyContext), s = c
    } else s = this.parseStatement();
delete this.context.labelSet[i], t = new a.LabeledStatement(n, s)
} else this.consumeSemicolon(), t = new a.ExpressionStatement(e);
return this.finalize(r, t)
}, t.prototype.parseThrowStatement = function() {

var t = this.createNode();
this.expectKeyword("throw"), this.hasLineTerminator  &&  this.throwError(o.Messages.NewlineAfterThrow);
var r = this.parseExpression();
return this.consumeSemicolon(), this.finalize(t, new a.ThrowStatement(r))
}, t.prototype.parseCatchClause = function() {

var t = this.createNode();
this.expectKeyword("catch"), this.expect("("), this.match(")")  &&  this.throwUnexpectedToken(this.lookahead);
for (var r = [], e = this.parsePattern(r), n = {
}, i = 0; i < r.length; i++) {

var s = "$" + r[i].value;
Object.prototype.hasOwnProperty.call(n, s)  &&  this.tolerateError(o.Messages.DuplicateBinding, r[i].value), n[s] = !0
}
this.context.strict  &&  e.type   == =  u.Syntax.Identifier  &&  this.scanner.isRestrictedWord(e.name)  &&  this.tolerateError(o.Messages.StrictCatchVariable), this.expect(")");
var l = this.parseBlock();
return this.finalize(t, new a.CatchClause(e, l))
}, t.prototype.parseFinallyClause = function() {

return this.expectKeyword("finally"), this.parseBlock()
}, t.prototype.parseTryStatement = function() {

var t = this.createNode();
this.expectKeyword("try");
var r = this.parseBlock(),
e = this.matchKeyword("catch") ? this.parseCatchClause() : null,
n = this.matchKeyword("finally") ? this.parseFinallyClause() : null;
return e  ||  n  ||  this.throwError(o.Messages.NoCatchOrFinally), this.finalize(t, new a.TryStatement(r, e, n))
}, t.prototype.parseDebuggerStatement = function() {

var t = this.createNode();
return this.expectKeyword("debugger"), this.consumeSemicolon(), this.finalize(t, new a.DebuggerStatement)
}, t.prototype.parseStatement = function() {

var t;
switch (this.lookahead.type) {

    case 1:
    case 5:
    case 6:
    case 8:
    case 10:
    case 9:
    t = this.parseExpressionStatement();
    break;
    case 7:
    var r = this.lookahead.value;
    t = "{
        "   == =  r ? this.parseBlock() : "("   == =  r ? this.parseExpressionStatement() : ";
        "   == =  r ? this.parseEmptyStatement() : this.parseExpressionStatement();
        break;
        case 3:
        t = this.matchAsyncFunction() ? this.parseFunctionDeclaration() : this.parseLabelledStatement();
        break;
        case 4:
        switch (this.lookahead.value) {

            case "break":
            t = this.parseBreakStatement();
            break;
            case "continue":
            t = this.parseContinueStatement();
            break;
            case "debugger":
            t = this.parseDebuggerStatement();
            break;
            case "do":
            t = this.parseDoWhileStatement();
            break;
            case "for":
            t = this.parseForStatement();
            break;
            case "function":
            t = this.parseFunctionDeclaration();
            break;
            case "if":
            t = this.parseIfStatement();
            break;
            case "return":
            t = this.parseReturnStatement();
            break;
            case "switch":
            t = this.parseSwitchStatement();
            break;
            case "throw":
            t = this.parseThrowStatement();
            break;
            case "try":
            t = this.parseTryStatement();
            break;
            case "var":
            t = this.parseVariableStatement();
            break;
            case "while":
            t = this.parseWhileStatement();
            break;
            case "with":
            t = this.parseWithStatement();
            break;
            default:
            t = this.parseExpressionStatement()
        }
    break;
    default:
    t = this.throwUnexpectedToken(this.lookahead)
}
return t
}, t.prototype.parseFunctionSourceElements = function() {

var t = this.createNode();
this.expect("{
    ");
    var r = this.parseDirectivePrologues(),
    e = this.context.labelSet,
    n = this.context.inIteration,
    i = this.context.inSwitch,
    o = this.context.inFunctionBody;
    for (this.context.labelSet = {
    }, this.context.inIteration = !1, this.context.inSwitch = !1, this.context.inFunctionBody = !0; 2  ! ==   this.lookahead.type  &&  !this.match("
}");) r.push(this.parseStatementListItem());
return this.expect("
}"), this.context.labelSet = e, this.context.inIteration = n, this.context.inSwitch = i, this.context.inFunctionBody = o, this.finalize(t, new a.BlockStatement(r))
}, t.prototype.validateParam = function(t, r, e) {

var n = "$" + e;
this.context.strict ? (this.scanner.isRestrictedWord(e)  &&  (t.stricted = r, t.message = o.Messages.StrictParamName), Object.prototype.hasOwnProperty.call(t.paramSet, n)  &&  (t.stricted = r, t.message = o.Messages.StrictParamDupe)) : t.firstRestricted  ||  (this.scanner.isRestrictedWord(e) ? (t.firstRestricted = r, t.message = o.Messages.StrictParamName) : this.scanner.isStrictModeReservedWord(e) ? (t.firstRestricted = r, t.message = o.Messages.StrictReservedWord) : Object.prototype.hasOwnProperty.call(t.paramSet, n)  &&  (t.stricted = r, t.message = o.Messages.StrictParamDupe)), "function"  ==  typeof Object.defineProperty ? Object.defineProperty(t.paramSet, n, {

    value: !0,
    enumerable: !0,
    writable: !0,
    configurable: !0
}) : t.paramSet[n] = !0
}, t.prototype.parseRestElement = function(t) {

var r = this.createNode();
this.expect("...");
var e = this.parsePattern(t);
return this.match("=")  &&  this.throwError(o.Messages.DefaultRestParameter), this.match(")")  ||  this.throwError(o.Messages.ParameterAfterRestParameter), this.finalize(r, new a.RestElement(e))
}, t.prototype.parseFormalParameter = function(t) {

for (var r = [], e = this.match("...") ? this.parseRestElement(r) : this.parsePatternWithDefault(r), n = 0; n < r.length; n++) this.validateParam(t, r[n], r[n].value);
t.simple = t.simple  &&  e instanceof a.Identifier, t.params.push(e)
}, t.prototype.parseFormalParameters = function(t) {

var r;
if (r = {

    simple: !0,
    params: [],
    firstRestricted: t
}, this.expect("("), !this.match(")"))
for (r.paramSet = {
}; 2  ! ==   this.lookahead.type  &&  (this.parseFormalParameter(r), !this.match(")"))  &&  (this.expect(", "), !this.match(")"));
);
return this.expect(")"), {

    simple: r.simple,
    params: r.params,
    stricted: r.stricted,
    firstRestricted: r.firstRestricted,
    message: r.message
}
}, t.prototype.matchAsyncFunction = function() {

var t = this.matchContextualKeyword("async");
if (t) {

    var r = this.scanner.saveState();
    this.scanner.scanComments();
    var e = this.scanner.lex();
    this.scanner.restoreState(r), t = r.lineNumber   == =  e.lineNumber  &&  4   == =  e.type  &&  "function"   == =  e.value
}
return t
}, t.prototype.parseFunctionDeclaration = function(t) {

var r = this.createNode(),
e = this.matchContextualKeyword("async");
e  &&  this.nextToken(), this.expectKeyword("function");
var n, i = !e  &&  this.match("*");
i  &&  this.nextToken();
var s = null,
u = null;
if (!t  ||  !this.match("(")) {

    var l = this.lookahead;
    s = this.parseVariableIdentifier(), this.context.strict ? this.scanner.isRestrictedWord(l.value)  &&  this.tolerateUnexpectedToken(l, o.Messages.StrictFunctionName) : this.scanner.isRestrictedWord(l.value) ? (u = l, n = o.Messages.StrictFunctionName) : this.scanner.isStrictModeReservedWord(l.value)  &&  (u = l, n = o.Messages.StrictReservedWord)
}
var c = this.context.await,
h = this.context.allowYield;
this.context.await = e, this.context.allowYield = !i;
var d = this.parseFormalParameters(u),
v = d.params,
p = d.stricted;
u = d.firstRestricted, d.message  &&  (n = d.message);
var f = this.context.strict,
m = this.context.allowStrictDirective;
this.context.allowStrictDirective = d.simple;
var g = this.parseFunctionSourceElements();
return this.context.strict  &&  u  &&  this.throwUnexpectedToken(u, n), this.context.strict  &&  p  &&  this.tolerateUnexpectedToken(p, n), this.context.strict = f, this.context.allowStrictDirective = m, this.context.await = c, this.context.allowYield = h, e ? this.finalize(r, new a.AsyncFunctionDeclaration(s, v, g)) : this.finalize(r, new a.FunctionDeclaration(s, v, g, i))
}, t.prototype.parseFunctionExpression = function() {

var t = this.createNode(),
r = this.matchContextualKeyword("async");
r  &&  this.nextToken(), this.expectKeyword("function");
var e, n = !r  &&  this.match("*");
n  &&  this.nextToken();
var i, s = null,
u = this.context.await,
l = this.context.allowYield;
if (this.context.await = r, this.context.allowYield = !n, !this.match("(")) {

    var c = this.lookahead;
    s = this.context.strict  ||  n  ||  !this.matchKeyword("yield") ? this.parseVariableIdentifier() : this.parseIdentifierName(), this.context.strict ? this.scanner.isRestrictedWord(c.value)  &&  this.tolerateUnexpectedToken(c, o.Messages.StrictFunctionName) : this.scanner.isRestrictedWord(c.value) ? (i = c, e = o.Messages.StrictFunctionName) : this.scanner.isStrictModeReservedWord(c.value)  &&  (i = c, e = o.Messages.StrictReservedWord)
}
var h = this.parseFormalParameters(i),
d = h.params,
v = h.stricted;
i = h.firstRestricted, h.message  &&  (e = h.message);
var p = this.context.strict,
f = this.context.allowStrictDirective;
this.context.allowStrictDirective = h.simple;
var m = this.parseFunctionSourceElements();
return this.context.strict  &&  i  &&  this.throwUnexpectedToken(i, e), this.context.strict  &&  v  &&  this.tolerateUnexpectedToken(v, e), this.context.strict = p, this.context.allowStrictDirective = f, this.context.await = u, this.context.allowYield = l, r ? this.finalize(t, new a.AsyncFunctionExpression(s, d, m)) : this.finalize(t, new a.FunctionExpression(s, d, m, n))
}, t.prototype.parseDirective = function() {

var t = this.lookahead,
r = this.createNode(),
e = this.parseExpression(),
n = e.type   == =  u.Syntax.Literal ? this.getTokenRaw(t).slice(1, -1) : null;
return this.consumeSemicolon(), this.finalize(r, n ? new a.Directive(e, n) : new a.ExpressionStatement(e))
}, t.prototype.parseDirectivePrologues = function() {

for (var t = null, r = [];;) {

    var e = this.lookahead;
    if (8  ! ==   e.type) break;
    var n = this.parseDirective();
    r.push(n);
    var i = n.directive;
    if ("string"  !=  typeof i) break;
    "use strict"   == =  i ? (this.context.strict = !0, t  &&  this.tolerateUnexpectedToken(t, o.Messages.StrictOctalLiteral), this.context.allowStrictDirective  ||  this.tolerateUnexpectedToken(e, o.Messages.IllegalLanguageModeDirective)) : !t  &&  e.octal  &&  (t = e)
}
return r
}, t.prototype.qualifiedPropertyName = function(t) {

switch (t.type) {

    case 3:
    case 8:
    case 1:
    case 5:
    case 6:
    case 4:
    return !0;
    case 7:
    return "["   == =  t.value
    }
return !1
}, t.prototype.parseGetterMethod = function() {

var t = this.createNode(),
r = this.context.allowYield;
this.context.allowYield = !0;
var e = this.parseFormalParameters();
e.params.length > 0  &&  this.tolerateError(o.Messages.BadGetterArity);
var n = this.parsePropertyMethod(e);
return this.context.allowYield = r, this.finalize(t, new a.FunctionExpression(null, e.params, n, !1))
}, t.prototype.parseSetterMethod = function() {

var t = this.createNode(),
r = this.context.allowYield;
this.context.allowYield = !0;
var e = this.parseFormalParameters();
1  ! ==   e.params.length ? this.tolerateError(o.Messages.BadSetterArity) : e.params[0] instanceof a.RestElement  &&  this.tolerateError(o.Messages.BadSetterRestParameter);
var n = this.parsePropertyMethod(e);
return this.context.allowYield = r, this.finalize(t, new a.FunctionExpression(null, e.params, n, !1))
}, t.prototype.parseGeneratorMethod = function() {

var t = this.createNode(),
r = this.context.allowYield;
this.context.allowYield = !0;
var e = this.parseFormalParameters();
this.context.allowYield = !1;
var n = this.parsePropertyMethod(e);
return this.context.allowYield = r, this.finalize(t, new a.FunctionExpression(null, e.params, n, !0))
}, t.prototype.isStartOfExpression = function() {

var t = !0,
r = this.lookahead.value;
switch (this.lookahead.type) {

    case 7:
    t = "["   == =  r  ||  "("   == =  r  ||  "{
            "   == =  r  ||  "+"   == =  r  ||  "-"   == =  r  ||  "!"   == =  r  ||  "~"   == =  r  ||  "++"   == =  r  ||  "--"   == =  r  ||  "/"   == =  r  ||  " /= "   == =  r;
            break;
            case 4:
            t = "class"   == =  r  ||  "delete"   == =  r  ||  "function"   == =  r  ||  "let"   == =  r  ||  "new"   == =  r  ||  "super"   == =  r  ||  "this"   == =  r  ||  "typeof"   == =  r  ||  "void"   == =  r  ||  "yield"   == =  r
        }
    return t
}, t.prototype.parseYieldExpression = function() {

var t = this.createNode();
this.expectKeyword("yield");
var r = null,
e = !1;
if (!this.hasLineTerminator) {

    var n = this.context.allowYield;
    this.context.allowYield = !1, (e = this.match("*")) ? (this.nextToken(), r = this.parseAssignmentExpression()) : this.isStartOfExpression()  &&  (r = this.parseAssignmentExpression()), this.context.allowYield = n
}
return this.finalize(t, new a.YieldExpression(r, e))
}, t.prototype.parseClassElement = function(t) {

var r = this.lookahead,
e = this.createNode(),
n = "",
i = null,
s = null,
u = !1,
l = !1,
c = !1,
h = !1;
if (this.match("*")) this.nextToken();
else if (u = this.match("["), "static"   == =  (i = this.parseObjectPropertyKey()).name  &&  (this.qualifiedPropertyName(this.lookahead)  ||  this.match("*"))  &&  (r = this.lookahead, c = !0, u = this.match("["), this.match("*") ? this.nextToken() : i = this.parseObjectPropertyKey()), 3   == =  r.type  &&  !this.hasLineTerminator  &&  "async"   == =  r.value) {

            var d = this.lookahead.value;
            ":"  ! ==   d  &&  "("  ! ==   d  &&  "*"  ! ==   d  &&  (h = !0, r = this.lookahead, i = this.parseObjectPropertyKey(), 3   == =  r.type  &&  "constructor"   == =  r.value  &&  this.tolerateUnexpectedToken(r, o.Messages.ConstructorIsAsync))
        }
    var v = this.qualifiedPropertyName(this.lookahead);
    return 3   == =  r.type ? "get"   == =  r.value  &&  v ? (n = "get", u = this.match("["), i = this.parseObjectPropertyKey(), this.context.allowYield = !1, s = this.parseGetterMethod()) : "set"   == =  r.value  &&  v  &&  (n = "set", u = this.match("["), i = this.parseObjectPropertyKey(), s = this.parseSetterMethod()) : 7   == =  r.type  &&  "*"   == =  r.value  &&  v  &&  (n = "init", u = this.match("["), i = this.parseObjectPropertyKey(), s = this.parseGeneratorMethod(), l = !0), !n  &&  i  &&  this.match("(")  &&  (n = "init", s = h ? this.parsePropertyMethodAsyncFunction() : this.parsePropertyMethodFunction(), l = !0), n  ||  this.throwUnexpectedToken(this.lookahead), "init"   == =  n  &&  (n = "method"), u  ||  (c  &&  this.isPropertyKey(i, "prototype")  &&  this.throwUnexpectedToken(r, o.Messages.StaticPrototype), !c  &&  this.isPropertyKey(i, "constructor")  &&  (("method"  ! ==   n  ||  !l  ||  s  &&  s.generator)  &&  this.throwUnexpectedToken(r, o.Messages.ConstructorSpecialMethod), t.value ? this.throwUnexpectedToken(r, o.Messages.DuplicateConstructor) : t.value = !0, n = "constructor")), this.finalize(e, new a.MethodDefinition(i, u, s, n, c))
            }, t.prototype.parseClassElementList = function() {

            var t = [],
            r = {

                value: !1
            };
        for (this.expect("{
            "); !this.match("
        }");) this.match(";
    ") ? this.nextToken() : t.push(this.parseClassElement(r));
    return this.expect("
}"), t
}, t.prototype.parseClassBody = function() {

var t = this.createNode(),
r = this.parseClassElementList();
return this.finalize(t, new a.ClassBody(r))
}, t.prototype.parseClassDeclaration = function(t) {

var r = this.createNode(),
e = this.context.strict;
this.context.strict = !0, this.expectKeyword("class");
var n = t  &&  3  ! ==   this.lookahead.type ? null : this.parseVariableIdentifier(),
i = null;
this.matchKeyword("extends")  &&  (this.nextToken(), i = this.isolateCoverGrammar(this.parseLeftHandSideExpressionAllowCall));
var o = this.parseClassBody();
return this.context.strict = e, this.finalize(r, new a.ClassDeclaration(n, i, o))
}, t.prototype.parseClassExpression = function() {

var t = this.createNode(),
r = this.context.strict;
this.context.strict = !0, this.expectKeyword("class");
var e = 3   == =  this.lookahead.type ? this.parseVariableIdentifier() : null,
n = null;
this.matchKeyword("extends")  &&  (this.nextToken(), n = this.isolateCoverGrammar(this.parseLeftHandSideExpressionAllowCall));
var i = this.parseClassBody();
return this.context.strict = r, this.finalize(t, new a.ClassExpression(e, n, i))
}, t.prototype.parseModule = function() {

this.context.strict = !0, this.context.isModule = !0, this.scanner.isModule = !0;
for (var t = this.createNode(), r = this.parseDirectivePrologues(); 2  ! ==   this.lookahead.type;) r.push(this.parseStatementListItem());
return this.finalize(t, new a.Module(r))
}, t.prototype.parseScript = function() {

for (var t = this.createNode(), r = this.parseDirectivePrologues(); 2  ! ==   this.lookahead.type;) r.push(this.parseStatementListItem());
return this.finalize(t, new a.Script(r))
}, t.prototype.parseModuleSpecifier = function() {

var t = this.createNode();
8  ! ==   this.lookahead.type  &&  this.throwError(o.Messages.InvalidModuleSpecifier);
var r = this.nextToken(),
e = this.getTokenRaw(r);
return this.finalize(t, new a.Literal(r.value, e))
}, t.prototype.parseImportSpecifier = function() {

var t, r, e = this.createNode();
return 3   == =  this.lookahead.type ? (r = t = this.parseVariableIdentifier(), this.matchContextualKeyword("as")  &&  (this.nextToken(), r = this.parseVariableIdentifier())) : (r = t = this.parseIdentifierName(), this.matchContextualKeyword("as") ? (this.nextToken(), r = this.parseVariableIdentifier()) : this.throwUnexpectedToken(this.nextToken())), this.finalize(e, new a.ImportSpecifier(r, t))
}, t.prototype.parseNamedImports = function() {

this.expect("{
    ");
    for (var t = []; !this.match("
}");) t.push(this.parseImportSpecifier()), this.match("
}")  ||  this.expect(", ");
return this.expect("
}"), t
}, t.prototype.parseImportDefaultSpecifier = function() {

var t = this.createNode(),
r = this.parseIdentifierName();
return this.finalize(t, new a.ImportDefaultSpecifier(r))
}, t.prototype.parseImportNamespaceSpecifier = function() {

var t = this.createNode();
this.expect("*"), this.matchContextualKeyword("as")  ||  this.throwError(o.Messages.NoAsAfterImportNamespace), this.nextToken();
var r = this.parseIdentifierName();
return this.finalize(t, new a.ImportNamespaceSpecifier(r))
}, t.prototype.parseImportDeclaration = function() {

this.context.inFunctionBody  &&  this.throwError(o.Messages.IllegalImportDeclaration);
var t, r = this.createNode();
this.expectKeyword("import");
var e = [];
if (8   == =  this.lookahead.type) t = this.parseModuleSpecifier();
else {

    if (this.match("{
        ") ? e = e.concat(this.parseNamedImports()) : this.match("*") ? e.push(this.parseImportNamespaceSpecifier()) : this.isIdentifierName(this.lookahead)  &&  !this.matchKeyword("default") ? (e.push(this.parseImportDefaultSpecifier()), this.match(", ")  &&  (this.nextToken(), this.match("*") ? e.push(this.parseImportNamespaceSpecifier()) : this.match("{
            ") ? e = e.concat(this.parseNamedImports()) : this.throwUnexpectedToken(this.lookahead))) : this.throwUnexpectedToken(this.nextToken()), !this.matchContextualKeyword("from")) {

                var n = this.lookahead.value ? o.Messages.UnexpectedToken : o.Messages.MissingFromClause;
                this.throwError(n, this.lookahead.value)
            }
        this.nextToken(), t = this.parseModuleSpecifier()
    }
return this.consumeSemicolon(), this.finalize(r, new a.ImportDeclaration(e, t))
}, t.prototype.parseExportSpecifier = function() {

var t = this.createNode(),
r = this.parseIdentifierName(),
e = r;
return this.matchContextualKeyword("as")  &&  (this.nextToken(), e = this.parseIdentifierName()), this.finalize(t, new a.ExportSpecifier(r, e))
}, t.prototype.parseExportDeclaration = function() {

this.context.inFunctionBody  &&  this.throwError(o.Messages.IllegalExportDeclaration);
var t, r = this.createNode();
if (this.expectKeyword("export"), this.matchKeyword("default"))
if (this.nextToken(), this.matchKeyword("function")) {

    var e = this.parseFunctionDeclaration(!0);
    t = this.finalize(r, new a.ExportDefaultDeclaration(e))
} else this.matchKeyword("class") ? (e = this.parseClassDeclaration(!0), t = this.finalize(r, new a.ExportDefaultDeclaration(e))) : this.matchContextualKeyword("async") ? (e = this.matchAsyncFunction() ? this.parseFunctionDeclaration(!0) : this.parseAssignmentExpression(), t = this.finalize(r, new a.ExportDefaultDeclaration(e))) : (this.matchContextualKeyword("from")  &&  this.throwError(o.Messages.UnexpectedToken, this.lookahead.value), e = this.match("{
") ? this.parseObjectInitializer() : this.match("[") ? this.parseArrayInitializer() : this.parseAssignmentExpression(), this.consumeSemicolon(), t = this.finalize(r, new a.ExportDefaultDeclaration(e)));
    else if (this.match("*")) {

        if (this.nextToken(), !this.matchContextualKeyword("from")) {

            var n = this.lookahead.value ? o.Messages.UnexpectedToken : o.Messages.MissingFromClause;
            this.throwError(n, this.lookahead.value)
        }
    this.nextToken();
    var i = this.parseModuleSpecifier();
    this.consumeSemicolon(), t = this.finalize(r, new a.ExportAllDeclaration(i))
} else if (4   == =  this.lookahead.type) {

switch (e = void 0, this.lookahead.value) {

    case "let":
    case "const":
    e = this.parseLexicalDeclaration({

        inFor: !1
    });
break;
case "var":
case "class":
case "function":
e = this.parseStatementListItem();
break;
default:
this.throwUnexpectedToken(this.lookahead)
}
t = this.finalize(r, new a.ExportNamedDeclaration(e, [], null))
} else if (this.matchAsyncFunction()) e = this.parseFunctionDeclaration(), t = this.finalize(r, new a.ExportNamedDeclaration(e, [], null));
else {

    var s = [],
    u = null,
    l = !1;
    for (this.expect("{
        "); !this.match("
    }");) l = l  ||  this.matchKeyword("default"), s.push(this.parseExportSpecifier()), this.match("
}")  ||  this.expect(", ");
this.expect("
}"), this.matchContextualKeyword("from") ? (this.nextToken(), u = this.parseModuleSpecifier(), this.consumeSemicolon()) : l ? (n = this.lookahead.value ? o.Messages.UnexpectedToken : o.Messages.MissingFromClause, this.throwError(n, this.lookahead.value)) : this.consumeSemicolon(), t = this.finalize(r, new a.ExportNamedDeclaration(null, s, u))
}
return t
}, t
}();
r.Parser = h
}, function(t, r) {

"use strict";
Object.defineProperty(r, "__esModule", {

    value: !0
}), r.assert = function(t, r) {

if (!t) throw new Error("ASSERT: " + r)
}
}, function(t, r) {

"use strict";
Object.defineProperty(r, "__esModule", {

    value: !0
});
var e = function() {

    function t() {

        this.errors = [], this.tolerant = !1
    }
return t.prototype.recordError = function(t) {

    this.errors.push(t)
}, t.prototype.tolerate = function(t) {

if (!this.tolerant) throw t;
this.recordError(t)
}, t.prototype.constructError = function(t, r) {

var e = new Error(t);
try {

    throw e
} catch (t) {

Object.create  &&  Object.defineProperty  &&  (e = Object.create(t), Object.defineProperty(e, "column", {

    value: r
}))
}
return e
}, t.prototype.createError = function(t, r, e, n) {

var i = "Line " + r + ": " + n,
o = this.constructError(i, e);
return o.index = t, o.lineNumber = r, o.description = n, o
}, t.prototype.throwError = function(t, r, e, n) {

throw this.createError(t, r, e, n)
}, t.prototype.tolerateError = function(t, r, e, n) {

var i = this.createError(t, r, e, n);
if (!this.tolerant) throw i;
this.recordError(i)
}, t
}();
r.ErrorHandler = e
}, function(t, r) {

"use strict";
Object.defineProperty(r, "__esModule", {

    value: !0
}), r.Messages = {

BadGetterArity: "Getter must not have any formal parameters",
BadSetterArity: "Setter must have exactly one formal parameter",
BadSetterRestParameter: "Setter function argument must not be a rest parameter",
ConstructorIsAsync: "Class constructor may not be an async method",
ConstructorSpecialMethod: "Class constructor may not be an accessor",
DeclarationMissingInitializer: "Missing initializer in %0 declaration",
DefaultRestParameter: "Unexpected token =",
DuplicateBinding: "Duplicate binding %0",
DuplicateConstructor: "A class may only have one constructor",
DuplicateProtoProperty: "Duplicate __proto__ fields are not allowed in object literals",
ForInOfLoopInitializer: "%0 loop variable declaration may not have an initializer",
GeneratorInLegacyContext: "Generator declarations are not allowed in legacy contexts",
IllegalBreak: "Illegal break statement",
IllegalContinue: "Illegal continue statement",
IllegalExportDeclaration: "Unexpected token",
IllegalImportDeclaration: "Unexpected token",
IllegalLanguageModeDirective: "Illegal 'use strict' directive in function with non-simple parameter list",
IllegalReturn: "Illegal return statement",
InvalidEscapedReservedWord: "Keyword must not contain escaped characters",
InvalidHexEscapeSequence: "Invalid hexadecimal escape sequence",
InvalidLHSInAssignment: "Invalid left-hand side in assignment",
InvalidLHSInForIn: "Invalid left-hand side in for-in",
InvalidLHSInForLoop: "Invalid left-hand side in for-loop",
InvalidModuleSpecifier: "Unexpected token",
InvalidRegExp: "Invalid regular expression",
LetInLexicalBinding: "let is disallowed as a lexically bound name",
MissingFromClause: "Unexpected token",
MultipleDefaultsInSwitch: "More than one default clause in switch statement",
NewlineAfterThrow: "Illegal newline after throw",
NoAsAfterImportNamespace: "Unexpected token",
NoCatchOrFinally: "Missing catch or finally after try",
ParameterAfterRestParameter: "Rest parameter must be last formal parameter",
Redeclaration: "%0 '%1' has already been declared",
StaticPrototype: "Classes may not have static property named prototype",
StrictCatchVariable: "Catch variable may not be eval or arguments in strict mode",
StrictDelete: "Delete of an unqualified identifier in strict mode.",
StrictFunction: "In strict mode code, functions can only be declared at top level or inside a block",
StrictFunctionName: "Function name may not be eval or arguments in strict mode",
StrictLHSAssignment: "Assignment to eval or arguments is not allowed in strict mode",
StrictLHSPostfix: "Postfix increment/decrement may not have eval or arguments operand in strict mode",
StrictLHSPrefix: "Prefix increment/decrement may not have eval or arguments operand in strict mode",
StrictModeWith: "Strict mode code may not include a with statement",
StrictOctalLiteral: "Octal literals are not allowed in strict mode.",
StrictParamDupe: "Strict mode function may not have duplicate parameter names",
StrictParamName: "Parameter name eval or arguments is not allowed in strict mode",
StrictReservedWord: "Use of future reserved word in strict mode",
StrictVarName: "Variable name may not be eval or arguments in strict mode",
TemplateOctalLiteral: "Octal literals are not allowed in template strings.",
UnexpectedEOS: "Unexpected end of input",
UnexpectedIdentifier: "Unexpected identifier",
UnexpectedNumber: "Unexpected number",
UnexpectedReserved: "Unexpected reserved word",
UnexpectedString: "Unexpected string",
UnexpectedTemplate: "Unexpected quasi %0",
UnexpectedToken: "Unexpected token %0",
UnexpectedTokenIllegal: "Unexpected token ILLEGAL",
UnknownLabel: "Undefined label '%0'",
UnterminatedRegExp: "Invalid regular expression: missing /"
}
}, function(t, r, e) {

"use strict";
Object.defineProperty(r, "__esModule", {

    value: !0
});
var n = e(9),
i = e(4),
o = e(11);

function a(t) {

    return "0123456789abcdef".indexOf(t.toLowerCase())
}

function s(t) {

    return "01234567".indexOf(t)
}
var u = function() {

    function t(t, r) {

        this.source = t, this.errorHandler = r, this.trackComment = !1, this.isModule = !1, this.length = t.length, this.index = 0, this.lineNumber = t.length > 0 ? 1 : 0, this.lineStart = 0, this.curlyStack = []
    }
return t.prototype.saveState = function() {

    return {

        index: this.index,
        lineNumber: this.lineNumber,
        lineStart: this.lineStart
    }
}, t.prototype.restoreState = function(t) {

this.index = t.index, this.lineNumber = t.lineNumber, this.lineStart = t.lineStart
}, t.prototype.eof = function() {

return this.index  >=  this.length
}, t.prototype.throwUnexpectedToken = function(t) {

return void 0   == =  t  &&  (t = o.Messages.UnexpectedTokenIllegal), this.errorHandler.throwError(this.index, this.lineNumber, this.index - this.lineStart + 1, t)
}, t.prototype.tolerateUnexpectedToken = function(t) {

void 0   == =  t  &&  (t = o.Messages.UnexpectedTokenIllegal), this.errorHandler.tolerateError(this.index, this.lineNumber, this.index - this.lineStart + 1, t)
}, t.prototype.skipSingleLineComment = function(t) {

var r, e, n = [];
for (this.trackComment  &&  (n = [], r = this.index - t, e = {

    start: {

        line: this.lineNumber,
        column: this.index - this.lineStart - t
    },
end: {
}
}); !this.eof();) {

var o = this.source.charCodeAt(this.index);
if (++this.index, i.Character.isLineTerminator(o)) {

    if (this.trackComment) {

        e.end = {

            line: this.lineNumber,
            column: this.index - this.lineStart - 1
        };
    var a = {

        multiLine: !1,
        slice: [r + t, this.index - 1],
        range: [r, this.index - 1],
        loc: e
    };
n.push(a)
}
return 13   == =  o  &&  10   == =  this.source.charCodeAt(this.index)  &&  ++this.index, ++this.lineNumber, this.lineStart = this.index, n
}
}
return this.trackComment  &&  (e.end = {

    line: this.lineNumber,
    column: this.index - this.lineStart
}, a = {

multiLine: !1,
slice: [r + t, this.index],
range: [r, this.index],
loc: e
}, n.push(a)), n
}, t.prototype.skipMultiLineComment = function() {

var t, r, e = [];
for (this.trackComment  &&  (e = [], t = this.index - 2, r = {

    start: {

        line: this.lineNumber,
        column: this.index - this.lineStart - 2
    },
end: {
}
}); !this.eof();) {

var n = this.source.charCodeAt(this.index);
if (i.Character.isLineTerminator(n)) 13   == =  n  &&  10   == =  this.source.charCodeAt(this.index + 1)  &&  ++this.index, ++this.lineNumber, ++this.index, this.lineStart = this.index;
else if (42   == =  n) {

    if (47   == =  this.source.charCodeAt(this.index + 1)) {

        if (this.index  +=  2, this.trackComment) {

            r.end = {

                line: this.lineNumber,
                column: this.index - this.lineStart
            };
        var o = {

            multiLine: !0,
            slice: [t + 2, this.index - 2],
            range: [t, this.index],
            loc: r
        };
    e.push(o)
}
return e
}++this.index
} else ++this.index
}
return this.trackComment  &&  (r.end = {

    line: this.lineNumber,
    column: this.index - this.lineStart
}, o = {

multiLine: !0,
slice: [t + 2, this.index],
range: [t, this.index],
loc: r
}, e.push(o)), this.tolerateUnexpectedToken(), e
}, t.prototype.scanComments = function() {

var t;
this.trackComment  &&  (t = []);
for (var r = 0   == =  this.index; !this.eof();) {

    var e = this.source.charCodeAt(this.index);
    if (i.Character.isWhiteSpace(e)) ++this.index;
    else if (i.Character.isLineTerminator(e)) ++this.index, 13   == =  e  &&  10   == =  this.source.charCodeAt(this.index)  &&  ++this.index, ++this.lineNumber, this.lineStart = this.index, r = !0;
    else if (47   == =  e)
    if (47   == =  (e = this.source.charCodeAt(this.index + 1))) {

        this.index  +=  2;
        var n = this.skipSingleLineComment(2);
        this.trackComment  &&  (t = t.concat(n)), r = !0
    } else {

    if (42  ! ==   e) break;
    this.index  +=  2, n = this.skipMultiLineComment(), this.trackComment  &&  (t = t.concat(n))
}
else if (r  &&  45   == =  e) {

    if (45  ! ==   this.source.charCodeAt(this.index + 1)  ||  62  ! ==   this.source.charCodeAt(this.index + 2)) break;
    this.index  +=  3, n = this.skipSingleLineComment(3), this.trackComment  &&  (t = t.concat(n))
} else {

if (60  ! ==   e  ||  this.isModule) break;
if ("!--"  ! ==   this.source.slice(this.index + 1, this.index + 4)) break;
this.index  +=  4, n = this.skipSingleLineComment(4), this.trackComment  &&  (t = t.concat(n))
}
}
return t
}, t.prototype.isFutureReservedWord = function(t) {

switch (t) {

    case "enum":
    case "export":
    case "import":
    case "super":
    return !0;
    default:
    return !1
}
}, t.prototype.isStrictModeReservedWord = function(t) {

switch (t) {

    case "implements":
    case "interface":
    case "package":
    case "private":
    case "protected":
    case "public":
    case "static":
    case "yield":
    case "let":
    return !0;
    default:
    return !1
}
}, t.prototype.isRestrictedWord = function(t) {

return "eval"   == =  t  ||  "arguments"   == =  t
}, t.prototype.isKeyword = function(t) {

switch (t.length) {

    case 2:
    return "if"   == =  t  ||  "in"   == =  t  ||  "do"   == =  t;
    case 3:
    return "var"   == =  t  ||  "for"   == =  t  ||  "new"   == =  t  ||  "try"   == =  t  ||  "let"   == =  t;
    case 4:
    return "this"   == =  t  ||  "else"   == =  t  ||  "case"   == =  t  ||  "void"   == =  t  ||  "with"   == =  t  ||  "enum"   == =  t;
    case 5:
    return "while"   == =  t  ||  "break"   == =  t  ||  "catch"   == =  t  ||  "throw"   == =  t  ||  "const"   == =  t  ||  "yield"   == =  t  ||  "class"   == =  t  ||  "super"   == =  t;
    case 6:
    return "return"   == =  t  ||  "typeof"   == =  t  ||  "delete"   == =  t  ||  "switch"   == =  t  ||  "export"   == =  t  ||  "import"   == =  t;
    case 7:
    return "default"   == =  t  ||  "finally"   == =  t  ||  "extends"   == =  t;
    case 8:
    return "function"   == =  t  ||  "continue"   == =  t  ||  "debugger"   == =  t;
    case 10:
    return "instanceof"   == =  t;
    default:
    return !1
}
}, t.prototype.codePointAt = function(t) {

var r = this.source.charCodeAt(t);
if (r  >=  55296  &&  r  <=  56319) {

    var e = this.source.charCodeAt(t + 1);
    e  >=  56320  &&  e  <=  57343  &&  (r = 1024 * (r - 55296) + e - 56320 + 65536)
}
return r
}, t.prototype.scanHexEscape = function(t) {

for (var r = "u"   == =  t ? 4 : 2, e = 0, n = 0; n < r; ++n) {

    if (this.eof()  ||  !i.Character.isHexDigit(this.source.charCodeAt(this.index))) return null;
    e = 16 * e + a(this.source[this.index++])
}
return String.fromCharCode(e)
}, t.prototype.scanUnicodeCodePointEscape = function() {

var t = this.source[this.index],
r = 0;
for ("
}"   == =  t  &&  this.throwUnexpectedToken(); !this.eof()  &&  (t = this.source[this.index++], i.Character.isHexDigit(t.charCodeAt(0)));) r = 16 * r + a(t);
return (r > 1114111  ||  "
}"  ! ==   t)  &&  this.throwUnexpectedToken(), i.Character.fromCodePoint(r)
}, t.prototype.getIdentifier = function() {

for (var t = this.index++; !this.eof();) {

    var r = this.source.charCodeAt(this.index);
    if (92   == =  r) return this.index = t, this.getComplexIdentifier();
    if (r  >=  55296  &&  r < 57343) return this.index = t, this.getComplexIdentifier();
    if (!i.Character.isIdentifierPart(r)) break;
    ++this.index
}
return this.source.slice(t, this.index)
}, t.prototype.getComplexIdentifier = function() {

var t, r = this.codePointAt(this.index),
e = i.Character.fromCodePoint(r);
for (this.index  +=  e.length, 92   == =  r  &&  (117  ! ==   this.source.charCodeAt(this.index)  &&  this.throwUnexpectedToken(), ++this.index, "{
    "   == =  this.source[this.index] ? (++this.index, t = this.scanUnicodeCodePointEscape()) : null  ! ==   (t = this.scanHexEscape("u"))  &&  "\\"  ! ==   t  &&  i.Character.isIdentifierStart(t.charCodeAt(0))  ||  this.throwUnexpectedToken(), e = t); !this.eof()  &&  (r = this.codePointAt(this.index), i.Character.isIdentifierPart(r));) e  +=  t = i.Character.fromCodePoint(r), this.index  +=  t.length, 92   == =  r  &&  (e = e.substr(0, e.length - 1), 117  ! ==   this.source.charCodeAt(this.index)  &&  this.throwUnexpectedToken(), ++this.index, "{
        "   == =  this.source[this.index] ? (++this.index, t = this.scanUnicodeCodePointEscape()) : null  ! ==   (t = this.scanHexEscape("u"))  &&  "\\"  ! ==   t  &&  i.Character.isIdentifierPart(t.charCodeAt(0))  ||  this.throwUnexpectedToken(), e  +=  t);
        return e
    }, t.prototype.octalToDecimal = function(t) {

    var r = "0"  ! ==   t,
    e = s(t);
    return !this.eof()  &&  i.Character.isOctalDigit(this.source.charCodeAt(this.index))  &&  (r = !0, e = 8 * e + s(this.source[this.index++]), "0123".indexOf(t)  >=  0  &&  !this.eof()  &&  i.Character.isOctalDigit(this.source.charCodeAt(this.index))  &&  (e = 8 * e + s(this.source[this.index++]))), {

        code: e,
        octal: r
    }
}, t.prototype.scanIdentifier = function() {

var t, r = this.index,
e = 92   == =  this.source.charCodeAt(r) ? this.getComplexIdentifier() : this.getIdentifier();
if (3  !=  (t = 1   == =  e.length ? 3 : this.isKeyword(e) ? 4 : "null"   == =  e ? 5 : "true"   == =  e  ||  "false"   == =  e ? 1 : 3)  &&  r + e.length  ! ==   this.index) {

    var n = this.index;
    this.index = r, this.tolerateUnexpectedToken(o.Messages.InvalidEscapedReservedWord), this.index = n
}
return {

    type: t,
    value: e,
    lineNumber: this.lineNumber,
    lineStart: this.lineStart,
    start: r,
    end: this.index
}
}, t.prototype.scanPunctuator = function() {

var t = this.index,
r = this.source[this.index];
switch (r) {

    case "(":
    case "{
        ":
        "{
            "   == =  r  &&  this.curlyStack.push("{
                "), ++this.index;
                break;
                case ".":
                ++this.index, "."   == =  this.source[this.index]  &&  "."   == =  this.source[this.index + 1]  &&  (this.index  +=  2, r = "...");
                break;
                case "
            }":
        ++this.index, this.curlyStack.pop();
        break;
        case ")":
        case ";
        ":
        case ", ":
        case "[":
            case "]":
        case ":":
        case "?":
        case "~":
        ++this.index;
        break;
        default:
        ">> >= "   == =  (r = this.source.substr(this.index, 4)) ? this.index  +=  4: "  == = "   == =  (r = r.substr(0, 3))  ||  " ! ==  "   == =  r  ||  ">>>"   == =  r  ||  "< <= "   == =  r  ||  "> >= "   == =  r  ||  "* *= "   == =  r ? this.index  +=  3 : " && "   == =  (r = r.substr(0, 2))  ||  " || "   == =  r  ||  " == "   == =  r  ||  " != "   == =  r  ||  " += "   == =  r  ||  " -= "   == =  r  ||  " *= "   == =  r  ||  " /= "   == =  r  ||  "++"   == =  r  ||  "--"   == =  r  ||  "<<"   == =  r  ||  ">>"   == =  r  ||  "&="   == =  r  ||  "|="   == =  r  ||  "^="   == =  r  ||  "%="   == =  r  ||  " <= "   == =  r  ||  " >= "   == =  r  ||  "=>"   == =  r  ||  "**"   == =  r ? this.index  +=  2 : (r = this.source[this.index], "< >= !+-*%&|^/".indexOf(r)  >=  0  &&  ++this.index)
    }
return this.index   == =  t  &&  this.throwUnexpectedToken(), {

    type: 7,
    value: r,
    lineNumber: this.lineNumber,
    lineStart: this.lineStart,
    start: t,
    end: this.index
}
}, t.prototype.scanHexLiteral = function(t) {

for (var r = ""; !this.eof()  &&  i.Character.isHexDigit(this.source.charCodeAt(this.index));) r  +=  this.source[this.index++];
return 0   == =  r.length  &&  this.throwUnexpectedToken(), i.Character.isIdentifierStart(this.source.charCodeAt(this.index))  &&  this.throwUnexpectedToken(), {

    type: 6,
    value: parseInt("0x" + r, 16),
    lineNumber: this.lineNumber,
    lineStart: this.lineStart,
    start: t,
    end: this.index
}
}, t.prototype.scanBinaryLiteral = function(t) {

for (var r, e = ""; !this.eof()  &&  ("0"   == =  (r = this.source[this.index])  ||  "1"   == =  r);) e  +=  this.source[this.index++];
return 0   == =  e.length  &&  this.throwUnexpectedToken(), this.eof()  ||  (r = this.source.charCodeAt(this.index), (i.Character.isIdentifierStart(r)  ||  i.Character.isDecimalDigit(r))  &&  this.throwUnexpectedToken()), {

    type: 6,
    value: parseInt(e, 2),
    lineNumber: this.lineNumber,
    lineStart: this.lineStart,
    start: t,
    end: this.index
}
}, t.prototype.scanOctalLiteral = function(t, r) {

var e = "",
n = !1;
for (i.Character.isOctalDigit(t.charCodeAt(0)) ? (n = !0, e = "0" + this.source[this.index++]) : ++this.index; !this.eof()  &&  i.Character.isOctalDigit(this.source.charCodeAt(this.index));) e  +=  this.source[this.index++];
return n  ||  0  ! ==   e.length  ||  this.throwUnexpectedToken(), (i.Character.isIdentifierStart(this.source.charCodeAt(this.index))  ||  i.Character.isDecimalDigit(this.source.charCodeAt(this.index)))  &&  this.throwUnexpectedToken(), {

    type: 6,
    value: parseInt(e, 8),
    octal: n,
    lineNumber: this.lineNumber,
    lineStart: this.lineStart,
    start: r,
    end: this.index
}
}, t.prototype.isImplicitOctalLiteral = function() {

for (var t = this.index + 1; t < this.length; ++t) {

    var r = this.source[t];
    if ("8"   == =  r  ||  "9"   == =  r) return !1;
    if (!i.Character.isOctalDigit(r.charCodeAt(0))) return !0
}
return !0
}, t.prototype.scanNumericLiteral = function() {

var t = this.index,
r = this.source[t];
n.assert(i.Character.isDecimalDigit(r.charCodeAt(0))  ||  "."   == =  r, "Numeric literal must start with a decimal digit or a decimal point");
var e = "";
if ("."  ! ==   r) {

    if (e = this.source[this.index++], r = this.source[this.index], "0"   == =  e) {

        if ("x"   == =  r  ||  "X"   == =  r) return ++this.index, this.scanHexLiteral(t);
        if ("b"   == =  r  ||  "B"   == =  r) return ++this.index, this.scanBinaryLiteral(t);
        if ("o"   == =  r  ||  "O"   == =  r) return this.scanOctalLiteral(r, t);
        if (r  &&  i.Character.isOctalDigit(r.charCodeAt(0))  &&  this.isImplicitOctalLiteral()) return this.scanOctalLiteral(r, t)
    }
for (; i.Character.isDecimalDigit(this.source.charCodeAt(this.index));) e  +=  this.source[this.index++];
r = this.source[this.index]
}
if ("."   == =  r) {

    for (e  +=  this.source[this.index++]; i.Character.isDecimalDigit(this.source.charCodeAt(this.index));) e  +=  this.source[this.index++];
    r = this.source[this.index]
}
if ("e"   == =  r  ||  "E"   == =  r)
if (e  +=  this.source[this.index++], "+"  ! ==   (r = this.source[this.index])  &&  "-"  ! ==   r  ||  (e  +=  this.source[this.index++]), i.Character.isDecimalDigit(this.source.charCodeAt(this.index)))
for (; i.Character.isDecimalDigit(this.source.charCodeAt(this.index));) e  +=  this.source[this.index++];
else this.throwUnexpectedToken();
return i.Character.isIdentifierStart(this.source.charCodeAt(this.index))  &&  this.throwUnexpectedToken(), {

    type: 6,
    value: parseFloat(e),
    lineNumber: this.lineNumber,
    lineStart: this.lineStart,
    start: t,
    end: this.index
}
}, t.prototype.scanStringLiteral = function() {

var t = this.index,
r = this.source[t];
n.assert("'"   == =  r  ||  '"'   == =  r, "String literal must starts with a quote"), ++this.index;
for (var e = !1, a = ""; !this.eof();) {

    var s = this.source[this.index++];
    if (s   == =  r) {

        r = "";
        break
    }
if ("\\"   == =  s)
if ((s = this.source[this.index++])  &&  i.Character.isLineTerminator(s.charCodeAt(0))) ++this.lineNumber, "\r"   == =  s  &&  "\n"   == =  this.source[this.index]  &&  ++this.index, this.lineStart = this.index;
else switch (s) {

    case "u":
    if ("{
        "   == =  this.source[this.index]) ++this.index, a  +=  this.scanUnicodeCodePointEscape();
        else {

            var u = this.scanHexEscape(s);
            null   == =  u  &&  this.throwUnexpectedToken(), a  +=  u
        }
    break;
    case "x":
    var l = this.scanHexEscape(s);
    null   == =  l  &&  this.throwUnexpectedToken(o.Messages.InvalidHexEscapeSequence), a  +=  l;
    break;
    case "n":
    a  +=  "\n";
    break;
    case "r":
    a  +=  "\r";
    break;
    case "t":
    a  +=  "\t";
    break;
    case "b":
    a  +=  "\b";
    break;
    case "f":
    a  +=  "\f";
    break;
    case "v":
    a  +=  "\v";
    break;
    case "8":
    case "9":
    a  +=  s, this.tolerateUnexpectedToken();
    break;
    default:
    if (s  &&  i.Character.isOctalDigit(s.charCodeAt(0))) {

        var c = this.octalToDecimal(s);
        e = c.octal  ||  e, a  +=  String.fromCharCode(c.code)
    } else a  +=  s
} else {

if (i.Character.isLineTerminator(s.charCodeAt(0))) break;
a  +=  s
}
}
return ""  ! ==   r  &&  (this.index = t, this.throwUnexpectedToken()), {

    type: 8,
    value: a,
    octal: e,
    lineNumber: this.lineNumber,
    lineStart: this.lineStart,
    start: t,
    end: this.index
}
}, t.prototype.scanTemplate = function() {

var t = "",
r = !1,
e = this.index,
n = "`"   == =  this.source[e],
a = !1,
s = 2;
for (++this.index; !this.eof();) {

    var u = this.source[this.index++];
    if ("`"   == =  u) {

        s = 1, a = !0, r = !0;
        break
    }
if ("$"   == =  u) {

    if ("{
        "   == =  this.source[this.index]) {

            this.curlyStack.push("${
                "), ++this.index, r = !0;
                break
            }
        t  +=  u
    } else if ("\\"   == =  u)
if (u = this.source[this.index++], i.Character.isLineTerminator(u.charCodeAt(0))) ++this.lineNumber, "\r"   == =  u  &&  "\n"   == =  this.source[this.index]  &&  ++this.index, this.lineStart = this.index;
else switch (u) {

    case "n":
    t  +=  "\n";
    break;
    case "r":
    t  +=  "\r";
    break;
    case "t":
    t  +=  "\t";
    break;
    case "u":
    if ("{
        "   == =  this.source[this.index]) ++this.index, t  +=  this.scanUnicodeCodePointEscape();
        else {

            var l = this.index,
            c = this.scanHexEscape(u);
            null  ! ==   c ? t  +=  c : (this.index = l, t  +=  u)
        }
    break;
    case "x":
    var h = this.scanHexEscape(u);
    null   == =  h  &&  this.throwUnexpectedToken(o.Messages.InvalidHexEscapeSequence), t  +=  h;
    break;
    case "b":
    t  +=  "\b";
    break;
    case "f":
    t  +=  "\f";
    break;
    case "v":
    t  +=  "\v";
    break;
    default:
    "0"   == =  u ? (i.Character.isDecimalDigit(this.source.charCodeAt(this.index))  &&  this.throwUnexpectedToken(o.Messages.TemplateOctalLiteral), t  +=  "\0") : i.Character.isOctalDigit(u.charCodeAt(0)) ? this.throwUnexpectedToken(o.Messages.TemplateOctalLiteral) : t  +=  u
} else i.Character.isLineTerminator(u.charCodeAt(0)) ? (++this.lineNumber, "\r"   == =  u  &&  "\n"   == =  this.source[this.index]  &&  ++this.index, this.lineStart = this.index, t  +=  "\n") : t  +=  u
}
return r  ||  this.throwUnexpectedToken(), n  ||  this.curlyStack.pop(), {

    type: 10,
    value: this.source.slice(e + 1, this.index - s),
    cooked: t,
    head: n,
    tail: a,
    lineNumber: this.lineNumber,
    lineStart: this.lineStart,
    start: e,
    end: this.index
}
}, t.prototype.testRegExp = function(t, r) {

var e = t,
n = this;
r.indexOf("u")  >=  0  &&  (e = e.replace(/\\u\{
    ([0-9a-fA-F]+)\
}|\\u([a-fA-F0-9]{
4
})/g, (function(t, r, e) {

var i = parseInt(r  ||  e, 16);
return i > 1114111  &&  n.throwUnexpectedToken(o.Messages.InvalidRegExp), i  <=  65535 ? String.fromCharCode(i) : "￿"
})).replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, "￿"));
try {

    RegExp(e)
} catch (t) {

this.throwUnexpectedToken(o.Messages.InvalidRegExp)
}
try {

    return new RegExp(t, r)
} catch (t) {

return null
}
}, t.prototype.scanRegExpBody = function() {

var t = this.source[this.index];
n.assert("/"   == =  t, "Regular expression literal must start with a slash");
for (var r = this.source[this.index++], e = !1, a = !1; !this.eof();)
if (r  +=  t = this.source[this.index++], "\\"   == =  t) t = this.source[this.index++], i.Character.isLineTerminator(t.charCodeAt(0))  &&  this.throwUnexpectedToken(o.Messages.UnterminatedRegExp), r  +=  t;
else if (i.Character.isLineTerminator(t.charCodeAt(0))) this.throwUnexpectedToken(o.Messages.UnterminatedRegExp);
else if (e) "]"   == =  t  &&  (e = !1);
else {

    if ("/"   == =  t) {

        a = !0;
        break
    }
"["   == =  t  &&  (e = !0)
}
return a  ||  this.throwUnexpectedToken(o.Messages.UnterminatedRegExp), r.substr(1, r.length - 2)
}, t.prototype.scanRegExpFlags = function() {

for (var t = ""; !this.eof();) {

    var r = this.source[this.index];
    if (!i.Character.isIdentifierPart(r.charCodeAt(0))) break;
    if (++this.index, "\\"  ! ==   r  ||  this.eof()) t  +=  r;
    else if ("u"   == =  (r = this.source[this.index])) {

        ++this.index;
        var e = this.index,
        n = this.scanHexEscape("u");
        if (null  ! ==   n)
        for (t  +=  n; e < this.index; ++e) this.source[e];
        else this.index = e, t  +=  "u";
        this.tolerateUnexpectedToken()
    } else this.tolerateUnexpectedToken()
}
return t
}, t.prototype.scanRegExp = function() {

var t = this.index,
r = this.scanRegExpBody(),
e = this.scanRegExpFlags();
return {

    type: 9,
    value: "",
    pattern: r,
    flags: e,
    regex: this.testRegExp(r, e),
    lineNumber: this.lineNumber,
    lineStart: this.lineStart,
    start: t,
    end: this.index
}
}, t.prototype.lex = function() {

if (this.eof()) return {

    type: 2,
    value: "",
    lineNumber: this.lineNumber,
    lineStart: this.lineStart,
    start: this.index,
    end: this.index
};
var t = this.source.charCodeAt(this.index);
return i.Character.isIdentifierStart(t) ? this.scanIdentifier() : 40   == =  t  ||  41   == =  t  ||  59   == =  t ? this.scanPunctuator() : 39   == =  t  ||  34   == =  t ? this.scanStringLiteral() : 46   == =  t ? i.Character.isDecimalDigit(this.source.charCodeAt(this.index + 1)) ? this.scanNumericLiteral() : this.scanPunctuator() : i.Character.isDecimalDigit(t) ? this.scanNumericLiteral() : 96   == =  t  ||  125   == =  t  &&  "${
    "   == =  this.curlyStack[this.curlyStack.length - 1] ? this.scanTemplate() : t  >=  55296  &&  t < 57343  &&  i.Character.isIdentifierStart(this.codePointAt(this.index)) ? this.scanIdentifier() : this.scanPunctuator()
}, t
}();
r.Scanner = u
}, function(t, r) {

"use strict";
Object.defineProperty(r, "__esModule", {

    value: !0
}), r.TokenName = {
}, r.TokenName[1] = "Boolean", r.TokenName[2] = "<end>", r.TokenName[3] = "Identifier", r.TokenName[4] = "Keyword", r.TokenName[5] = "Null", r.TokenName[6] = "Numeric", r.TokenName[7] = "Punctuator", r.TokenName[8] = "String", r.TokenName[9] = "RegularExpression", r.TokenName[10] = "Template"
}, function(t, r) {

"use strict";
Object.defineProperty(r, "__esModule", {

    value: !0
}), r.XHTMLEntities = {

quot: '"',
amp: "&",
apos: "'",
gt: ">",
nbsp: " ",
iexcl: "¡",
cent: "¢",
pound: "£",
curren: "¤",
yen: "¥",
brvbar: "¦",
sect: "§",
uml: "¨",
copy: "©",
ordf: "ª",
laquo: "«",
not: "¬",
shy: "­",
reg: "®",
macr: "¯",
deg: "°",
plusmn: "±",
sup2: "²",
sup3: "³",
acute: "´",
micro: "µ",
para: "¶",
middot: "·",
cedil: "¸",
sup1: "¹",
ordm: "º",
raquo: "»",
frac14: "¼",
frac12: "½",
frac34: "¾",
iquest: "¿",
Agrave: "À",
Aacute: "Á",
Acirc: "Â",
Atilde: "Ã",
Auml: "Ä",
Aring: "Å",
AElig: "Æ",
Ccedil: "Ç",
Egrave: "È",
Eacute: "É",
Ecirc: "Ê",
Euml: "Ë",
Igrave: "Ì",
Iacute: "Í",
Icirc: "Î",
Iuml: "Ï",
ETH: "Ð",
Ntilde: "Ñ",
Ograve: "Ò",
Oacute: "Ó",
Ocirc: "Ô",
Otilde: "Õ",
Ouml: "Ö",
times: "×",
Oslash: "Ø",
Ugrave: "Ù",
Uacute: "Ú",
Ucirc: "Û",
Uuml: "Ü",
Yacute: "Ý",
THORN: "Þ",
szlig: "ß",
agrave: "à",
aacute: "á",
acirc: "â",
atilde: "ã",
auml: "ä",
aring: "å",
aelig: "æ",
ccedil: "ç",
egrave: "è",
eacute: "é",
ecirc: "ê",
euml: "ë",
igrave: "ì",
iacute: "í",
icirc: "î",
iuml: "ï",
eth: "ð",
ntilde: "ñ",
ograve: "ò",
oacute: "ó",
ocirc: "ô",
otilde: "õ",
ouml: "ö",
divide: "÷",
oslash: "ø",
ugrave: "ù",
uacute: "ú",
ucirc: "û",
uuml: "ü",
yacute: "ý",
thorn: "þ",
yuml: "ÿ",
OElig: "Œ",
oelig: "œ",
Scaron: "Š",
scaron: "š",
Yuml: "Ÿ",
fnof: "ƒ",
circ: "ˆ",
tilde: "˜",
Alpha: "Α",
Beta: "Β",
Gamma: "Γ",
Delta: "Δ",
Epsilon: "Ε",
Zeta: "Ζ",
Eta: "Η",
Theta: "Θ",
Iota: "Ι",
Kappa: "Κ",
Lambda: "Λ",
Mu: "Μ",
Nu: "Ν",
Xi: "Ξ",
Omicron: "Ο",
Pi: "Π",
Rho: "Ρ",
Sigma: "Σ",
Tau: "Τ",
Upsilon: "Υ",
Phi: "Φ",
Chi: "Χ",
Psi: "Ψ",
Omega: "Ω",
alpha: "α",
beta: "β",
gamma: "γ",
delta: "δ",
epsilon: "ε",
zeta: "ζ",
eta: "η",
theta: "θ",
iota: "ι",
kappa: "κ",
lambda: "λ",
mu: "μ",
nu: "ν",
xi: "ξ",
omicron: "ο",
pi: "π",
rho: "ρ",
sigmaf: "ς",
sigma: "σ",
tau: "τ",
upsilon: "υ",
phi: "φ",
chi: "χ",
psi: "ψ",
omega: "ω",
thetasym: "ϑ",
upsih: "ϒ",
piv: "ϖ",
ensp: " ",
emsp: " ",
thinsp: " ",
zwnj: "‌",
zwj: "‍",
lrm: "‎",
rlm: "‏",
ndash: "–",
mdash: "—",
lsquo: "‘",
rsquo: "’",
sbquo: "‚",
ldquo: "“",
rdquo: "”",
bdquo: "„",
dagger: "†",
Dagger: "‡",
bull: "•",
hellip: "…",
permil: "‰",
prime: "′",
Prime: "″",
lsaquo: "‹",
rsaquo: "›",
oline: "‾",
frasl: "⁄",
euro: "€",
image: "ℑ",
weierp: "℘",
real: "ℜ",
trade: "™",
alefsym: "ℵ",
larr: "←",
uarr: "↑",
rarr: "→",
darr: "↓",
harr: "↔",
crarr: "↵",
lArr: "⇐",
uArr: "⇑",
rArr: "⇒",
dArr: "⇓",
hArr: "⇔",
forall: "∀",
part: "∂",
exist: "∃",
empty: "∅",
nabla: "∇",
isin: "∈",
notin: "∉",
ni: "∋",
prod: "∏",
sum: "∑",
minus: "−",
lowast: "∗",
radic: "√",
prop: "∝",
infin: "∞",
ang: "∠",
and: "∧",
or: "∨",
cap: "∩",
cup: "∪",
int: "∫",
there4: "∴",
sim: "∼",
cong: "≅",
asymp: "≈",
ne: "≠",
equiv: "≡",
le: "≤",
ge: "≥",
sub: "⊂",
sup: "⊃",
nsub: "⊄",
sube: "⊆",
supe: "⊇",
oplus: "⊕",
otimes: "⊗",
perp: "⊥",
sdot: "⋅",
lceil: "⌈",
rceil: "⌉",
lfloor: "⌊",
rfloor: "⌋",
loz: "◊",
spades: "♠",
clubs: "♣",
hearts: "♥",
diams: "♦",
lang: "⟨",
rang: "⟩"
}
}, function(t, r, e) {

"use strict";
Object.defineProperty(r, "__esModule", {

    value: !0
});
var n = e(10),
i = e(12),
o = e(13),
a = function() {

    function t() {

        this.values = [], this.curly = this.paren = -1
    }
return t.prototype.beforeFunctionExpression = function(t) {

    return ["(", "{
            ", "[", "in", "typeof", "instanceof", "new", "return", "case", "delete", "throw", "void", "=", " += ", " -= ", " *= ", "* *= ", " /= ", "%=", "< <= ", "> >= ", ">> >= ", "&=", "|=", "^=", ", ", "+", "-", "*", "**", "/", "%", "++", "--", "<<", ">>", ">>>", "&", "|", "^", "!", "~", " && ", " || ", "?", ":", "  == = ", " == ", " >= ", " <= ", "<", ">", " != ", " ! ==  "].indexOf(t)  >=  0
        }, t.prototype.isRegexStart = function() {

        var t = this.values[this.values.length - 1],
        r = null  ! ==   t;
        switch (t) {

            case "this":
            case "]":
        r = !1;
        break;
        case ")":
        var e = this.values[this.paren - 1];
        r = "if"   == =  e  ||  "while"   == =  e  ||  "for"   == =  e  ||  "with"   == =  e;
        break;
        case "
    }":
if (r = !1, "function"   == =  this.values[this.curly - 3]) r = !!(n = this.values[this.curly - 4])  &&  !this.beforeFunctionExpression(n);
else if ("function"   == =  this.values[this.curly - 4]) {

    var n;
    r = !(n = this.values[this.curly - 5])  ||  !this.beforeFunctionExpression(n)
}
}
return r
}, t.prototype.push = function(t) {

7   == =  t.type  ||  4   == =  t.type ? ("{
    "   == =  t.value ? this.curly = this.values.length : "("   == =  t.value  &&  (this.paren = this.values.length), this.values.push(t.value)) : this.values.push(null)
}, t
}(),
s = function() {

    function t(t, r) {

        this.errorHandler = new n.ErrorHandler, this.errorHandler.tolerant = !!r  &&  "boolean"  ==  typeof r.tolerant  &&  r.tolerant, this.scanner = new i.Scanner(t, this.errorHandler), this.scanner.trackComment = !!r  &&  "boolean"  ==  typeof r.comment  &&  r.comment, this.trackRange = !!r  &&  "boolean"  ==  typeof r.range  &&  r.range, this.trackLoc = !!r  &&  "boolean"  ==  typeof r.loc  &&  r.loc, this.buffer = [], this.reader = new a
    }
return t.prototype.errors = function() {

    return this.errorHandler.errors
}, t.prototype.getNextToken = function() {

if (0   == =  this.buffer.length) {

    var t = this.scanner.scanComments();
    if (this.scanner.trackComment)
    for (var r = 0; r < t.length; ++r) {

        var e = t[r],
        n = this.scanner.source.slice(e.slice[0], e.slice[1]),
        i = {

            type: e.multiLine ? "BlockComment" : "LineComment",
            value: n
        };
    this.trackRange  &&  (i.range = e.range), this.trackLoc  &&  (i.loc = e.loc), this.buffer.push(i)
}
if (!this.scanner.eof()) {

    var a = void 0;
    this.trackLoc  &&  (a = {

        start: {

            line: this.scanner.lineNumber,
            column: this.scanner.index - this.scanner.lineStart
        },
    end: {
    }
});
var s = "/"   == =  this.scanner.source[this.scanner.index]  &&  this.reader.isRegexStart() ? this.scanner.scanRegExp() : this.scanner.lex();
this.reader.push(s);
var u = {

    type: o.TokenName[s.type],
    value: this.scanner.source.slice(s.start, s.end)
};
if (this.trackRange  &&  (u.range = [s.start, s.end]), this.trackLoc  &&  (a.end = {

    line: this.scanner.lineNumber,
    column: this.scanner.index - this.scanner.lineStart
}, u.loc = a), 9   == =  s.type) {

var l = s.pattern,
c = s.flags;
u.regex = {

    pattern: l,
    flags: c
}
}
this.buffer.push(u)
}
}
return this.buffer.shift()
}, t
}();
r.Tokenizer = s
}])
}, "object"   == =  s(r)  &&  "object"   == =  s(t) ? t.exports = a() : (i = [], void 0   == =  (o = "function"  ==  typeof(n = a) ? n.apply(r, i) : n)  ||  (t.exports = o))
}

/**
 * Module: module_3251
 * Original ID: 3251
 */

function(t, r, e) {

    var n;
    t = e.nmd(t);
    var i = e(426);
    /*!
    * jQuery JavaScript Library v3.2.1
    * https://jquery.com/
    *
    * Includes Sizzle.js
    * https://sizzlejs.com/
    *
    * Copyright JS Foundation and other contributors
    * Released under the MIT license
    * https://jquery.org/license
    *
    * Date: 2017-03-20T18:59Z
    */
    ! function(r, e) {

        "use strict";
        "object"   == =  i(t)  &&  "object"   == =  i(t.exports) ? t.exports = r.document ? e(r, !0) : function(t) {

            if (!t.document) throw new Error("jQuery requires a window with a document");
            return e(t)
        } : e(r)
}("undefined"  !=  typeof window ? window : this, (function(e, o) {

"use strict";
var a = [],
s = e.document,
u = Object.getPrototypeOf,
l = a.slice,
c = a.concat,
h = a.push,
d = a.indexOf,
v = {
},
p = v.toString,
f = v.hasOwnProperty,
m = f.toString,
g = m.call(Object),
x = {
};

function y(t, r) {

    var e = (r = r  ||  s).createElement("script");
    e.text = t, r.head.appendChild(e).parentNode.removeChild(e)
}
var w = "3.2.1",
b = function t(r, e) {

    return new t.fn.init(r, e)
},
_ = /^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,
E = /^-ms-/,
T = /-([a-z])/g,
S = function(t, r) {

    return r.toUpperCase()
};

function A(t) {

    var r = !!t  &&  "length" in t  &&  t.length,
    e = b.type(t);
    return "function"  ! ==   e  &&  !b.isWindow(t)  &&  ("array"   == =  e  ||  0   == =  r  ||  "number"  ==  typeof r  &&  r > 0  &&  r - 1 in t)
}
b.fn = b.prototype = {

    jquery: w,
    constructor: b,
    length: 0,
    toArray: function() {

        return l.call(this)
    },
get: function(t) {

    return null  ==  t ? l.call(this) : t < 0 ? this[t + this.length] : this[t]
},
pushStack: function(t) {

    var r = b.merge(this.constructor(), t);
    return r.prevObject = this, r
},
each: function(t) {

    return b.each(this, t)
},
map: function(t) {

    return this.pushStack(b.map(this, (function(r, e) {

        return t.call(r, e, r)
    })))
},
slice: function() {

    return this.pushStack(l.apply(this, arguments))
},
first: function() {

    return this.eq(0)
},
last: function() {

    return this.eq(-1)
},
eq: function(t) {

    var r = this.length,
    e = +t + (t < 0 ? r : 0);
    return this.pushStack(e  >=  0  &&  e < r ? [this[e]] : [])
},
end: function() {

    return this.prevObject  ||  this.constructor()
},
push: h,
sort: a.sort,
splice: a.splice
}, b.extend = b.fn.extend = function() {

var t, r, e, n, o, a, s = arguments[0]  ||  {
},
u = 1,
l = arguments.length,
c = !1;
for ("boolean"  ==  typeof s  &&  (c = s, s = arguments[u]  ||  {
}, u++), "object"   == =  i(s)  ||  b.isFunction(s)  ||  (s = {
}), u   == =  l  &&  (s = this, u--); u < l; u++)
if (null  !=  (t = arguments[u]))
for (r in t) e = s[r], s  ! ==   (n = t[r])  &&  (c  &&  n  &&  (b.isPlainObject(n)  ||  (o = Array.isArray(n))) ? (o ? (o = !1, a = e  &&  Array.isArray(e) ? e : []) : a = e  &&  b.isPlainObject(e) ? e : {
}, s[r] = b.extend(c, a, n)) : void 0  ! ==   n  &&  (s[r] = n));
return s
}, b.extend({

expando: "jQuery" + (w + Math.random()).replace(/\D/g, ""),
isReady: !0,
error: function(t) {

    throw new Error(t)
},
noop: function() {
},
isFunction: function(t) {

    return "function"   == =  b.type(t)
},
isWindow: function(t) {

    return null  !=  t  &&  t   == =  t.window
},
isNumeric: function(t) {

    var r = b.type(t);
    return ("number"   == =  r  ||  "string"   == =  r)  &&  !isNaN(t - parseFloat(t))
},
isPlainObject: function(t) {

    var r, e;
    return !(!t  ||  "[object Object]"  ! ==   p.call(t)  ||  (r = u(t))  &&  ("function"  !=  typeof(e = f.call(r, "constructor")  &&  r.constructor)  ||  m.call(e)  ! ==   g))
},
isEmptyObject: function(t) {

    var r;
    for (r in t) return !1;
    return !0
},
type: function(t) {

    return null  ==  t ? t + "" : "object"   == =  i(t)  ||  "function"  ==  typeof t ? v[p.call(t)]  ||  "object" : i(t)
},
globalEval: function(t) {

    y(t)
},
camelCase: function(t) {

    return t.replace(E, "ms-").replace(T, S)
},
each: function(t, r) {

    var e, n = 0;
    if (A(t))
    for (e = t.length; n < e  &&  !1  ! ==   r.call(t[n], n, t[n]); n++);
    else
    for (n in t)
    if (!1   == =  r.call(t[n], n, t[n])) break;
    return t
},
trim: function(t) {

    return null  ==  t ? "" : (t + "").replace(_, "")
},
makeArray: function(t, r) {

    var e = r  ||  [];
    return null  !=  t  &&  (A(Object(t)) ? b.merge(e, "string"  ==  typeof t ? [t] : t) : h.call(e, t)), e
},
inArray: function(t, r, e) {

    return null  ==  r ? -1 : d.call(r, t, e)
},
merge: function(t, r) {

    for (var e = +r.length, n = 0, i = t.length; n < e; n++) t[i++] = r[n];
    return t.length = i, t
},
grep: function(t, r, e) {

    for (var n = [], i = 0, o = t.length, a = !e; i < o; i++) !r(t[i], i)  ! ==   a  &&  n.push(t[i]);
    return n
},
map: function(t, r, e) {

    var n, i, o = 0,
    a = [];
    if (A(t))
    for (n = t.length; o < n; o++) null  !=  (i = r(t[o], o, e))  &&  a.push(i);
    else
    for (o in t) null  !=  (i = r(t[o], o, e))  &&  a.push(i);
    return c.apply([], a)
},
guid: 1,
proxy: function(t, r) {

    var e, n, i;
    if ("string"  ==  typeof r  &&  (e = t[r], r = t, t = e), b.isFunction(t)) return n = l.call(arguments, 2), i = function() {

        return t.apply(r  ||  this, n.concat(l.call(arguments)))
    }, i.guid = t.guid = t.guid  ||  b.guid++, i
},
now: Date.now,
support: x
}), "function"  ==  typeof Symbol  &&  (b.fn[Symbol.iterator] = a[Symbol.iterator]), b.each("Boolean Number String Function Array Date RegExp Object Error Symbol".split(" "), (function(t, r) {

v["[object " + r + "]"] = r.toLowerCase()
}));
var C =
/*!
* Sizzle CSS Selector Engine v2.3.3
* https://sizzlejs.com/
*
* Copyright jQuery Foundation and other contributors
* Released under the MIT license
* http://jquery.org/license
*
* Date: 2016-08-08
*/
function(t) {

    var r, e, n, i, o, a, s, u, l, c, h, d, v, p, f, m, g, x, y, w = "sizzle" + 1 * new Date,
    b = t.document,
    _ = 0,
    E = 0,
    T = at(),
    S = at(),
    A = at(),
    C = function(t, r) {

        return t   == =  r  &&  (h = !0), 0
    },
M = {
}.hasOwnProperty,
D = [],
k = D.pop,
P = D.push,
I = D.push,
R = D.slice,
O = function(t, r) {

    for (var e = 0, n = t.length; e < n; e++)
    if (t[e]   == =  r) return e;
    return -1
},
L = "checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped",
F = "[\\x20\\t\\r\\n\\f]",
N = "(?:\\\\.|[\\w-]|[^\0-\\xa0])+",
B = "\\[" + F + "*(" + N + ")(?:" + F + "*([*^$|!~]?=)" + F + "*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|(" + N + "))|)" + F + "*\\]",
U = ":(" + N + ")(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|" + B + ")*)|.*)\\)|)",
z = new RegExp(F + "+", "g"),
j = new RegExp("^" + F + "+|((?:^|[^\\\\])(?:\\\\.)*)" + F + "+$", "g"),
H = new RegExp("^" + F + "*, " + F + "*"),
G = new RegExp("^" + F + "*([>+~]|" + F + ")" + F + "*"),
V = new RegExp("=" + F + "*([^\\]'\"]*?)" + F + "*\\]", "g"),
W = new RegExp(U),
X = new RegExp("^" + N + "$"),
Y = {

    ID: new RegExp("^#(" + N + ")"),
    CLASS: new RegExp("^\\.(" + N + ")"),
    TAG: new RegExp("^(" + N + "|[*])"),
    ATTR: new RegExp("^" + B),
    PSEUDO: new RegExp("^" + U),
    CHILD: new RegExp("^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\(" + F + "*(even|odd|(([+-]|)(\\d*)n|)" + F + "*(?:([+-]|)" + F + "*(\\d+)|))" + F + "*\\)|)", "i"),
    bool: new RegExp("^(?:" + L + ")$", "i"),
    needsContext: new RegExp("^" + F + "*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\(" + F + "*((?:-\\d)?\\d*)" + F + "*\\)|)(?=[^-]|$)", "i")
},
q = /^(?:input|select|textarea|button)$/i,
J = /^h\d$/i,
$ = /^[^{
    ]+\{
    \s*\[native \w/,
        K = /^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,
        Z = /[+~]/,
        Q = new RegExp("\\\\([\\da-f]{
            1, 6
        }" + F + "?|(" + F + ")|.)", "ig"),
    tt = function(t, r, e) {

        var n = "0x" + r - 65536;
        return n  !=  n  ||  e ? r : n < 0 ? String.fromCharCode(n + 65536) : String.fromCharCode(n >> 10 | 55296, 1023 & n | 56320)
    },
rt = /([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,
et = function(t, r) {

    return r ? "\0"   == =  t ? "�" : t.slice(0, -1) + "\\" + t.charCodeAt(t.length - 1).toString(16) + " " : "\\" + t
},
nt = function() {

    d()
},
it = xt((function(t) {

    return !0   == =  t.disabled  &&  ("form" in t  ||  "label" in t)
}), {

dir: "parentNode",
next: "legend"
});
try {

    I.apply(D = R.call(b.childNodes), b.childNodes), D[b.childNodes.length].nodeType
} catch (t) {

I = {

    apply: D.length ? function(t, r) {

        P.apply(t, R.call(r))
    } : function(t, r) {

    for (var e = t.length, n = 0; t[e++] = r[n++];);
    t.length = e - 1
}
}
}

function ot(t, r, n, i) {

    var o, s, l, c, h, p, g, x = r  &&  r.ownerDocument,
    _ = r ? r.nodeType : 9;
    if (n = n  ||  [], "string"  !=  typeof t  ||  !t  ||  1  ! ==   _  &&  9  ! ==   _  &&  11  ! ==   _) return n;
    if (!i  &&  ((r ? r.ownerDocument  ||  r : b)  ! ==   v  &&  d(r), r = r  ||  v, f)) {

        if (11  ! ==   _  &&  (h = K.exec(t)))
        if (o = h[1]) {

            if (9   == =  _) {

                if (!(l = r.getElementById(o))) return n;
                if (l.id   == =  o) return n.push(l), n
            } else if (x  &&  (l = x.getElementById(o))  &&  y(r, l)  &&  l.id   == =  o) return n.push(l), n
    } else {

    if (h[2]) return I.apply(n, r.getElementsByTagName(t)), n;
    if ((o = h[3])  &&  e.getElementsByClassName  &&  r.getElementsByClassName) return I.apply(n, r.getElementsByClassName(o)), n
}
if (e.qsa  &&  !A[t + " "]  &&  (!m  ||  !m.test(t))) {

    if (1  ! ==   _) x = r, g = t;
    else if ("object"  ! ==   r.nodeName.toLowerCase()) {

        for ((c = r.getAttribute("id")) ? c = c.replace(rt, et) : r.setAttribute("id", c = w), s = (p = a(t)).length; s--;) p[s] = "#" + c + " " + gt(p[s]);
        g = p.join(", "), x = Z.test(t)  &&  ft(r.parentNode)  ||  r
    }
if (g) try {

    return I.apply(n, x.querySelectorAll(g)), n
} catch (t) {
} finally {

c   == =  w  &&  r.removeAttribute("id")
}
}
}
return u(t.replace(j, "$1"), r, n, i)
}

function at() {

    var t = [];
    return function r(e, i) {

        return t.push(e + " ") > n.cacheLength  &&  delete r[t.shift()], r[e + " "] = i
    }
}

function st(t) {

    return t[w] = !0, t
}

function ut(t) {

    var r = v.createElement("fieldset");
    try {

        return !!t(r)
    } catch (t) {

    return !1
} finally {

r.parentNode  &&  r.parentNode.removeChild(r), r = null
}
}

function lt(t, r) {

    for (var e = t.split("|"), i = e.length; i--;) n.attrHandle[e[i]] = r
}

function ct(t, r) {

    var e = r  &&  t,
    n = e  &&  1   == =  t.nodeType  &&  1   == =  r.nodeType  &&  t.sourceIndex - r.sourceIndex;
    if (n) return n;
    if (e)
    for (; e = e.nextSibling;)
    if (e   == =  r) return -1;
    return t ? 1 : -1
}

function ht(t) {

    return function(r) {

        return "input"   == =  r.nodeName.toLowerCase()  &&  r.type   == =  t
    }
}

function dt(t) {

    return function(r) {

        var e = r.nodeName.toLowerCase();
        return ("input"   == =  e  ||  "button"   == =  e)  &&  r.type   == =  t
    }
}

function vt(t) {

    return function(r) {

        return "form" in r ? r.parentNode  &&  !1   == =  r.disabled ? "label" in r ? "label" in r.parentNode ? r.parentNode.disabled   == =  t : r.disabled   == =  t : r.isDisabled   == =  t  ||  r.isDisabled  ! ==   !t  &&  it(r)   == =  t : r.disabled   == =  t : "label" in r  &&  r.disabled   == =  t
    }
}

function pt(t) {

    return st((function(r) {

        return r = +r, st((function(e, n) {

            for (var i, o = t([], e.length, r), a = o.length; a--;) e[i = o[a]]  &&  (e[i] = !(n[i] = e[i]))
        }))
}))
}

function ft(t) {

    return t  &&  void 0  ! ==   t.getElementsByTagName  &&  t
}
for (r in e = ot.support = {
}, o = ot.isXML = function(t) {

var r = t  &&  (t.ownerDocument  ||  t).documentElement;
return !!r  &&  "HTML"  ! ==   r.nodeName
}, d = ot.setDocument = function(t) {

var r, i, a = t ? t.ownerDocument  ||  t : b;
return a  ! ==   v  &&  9   == =  a.nodeType  &&  a.documentElement ? (p = (v = a).documentElement, f = !o(v), b  ! ==   v  &&  (i = v.defaultView)  &&  i.top  ! ==   i  &&  (i.addEventListener ? i.addEventListener("unload", nt, !1) : i.attachEvent  &&  i.attachEvent("onunload", nt)), e.attributes = ut((function(t) {

    return t.className = "i", !t.getAttribute("className")
})), e.getElementsByTagName = ut((function(t) {

return t.appendChild(v.createComment("")), !t.getElementsByTagName("*").length
})), e.getElementsByClassName = $.test(v.getElementsByClassName), e.getById = ut((function(t) {

return p.appendChild(t).id = w, !v.getElementsByName  ||  !v.getElementsByName(w).length
})), e.getById ? (n.filter.ID = function(t) {

var r = t.replace(Q, tt);
return function(t) {

    return t.getAttribute("id")   == =  r
}
}, n.find.ID = function(t, r) {

if (void 0  ! ==   r.getElementById  &&  f) {

    var e = r.getElementById(t);
    return e ? [e] : []
}
}) : (n.filter.ID = function(t) {

var r = t.replace(Q, tt);
return function(t) {

    var e = void 0  ! ==   t.getAttributeNode  &&  t.getAttributeNode("id");
    return e  &&  e.value   == =  r
}
}, n.find.ID = function(t, r) {

if (void 0  ! ==   r.getElementById  &&  f) {

    var e, n, i, o = r.getElementById(t);
    if (o) {

        if ((e = o.getAttributeNode("id"))  &&  e.value   == =  t) return [o];
        for (i = r.getElementsByName(t), n = 0; o = i[n++];)
        if ((e = o.getAttributeNode("id"))  &&  e.value   == =  t) return [o]
    }
return []
}
}), n.find.TAG = e.getElementsByTagName ? function(t, r) {

return void 0  ! ==   r.getElementsByTagName ? r.getElementsByTagName(t) : e.qsa ? r.querySelectorAll(t) : void 0
} : function(t, r) {

var e, n = [],
i = 0,
o = r.getElementsByTagName(t);
if ("*"   == =  t) {

    for (; e = o[i++];) 1   == =  e.nodeType  &&  n.push(e);
    return n
}
return o
}, n.find.CLASS = e.getElementsByClassName  &&  function(t, r) {

if (void 0  ! ==   r.getElementsByClassName  &&  f) return r.getElementsByClassName(t)
}, g = [], m = [], (e.qsa = $.test(v.querySelectorAll))  &&  (ut((function(t) {

p.appendChild(t).innerHTML = "<a id='" + w + "'></a><select id='" + w + "-\r\\' msallowcapture=''><option selected=''></option></select>", t.querySelectorAll("[msallowcapture^='']").length  &&  m.push("[*^$]=" + F + "*(?:''|\"\")"), t.querySelectorAll("[selected]").length  ||  m.push("\\[" + F + "*(?:value|" + L + ")"), t.querySelectorAll("[id~=" + w + "-]").length  ||  m.push("~="), t.querySelectorAll(":checked").length  ||  m.push(":checked"), t.querySelectorAll("a#" + w + "+*").length  ||  m.push(".#.+[+~]")
})), ut((function(t) {

t.innerHTML = "<a href='' disabled='disabled'></a><select disabled='disabled'><option/></select>";
var r = v.createElement("input");
r.setAttribute("type", "hidden"), t.appendChild(r).setAttribute("name", "D"), t.querySelectorAll("[name=d]").length  &&  m.push("name" + F + "*[*^$|!~]?="), 2  ! ==   t.querySelectorAll(":enabled").length  &&  m.push(":enabled", ":disabled"), p.appendChild(t).disabled = !0, 2  ! ==   t.querySelectorAll(":disabled").length  &&  m.push(":enabled", ":disabled"), t.querySelectorAll("*, :x"), m.push(", .*:")
}))), (e.matchesSelector = $.test(x = p.matches  ||  p.webkitMatchesSelector  ||  p.mozMatchesSelector  ||  p.oMatchesSelector  ||  p.msMatchesSelector))  &&  ut((function(t) {

e.disconnectedMatch = x.call(t, "*"), x.call(t, "[s != '']:x"), g.push(" != ", U)
})), m = m.length  &&  new RegExp(m.join("|")), g = g.length  &&  new RegExp(g.join("|")), r = $.test(p.compareDocumentPosition), y = r  ||  $.test(p.contains) ? function(t, r) {

var e = 9   == =  t.nodeType ? t.documentElement : t,
n = r  &&  r.parentNode;
return t   == =  n  ||  !(!n  ||  1  ! ==   n.nodeType  ||  !(e.contains ? e.contains(n) : t.compareDocumentPosition  &&  16 & t.compareDocumentPosition(n)))
} : function(t, r) {

if (r)
for (; r = r.parentNode;)
if (r   == =  t) return !0;
return !1
}, C = r ? function(t, r) {

if (t   == =  r) return h = !0, 0;
var n = !t.compareDocumentPosition - !r.compareDocumentPosition;
return n  ||  (1 & (n = (t.ownerDocument  ||  t)   == =  (r.ownerDocument  ||  r) ? t.compareDocumentPosition(r) : 1)  ||  !e.sortDetached  &&  r.compareDocumentPosition(t)   == =  n ? t   == =  v  ||  t.ownerDocument   == =  b  &&  y(b, t) ? -1 : r   == =  v  ||  r.ownerDocument   == =  b  &&  y(b, r) ? 1 : c ? O(c, t) - O(c, r) : 0 : 4 & n ? -1 : 1)
} : function(t, r) {

if (t   == =  r) return h = !0, 0;
var e, n = 0,
i = t.parentNode,
o = r.parentNode,
a = [t],
s = [r];
if (!i  ||  !o) return t   == =  v ? -1 : r   == =  v ? 1 : i ? -1 : o ? 1 : c ? O(c, t) - O(c, r) : 0;
if (i   == =  o) return ct(t, r);
for (e = t; e = e.parentNode;) a.unshift(e);
for (e = r; e = e.parentNode;) s.unshift(e);
for (; a[n]   == =  s[n];) n++;
return n ? ct(a[n], s[n]) : a[n]   == =  b ? -1 : s[n]   == =  b ? 1 : 0
}, v) : v
}, ot.matches = function(t, r) {

return ot(t, null, null, r)
}, ot.matchesSelector = function(t, r) {

if ((t.ownerDocument  ||  t)  ! ==   v  &&  d(t), r = r.replace(V, "='$1']"), e.matchesSelector  &&  f  &&  !A[r + " "]  &&  (!g  ||  !g.test(r))  &&  (!m  ||  !m.test(r))) try {

var n = x.call(t, r);
if (n  ||  e.disconnectedMatch  ||  t.document  &&  11  ! ==   t.document.nodeType) return n
} catch (t) {
}
return ot(r, v, null, [t]).length > 0
}, ot.contains = function(t, r) {

return (t.ownerDocument  ||  t)  ! ==   v  &&  d(t), y(t, r)
}, ot.attr = function(t, r) {

(t.ownerDocument  ||  t)  ! ==   v  &&  d(t);
var i = n.attrHandle[r.toLowerCase()],
o = i  &&  M.call(n.attrHandle, r.toLowerCase()) ? i(t, r, !f) : void 0;
return void 0  ! ==   o ? o : e.attributes  ||  !f ? t.getAttribute(r) : (o = t.getAttributeNode(r))  &&  o.specified ? o.value : null
}, ot.escape = function(t) {

return (t + "").replace(rt, et)
}, ot.error = function(t) {

throw new Error("Syntax error, unrecognized expression: " + t)
}, ot.uniqueSort = function(t) {

var r, n = [],
i = 0,
o = 0;
if (h = !e.detectDuplicates, c = !e.sortStable  &&  t.slice(0), t.sort(C), h) {

    for (; r = t[o++];) r   == =  t[o]  &&  (i = n.push(o));
    for (; i--;) t.splice(n[i], 1)
}
return c = null, t
}, i = ot.getText = function(t) {

var r, e = "",
n = 0,
o = t.nodeType;
if (o) {

    if (1   == =  o  ||  9   == =  o  ||  11   == =  o) {

        if ("string"  ==  typeof t.textContent) return t.textContent;
        for (t = t.firstChild; t; t = t.nextSibling) e  +=  i(t)
    } else if (3   == =  o  ||  4   == =  o) return t.nodeValue
} else
for (; r = t[n++];) e  +=  i(r);
return e
}, n = ot.selectors = {

cacheLength: 50,
createPseudo: st,
match: Y,
attrHandle: {
},
find: {
},
relative: {

    ">": {

        dir: "parentNode",
        first: !0
    },
" ": {

    dir: "parentNode"
},
"+": {

    dir: "previousSibling",
    first: !0
},
"~": {

    dir: "previousSibling"
}
},
preFilter: {

    ATTR: function(t) {

        return t[1] = t[1].replace(Q, tt), t[3] = (t[3]  ||  t[4]  ||  t[5]  ||  "").replace(Q, tt), "~="   == =  t[2]  &&  (t[3] = " " + t[3] + " "), t.slice(0, 4)
    },
CHILD: function(t) {

    return t[1] = t[1].toLowerCase(), "nth"   == =  t[1].slice(0, 3) ? (t[3]  ||  ot.error(t[0]), t[4] = +(t[4] ? t[5] + (t[6]  ||  1) : 2 * ("even"   == =  t[3]  ||  "odd"   == =  t[3])), t[5] = +(t[7] + t[8]  ||  "odd"   == =  t[3])) : t[3]  &&  ot.error(t[0]), t
},
PSEUDO: function(t) {

    var r, e = !t[6]  &&  t[2];
    return Y.CHILD.test(t[0]) ? null : (t[3] ? t[2] = t[4]  ||  t[5]  ||  "" : e  &&  W.test(e)  &&  (r = a(e, !0))  &&  (r = e.indexOf(")", e.length - r) - e.length)  &&  (t[0] = t[0].slice(0, r), t[2] = e.slice(0, r)), t.slice(0, 3))
}
},
filter: {

    TAG: function(t) {

        var r = t.replace(Q, tt).toLowerCase();
        return "*"   == =  t ? function() {

            return !0
        } : function(t) {

        return t.nodeName  &&  t.nodeName.toLowerCase()   == =  r
    }
},
CLASS: function(t) {

    var r = T[t + " "];
    return r  ||  (r = new RegExp("(^|" + F + ")" + t + "(" + F + "|$)"))  &&  T(t, (function(t) {

        return r.test("string"  ==  typeof t.className  &&  t.className  ||  void 0  ! ==   t.getAttribute  &&  t.getAttribute("class")  ||  "")
    }))
},
ATTR: function(t, r, e) {

    return function(n) {

        var i = ot.attr(n, t);
        return null  ==  i ? " != "   == =  r : !r  ||  (i  +=  "", "="   == =  r ? i   == =  e : " != "   == =  r ? i  ! ==   e : "^="   == =  r ? e  &&  0   == =  i.indexOf(e) : " *= "   == =  r ? e  &&  i.indexOf(e) > -1 : "$="   == =  r ? e  &&  i.slice(-e.length)   == =  e : "~="   == =  r ? (" " + i.replace(z, " ") + " ").indexOf(e) > -1 : "|="   == =  r  &&  (i   == =  e  ||  i.slice(0, e.length + 1)   == =  e + "-"))
    }
},
CHILD: function(t, r, e, n, i) {

    var o = "nth"  ! ==   t.slice(0, 3),
    a = "last"  ! ==   t.slice(-4),
    s = "of-type"   == =  r;
    return 1   == =  n  &&  0   == =  i ? function(t) {

        return !!t.parentNode
    } : function(r, e, u) {

    var l, c, h, d, v, p, f = o  ! ==   a ? "nextSibling" : "previousSibling",
    m = r.parentNode,
    g = s  &&  r.nodeName.toLowerCase(),
    x = !u  &&  !s,
    y = !1;
    if (m) {

        if (o) {

            for (; f;) {

                for (d = r; d = d[f];)
                if (s ? d.nodeName.toLowerCase()   == =  g : 1   == =  d.nodeType) return !1;
                p = f = "only"   == =  t  &&  !p  &&  "nextSibling"
            }
        return !0
    }
if (p = [a ? m.firstChild : m.lastChild], a  &&  x) {

    for (y = (v = (l = (c = (h = (d = m)[w]  ||  (d[w] = {
    }))[d.uniqueID]  ||  (h[d.uniqueID] = {
}))[t]  ||  [])[0]   == =  _  &&  l[1])  &&  l[2], d = v  &&  m.childNodes[v]; d = ++v  &&  d  &&  d[f]  ||  (y = v = 0)  ||  p.pop();)
if (1   == =  d.nodeType  &&  ++y  &&  d   == =  r) {

    c[t] = [_, v, y];
    break
}
} else if (x  &&  (y = v = (l = (c = (h = (d = r)[w]  ||  (d[w] = {
}))[d.uniqueID]  ||  (h[d.uniqueID] = {
}))[t]  ||  [])[0]   == =  _  &&  l[1]), !1   == =  y)
for (;
(d = ++v  &&  d  &&  d[f]  ||  (y = v = 0)  ||  p.pop())  &&  ((s ? d.nodeName.toLowerCase()  ! ==   g : 1  ! ==   d.nodeType)  ||  !++y  ||  (x  &&  ((c = (h = d[w]  ||  (d[w] = {
}))[d.uniqueID]  ||  (h[d.uniqueID] = {
}))[t] = [_, y]), d  ! ==   r)););
return (y  -=  i)   == =  n  ||  y % n  ==  0  &&  y / n  >=  0
}
}
},
PSEUDO: function(t, r) {

    var e, i = n.pseudos[t]  ||  n.setFilters[t.toLowerCase()]  ||  ot.error("unsupported pseudo: " + t);
    return i[w] ? i(r) : i.length > 1 ? (e = [t, t, "", r], n.setFilters.hasOwnProperty(t.toLowerCase()) ? st((function(t, e) {

        for (var n, o = i(t, r), a = o.length; a--;) t[n = O(t, o[a])] = !(e[n] = o[a])
    })) : function(t) {

    return i(t, 0, e)
}) : i
}
},
pseudos: {

    not: st((function(t) {

        var r = [],
        e = [],
        n = s(t.replace(j, "$1"));
        return n[w] ? st((function(t, r, e, i) {

            for (var o, a = n(t, null, i, []), s = t.length; s--;)(o = a[s])  &&  (t[s] = !(r[s] = o))
        })) : function(t, i, o) {

        return r[0] = t, n(r, null, o, e), r[0] = null, !e.pop()
    }
})),
has: st((function(t) {

    return function(r) {

        return ot(t, r).length > 0
    }
})),
contains: st((function(t) {

    return t = t.replace(Q, tt),
    function(r) {

        return (r.textContent  ||  r.innerText  ||  i(r)).indexOf(t) > -1
    }
})),
lang: st((function(t) {

    return X.test(t  ||  "")  ||  ot.error("unsupported lang: " + t), t = t.replace(Q, tt).toLowerCase(),
    function(r) {

        var e;
        do {

            if (e = f ? r.lang : r.getAttribute("xml:lang")  ||  r.getAttribute("lang")) return (e = e.toLowerCase())   == =  t  ||  0   == =  e.indexOf(t + "-")
        } while ((r = r.parentNode)  &&  1   == =  r.nodeType);
    return !1
}
})),
target: function(r) {

    var e = t.location  &&  t.location.hash;
    return e  &&  e.slice(1)   == =  r.id
},
root: function(t) {

    return t   == =  p
},
focus: function(t) {

    return t   == =  v.activeElement  &&  (!v.hasFocus  ||  v.hasFocus())  &&  !!(t.type  ||  t.href  ||  ~t.tabIndex)
},
enabled: vt(!1),
disabled: vt(!0),
checked: function(t) {

    var r = t.nodeName.toLowerCase();
    return "input"   == =  r  &&  !!t.checked  ||  "option"   == =  r  &&  !!t.selected
},
selected: function(t) {

    return t.parentNode  &&  t.parentNode.selectedIndex, !0   == =  t.selected
},
empty: function(t) {

    for (t = t.firstChild; t; t = t.nextSibling)
    if (t.nodeType < 6) return !1;
    return !0
},
parent: function(t) {

    return !n.pseudos.empty(t)
},
header: function(t) {

    return J.test(t.nodeName)
},
input: function(t) {

    return q.test(t.nodeName)
},
button: function(t) {

    var r = t.nodeName.toLowerCase();
    return "input"   == =  r  &&  "button"   == =  t.type  ||  "button"   == =  r
},
text: function(t) {

    var r;
    return "input"   == =  t.nodeName.toLowerCase()  &&  "text"   == =  t.type  &&  (null  ==  (r = t.getAttribute("type"))  ||  "text"   == =  r.toLowerCase())
},
first: pt((function() {

    return [0]
})),
last: pt((function(t, r) {

    return [r - 1]
})),
eq: pt((function(t, r, e) {

    return [e < 0 ? e + r : e]
})),
even: pt((function(t, r) {

    for (var e = 0; e < r; e  +=  2) t.push(e);
    return t
})),
odd: pt((function(t, r) {

    for (var e = 1; e < r; e  +=  2) t.push(e);
    return t
})),
lt: pt((function(t, r, e) {

    for (var n = e < 0 ? e + r : e; --n  >=  0;) t.push(n);
    return t
})),
gt: pt((function(t, r, e) {

    for (var n = e < 0 ? e + r : e; ++n < r;) t.push(n);
    return t
}))
}
}, n.pseudos.nth = n.pseudos.eq, {

radio: !0,
checkbox: !0,
file: !0,
password: !0,
image: !0
}) n.pseudos[r] = ht(r);
for (r in {

    submit: !0,
    reset: !0
}) n.pseudos[r] = dt(r);

function mt() {
}

function gt(t) {

    for (var r = 0, e = t.length, n = ""; r < e; r++) n  +=  t[r].value;
    return n
}

function xt(t, r, e) {

    var n = r.dir,
    i = r.next,
    o = i  ||  n,
    a = e  &&  "parentNode"   == =  o,
    s = E++;
    return r.first ? function(r, e, i) {

        for (; r = r[n];)
        if (1   == =  r.nodeType  ||  a) return t(r, e, i);
        return !1
    } : function(r, e, u) {

    var l, c, h, d = [_, s];
    if (u) {

        for (; r = r[n];)
        if ((1   == =  r.nodeType  ||  a)  &&  t(r, e, u)) return !0
    } else
for (; r = r[n];)
if (1   == =  r.nodeType  ||  a)
if (c = (h = r[w]  ||  (r[w] = {
}))[r.uniqueID]  ||  (h[r.uniqueID] = {
}), i  &&  i   == =  r.nodeName.toLowerCase()) r = r[n]  ||  r;
else {

    if ((l = c[o])  &&  l[0]   == =  _  &&  l[1]   == =  s) return d[2] = l[2];
    if (c[o] = d, d[2] = t(r, e, u)) return !0
} return !1
}
}

function yt(t) {

    return t.length > 1 ? function(r, e, n) {

        for (var i = t.length; i--;)
        if (!t[i](r, e, n)) return !1;
        return !0
    } : t[0]
}

function wt(t, r, e, n, i) {

    for (var o, a = [], s = 0, u = t.length, l = null  !=  r; s < u; s++)(o = t[s])  &&  (e  &&  !e(o, n, i)  ||  (a.push(o), l  &&  r.push(s)));
    return a
}

function bt(t, r, e, n, i, o) {

    return n  &&  !n[w]  &&  (n = bt(n)), i  &&  !i[w]  &&  (i = bt(i, o)), st((function(o, a, s, u) {

        var l, c, h, d = [],
        v = [],
        p = a.length,
        f = o  ||  function(t, r, e) {

            for (var n = 0, i = r.length; n < i; n++) ot(t, r[n], e);
            return e
        }(r  ||  "*", s.nodeType ? [s] : s, []),
    m = !t  ||  !o  &&  r ? f : wt(f, d, t, s, u),
    g = e ? i  ||  (o ? t : p  ||  n) ? [] : a : m;
    if (e  &&  e(m, g, s, u), n)
    for (l = wt(g, v), n(l, [], s, u), c = l.length; c--;)(h = l[c])  &&  (g[v[c]] = !(m[v[c]] = h));
    if (o) {

        if (i  ||  t) {

            if (i) {

                for (l = [], c = g.length; c--;)(h = g[c])  &&  l.push(m[c] = h);
                i(null, g = [], l, u)
            }
        for (c = g.length; c--;)(h = g[c])  &&  (l = i ? O(o, h) : d[c]) > -1  &&  (o[l] = !(a[l] = h))
    }
} else g = wt(g   == =  a ? g.splice(p, g.length) : g), i ? i(null, a, g, u) : I.apply(a, g)
}))
}

function _t(t) {

    for (var r, e, i, o = t.length, a = n.relative[t[0].type], s = a  ||  n.relative[" "], u = a ? 1 : 0, c = xt((function(t) {

        return t   == =  r
    }), s, !0), h = xt((function(t) {

    return O(r, t) > -1
}), s, !0), d = [function(t, e, n) {

    var i = !a  &&  (n  ||  e  ! ==   l)  ||  ((r = e).nodeType ? c(t, e, n) : h(t, e, n));
    return r = null, i
}]; u < o; u++)
if (e = n.relative[t[u].type]) d = [xt(yt(d), e)];
else {

    if ((e = n.filter[t[u].type].apply(null, t[u].matches))[w]) {

        for (i = ++u; i < o  &&  !n.relative[t[i].type]; i++);
        return bt(u > 1  &&  yt(d), u > 1  &&  gt(t.slice(0, u - 1).concat({

            value: " "   == =  t[u - 2].type ? "*" : ""
        })).replace(j, "$1"), e, u < i  &&  _t(t.slice(u, i)), i < o  &&  _t(t = t.slice(i)), i < o  &&  gt(t))
}
d.push(e)
}
return yt(d)
}
return mt.prototype = n.filters = n.pseudos, n.setFilters = new mt, a = ot.tokenize = function(t, r) {

    var e, i, o, a, s, u, l, c = S[t + " "];
    if (c) return r ? 0 : c.slice(0);
    for (s = t, u = [], l = n.preFilter; s;) {

        for (a in e  &&  !(i = H.exec(s))  ||  (i  &&  (s = s.slice(i[0].length)  ||  s), u.push(o = [])), e = !1, (i = G.exec(s))  &&  (e = i.shift(), o.push({

            value: e,
            type: i[0].replace(j, " ")
        }), s = s.slice(e.length)), n.filter) !(i = Y[a].exec(s))  ||  l[a]  &&  !(i = l[a](i))  ||  (e = i.shift(), o.push({

        value: e,
        type: a,
        matches: i
    }), s = s.slice(e.length));
if (!e) break
}
return r ? s.length : s ? ot.error(t) : S(t, u).slice(0)
}, s = ot.compile = function(t, r) {

var e, i = [],
o = [],
s = A[t + " "];
if (!s) {

    for (r  ||  (r = a(t)), e = r.length; e--;)(s = _t(r[e]))[w] ? i.push(s) : o.push(s);
    s = A(t, function(t, r) {

        var e = r.length > 0,
        i = t.length > 0,
        o = function(o, a, s, u, c) {

            var h, p, m, g = 0,
            x = "0",
            y = o  &&  [],
            w = [],
            b = l,
            E = o  ||  i  &&  n.find.TAG("*", c),
            T = _  +=  null  ==  b ? 1 : Math.random()  ||  .1,
            S = E.length;
            for (c  &&  (l = a   == =  v  ||  a  ||  c); x  ! ==   S  &&  null  !=  (h = E[x]); x++) {

                if (i  &&  h) {

                    for (p = 0, a  ||  h.ownerDocument   == =  v  ||  (d(h), s = !f); m = t[p++];)
                    if (m(h, a  ||  v, s)) {

                        u.push(h);
                        break
                    }
                c  &&  (_ = T)
            }
        e  &&  ((h = !m  &&  h)  &&  g--, o  &&  y.push(h))
    }
if (g  +=  x, e  &&  x  ! ==   g) {

    for (p = 0; m = r[p++];) m(y, w, a, s);
    if (o) {

        if (g > 0)
        for (; x--;) y[x]  ||  w[x]  ||  (w[x] = k.call(u));
        w = wt(w)
    }
I.apply(u, w), c  &&  !o  &&  w.length > 0  &&  g + r.length > 1  &&  ot.uniqueSort(u)
}
return c  &&  (_ = T, l = b), y
};
return e ? st(o) : o
}(o, i)), s.selector = t
}
return s
}, u = ot.select = function(t, r, e, i) {

var o, u, l, c, h, d = "function"  ==  typeof t  &&  t,
v = !i  &&  a(t = d.selector  ||  t);
if (e = e  ||  [], 1   == =  v.length) {

    if ((u = v[0] = v[0].slice(0)).length > 2  &&  "ID"   == =  (l = u[0]).type  &&  9   == =  r.nodeType  &&  f  &&  n.relative[u[1].type]) {

        if (!(r = (n.find.ID(l.matches[0].replace(Q, tt), r)  ||  [])[0])) return e;
        d  &&  (r = r.parentNode), t = t.slice(u.shift().value.length)
    }
for (o = Y.needsContext.test(t) ? 0 : u.length; o--  &&  (l = u[o], !n.relative[c = l.type]);)
if ((h = n.find[c])  &&  (i = h(l.matches[0].replace(Q, tt), Z.test(u[0].type)  &&  ft(r.parentNode)  ||  r))) {

    if (u.splice(o, 1), !(t = i.length  &&  gt(u))) return I.apply(e, i), e;
    break
}
}
return (d  ||  s(t, v))(i, r, !f, e, !r  ||  Z.test(t)  &&  ft(r.parentNode)  ||  r), e
}, e.sortStable = w.split("").sort(C).join("")   == =  w, e.detectDuplicates = !!h, d(), e.sortDetached = ut((function(t) {

return 1 & t.compareDocumentPosition(v.createElement("fieldset"))
})), ut((function(t) {

return t.innerHTML = "<a href='#'></a>", "#"   == =  t.firstChild.getAttribute("href")
}))  ||  lt("type|href|height|width", (function(t, r, e) {

if (!e) return t.getAttribute(r, "type"   == =  r.toLowerCase() ? 1 : 2)
})), e.attributes  &&  ut((function(t) {

return t.innerHTML = "<input/>", t.firstChild.setAttribute("value", ""), ""   == =  t.firstChild.getAttribute("value")
}))  ||  lt("value", (function(t, r, e) {

if (!e  &&  "input"   == =  t.nodeName.toLowerCase()) return t.defaultValue
})), ut((function(t) {

return null  ==  t.getAttribute("disabled")
}))  ||  lt(L, (function(t, r, e) {

var n;
if (!e) return !0   == =  t[r] ? r.toLowerCase() : (n = t.getAttributeNode(r))  &&  n.specified ? n.value : null
})), ot
}(e);
b.find = C, (b.expr = C.selectors)[":"] = b.expr.pseudos, b.uniqueSort = b.unique = C.uniqueSort, b.text = C.getText, b.isXMLDoc = C.isXML, b.contains = C.contains, b.escapeSelector = C.escape;
var M = function(t, r, e) {

    for (var n = [], i = void 0  ! ==   e;
    (t = t[r])  &&  9  ! ==   t.nodeType;)
    if (1   == =  t.nodeType) {

        if (i  &&  b(t).is(e)) break;
        n.push(t)
    }
return n
},
D = function(t, r) {

    for (var e = []; t; t = t.nextSibling) 1   == =  t.nodeType  &&  t  ! ==   r  &&  e.push(t);
    return e
},
k = b.expr.match.needsContext;

function P(t, r) {

    return t.nodeName  &&  t.nodeName.toLowerCase()   == =  r.toLowerCase()
}
var I = /^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,
R = /^.[^:#\[\., ]*$/;

    function O(t, r, e) {

        return b.isFunction(r) ? b.grep(t, (function(t, n) {

            return !!r.call(t, n, t)  ! ==   e
        })) : r.nodeType ? b.grep(t, (function(t) {

        return t   == =  r  ! ==   e
    })) : "string"  !=  typeof r ? b.grep(t, (function(t) {

    return d.call(r, t) > -1  ! ==   e
})) : R.test(r) ? b.filter(r, t, e) : (r = b.filter(r, t), b.grep(t, (function(t) {

return d.call(r, t) > -1  ! ==   e  &&  1   == =  t.nodeType
})))
}
b.filter = function(t, r, e) {

    var n = r[0];
    return e  &&  (t = ":not(" + t + ")"), 1   == =  r.length  &&  1   == =  n.nodeType ? b.find.matchesSelector(n, t) ? [n] : [] : b.find.matches(t, b.grep(r, (function(t) {

        return 1   == =  t.nodeType
    })))
}, b.fn.extend({

find: function(t) {

    var r, e, n = this.length,
    i = this;
    if ("string"  !=  typeof t) return this.pushStack(b(t).filter((function() {

        for (r = 0; r < n; r++)
        if (b.contains(i[r], this)) return !0
    })));
for (e = this.pushStack([]), r = 0; r < n; r++) b.find(t, i[r], e);
return n > 1 ? b.uniqueSort(e) : e
},
filter: function(t) {

    return this.pushStack(O(this, t  ||  [], !1))
},
not: function(t) {

    return this.pushStack(O(this, t  ||  [], !0))
},
is: function(t) {

    return !!O(this, "string"  ==  typeof t  &&  k.test(t) ? b(t) : t  ||  [], !1).length
}
});
var L, F = /^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(b.fn.init = function(t, r, e) {

    var n, i;
    if (!t) return this;
    if (e = e  ||  L, "string"  ==  typeof t) {

        if (!(n = "<"   == =  t[0]  &&  ">"   == =  t[t.length - 1]  &&  t.length  >=  3 ? [null, t, null] : F.exec(t))  ||  !n[1]  &&  r) return !r  ||  r.jquery ? (r  ||  e).find(t) : this.constructor(r).find(t);
        if (n[1]) {

            if (r = r instanceof b ? r[0] : r, b.merge(this, b.parseHTML(n[1], r  &&  r.nodeType ? r.ownerDocument  ||  r : s, !0)), I.test(n[1])  &&  b.isPlainObject(r))
            for (n in r) b.isFunction(this[n]) ? this[n](r[n]) : this.attr(n, r[n]);
            return this
        }
    return (i = s.getElementById(n[2]))  &&  (this[0] = i, this.length = 1), this
}
return t.nodeType ? (this[0] = t, this.length = 1, this) : b.isFunction(t) ? void 0  ! ==   e.ready ? e.ready(t) : t(b) : b.makeArray(t, this)
}).prototype = b.fn, L = b(s);
var N = /^(?:parents|prev(?:Until|All))/,
B = {

    children: !0,
    contents: !0,
    next: !0,
    prev: !0
};

function U(t, r) {

    for (;
    (t = t[r])  &&  1  ! ==   t.nodeType;);
    return t
}
b.fn.extend({

    has: function(t) {

        var r = b(t, this),
        e = r.length;
        return this.filter((function() {

            for (var t = 0; t < e; t++)
            if (b.contains(this, r[t])) return !0
        }))
},
closest: function(t, r) {

    var e, n = 0,
    i = this.length,
    o = [],
    a = "string"  !=  typeof t  &&  b(t);
    if (!k.test(t))
    for (; n < i; n++)
    for (e = this[n]; e  &&  e  ! ==   r; e = e.parentNode)
    if (e.nodeType < 11  &&  (a ? a.index(e) > -1 : 1   == =  e.nodeType  &&  b.find.matchesSelector(e, t))) {

        o.push(e);
        break
    }
return this.pushStack(o.length > 1 ? b.uniqueSort(o) : o)
},
index: function(t) {

    return t ? "string"  ==  typeof t ? d.call(b(t), this[0]) : d.call(this, t.jquery ? t[0] : t) : this[0]  &&  this[0].parentNode ? this.first().prevAll().length : -1
},
add: function(t, r) {

    return this.pushStack(b.uniqueSort(b.merge(this.get(), b(t, r))))
},
addBack: function(t) {

    return this.add(null  ==  t ? this.prevObject : this.prevObject.filter(t))
}
}), b.each({

parent: function(t) {

    var r = t.parentNode;
    return r  &&  11  ! ==   r.nodeType ? r : null
},
parents: function(t) {

    return M(t, "parentNode")
},
parentsUntil: function(t, r, e) {

    return M(t, "parentNode", e)
},
next: function(t) {

    return U(t, "nextSibling")
},
prev: function(t) {

    return U(t, "previousSibling")
},
nextAll: function(t) {

    return M(t, "nextSibling")
},
prevAll: function(t) {

    return M(t, "previousSibling")
},
nextUntil: function(t, r, e) {

    return M(t, "nextSibling", e)
},
prevUntil: function(t, r, e) {

    return M(t, "previousSibling", e)
},
siblings: function(t) {

    return D((t.parentNode  ||  {
    }).firstChild, t)
},
children: function(t) {

    return D(t.firstChild)
},
contents: function(t) {

    return P(t, "iframe") ? t.contentDocument : (P(t, "template")  &&  (t = t.content  ||  t), b.merge([], t.childNodes))
}
}, (function(t, r) {

b.fn[t] = function(e, n) {

    var i = b.map(this, r, e);
    return "Until"  ! ==   t.slice(-5)  &&  (n = e), n  &&  "string"  ==  typeof n  &&  (i = b.filter(n, i)), this.length > 1  &&  (B[t]  ||  b.uniqueSort(i), N.test(t)  &&  i.reverse()), this.pushStack(i)
}
}));
var z = /[^\x20\t\r\n\f]+/g;

function j(t) {

    return t
}

function H(t) {

    throw t
}

function G(t, r, e, n) {

    var i;
    try {

        t  &&  b.isFunction(i = t.promise) ? i.call(t).done(r).fail(e) : t  &&  b.isFunction(i = t.then) ? i.call(t, r, e) : r.apply(void 0, [t].slice(n))
    } catch (t) {

    e.apply(void 0, [t])
}
}
b.Callbacks = function(t) {

    t = "string"  ==  typeof t ? function(t) {

        var r = {
        };
    return b.each(t.match(z)  ||  [], (function(t, e) {

        r[e] = !0
    })), r
}(t) : b.extend({
}, t);
var r, e, n, i, o = [],
a = [],
s = -1,
u = function() {

    for (i = i  ||  t.once, n = r = !0; a.length; s = -1)
    for (e = a.shift(); ++s < o.length;) !1   == =  o[s].apply(e[0], e[1])  &&  t.stopOnFalse  &&  (s = o.length, e = !1);
    t.memory  ||  (e = !1), r = !1, i  &&  (o = e ? [] : "")
},
l = {

    add: function() {

        return o  &&  (e  &&  !r  &&  (s = o.length - 1, a.push(e)), function r(e) {

            b.each(e, (function(e, n) {

                b.isFunction(n) ? t.unique  &&  l.has(n)  ||  o.push(n) : n  &&  n.length  &&  "string"  ! ==   b.type(n)  &&  r(n)
            }))
    }(arguments), e  &&  !r  &&  u()), this
},
remove: function() {

    return b.each(arguments, (function(t, r) {

        for (var e;
        (e = b.inArray(r, o, e)) > -1;) o.splice(e, 1), e  <=  s  &&  s--
    })), this
},
has: function(t) {

    return t ? b.inArray(t, o) > -1 : o.length > 0
},
empty: function() {

    return o  &&  (o = []), this
},
disable: function() {

    return i = a = [], o = e = "", this
},
disabled: function() {

    return !o
},
lock: function() {

    return i = a = [], e  ||  r  ||  (o = e = ""), this
},
locked: function() {

    return !!i
},
fireWith: function(t, e) {

    return i  ||  (e = [t, (e = e  ||  []).slice ? e.slice() : e], a.push(e), r  ||  u()), this
},
fire: function() {

    return l.fireWith(this, arguments), this
},
fired: function() {

    return !!n
}
};
return l
}, b.extend({

Deferred: function(t) {

    var r = [
        ["notify", "progress", b.Callbacks("memory"), b.Callbacks("memory"), 2],
        ["resolve", "done", b.Callbacks("once memory"), b.Callbacks("once memory"), 0, "resolved"],
        ["reject", "fail", b.Callbacks("once memory"), b.Callbacks("once memory"), 1, "rejected"]
    ],
n = "pending",
o = {

    state: function() {

        return n
    },
always: function() {

    return a.done(arguments).fail(arguments), this
},
catch: function(t) {

    return o.then(null, t)
},
pipe: function() {

    var t = arguments;
    return b.Deferred((function(e) {

        b.each(r, (function(r, n) {

            var i = b.isFunction(t[n[4]])  &&  t[n[4]];
            a[n[1]]((function() {

                var t = i  &&  i.apply(this, arguments);
                t  &&  b.isFunction(t.promise) ? t.promise().progress(e.notify).done(e.resolve).fail(e.reject) : e[n[0] + "With"](this, i ? [t] : arguments)
            }))
    })), t = null
})).promise()
},
then: function(t, n, o) {

    var a = 0;

    function s(t, r, n, o) {

        return function() {

            var u = this,
            l = arguments,
            c = function() {

                var e, c;
                if (!(t < a)) {

                    if ((e = n.apply(u, l))   == =  r.promise()) throw new TypeError("Thenable self-resolution");
                    c = e  &&  ("object"   == =  i(e)  ||  "function"  ==  typeof e)  &&  e.then, b.isFunction(c) ? o ? c.call(e, s(a, r, j, o), s(a, r, H, o)) : (a++, c.call(e, s(a, r, j, o), s(a, r, H, o), s(a, r, j, r.notifyWith))) : (n  ! ==   j  &&  (u = void 0, l = [e]), (o  ||  r.resolveWith)(u, l))
                }
        },
    h = o ? c : function() {

        try {

            c()
        } catch (e) {

        b.Deferred.exceptionHook  &&  b.Deferred.exceptionHook(e, h.stackTrace), t + 1  >=  a  &&  (n  ! ==   H  &&  (u = void 0, l = [e]), r.rejectWith(u, l))
    }
};
t ? h() : (b.Deferred.getStackHook  &&  (h.stackTrace = b.Deferred.getStackHook()), e.setTimeout(h))
}
}
return b.Deferred((function(e) {

    r[0][3].add(s(0, e, b.isFunction(o) ? o : j, e.notifyWith)), r[1][3].add(s(0, e, b.isFunction(t) ? t : j)), r[2][3].add(s(0, e, b.isFunction(n) ? n : H))
})).promise()
},
promise: function(t) {

    return null  !=  t ? b.extend(t, o) : o
}
},
a = {
};
return b.each(r, (function(t, e) {

    var i = e[2],
    s = e[5];
    o[e[1]] = i.add, s  &&  i.add((function() {

        n = s
    }), r[3 - t][2].disable, r[0][2].lock), i.add(e[3].fire), a[e[0]] = function() {

    return a[e[0] + "With"](this   == =  a ? void 0 : this, arguments), this
}, a[e[0] + "With"] = i.fireWith
})), o.promise(a), t  &&  t.call(a, a), a
},
when: function(t) {

    var r = arguments.length,
    e = r,
    n = Array(e),
    i = l.call(arguments),
    o = b.Deferred(),
    a = function(t) {

        return function(e) {

            n[t] = this, i[t] = arguments.length > 1 ? l.call(arguments) : e, --r  ||  o.resolveWith(n, i)
        }
};
if (r  <=  1  &&  (G(t, o.done(a(e)).resolve, o.reject, !r), "pending"   == =  o.state()  ||  b.isFunction(i[e]  &&  i[e].then))) return o.then();
for (; e--;) G(i[e], a(e), o.reject);
return o.promise()
}
});
var V = /^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
b.Deferred.exceptionHook = function(t, r) {

    e.console  &&  e.console.warn  &&  t  &&  V.test(t.name)  &&  e.console.warn("jQuery.Deferred exception: " + t.message, t.stack, r)
}, b.readyException = function(t) {

e.setTimeout((function() {

    throw t
}))
};
var W = b.Deferred();

function X() {

    s.removeEventListener("DOMContentLoaded", X), e.removeEventListener("load", X), b.ready()
}
b.fn.ready = function(t) {

    return W.then(t).catch((function(t) {

        b.readyException(t)
    })), this
}, b.extend({

isReady: !1,
readyWait: 1,
ready: function(t) {

    (!0   == =  t ? --b.readyWait : b.isReady)  ||  (b.isReady = !0, !0  ! ==   t  &&  --b.readyWait > 0  ||  W.resolveWith(s, [b]))
}
}), b.ready.then = W.then, "complete"   == =  s.readyState  ||  "loading"  ! ==   s.readyState  &&  !s.documentElement.doScroll ? e.setTimeout(b.ready) : (s.addEventListener("DOMContentLoaded", X), e.addEventListener("load", X));
var Y = function t(r, e, n, i, o, a, s) {

    var u = 0,
    l = r.length,
    c = null  ==  n;
    if ("object"   == =  b.type(n))
    for (u in o = !0, n) t(r, e, u, n[u], !0, a, s);
    else if (void 0  ! ==   i  &&  (o = !0, b.isFunction(i)  ||  (s = !0), c  &&  (s ? (e.call(r, i), e = null) : (c = e, e = function(t, r, e) {

        return c.call(b(t), e)
    })), e))
for (; u < l; u++) e(r[u], n, s ? i : i.call(r[u], u, e(r[u], n)));
return o ? r : c ? e.call(r) : l ? e(r[0], n) : a
},
q = function(t) {

    return 1   == =  t.nodeType  ||  9   == =  t.nodeType  ||  !+t.nodeType
};

function J() {

    this.expando = b.expando + J.uid++
}
J.uid = 1, J.prototype = {

    cache: function(t) {

        var r = t[this.expando];
        return r  ||  (r = {
        }, q(t)  &&  (t.nodeType ? t[this.expando] = r : Object.defineProperty(t, this.expando, {

        value: r,
        configurable: !0
    }))), r
},
set: function(t, r, e) {

    var n, i = this.cache(t);
    if ("string"  ==  typeof r) i[b.camelCase(r)] = e;
    else
    for (n in r) i[b.camelCase(n)] = r[n];
    return i
},
get: function(t, r) {

    return void 0   == =  r ? this.cache(t) : t[this.expando]  &&  t[this.expando][b.camelCase(r)]
},
access: function(t, r, e) {

    return void 0   == =  r  ||  r  &&  "string"  ==  typeof r  &&  void 0   == =  e ? this.get(t, r) : (this.set(t, r, e), void 0  ! ==   e ? e : r)
},
remove: function(t, r) {

    var e, n = t[this.expando];
    if (void 0  ! ==   n) {

        if (void 0  ! ==   r) {

            e = (r = Array.isArray(r) ? r.map(b.camelCase) : (r = b.camelCase(r)) in n ? [r] : r.match(z)  ||  []).length;
            for (; e--;) delete n[r[e]]
        }(void 0   == =  r  ||  b.isEmptyObject(n))  &&  (t.nodeType ? t[this.expando] = void 0 : delete t[this.expando])
}
},
hasData: function(t) {

    var r = t[this.expando];
    return void 0  ! ==   r  &&  !b.isEmptyObject(r)
}
};
var $ = new J,
K = new J,
Z = /^(?:\{
    [\w\W]*\
}|\[[\w\W]*\])$/,
Q = /[A-Z]/g;

function tt(t, r, e) {

    var n;
    if (void 0   == =  e  &&  1   == =  t.nodeType)
    if (n = "data-" + r.replace(Q, "-$&").toLowerCase(), "string"  ==  typeof(e = t.getAttribute(n))) {

        try {

            e = function(t) {

                return "true"   == =  t  ||  "false"  ! ==   t  &&  ("null"   == =  t ? null : t   == =  +t + "" ? +t : Z.test(t) ? JSON.parse(t) : t)
            }(e)
    } catch (t) {
}
K.set(t, r, e)
} else e = void 0;
return e
}
b.extend({

    hasData: function(t) {

        return K.hasData(t)  ||  $.hasData(t)
    },
data: function(t, r, e) {

    return K.access(t, r, e)
},
removeData: function(t, r) {

    K.remove(t, r)
},
_data: function(t, r, e) {

    return $.access(t, r, e)
},
_removeData: function(t, r) {

    $.remove(t, r)
}
}), b.fn.extend({

data: function(t, r) {

    var e, n, o, a = this[0],
    s = a  &&  a.attributes;
    if (void 0   == =  t) {

        if (this.length  &&  (o = K.get(a), 1   == =  a.nodeType  &&  !$.get(a, "hasDataAttrs"))) {

            for (e = s.length; e--;) s[e]  &&  0   == =  (n = s[e].name).indexOf("data-")  &&  (n = b.camelCase(n.slice(5)), tt(a, n, o[n]));
            $.set(a, "hasDataAttrs", !0)
        }
    return o
}
return "object"   == =  i(t) ? this.each((function() {

    K.set(this, t)
})) : Y(this, (function(r) {

var e;
if (a  &&  void 0   == =  r) return void 0  ! ==   (e = K.get(a, t))  ||  void 0  ! ==   (e = tt(a, t)) ? e : void 0;
this.each((function() {

    K.set(this, t, r)
}))
}), null, r, arguments.length > 1, null, !0)
},
removeData: function(t) {

    return this.each((function() {

        K.remove(this, t)
    }))
}
}), b.extend({

queue: function(t, r, e) {

    var n;
    if (t) return r = (r  ||  "fx") + "queue", n = $.get(t, r), e  &&  (!n  ||  Array.isArray(e) ? n = $.access(t, r, b.makeArray(e)) : n.push(e)), n  ||  []
},
dequeue: function(t, r) {

    var e = b.queue(t, r = r  ||  "fx"),
    n = e.length,
    i = e.shift(),
    o = b._queueHooks(t, r);
    "inprogress"   == =  i  &&  (i = e.shift(), n--), i  &&  ("fx"   == =  r  &&  e.unshift("inprogress"), delete o.stop, i.call(t, (function() {

        b.dequeue(t, r)
    }), o)), !n  &&  o  &&  o.empty.fire()
},
_queueHooks: function(t, r) {

    var e = r + "queueHooks";
    return $.get(t, e)  ||  $.access(t, e, {

        empty: b.Callbacks("once memory").add((function() {

            $.remove(t, [r + "queue", e])
        }))
})
}
}), b.fn.extend({

queue: function(t, r) {

    var e = 2;
    return "string"  !=  typeof t  &&  (r = t, t = "fx", e--), arguments.length < e ? b.queue(this[0], t) : void 0   == =  r ? this : this.each((function() {

        var e = b.queue(this, t, r);
        b._queueHooks(this, t), "fx"   == =  t  &&  "inprogress"  ! ==   e[0]  &&  b.dequeue(this, t)
    }))
},
dequeue: function(t) {

    return this.each((function() {

        b.dequeue(this, t)
    }))
},
clearQueue: function(t) {

    return this.queue(t  ||  "fx", [])
},
promise: function(t, r) {

    var e, n = 1,
    i = b.Deferred(),
    o = this,
    a = this.length,
    s = function() {

        --n  ||  i.resolveWith(o, [o])
    };
for ("string"  !=  typeof t  &&  (r = t, t = void 0), t = t  ||  "fx"; a--;)(e = $.get(o[a], t + "queueHooks"))  &&  e.empty  &&  (n++, e.empty.add(s));
return s(), i.promise(r)
}
});
var rt = /[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source,
et = new RegExp("^(?:([+-])=|)(" + rt + ")([a-z%]*)$", "i"),
nt = ["Top", "Right", "Bottom", "Left"],
it = function(t, r) {

    return "none"   == =  (t = r  ||  t).style.display  ||  ""   == =  t.style.display  &&  b.contains(t.ownerDocument, t)  &&  "none"   == =  b.css(t, "display")
},
ot = function(t, r, e, n) {

    var i, o, a = {
    };
for (o in r) a[o] = t.style[o], t.style[o] = r[o];
for (o in i = e.apply(t, n  ||  []), r) t.style[o] = a[o];
return i
};

function at(t, r, e, n) {

    var i, o = 1,
    a = 20,
    s = n ? function() {

        return n.cur()
    } : function() {

    return b.css(t, r, "")
},
u = s(),
l = e  &&  e[3]  ||  (b.cssNumber[r] ? "" : "px"),
c = (b.cssNumber[r]  ||  "px"  ! ==   l  &&  +u)  &&  et.exec(b.css(t, r));
if (c  &&  c[3]  ! ==   l) {

    l = l  ||  c[3], e = e  ||  [], c = +u  ||  1;
    do {

        b.style(t, r, (c  /=  o = o  ||  ".5") + l)
    } while (o  ! ==   (o = s() / u)  &&  1  ! ==   o  &&  --a)
}
return e  &&  (c = +c  ||  +u  ||  0, i = e[1] ? c + (e[1] + 1) * e[2] : +e[2], n  &&  (n.unit = l, n.start = c, n.end = i)), i
}
var st = {
};

function ut(t) {

    var r, e = t.ownerDocument,
    n = t.nodeName,
    i = st[n];
    return i  ||  (r = e.body.appendChild(e.createElement(n)), i = b.css(r, "display"), r.parentNode.removeChild(r), "none"   == =  i  &&  (i = "block"), st[n] = i, i)
}

function lt(t, r) {

    for (var e, n, i = [], o = 0, a = t.length; o < a; o++)(n = t[o]).style  &&  (e = n.style.display, r ? ("none"   == =  e  &&  (i[o] = $.get(n, "display")  ||  null, i[o]  ||  (n.style.display = "")), ""   == =  n.style.display  &&  it(n)  &&  (i[o] = ut(n))) : "none"  ! ==   e  &&  (i[o] = "none", $.set(n, "display", e)));
    for (o = 0; o < a; o++) null  !=  i[o]  &&  (t[o].style.display = i[o]);
    return t
}
b.fn.extend({

    show: function() {

        return lt(this, !0)
    },
hide: function() {

    return lt(this)
},
toggle: function(t) {

    return "boolean"  ==  typeof t ? t ? this.show() : this.hide() : this.each((function() {

        it(this) ? b(this).show() : b(this).hide()
    }))
}
});
var ct = /^(?:checkbox|radio)$/i,
ht = /<([a-z][^\/\0>\x20\t\r\n\f]+)/i,
dt = /^$|\/(?:java|ecma)script/i,
vt = {

    option: [1, "<select multiple='multiple'>", "</select>"],
    thead: [1, "<table>", "</table>"],
    col: [2, "<table><colgroup>", "</colgroup></table>"],
    tr: [2, "<table><tbody>", "</tbody></table>"],
    td: [3, "<table><tbody><tr>", "</tr></tbody></table>"],
    _default: [0, "", ""]
};

function pt(t, r) {

    var e;
    return e = void 0  ! ==   t.getElementsByTagName ? t.getElementsByTagName(r  ||  "*") : void 0  ! ==   t.querySelectorAll ? t.querySelectorAll(r  ||  "*") : [], void 0   == =  r  ||  r  &&  P(t, r) ? b.merge([t], e) : e
}

function ft(t, r) {

    for (var e = 0, n = t.length; e < n; e++) $.set(t[e], "globalEval", !r  ||  $.get(r[e], "globalEval"))
}
vt.optgroup = vt.option, vt.tbody = vt.tfoot = vt.colgroup = vt.caption = vt.thead, vt.th = vt.td;
var mt, gt, xt = /<|&#?\w+;
/;

function yt(t, r, e, n, i) {

    for (var o, a, s, u, l, c, h = r.createDocumentFragment(), d = [], v = 0, p = t.length; v < p; v++)
    if ((o = t[v])  ||  0   == =  o)
    if ("object"   == =  b.type(o)) b.merge(d, o.nodeType ? [o] : o);
    else if (xt.test(o)) {

        for (a = a  ||  h.appendChild(r.createElement("div")), s = (ht.exec(o)  ||  ["", ""])[1].toLowerCase(), u = vt[s]  ||  vt._default, a.innerHTML = u[1] + b.htmlPrefilter(o) + u[2], c = u[0]; c--;) a = a.lastChild;
        b.merge(d, a.childNodes), (a = h.firstChild).textContent = ""
    } else d.push(r.createTextNode(o));
for (h.textContent = "", v = 0; o = d[v++];)
if (n  &&  b.inArray(o, n) > -1) i  &&  i.push(o);
else if (l = b.contains(o.ownerDocument, o), a = pt(h.appendChild(o), "script"), l  &&  ft(a), e)
for (c = 0; o = a[c++];) dt.test(o.type  ||  "")  &&  e.push(o);
return h
}
mt = s.createDocumentFragment().appendChild(s.createElement("div")), (gt = s.createElement("input")).setAttribute("type", "radio"), gt.setAttribute("checked", "checked"), gt.setAttribute("name", "t"), mt.appendChild(gt), x.checkClone = mt.cloneNode(!0).cloneNode(!0).lastChild.checked, mt.innerHTML = "<textarea>x</textarea>", x.noCloneChecked = !!mt.cloneNode(!0).lastChild.defaultValue;
var wt = s.documentElement,
bt = /^key/,
_t = /^(?:mouse|pointer|contextmenu|drag|drop)|click/,
Et = /^([^.]*)(?:\.(.+)|)/;

function Tt() {

    return !0
}

function St() {

    return !1
}

function At() {

    try {

        return s.activeElement
    } catch (t) {
}
}

function Ct(t, r, e, n, o, a) {

    var s, u;
    if ("object"   == =  i(r)) {

        for (u in "string"  !=  typeof e  &&  (n = n  ||  e, e = void 0), r) Ct(t, u, e, n, r[u], a);
        return t
    }
if (null  ==  n  &&  null  ==  o ? (o = e, n = e = void 0) : null  ==  o  &&  ("string"  ==  typeof e ? (o = n, n = void 0) : (o = n, n = e, e = void 0)), !1   == =  o) o = St;
else if (!o) return t;
return 1   == =  a  &&  (s = o, o = function(t) {

    return b().off(t), s.apply(this, arguments)
}, o.guid = s.guid  ||  (s.guid = b.guid++)), t.each((function() {

b.event.add(this, r, o, n, e)
}))
}
b.event = {

    global: {
    },
add: function(t, r, e, n, i) {

    var o, a, s, u, l, c, h, d, v, p, f, m = $.get(t);
    if (m)
    for (e.handler  &&  (e = (o = e).handler, i = o.selector), i  &&  b.find.matchesSelector(wt, i), e.guid  ||  (e.guid = b.guid++), (u = m.events)  ||  (u = m.events = {
    }), (a = m.handle)  ||  (a = m.handle = function(r) {

    return void 0  ! ==   b  &&  b.event.triggered  ! ==   r.type ? b.event.dispatch.apply(t, arguments) : void 0
}), l = (r = (r  ||  "").match(z)  ||  [""]).length; l--;) v = f = (s = Et.exec(r[l])  ||  [])[1], p = (s[2]  ||  "").split(".").sort(), v  &&  (h = b.event.special[v]  ||  {
}, v = (i ? h.delegateType : h.bindType)  ||  v, h = b.event.special[v]  ||  {
}, c = b.extend({

type: v,
origType: f,
data: n,
handler: e,
guid: e.guid,
selector: i,
needsContext: i  &&  b.expr.match.needsContext.test(i),
namespace: p.join(".")
}, o), (d = u[v])  ||  ((d = u[v] = []).delegateCount = 0, h.setup  &&  !1  ! ==   h.setup.call(t, n, p, a)  ||  t.addEventListener  &&  t.addEventListener(v, a)), h.add  &&  (h.add.call(t, c), c.handler.guid  ||  (c.handler.guid = e.guid)), i ? d.splice(d.delegateCount++, 0, c) : d.push(c), b.event.global[v] = !0)
},
remove: function(t, r, e, n, i) {

    var o, a, s, u, l, c, h, d, v, p, f, m = $.hasData(t)  &&  $.get(t);
    if (m  &&  (u = m.events)) {

        for (l = (r = (r  ||  "").match(z)  ||  [""]).length; l--;)
        if (v = f = (s = Et.exec(r[l])  ||  [])[1], p = (s[2]  ||  "").split(".").sort(), v) {

            for (h = b.event.special[v]  ||  {
            }, d = u[v = (n ? h.delegateType : h.bindType)  ||  v]  ||  [], s = s[2]  &&  new RegExp("(^|\\.)" + p.join("\\.(?:.*\\.|)") + "(\\.|$)"), a = o = d.length; o--;) c = d[o], !i  &&  f  ! ==   c.origType  ||  e  &&  e.guid  ! ==   c.guid  ||  s  &&  !s.test(c.namespace)  ||  n  &&  n  ! ==   c.selector  &&  ("**"  ! ==   n  ||  !c.selector)  ||  (d.splice(o, 1), c.selector  &&  d.delegateCount--, h.remove  &&  h.remove.call(t, c));
        a  &&  !d.length  &&  (h.teardown  &&  !1  ! ==   h.teardown.call(t, p, m.handle)  ||  b.removeEvent(t, v, m.handle), delete u[v])
    } else
for (v in u) b.event.remove(t, v + r[l], e, n, !0);
b.isEmptyObject(u)  &&  $.remove(t, "handle events")
}
},
dispatch: function(t) {

    var r, e, n, i, o, a, s = b.event.fix(t),
    u = new Array(arguments.length),
    l = ($.get(this, "events")  ||  {
    })[s.type]  ||  [],
c = b.event.special[s.type]  ||  {
};
for (u[0] = s, r = 1; r < arguments.length; r++) u[r] = arguments[r];
if (s.delegateTarget = this, !c.preDispatch  ||  !1  ! ==   c.preDispatch.call(this, s)) {

    for (a = b.event.handlers.call(this, s, l), r = 0;
    (i = a[r++])  &&  !s.isPropagationStopped();)
    for (s.currentTarget = i.elem, e = 0;
    (o = i.handlers[e++])  &&  !s.isImmediatePropagationStopped();) s.rnamespace  &&  !s.rnamespace.test(o.namespace)  ||  (s.handleObj = o, s.data = o.data, void 0  ! ==   (n = ((b.event.special[o.origType]  ||  {
    }).handle  ||  o.handler).apply(i.elem, u))  &&  !1   == =  (s.result = n)  &&  (s.preventDefault(), s.stopPropagation()));
return c.postDispatch  &&  c.postDispatch.call(this, s), s.result
}
},
handlers: function(t, r) {

    var e, n, i, o, a, s = [],
    u = r.delegateCount,
    l = t.target;
    if (u  &&  l.nodeType  &&  !("click"   == =  t.type  &&  t.button  >=  1))
    for (; l  ! ==   this; l = l.parentNode  ||  this)
    if (1   == =  l.nodeType  &&  ("click"  ! ==   t.type  ||  !0  ! ==   l.disabled)) {

        for (o = [], a = {
        }, e = 0; e < u; e++) void 0   == =  a[i = (n = r[e]).selector + " "]  &&  (a[i] = n.needsContext ? b(i, this).index(l) > -1 : b.find(i, this, null, [l]).length), a[i]  &&  o.push(n);
    o.length  &&  s.push({

        elem: l,
        handlers: o
    })
}
return l = this, u < r.length  &&  s.push({

    elem: l,
    handlers: r.slice(u)
}), s
},
addProp: function(t, r) {

    Object.defineProperty(b.Event.prototype, t, {

        enumerable: !0,
        configurable: !0,
        get: b.isFunction(r) ? function() {

            if (this.originalEvent) return r(this.originalEvent)
        } : function() {

        if (this.originalEvent) return this.originalEvent[t]
    },
set: function(r) {

    Object.defineProperty(this, t, {

        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: r
    })
}
})
},
fix: function(t) {

    return t[b.expando] ? t : new b.Event(t)
},
special: {

    load: {

        noBubble: !0
    },
focus: {

    trigger: function() {

        if (this  ! ==   At()  &&  this.focus) return this.focus(), !1
    },
delegateType: "focusin"
},
blur: {

    trigger: function() {

        if (this   == =  At()  &&  this.blur) return this.blur(), !1
    },
delegateType: "focusout"
},
click: {

    trigger: function() {

        if ("checkbox"   == =  this.type  &&  this.click  &&  P(this, "input")) return this.click(), !1
    },
_default: function(t) {

    return P(t.target, "a")
}
},
beforeunload: {

    postDispatch: function(t) {

        void 0  ! ==   t.result  &&  t.originalEvent  &&  (t.originalEvent.returnValue = t.result)
    }
}
}
}, b.removeEvent = function(t, r, e) {

t.removeEventListener  &&  t.removeEventListener(r, e)
}, (b.Event = function(t, r) {

if (!(this instanceof b.Event)) return new b.Event(t, r);
t  &&  t.type ? (this.originalEvent = t, this.type = t.type, this.isDefaultPrevented = t.defaultPrevented  ||  void 0   == =  t.defaultPrevented  &&  !1   == =  t.returnValue ? Tt : St, this.target = t.target  &&  3   == =  t.target.nodeType ? t.target.parentNode : t.target, this.currentTarget = t.currentTarget, this.relatedTarget = t.relatedTarget) : this.type = t, r  &&  b.extend(this, r), this.timeStamp = t  &&  t.timeStamp  ||  b.now(), this[b.expando] = !0
}).prototype = {

constructor: b.Event,
isDefaultPrevented: St,
isPropagationStopped: St,
isImmediatePropagationStopped: St,
isSimulated: !1,
preventDefault: function() {

    var t = this.originalEvent;
    this.isDefaultPrevented = Tt, t  &&  !this.isSimulated  &&  t.preventDefault()
},
stopPropagation: function() {

    var t = this.originalEvent;
    this.isPropagationStopped = Tt, t  &&  !this.isSimulated  &&  t.stopPropagation()
},
stopImmediatePropagation: function() {

    var t = this.originalEvent;
    this.isImmediatePropagationStopped = Tt, t  &&  !this.isSimulated  &&  t.stopImmediatePropagation(), this.stopPropagation()
}
}, b.each({

altKey: !0,
bubbles: !0,
cancelable: !0,
changedTouches: !0,
ctrlKey: !0,
detail: !0,
eventPhase: !0,
metaKey: !0,
pageX: !0,
pageY: !0,
shiftKey: !0,
view: !0,
char: !0,
charCode: !0,
key: !0,
keyCode: !0,
button: !0,
buttons: !0,
clientX: !0,
clientY: !0,
offsetX: !0,
offsetY: !0,
pointerId: !0,
pointerType: !0,
screenX: !0,
screenY: !0,
targetTouches: !0,
toElement: !0,
touches: !0,
which: function(t) {

    var r = t.button;
    return null  ==  t.which  &&  bt.test(t.type) ? null  !=  t.charCode ? t.charCode : t.keyCode : !t.which  &&  void 0  ! ==   r  &&  _t.test(t.type) ? 1 & r ? 1 : 2 & r ? 3 : 4 & r ? 2 : 0 : t.which
}
}, b.event.addProp), b.each({

mouseenter: "mouseover",
mouseleave: "mouseout",
pointerenter: "pointerover",
pointerleave: "pointerout"
}, (function(t, r) {

b.event.special[t] = {

    delegateType: r,
    bindType: r,
    handle: function(t) {

        var e, n = t.relatedTarget,
        i = t.handleObj;
        return n  &&  (n   == =  this  ||  b.contains(this, n))  ||  (t.type = i.origType, e = i.handler.apply(this, arguments), t.type = r), e
    }
}
})), b.fn.extend({

on: function(t, r, e, n) {

    return Ct(this, t, r, e, n)
},
one: function(t, r, e, n) {

    return Ct(this, t, r, e, n, 1)
},
off: function(t, r, e) {

    var n, o;
    if (t  &&  t.preventDefault  &&  t.handleObj) return n = t.handleObj, b(t.delegateTarget).off(n.namespace ? n.origType + "." + n.namespace : n.origType, n.selector, n.handler), this;
    if ("object"   == =  i(t)) {

        for (o in t) this.off(o, r, t[o]);
        return this
    }
return !1  ! ==   r  &&  "function"  !=  typeof r  ||  (e = r, r = void 0), !1   == =  e  &&  (e = St), this.each((function() {

    b.event.remove(this, t, e, r)
}))
}
});
var Mt = /<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,
Dt = /<script|<style|<link/i,
kt = /checked\s*(?:[^=]|=\s*.checked.)/i,
Pt = /^true\/(.*)/,
It = /^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;

function Rt(t, r) {

    return P(t, "table")  &&  P(11  ! ==   r.nodeType ? r : r.firstChild, "tr")  &&  b(">tbody", t)[0]  ||  t
}

function Ot(t) {

    return t.type = (null  ! ==   t.getAttribute("type")) + "/" + t.type, t
}

function Lt(t) {

    var r = Pt.exec(t.type);
    return r ? t.type = r[1] : t.removeAttribute("type"), t
}

function Ft(t, r) {

    var e, n, i, o, a, s, u, l;
    if (1   == =  r.nodeType) {

        if ($.hasData(t)  &&  (o = $.access(t), a = $.set(r, o), l = o.events))
        for (i in delete a.handle, a.events = {
        }, l)
    for (e = 0, n = l[i].length; e < n; e++) b.event.add(r, i, l[i][e]);
    K.hasData(t)  &&  (s = K.access(t), u = b.extend({
    }, s), K.set(r, u))
}
}

function Nt(t, r) {

    var e = r.nodeName.toLowerCase();
    "input"   == =  e  &&  ct.test(t.type) ? r.checked = t.checked : "input"  ! ==   e  &&  "textarea"  ! ==   e  ||  (r.defaultValue = t.defaultValue)
}

function Bt(t, r, e, n) {

    r = c.apply([], r);
    var i, o, a, s, u, l, h = 0,
    d = t.length,
    v = d - 1,
    p = r[0],
    f = b.isFunction(p);
    if (f  ||  d > 1  &&  "string"  ==  typeof p  &&  !x.checkClone  &&  kt.test(p)) return t.each((function(i) {

        var o = t.eq(i);
        f  &&  (r[0] = p.call(this, i, o.html())), Bt(o, r, e, n)
    }));
if (d  &&  (o = (i = yt(r, t[0].ownerDocument, !1, t, n)).firstChild, 1   == =  i.childNodes.length  &&  (i = o), o  ||  n)) {

    for (s = (a = b.map(pt(i, "script"), Ot)).length; h < d; h++) u = i, h  ! ==   v  &&  (u = b.clone(u, !0, !0), s  &&  b.merge(a, pt(u, "script"))), e.call(t[h], u, h);
    if (s)
    for (l = a[a.length - 1].ownerDocument, b.map(a, Lt), h = 0; h < s; h++) u = a[h], dt.test(u.type  ||  "")  &&  !$.access(u, "globalEval")  &&  b.contains(l, u)  &&  (u.src ? b._evalUrl  &&  b._evalUrl(u.src) : y(u.textContent.replace(It, ""), l))
}
return t
}

function Ut(t, r, e) {

    for (var n, i = r ? b.filter(r, t) : t, o = 0; null  !=  (n = i[o]); o++) e  ||  1  ! ==   n.nodeType  ||  b.cleanData(pt(n)), n.parentNode  &&  (e  &&  b.contains(n.ownerDocument, n)  &&  ft(pt(n, "script")), n.parentNode.removeChild(n));
    return t
}
b.extend({

    htmlPrefilter: function(t) {

        return t.replace(Mt, "<$1></$2>")
    },
clone: function(t, r, e) {

    var n, i, o, a, s = t.cloneNode(!0),
    u = b.contains(t.ownerDocument, t);
    if (!(x.noCloneChecked  ||  1  ! ==   t.nodeType  &&  11  ! ==   t.nodeType  ||  b.isXMLDoc(t)))
    for (a = pt(s), n = 0, i = (o = pt(t)).length; n < i; n++) Nt(o[n], a[n]);
    if (r)
    if (e)
    for (o = o  ||  pt(t), a = a  ||  pt(s), n = 0, i = o.length; n < i; n++) Ft(o[n], a[n]);
    else Ft(t, s);
    return (a = pt(s, "script")).length > 0  &&  ft(a, !u  &&  pt(t, "script")), s
},
cleanData: function(t) {

    for (var r, e, n, i = b.event.special, o = 0; void 0  ! ==   (e = t[o]); o++)
    if (q(e)) {

        if (r = e[$.expando]) {

            if (r.events)
            for (n in r.events) i[n] ? b.event.remove(e, n) : b.removeEvent(e, n, r.handle);
            e[$.expando] = void 0
        }
    e[K.expando]  &&  (e[K.expando] = void 0)
}
}
}), b.fn.extend({

detach: function(t) {

    return Ut(this, t, !0)
},
remove: function(t) {

    return Ut(this, t)
},
text: function(t) {

    return Y(this, (function(t) {

        return void 0   == =  t ? b.text(this) : this.empty().each((function() {

            1  ! ==   this.nodeType  &&  11  ! ==   this.nodeType  &&  9  ! ==   this.nodeType  ||  (this.textContent = t)
        }))
}), null, t, arguments.length)
},
append: function() {

    return Bt(this, arguments, (function(t) {

        1  ! ==   this.nodeType  &&  11  ! ==   this.nodeType  &&  9  ! ==   this.nodeType  ||  Rt(this, t).appendChild(t)
    }))
},
prepend: function() {

    return Bt(this, arguments, (function(t) {

        if (1   == =  this.nodeType  ||  11   == =  this.nodeType  ||  9   == =  this.nodeType) {

            var r = Rt(this, t);
            r.insertBefore(t, r.firstChild)
        }
}))
},
before: function() {

    return Bt(this, arguments, (function(t) {

        this.parentNode  &&  this.parentNode.insertBefore(t, this)
    }))
},
after: function() {

    return Bt(this, arguments, (function(t) {

        this.parentNode  &&  this.parentNode.insertBefore(t, this.nextSibling)
    }))
},
empty: function() {

    for (var t, r = 0; null  !=  (t = this[r]); r++) 1   == =  t.nodeType  &&  (b.cleanData(pt(t, !1)), t.textContent = "");
    return this
},
clone: function(t, r) {

    return t = null  !=  t  &&  t, r = null  ==  r ? t : r, this.map((function() {

        return b.clone(this, t, r)
    }))
},
html: function(t) {

    return Y(this, (function(t) {

        var r = this[0]  ||  {
        },
    e = 0,
    n = this.length;
    if (void 0   == =  t  &&  1   == =  r.nodeType) return r.innerHTML;
    if ("string"  ==  typeof t  &&  !Dt.test(t)  &&  !vt[(ht.exec(t)  ||  ["", ""])[1].toLowerCase()]) {

        t = b.htmlPrefilter(t);
        try {

            for (; e < n; e++) 1   == =  (r = this[e]  ||  {
            }).nodeType  &&  (b.cleanData(pt(r, !1)), r.innerHTML = t);
        r = 0
    } catch (t) {
}
}
r  &&  this.empty().append(t)
}), null, t, arguments.length)
},
replaceWith: function() {

    var t = [];
    return Bt(this, arguments, (function(r) {

        var e = this.parentNode;
        b.inArray(this, t) < 0  &&  (b.cleanData(pt(this)), e  &&  e.replaceChild(r, this))
    }), t)
}
}), b.each({

appendTo: "append",
prependTo: "prepend",
insertBefore: "before",
insertAfter: "after",
replaceAll: "replaceWith"
}, (function(t, r) {

b.fn[t] = function(t) {

    for (var e, n = [], i = b(t), o = i.length - 1, a = 0; a  <=  o; a++) e = a   == =  o ? this : this.clone(!0), b(i[a])[r](e), h.apply(n, e.get());
    return this.pushStack(n)
}
}));
var zt = /^margin/,
jt = new RegExp("^(" + rt + ")(?!px)[a-z%]+$", "i"),
Ht = function(t) {

    var r = t.ownerDocument.defaultView;
    return r  &&  r.opener  ||  (r = e), r.getComputedStyle(t)
};

function Gt(t, r, e) {

    var n, i, o, a, s = t.style;
    return (e = e  ||  Ht(t))  &&  (""  ! ==   (a = e.getPropertyValue(r)  ||  e[r])  ||  b.contains(t.ownerDocument, t)  ||  (a = b.style(t, r)), !x.pixelMarginRight()  &&  jt.test(a)  &&  zt.test(r)  &&  (n = s.width, i = s.minWidth, o = s.maxWidth, s.minWidth = s.maxWidth = s.width = a, a = e.width, s.width = n, s.minWidth = i, s.maxWidth = o)), void 0  ! ==   a ? a + "" : a
}

function Vt(t, r) {

    return {

        get: function() {

            if (!t()) return (this.get = r).apply(this, arguments);
            delete this.get
        }
}
}! function() {

function t() {

    if (u) {

        u.style.cssText = "box-sizing:border-box;
        position:relative;
        display:block;
        margin:auto;
        border:1px;
        padding:1px;
        top:1%;
        width:50%", u.innerHTML = "", wt.appendChild(a);
        var t = e.getComputedStyle(u);
        r = "1%"  ! ==   t.top, o = "2px"   == =  t.marginLeft, n = "4px"   == =  t.width, u.style.marginRight = "50%", i = "4px"   == =  t.marginRight, wt.removeChild(a), u = null
    }
}
var r, n, i, o, a = s.createElement("div"),
u = s.createElement("div");
u.style  &&  (u.style.backgroundClip = "content-box", u.cloneNode(!0).style.backgroundClip = "", x.clearCloneStyle = "content-box"   == =  u.style.backgroundClip, a.style.cssText = "border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute", a.appendChild(u), b.extend(x, {

    pixelPosition: function() {

        return t(), r
    },
boxSizingReliable: function() {

    return t(), n
},
pixelMarginRight: function() {

    return t(), i
},
reliableMarginLeft: function() {

    return t(), o
}
}))
}();
var Wt = /^(none|table(?!-c[ea]).+)/,
Xt = /^--/,
Yt = {

    position: "absolute",
    visibility: "hidden",
    display: "block"
},
qt = {

    letterSpacing: "0",
    fontWeight: "400"
},
Jt = ["Webkit", "Moz", "ms"],
$t = s.createElement("div").style;

function Kt(t) {

    var r = b.cssProps[t];
    return r  ||  (r = b.cssProps[t] = function(t) {

        if (t in $t) return t;
        for (var r = t[0].toUpperCase() + t.slice(1), e = Jt.length; e--;)
        if ((t = Jt[e] + r) in $t) return t
    }(t)  ||  t), r
}

function Zt(t, r, e) {

    var n = et.exec(r);
    return n ? Math.max(0, n[2] - (e  ||  0)) + (n[3]  ||  "px") : r
}

function Qt(t, r, e, n, i) {

    var o, a = 0;
    for (o = e   == =  (n ? "border" : "content") ? 4 : "width"   == =  r ? 1 : 0; o < 4; o  +=  2) "margin"   == =  e  &&  (a  +=  b.css(t, e + nt[o], !0, i)), n ? ("content"   == =  e  &&  (a  -=  b.css(t, "padding" + nt[o], !0, i)), "margin"  ! ==   e  &&  (a  -=  b.css(t, "border" + nt[o] + "Width", !0, i))) : (a  +=  b.css(t, "padding" + nt[o], !0, i), "padding"  ! ==   e  &&  (a  +=  b.css(t, "border" + nt[o] + "Width", !0, i)));
    return a
}

function tr(t, r, e) {

    var n, i = Ht(t),
    o = Gt(t, r, i),
    a = "border-box"   == =  b.css(t, "boxSizing", !1, i);
    return jt.test(o) ? o : (n = a  &&  (x.boxSizingReliable()  ||  o   == =  t.style[r]), "auto"   == =  o  &&  (o = t["offset" + r[0].toUpperCase() + r.slice(1)]), (o = parseFloat(o)  ||  0) + Qt(t, r, e  ||  (a ? "border" : "content"), n, i) + "px")
}

function rr(t, r, e, n, i) {

    return new rr.prototype.init(t, r, e, n, i)
}
b.extend({

    cssHooks: {

        opacity: {

            get: function(t, r) {

                if (r) {

                    var e = Gt(t, "opacity");
                    return ""   == =  e ? "1" : e
                }
        }
}
},
cssNumber: {

    animationIterationCount: !0,
    columnCount: !0,
    fillOpacity: !0,
    flexGrow: !0,
    flexShrink: !0,
    fontWeight: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0
},
cssProps: {

    float: "cssFloat"
},
style: function(t, r, e, n) {

    if (t  &&  3  ! ==   t.nodeType  &&  8  ! ==   t.nodeType  &&  t.style) {

        var o, a, s, u = b.camelCase(r),
        l = Xt.test(r),
        c = t.style;
        if (l  ||  (r = Kt(u)), s = b.cssHooks[r]  ||  b.cssHooks[u], void 0   == =  e) return s  &&  "get" in s  &&  void 0  ! ==   (o = s.get(t, !1, n)) ? o : c[r];
        "string"   == =  (a = i(e))  &&  (o = et.exec(e))  &&  o[1]  &&  (e = at(t, r, o), a = "number"), null  !=  e  &&  e  ==  e  &&  ("number"   == =  a  &&  (e  +=  o  &&  o[3]  ||  (b.cssNumber[u] ? "" : "px")), x.clearCloneStyle  ||  ""  ! ==   e  ||  0  ! ==   r.indexOf("background")  ||  (c[r] = "inherit"), s  &&  "set" in s  &&  void 0   == =  (e = s.set(t, e, n))  ||  (l ? c.setProperty(r, e) : c[r] = e))
    }
},
css: function(t, r, e, n) {

    var i, o, a, s = b.camelCase(r);
    return Xt.test(r)  ||  (r = Kt(s)), (a = b.cssHooks[r]  ||  b.cssHooks[s])  &&  "get" in a  &&  (i = a.get(t, !0, e)), void 0   == =  i  &&  (i = Gt(t, r, n)), "normal"   == =  i  &&  r in qt  &&  (i = qt[r]), ""   == =  e  ||  e ? (o = parseFloat(i), !0   == =  e  ||  isFinite(o) ? o  ||  0 : i) : i
}
}), b.each(["height", "width"], (function(t, r) {

b.cssHooks[r] = {

    get: function(t, e, n) {

        if (e) return !Wt.test(b.css(t, "display"))  ||  t.getClientRects().length  &&  t.getBoundingClientRect().width ? tr(t, r, n) : ot(t, Yt, (function() {

            return tr(t, r, n)
        }))
},
set: function(t, e, n) {

    var i, o = n  &&  Ht(t),
    a = n  &&  Qt(t, r, n, "border-box"   == =  b.css(t, "boxSizing", !1, o), o);
    return a  &&  (i = et.exec(e))  &&  "px"  ! ==   (i[3]  ||  "px")  &&  (t.style[r] = e, e = b.css(t, r)), Zt(0, e, a)
}
}
})), b.cssHooks.marginLeft = Vt(x.reliableMarginLeft, (function(t, r) {

if (r) return (parseFloat(Gt(t, "marginLeft"))  ||  t.getBoundingClientRect().left - ot(t, {

    marginLeft: 0
}, (function() {

return t.getBoundingClientRect().left
}))) + "px"
})), b.each({

margin: "",
padding: "",
border: "Width"
}, (function(t, r) {

b.cssHooks[t + r] = {

    expand: function(e) {

        for (var n = 0, i = {
        }, o = "string"  ==  typeof e ? e.split(" ") : [e]; n < 4; n++) i[t + nt[n] + r] = o[n]  ||  o[n - 2]  ||  o[0];
    return i
}
}, zt.test(t)  ||  (b.cssHooks[t + r].set = Zt)
})), b.fn.extend({

css: function(t, r) {

    return Y(this, (function(t, r, e) {

        var n, i, o = {
        },
    a = 0;
    if (Array.isArray(r)) {

        for (n = Ht(t), i = r.length; a < i; a++) o[r[a]] = b.css(t, r[a], !1, n);
        return o
    }
return void 0  ! ==   e ? b.style(t, r, e) : b.css(t, r)
}), t, r, arguments.length > 1)
}
}), b.Tween = rr, rr.prototype = {

constructor: rr,
init: function(t, r, e, n, i, o) {

    this.elem = t, this.prop = e, this.easing = i  ||  b.easing._default, this.options = r, this.start = this.now = this.cur(), this.end = n, this.unit = o  ||  (b.cssNumber[e] ? "" : "px")
},
cur: function() {

    var t = rr.propHooks[this.prop];
    return t  &&  t.get ? t.get(this) : rr.propHooks._default.get(this)
},
run: function(t) {

    var r, e = rr.propHooks[this.prop];
    return this.options.duration ? this.pos = r = b.easing[this.easing](t, this.options.duration * t, 0, 1, this.options.duration) : this.pos = r = t, this.now = (this.end - this.start) * r + this.start, this.options.step  &&  this.options.step.call(this.elem, this.now, this), e  &&  e.set ? e.set(this) : rr.propHooks._default.set(this), this
}
}, rr.prototype.init.prototype = rr.prototype, rr.propHooks = {

_default: {

    get: function(t) {

        var r;
        return 1  ! ==   t.elem.nodeType  ||  null  !=  t.elem[t.prop]  &&  null  ==  t.elem.style[t.prop] ? t.elem[t.prop] : (r = b.css(t.elem, t.prop, ""))  &&  "auto"  ! ==   r ? r : 0
    },
set: function(t) {

    b.fx.step[t.prop] ? b.fx.step[t.prop](t) : 1  ! ==   t.elem.nodeType  ||  null  ==  t.elem.style[b.cssProps[t.prop]]  &&  !b.cssHooks[t.prop] ? t.elem[t.prop] = t.now : b.style(t.elem, t.prop, t.now + t.unit)
}
}
}, rr.propHooks.scrollTop = rr.propHooks.scrollLeft = {

set: function(t) {

    t.elem.nodeType  &&  t.elem.parentNode  &&  (t.elem[t.prop] = t.now)
}
}, b.easing = {

linear: function(t) {

    return t
},
swing: function(t) {

    return .5 - Math.cos(t * Math.PI) / 2
},
_default: "swing"
}, (b.fx = rr.prototype.init).step = {
};
var er, nr, ir = /^(?:toggle|show|hide)$/,
or = /queueHooks$/;

function ar() {

    nr  &&  (!1   == =  s.hidden  &&  e.requestAnimationFrame ? e.requestAnimationFrame(ar) : e.setTimeout(ar, b.fx.interval), b.fx.tick())
}

function sr() {

    return e.setTimeout((function() {

        er = void 0
    })), er = b.now()
}

function ur(t, r) {

    var e, n = 0,
    i = {

        height: t
    };
for (r = r ? 1 : 0; n < 4; n  +=  2 - r) i["margin" + (e = nt[n])] = i["padding" + e] = t;
return r  &&  (i.opacity = i.width = t), i
}

function lr(t, r, e) {

    for (var n, i = (cr.tweeners[r]  ||  []).concat(cr.tweeners["*"]), o = 0, a = i.length; o < a; o++)
    if (n = i[o].call(e, r, t)) return n
}

function cr(t, r, e) {

    var n, i, o = 0,
    a = cr.prefilters.length,
    s = b.Deferred().always((function() {

        delete u.elem
    })),
u = function() {

    if (i) return !1;
    for (var r = er  ||  sr(), e = Math.max(0, l.startTime + l.duration - r), n = 1 - (e / l.duration  ||  0), o = 0, a = l.tweens.length; o < a; o++) l.tweens[o].run(n);
    return s.notifyWith(t, [l, n, e]), n < 1  &&  a ? e : (a  ||  s.notifyWith(t, [l, 1, 0]), s.resolveWith(t, [l]), !1)
},
l = s.promise({

    elem: t,
    props: b.extend({
    }, r),
opts: b.extend(!0, {

    specialEasing: {
    },
easing: b.easing._default
}, e),
originalProperties: r,
originalOptions: e,
startTime: er  ||  sr(),
duration: e.duration,
tweens: [],
createTween: function(r, e) {

    var n = b.Tween(t, l.opts, r, e, l.opts.specialEasing[r]  ||  l.opts.easing);
    return l.tweens.push(n), n
},
stop: function(r) {

    var e = 0,
    n = r ? l.tweens.length : 0;
    if (i) return this;
    for (i = !0; e < n; e++) l.tweens[e].run(1);
    return r ? (s.notifyWith(t, [l, 1, 0]), s.resolveWith(t, [l, r])) : s.rejectWith(t, [l, r]), this
}
}),
c = l.props;
for (function(t, r) {

    var e, n, i, o, a;
    for (e in t)
    if (i = r[n = b.camelCase(e)], o = t[e], Array.isArray(o)  &&  (i = o[1], o = t[e] = o[0]), e  ! ==   n  &&  (t[n] = o, delete t[e]), (a = b.cssHooks[n])  &&  "expand" in a)
    for (e in o = a.expand(o), delete t[n], o) e in t  ||  (t[e] = o[e], r[e] = i);

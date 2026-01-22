/**
 * Module: module_128795
 * Original ID: 128795
 */

function(e, t, n) {

    var r,
    i,
    o;
    e = n.nmd(e);
    var a,
    u = n(194243);
    "undefined"  !=  typeof self  &&  self,
    a = function(e) {

        return function() {

            var t = {

                7403: function(e, t, n) {

                    "use strict";
                    n.d(t, {

                        default: function() {

                            return M
                        }
                });
            var r = n(4087),
            i = n.n(r),
            o = function(e) {

                return new RegExp(/<[a-z][\s\S]*>/i).test(e)
            },
        a = function(e, t) {

            return Math.floor(Math.random() * (t - e + 1)) + e
        },
    s = "TYPE_CHARACTER",
    l = "REMOVE_CHARACTER",
    c = "REMOVE_ALL",
    f = "REMOVE_LAST_VISIBLE_NODE",
    d = "PAUSE_FOR",
    p = "CALL_FUNCTION",
    h = "ADD_HTML_TAG_ELEMENT",
    v = "CHANGE_DELETE_SPEED",
    m = "CHANGE_DELAY",
    g = "CHANGE_CURSOR",
    b = "PASTE_STRING",
    y = "HTML_TAG";

    function A(e) {

        return A = "function"  ==  typeof Symbol  &&  "symbol"  ==  u(Symbol.iterator) ? function(e) {

            return u(e)
        } : function(e) {

        return e  &&  "function"  ==  typeof Symbol  &&  e.constructor   == =  Symbol  &&  e  ! ==   Symbol.prototype ? "symbol" : u(e)
    },
A(e)
}

function _(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var r = Object.getOwnPropertySymbols(e);
        t  &&  (r = r.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, r)
}
return n
}

function w(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? _(Object(n), !0).forEach((function(t) {

        S(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : _(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function x(e) {

    return function(e) {

        if (Array.isArray(e)) return E(e)
    }(e)  ||  function(e) {

    if ("undefined"  !=  typeof Symbol  &&  null  !=  e[Symbol.iterator]  ||  null  !=  e["@@iterator"]) return Array.from(e)
}(e)  ||  function(e, t) {

if (e) {

    if ("string"  ==  typeof e) return E(e, t);
    var n = Object.prototype.toString.call(e).slice(8, -1);
    return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name),
    "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? E(e, t) : void 0
}
}(e)  ||  function() {

throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}()
}

function E(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, r = new Array(t); n < t; n++) r[n] = e[n];
    return r
}

function S(e, t, n) {

    return (t = O(t)) in e ? Object.defineProperty(e, t, {

        value: n,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = n,
e
}

function O(e) {

    var t = function(e, t) {

        if ("object"  ! ==   A(e)  ||  null   == =  e) return e;
        var n = e[Symbol.toPrimitive];
        if (void 0  ! ==   n) {

            var r = n.call(e, "string");
            if ("object"  ! ==   A(r)) return r;
            throw new TypeError("@@toPrimitive must return a primitive value.")
        }
    return String(e)
}(e);
return "symbol"   == =  A(t) ? t : String(t)
}
var M = function() {

    function e(t, n) {

        var u = this;
        if (function(e, t) {

            if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
        }(this, e), S(this, "state", {

        cursorAnimation: null,
        lastFrameTime: null,
        pauseUntil: null,
        eventQueue: [],
        eventLoop: null,
        eventLoopPaused: !1,
        reverseCalledEvents: [],
        calledEvents: [],
        visibleNodes: [],
        initialOptions: null,
        elements: {

            container: null,
            wrapper: document.createElement("span"),
            cursor: document.createElement("span")
        }
}), S(this, "options", {

strings: null,
cursor: "|",
delay: "natural",
pauseFor: 1500,
deleteSpeed: "natural",
loop: !1,
autoStart: !1,
devMode: !1,
skipAddStyles: !1,
wrapperClassName: "Typewriter__wrapper",
cursorClassName: "Typewriter__cursor",
stringSplitter: null,
onCreateTextNode: null,
onRemoveNode: null
}), S(this, "setupWrapperElement", (function() {

u.state.elements.container  &&  (u.state.elements.wrapper.className = u.options.wrapperClassName, u.state.elements.cursor.className = u.options.cursorClassName, u.state.elements.cursor.innerHTML = u.options.cursor, u.state.elements.container.innerHTML = "", u.state.elements.container.appendChild(u.state.elements.wrapper), u.state.elements.container.appendChild(u.state.elements.cursor))
})), S(this, "start", (function() {

return u.state.eventLoopPaused = !1, u.runEventLoop(), u
})), S(this, "pause", (function() {

return u.state.eventLoopPaused = !0, u
})), S(this, "stop", (function() {

return u.state.eventLoop  &&  ((0, r.cancel)(u.state.eventLoop), u.state.eventLoop = null), u
})), S(this, "pauseFor", (function(e) {

return u.addEventToQueue(d, {

    ms: e
}), u
})), S(this, "typeOutAllStrings", (function() {

return "string"  ==  typeof u.options.strings ? (u.typeString(u.options.strings).pauseFor(u.options.pauseFor), u) : (u.options.strings.forEach((function(e) {

    u.typeString(e).pauseFor(u.options.pauseFor).deleteAll(u.options.deleteSpeed)
})), u)
})), S(this, "typeString", (function(e) {

var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : null;
if (o(e)) return u.typeOutHTMLString(e, t);
if (e) {

    var n = (u.options  ||  {
    }).stringSplitter,
r = "function"  ==  typeof n ? n(e) : e.split("");
u.typeCharacters(r, t)
}
return u
})), S(this, "pasteString", (function(e) {

var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : null;
return o(e) ? u.typeOutHTMLString(e, t, !0) : (e  &&  u.addEventToQueue(b, {

    character: e,
    node: t
}), u)
})), S(this, "typeOutHTMLString", (function(e) {

var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : null,
n = arguments.length > 2 ? arguments[2] : void 0,
r = function(e) {

    var t = document.createElement("div");
    return t.innerHTML = e, t.childNodes
}(e);
if (r.length > 0)
for (var i = 0; i < r.length; i++) {

    var o = r[i],
    a = o.innerHTML;
    o  &&  3  ! ==   o.nodeType ? (o.innerHTML = "", u.addEventToQueue(h, {

        node: o,
        parentNode: t
    }), n ? u.pasteString(a, o) : u.typeString(a, o)) : o.textContent  &&  (n ? u.pasteString(o.textContent, t) : u.typeString(o.textContent, t))
}
return u
})), S(this, "deleteAll", (function() {

var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : "natural";
return u.addEventToQueue(c, {

    speed: e
}), u
})), S(this, "changeDeleteSpeed", (function(e) {

if (!e) throw new Error("Must provide new delete speed");
return u.addEventToQueue(v, {

    speed: e
}), u
})), S(this, "changeDelay", (function(e) {

if (!e) throw new Error("Must provide new delay");
return u.addEventToQueue(m, {

    delay: e
}), u
})), S(this, "changeCursor", (function(e) {

if (!e) throw new Error("Must provide new cursor");
return u.addEventToQueue(g, {

    cursor: e
}), u
})), S(this, "deleteChars", (function(e) {

if (!e) throw new Error("Must provide amount of characters to delete");
for (var t = 0; t < e; t++) u.addEventToQueue(l);
return u
})), S(this, "callFunction", (function(e, t) {

if (!e  ||  "function"  !=  typeof e) throw new Error("Callback must be a function");
return u.addEventToQueue(p, {

    cb: e,
    thisArg: t
}), u
})), S(this, "typeCharacters", (function(e) {

var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : null;
if (!e  ||  !Array.isArray(e)) throw new Error("Characters must be an array");
return e.forEach((function(e) {

    u.addEventToQueue(s, {

        character: e,
        node: t
    })
})), u
})), S(this, "removeCharacters", (function(e) {

if (!e  ||  !Array.isArray(e)) throw new Error("Characters must be an array");
return e.forEach((function() {

    u.addEventToQueue(l)
})), u
})), S(this, "addEventToQueue", (function(e, t) {

var n = arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2];
return u.addEventToStateProperty(e, t, n, "eventQueue")
})), S(this, "addReverseCalledEvent", (function(e, t) {

var n = arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2];
return u.options.loop ? u.addEventToStateProperty(e, t, n, "reverseCalledEvents") : u
})), S(this, "addEventToStateProperty", (function(e, t) {

var n = arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2],
r = arguments.length > 3 ? arguments[3] : void 0,
i = {

    eventName: e,
    eventArgs: t  ||  {
    }
};
return u.state[r] = n ? [i].concat(x(u.state[r])) : [].concat(x(u.state[r]), [i]), u
})), S(this, "runEventLoop", (function() {

u.state.lastFrameTime  ||  (u.state.lastFrameTime = Date.now());
var e = Date.now(),
t = e - u.state.lastFrameTime;
if (!u.state.eventQueue.length) {

    if (!u.options.loop) return;
    u.state.eventQueue = x(u.state.calledEvents), u.state.calledEvents = [], u.options = w({
    }, u.state.initialOptions)
}
if (u.state.eventLoop = i()(u.runEventLoop), !u.state.eventLoopPaused) {

    if (u.state.pauseUntil) {

        if (e < u.state.pauseUntil) return;
        u.state.pauseUntil = null
    }
var n, r = x(u.state.eventQueue),
o = r.shift();
if (!(t  <=  (n = o.eventName   == =  f  ||  o.eventName   == =  l ? "natural"   == =  u.options.deleteSpeed ? a(40, 80) : u.options.deleteSpeed : "natural"   == =  u.options.delay ? a(120, 160) : u.options.delay))) {

    var A = o.eventName,
    _ = o.eventArgs;
    switch (u.logInDevMode({

        currentEvent: o,
        state: u.state,
        delay: n
    }), A) {

    case b:
    case s:
    var E = _.character,
    S = _.node,
    O = document.createTextNode(E),
    M = O;
    u.options.onCreateTextNode  &&  "function"  ==  typeof u.options.onCreateTextNode  &&  (M = u.options.onCreateTextNode(E, O)), M  &&  (S ? S.appendChild(M) : u.state.elements.wrapper.appendChild(M)), u.state.visibleNodes = [].concat(x(u.state.visibleNodes), [{

            type: "TEXT_NODE",
            character: E,
            node: M
        }]);
break;
case l:
r.unshift({

    eventName: f,
    eventArgs: {

        removingCharacterNode: !0
    }
});
break;
case d:
var P = o.eventArgs.ms;
u.state.pauseUntil = Date.now() + parseInt(P);
break;
case p:
var T = o.eventArgs,
C = T.cb,
j = T.thisArg;
C.call(j, {

    elements: u.state.elements
});
break;
case h:
var k = o.eventArgs,
N = k.node,
R = k.parentNode;
R ? R.appendChild(N) : u.state.elements.wrapper.appendChild(N), u.state.visibleNodes = [].concat(x(u.state.visibleNodes), [{

        type: y,
        node: N,
        parentNode: R  ||  u.state.elements.wrapper
    }]);
break;
case c:
var I = u.state.visibleNodes,
D = _.speed,
F = [];
D  &&  F.push({

    eventName: v,
    eventArgs: {

        speed: D,
        temp: !0
    }
});
for (var L = 0, B = I.length; L < B; L++) F.push({

    eventName: f,
    eventArgs: {

        removingCharacterNode: !1
    }
});
D  &&  F.push({

    eventName: v,
    eventArgs: {

        speed: u.options.deleteSpeed,
        temp: !0
    }
}), r.unshift.apply(r, F);
break;
case f:
var H = o.eventArgs.removingCharacterNode;
if (u.state.visibleNodes.length) {

    var U = u.state.visibleNodes.pop(),
    z = U.type,
    Q = U.node,
    Y = U.character;
    u.options.onRemoveNode  &&  "function"  ==  typeof u.options.onRemoveNode  &&  u.options.onRemoveNode({

        node: Q,
        character: Y
    }), Q  &&  Q.parentNode.removeChild(Q), z   == =  y  &&  H  &&  r.unshift({

    eventName: f,
    eventArgs: {
    }
})
}
break;
case v:
u.options.deleteSpeed = o.eventArgs.speed;
break;
case m:
u.options.delay = o.eventArgs.delay;
break;
case g:
u.options.cursor = o.eventArgs.cursor, u.state.elements.cursor.innerHTML = o.eventArgs.cursor
}
u.options.loop  &&  (o.eventName   == =  f  ||  o.eventArgs  &&  o.eventArgs.temp  ||  (u.state.calledEvents = [].concat(x(u.state.calledEvents), [o]))), u.state.eventQueue = r, u.state.lastFrameTime = e
}
}
})), t)
if ("string"  ==  typeof t) {

    var A = document.querySelector(t);
    if (!A) throw new Error("Could not find container element");
    this.state.elements.container = A
} else this.state.elements.container = t;
n  &&  (this.options = w(w({
}, this.options), n)),
this.state.initialOptions = w({
}, this.options),
this.init()
}
var t,
n;
return t = e,
(n = [{

        key: "init",
        value: function() {

            var e;
            this.setupWrapperElement(), this.addEventToQueue(g, {

                cursor: this.options.cursor
            }, !0), this.addEventToQueue(c, null, !0), !window  ||  window.___TYPEWRITER_JS_STYLES_ADDED___  ||  this.options.skipAddStyles  ||  ((e = document.createElement("style")).appendChild(document.createTextNode(".Typewriter__cursor{
            -webkit-animation:Typewriter-cursor 1s infinite;
            animation:Typewriter-cursor 1s infinite;
            margin-left:1px
        }@-webkit-keyframes Typewriter-cursor{
        0%{
            opacity:0
        }50%{
        opacity:1
    }100%{
    opacity:0
}}@keyframes Typewriter-cursor{
0%{
    opacity:0
}50%{
opacity:1
}100%{
opacity:0
}}")), document.head.appendChild(e), window.___TYPEWRITER_JS_STYLES_ADDED___ = !0), !0   == =  this.options.autoStart  &&  this.options.strings  &&  this.typeOutAllStrings().start()
}
}, {

key: "logInDevMode",
value: function(e) {

    this.options.devMode
}
}])  &&  function(e, t) {

for (var n = 0; n < t.length; n++) {

    var r = t[n];
    r.enumerable = r.enumerable  ||  !1,
    r.configurable = !0,
    "value" in r  &&  (r.writable = !0),
    Object.defineProperty(e, O(r.key), r)
}
}(t.prototype, n),
Object.defineProperty(t, "prototype", {

    writable: !1
}),
e
}()
},
8552: function(e, t, n) {

    var r = n(852)(n(5639), "DataView");
    e.exports = r
},
1989: function(e, t, n) {

    var r = n(1789),
    i = n(401),
    o = n(7667),
    a = n(1327),
    u = n(1866);

    function s(e) {

        var t = -1,
        n = null  ==  e ? 0 : e.length;
        for (this.clear(); ++t < n;) {

            var r = e[t];
            this.set(r[0], r[1])
        }
}
s.prototype.clear = r,
s.prototype.delete = i,
s.prototype.get = o,
s.prototype.has = a,
s.prototype.set = u,
e.exports = s
},
8407: function(e, t, n) {

    var r = n(7040),
    i = n(4125),
    o = n(2117),
    a = n(7518),
    u = n(4705);

    function s(e) {

        var t = -1,
        n = null  ==  e ? 0 : e.length;
        for (this.clear(); ++t < n;) {

            var r = e[t];
            this.set(r[0], r[1])
        }
}
s.prototype.clear = r,
s.prototype.delete = i,
s.prototype.get = o,
s.prototype.has = a,
s.prototype.set = u,
e.exports = s
},
7071: function(e, t, n) {

    var r = n(852)(n(5639), "Map");
    e.exports = r
},
3369: function(e, t, n) {

    var r = n(4785),
    i = n(1285),
    o = n(6e3),
    a = n(9916),
    u = n(5265);

    function s(e) {

        var t = -1,
        n = null  ==  e ? 0 : e.length;
        for (this.clear(); ++t < n;) {

            var r = e[t];
            this.set(r[0], r[1])
        }
}
s.prototype.clear = r,
s.prototype.delete = i,
s.prototype.get = o,
s.prototype.has = a,
s.prototype.set = u,
e.exports = s
},
3818: function(e, t, n) {

    var r = n(852)(n(5639), "Promise");
    e.exports = r
},
8525: function(e, t, n) {

    var r = n(852)(n(5639), "Set");
    e.exports = r
},
8668: function(e, t, n) {

    var r = n(3369),
    i = n(619),
    o = n(2385);

    function a(e) {

        var t = -1,
        n = null  ==  e ? 0 : e.length;
        for (this.__data__ = new r; ++t < n;) this.add(e[t])
    }
a.prototype.add = a.prototype.push = i,
a.prototype.has = o,
e.exports = a
},
6384: function(e, t, n) {

    var r = n(8407),
    i = n(7465),
    o = n(3779),
    a = n(7599),
    u = n(4758),
    s = n(4309);

    function l(e) {

        var t = this.__data__ = new r(e);
        this.size = t.size
    }
l.prototype.clear = i,
l.prototype.delete = o,
l.prototype.get = a,
l.prototype.has = u,
l.prototype.set = s,
e.exports = l
},
2705: function(e, t, n) {

    var r = n(5639).Symbol;
    e.exports = r
},
1149: function(e, t, n) {

    var r = n(5639).Uint8Array;
    e.exports = r
},
577: function(e, t, n) {

    var r = n(852)(n(5639), "WeakMap");
    e.exports = r
},
4963: function(e) {

    e.exports = function(e, t) {

        for (var n = -1, r = null  ==  e ? 0 : e.length, i = 0, o = []; ++n < r;) {

            var a = e[n];
            t(a, n, e)  &&  (o[i++] = a)
        }
    return o
}
},
4636: function(e, t, n) {

    var r = n(2545),
    i = n(5694),
    o = n(1469),
    a = n(4144),
    u = n(5776),
    s = n(6719),
    l = Object.prototype.hasOwnProperty;
    e.exports = function(e, t) {

        var n = o(e),
        c = !n  &&  i(e),
        f = !n  &&  !c  &&  a(e),
        d = !n  &&  !c  &&  !f  &&  s(e),
        p = n  ||  c  ||  f  ||  d,
        h = p ? r(e.length, String) : [],
        v = h.length;
        for (var m in e) !t  &&  !l.call(e, m)  ||  p  &&  ("length"  ==  m  ||  f  &&  ("offset"  ==  m  ||  "parent"  ==  m)  ||  d  &&  ("buffer"  ==  m  ||  "byteLength"  ==  m  ||  "byteOffset"  ==  m)  ||  u(m, v))  ||  h.push(m);
        return h
    }
},
2488: function(e) {

    e.exports = function(e, t) {

        for (var n = -1, r = t.length, i = e.length; ++n < r;) e[i + n] = t[n];
        return e
    }
},
2908: function(e) {

    e.exports = function(e, t) {

        for (var n = -1, r = null  ==  e ? 0 : e.length; ++n < r;)
        if (t(e[n], n, e)) return !0;
        return !1
    }
},
8470: function(e, t, n) {

    var r = n(7813);
    e.exports = function(e, t) {

        for (var n = e.length; n--;)
        if (r(e[n][0], t)) return n;
        return -1
    }
},
8866: function(e, t, n) {

    var r = n(2488),
    i = n(1469);
    e.exports = function(e, t, n) {

        var o = t(e);
        return i(e) ? o : r(o, n(e))
    }
},
4239: function(e, t, n) {

    var r = n(2705),
    i = n(9607),
    o = n(2333),
    a = r ? r.toStringTag : void 0;
    e.exports = function(e) {

        return null  ==  e ? void 0   == =  e ? "[object Undefined]" : "[object Null]" : a  &&  a in Object(e) ? i(e) : o(e)
    }
},
9454: function(e, t, n) {

    var r = n(4239),
    i = n(7005);
    e.exports = function(e) {

        return i(e)  &&  "[object Arguments]"  ==  r(e)
    }
},
939: function(e, t, n) {

    var r = n(2492),
    i = n(7005);
    e.exports = function e(t, n, o, a, u) {

        return t   == =  n  ||  (null  ==  t  ||  null  ==  n  ||  !i(t)  &&  !i(n) ? t  !=  t  &&  n  !=  n : r(t, n, o, a, e, u))
    }
},
2492: function(e, t, n) {

    var r = n(6384),
    i = n(7114),
    o = n(8351),
    a = n(6096),
    u = n(4160),
    s = n(1469),
    l = n(4144),
    c = n(6719),
    f = "[object Arguments]",
    d = "[object Array]",
    p = "[object Object]",
    h = Object.prototype.hasOwnProperty;
    e.exports = function(e, t, n, v, m, g) {

        var b = s(e),
        y = s(t),
        A = b ? d : u(e),
        _ = y ? d : u(t),
        w = (A = A  ==  f ? p : A)  ==  p,
        x = (_ = _  ==  f ? p : _)  ==  p,
        E = A  ==  _;
        if (E  &&  l(e)) {

            if (!l(t)) return !1;
            b = !0,
            w = !1
        }
    if (E  &&  !w) return g  ||  (g = new r),
    b  ||  c(e) ? i(e, t, n, v, m, g) : o(e, t, A, n, v, m, g);
    if (!(1 & n)) {

        var S = w  &&  h.call(e, "__wrapped__"),
        O = x  &&  h.call(t, "__wrapped__");
        if (S  ||  O) {

            var M = S ? e.value() : e,
            P = O ? t.value() : t;
            return g  ||  (g = new r),
            m(M, P, n, v, g)
        }
}
return !!E  &&  (g  ||  (g = new r), a(e, t, n, v, m, g))
}
},
8458: function(e, t, n) {

    var r = n(3560),
    i = n(5346),
    o = n(3218),
    a = n(346),
    u = /^\[object .+?Constructor\]$/,
    s = Function.prototype,
    l = Object.prototype,
    c = s.toString,
    f = l.hasOwnProperty,
    d = RegExp("^" + c.call(f).replace(/[\\^$.*+?()[\]{
        }|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
e.exports = function(e) {

    return !(!o(e)  ||  i(e))  &&  (r(e) ? d : u).test(a(e))
}
},
8749: function(e, t, n) {

    var r = n(4239),
    i = n(1780),
    o = n(7005),
    a = {
    };
a["[object Float32Array]"] = a["[object Float64Array]"] = a["[object Int8Array]"] = a["[object Int16Array]"] = a["[object Int32Array]"] = a["[object Uint8Array]"] = a["[object Uint8ClampedArray]"] = a["[object Uint16Array]"] = a["[object Uint32Array]"] = !0, a["[object Arguments]"] = a["[object Array]"] = a["[object ArrayBuffer]"] = a["[object Boolean]"] = a["[object DataView]"] = a["[object Date]"] = a["[object Error]"] = a["[object Function]"] = a["[object Map]"] = a["[object Number]"] = a["[object Object]"] = a["[object RegExp]"] = a["[object Set]"] = a["[object String]"] = a["[object WeakMap]"] = !1, e.exports = function(e) {

    return o(e)  &&  i(e.length)  &&  !!a[r(e)]
}
},
280: function(e, t, n) {

    var r = n(5726),
    i = n(6916),
    o = Object.prototype.hasOwnProperty;
    e.exports = function(e) {

        if (!r(e)) return i(e);
        var t = [];
        for (var n in Object(e)) o.call(e, n)  &&  "constructor"  !=  n  &&  t.push(n);
        return t
    }
},
2545: function(e) {

    e.exports = function(e, t) {

        for (var n = -1, r = Array(e); ++n < e;) r[n] = t(n);
        return r
    }
},
1717: function(e) {

    e.exports = function(e) {

        return function(t) {

            return e(t)
        }
}
},
4757: function(e) {

    e.exports = function(e, t) {

        return e.has(t)
    }
},
4429: function(e, t, n) {

    var r = n(5639)["__core-js_shared__"];
    e.exports = r
},
7114: function(e, t, n) {

    var r = n(8668),
    i = n(2908),
    o = n(4757);
    e.exports = function(e, t, n, a, u, s) {

        var l = 1 & n,
        c = e.length,
        f = t.length;
        if (c  !=  f  &&  !(l  &&  f > c)) return !1;
        var d = s.get(e),
        p = s.get(t);
        if (d  &&  p) return d  ==  t  &&  p  ==  e;
        var h = -1,
        v = !0,
        m = 2 & n ? new r : void 0;
        for (s.set(e, t), s.set(t, e); ++h < c;) {

            var g = e[h],
            b = t[h];
            if (a) var y = l ? a(b, g, h, t, e, s) : a(g, b, h, e, t, s);
            if (void 0  ! ==   y) {

                if (y) continue;
                v = !1;
                break
            }
        if (m) {

            if (!i(t, (function(e, t) {

                if (!o(m, t)  &&  (g   == =  e  ||  u(g, e, n, a, s))) return m.push(t)
            }))) {

            v = !1;
            break
        }
} else if (g  ! ==   b  &&  !u(g, b, n, a, s)) {

v = !1;
break
}
}
return s.delete(e), s.delete(t), v
}
},
8351: function(e, t, n) {

    var r = n(2705),
    i = n(1149),
    o = n(7813),
    a = n(7114),
    u = n(8776),
    s = n(1814),
    l = r ? r.prototype : void 0,
    c = l ? l.valueOf : void 0;
    e.exports = function(e, t, n, r, l, f, d) {

        switch (n) {

            case "[object DataView]":
            if (e.byteLength  !=  t.byteLength  ||  e.byteOffset  !=  t.byteOffset) return !1;
            e = e.buffer, t = t.buffer;
            case "[object ArrayBuffer]":
            return !(e.byteLength  !=  t.byteLength  ||  !f(new i(e), new i(t)));
            case "[object Boolean]":
            case "[object Date]":
            case "[object Number]":
            return o(+e, +t);
            case "[object Error]":
            return e.name  ==  t.name  &&  e.message  ==  t.message;
            case "[object RegExp]":
            case "[object String]":
            return e  ==  t + "";
            case "[object Map]":
            var p = u;
            case "[object Set]":
            var h = 1 & r;
            if (p  ||  (p = s), e.size  !=  t.size  &&  !h) return !1;
            var v = d.get(e);
            if (v) return v  ==  t;
            r |= 2, d.set(e, t);
            var m = a(p(e), p(t), r, l, f, d);
            return d.delete(e), m;
            case "[object Symbol]":
            if (c) return c.call(e)  ==  c.call(t)
        }
    return !1
}
},
6096: function(e, t, n) {

    var r = n(8234),
    i = Object.prototype.hasOwnProperty;
    e.exports = function(e, t, n, o, a, u) {

        var s = 1 & n,
        l = r(e),
        c = l.length;
        if (c  !=  r(t).length  &&  !s) return !1;
        for (var f = c; f--;) {

            var d = l[f];
            if (!(s ? d in t : i.call(t, d))) return !1
        }
    var p = u.get(e),
    h = u.get(t);
    if (p  &&  h) return p  ==  t  &&  h  ==  e;
    var v = !0;
    u.set(e, t), u.set(t, e);
    for (var m = s; ++f < c;) {

        var g = e[d = l[f]],
        b = t[d];
        if (o) var y = s ? o(b, g, d, t, e, u) : o(g, b, d, e, t, u);
        if (!(void 0   == =  y ? g   == =  b  ||  a(g, b, n, o, u) : y)) {

            v = !1;
            break
        }
    m  ||  (m = "constructor"  ==  d)
}
if (v  &&  !m) {

    var A = e.constructor,
    _ = t.constructor;
    A  ==  _  ||  !("constructor" in e)  ||  !("constructor" in t)  ||  "function"  ==  typeof A  &&  A instanceof A  &&  "function"  ==  typeof _  &&  _ instanceof _  ||  (v = !1)
}
return u.delete(e), u.delete(t), v
}
},
1957: function(e, t, n) {

    var r = "object"  ==  u(n.g)  &&  n.g  &&  n.g.Object   == =  Object  &&  n.g;
    e.exports = r
},
8234: function(e, t, n) {

    var r = n(8866),
    i = n(9551),
    o = n(3674);
    e.exports = function(e) {

        return r(e, o, i)
    }
},
5050: function(e, t, n) {

    var r = n(7019);
    e.exports = function(e, t) {

        var n = e.__data__;
        return r(t) ? n["string"  ==  typeof t ? "string" : "hash"] : n.map
    }
},
852: function(e, t, n) {

    var r = n(8458),
    i = n(7801);
    e.exports = function(e, t) {

        var n = i(e, t);
        return r(n) ? n : void 0
    }
},
9607: function(e, t, n) {

    var r = n(2705),
    i = Object.prototype,
    o = i.hasOwnProperty,
    a = i.toString,
    u = r ? r.toStringTag : void 0;
    e.exports = function(e) {

        var t = o.call(e, u),
        n = e[u];
        try {

            e[u] = void 0;
            var r = !0
        } catch (e) {
    }
var i = a.call(e);
return r  &&  (t ? e[u] = n : delete e[u]), i
}
},
9551: function(e, t, n) {

    var r = n(4963),
    i = n(479),
    o = Object.prototype.propertyIsEnumerable,
    a = Object.getOwnPropertySymbols,
    u = a ? function(e) {

        return null  ==  e ? [] : (e = Object(e), r(a(e), (function(t) {

            return o.call(e, t)
        })))
} : i;
e.exports = u
},
4160: function(e, t, n) {

    var r = n(8552),
    i = n(7071),
    o = n(3818),
    a = n(8525),
    u = n(577),
    s = n(4239),
    l = n(346),
    c = "[object Map]",
    f = "[object Promise]",
    d = "[object Set]",
    p = "[object WeakMap]",
    h = "[object DataView]",
    v = l(r),
    m = l(i),
    g = l(o),
    b = l(a),
    y = l(u),
    A = s;
    (r  &&  A(new r(new ArrayBuffer(1)))  !=  h  ||  i  &&  A(new i)  !=  c  ||  o  &&  A(o.resolve())  !=  f  ||  a  &&  A(new a)  !=  d  ||  u  &&  A(new u)  !=  p)  &&  (A = function(e) {

        var t = s(e),
        n = "[object Object]"  ==  t ? e.constructor : void 0,
        r = n ? l(n) : "";
        if (r) switch (r) {

            case v:
            return h;
            case m:
            return c;
            case g:
            return f;
            case b:
            return d;
            case y:
            return p
        }
    return t
}), e.exports = A
},
7801: function(e) {

    e.exports = function(e, t) {

        return null  ==  e ? void 0 : e[t]
    }
},
1789: function(e, t, n) {

    var r = n(4536);
    e.exports = function() {

        this.__data__ = r ? r(null) : {
        }, this.size = 0
}
},
401: function(e) {

    e.exports = function(e) {

        var t = this.has(e)  &&  delete this.__data__[e];
        return this.size  -=  t ? 1 : 0, t
    }
},
7667: function(e, t, n) {

    var r = n(4536),
    i = Object.prototype.hasOwnProperty;
    e.exports = function(e) {

        var t = this.__data__;
        if (r) {

            var n = t[e];
            return "__lodash_hash_undefined__"   == =  n ? void 0 : n
        }
    return i.call(t, e) ? t[e] : void 0
}
},
1327: function(e, t, n) {

    var r = n(4536),
    i = Object.prototype.hasOwnProperty;
    e.exports = function(e) {

        var t = this.__data__;
        return r ? void 0  ! ==   t[e] : i.call(t, e)
    }
},
1866: function(e, t, n) {

    var r = n(4536);
    e.exports = function(e, t) {

        var n = this.__data__;
        return this.size  +=  this.has(e) ? 0 : 1, n[e] = r  &&  void 0   == =  t ? "__lodash_hash_undefined__" : t, this
    }
},
5776: function(e) {

    var t = /^(?:0|[1-9]\d*)$/;
    e.exports = function(e, n) {

        var r = u(e);
        return !!(n = null  ==  n ? 9007199254740991 : n)  &&  ("number"  ==  r  ||  "symbol"  !=  r  &&  t.test(e))  &&  e > -1  &&  e % 1  ==  0  &&  e < n
    }
},
7019: function(e) {

    e.exports = function(e) {

        var t = u(e);
        return "string"  ==  t  ||  "number"  ==  t  ||  "symbol"  ==  t  ||  "boolean"  ==  t ? "__proto__"  ! ==   e : null   == =  e
    }
},
5346: function(e, t, n) {

    var r, i = n(4429),
    o = (r = /[^.]+$/.exec(i  &&  i.keys  &&  i.keys.IE_PROTO  ||  "")) ? "Symbol(src)_1." + r : "";
    e.exports = function(e) {

        return !!o  &&  o in e
    }
},
5726: function(e) {

    var t = Object.prototype;
    e.exports = function(e) {

        var n = e  &&  e.constructor;
        return e   == =  ("function"  ==  typeof n  &&  n.prototype  ||  t)
    }
},
7040: function(e) {

    e.exports = function() {

        this.__data__ = [], this.size = 0
    }
},
4125: function(e, t, n) {

    var r = n(8470),
    i = Array.prototype.splice;
    e.exports = function(e) {

        var t = this.__data__,
        n = r(t, e);
        return !(n < 0  ||  (n  ==  t.length - 1 ? t.pop() : i.call(t, n, 1), --this.size, 0))
    }
},
2117: function(e, t, n) {

    var r = n(8470);
    e.exports = function(e) {

        var t = this.__data__,
        n = r(t, e);
        return n < 0 ? void 0 : t[n][1]
    }
},
7518: function(e, t, n) {

    var r = n(8470);
    e.exports = function(e) {

        return r(this.__data__, e) > -1
    }
},
4705: function(e, t, n) {

    var r = n(8470);
    e.exports = function(e, t) {

        var n = this.__data__,
        i = r(n, e);
        return i < 0 ? (++this.size, n.push([e, t])) : n[i][1] = t, this
    }
},
4785: function(e, t, n) {

    var r = n(1989),
    i = n(8407),
    o = n(7071);
    e.exports = function() {

        this.size = 0, this.__data__ = {

            hash: new r,
            map: new(o  ||  i),
            string: new r
        }
}
},
1285: function(e, t, n) {

    var r = n(5050);
    e.exports = function(e) {

        var t = r(this, e).delete(e);
        return this.size  -=  t ? 1 : 0, t
    }
},
6e3: function(e, t, n) {

    var r = n(5050);
    e.exports = function(e) {

        return r(this, e).get(e)
    }
},
9916: function(e, t, n) {

    var r = n(5050);
    e.exports = function(e) {

        return r(this, e).has(e)
    }
},
5265: function(e, t, n) {

    var r = n(5050);
    e.exports = function(e, t) {

        var n = r(this, e),
        i = n.size;
        return n.set(e, t), this.size  +=  n.size  ==  i ? 0 : 1, this
    }
},
8776: function(e) {

    e.exports = function(e) {

        var t = -1,
        n = Array(e.size);
        return e.forEach((function(e, r) {

            n[++t] = [r, e]
        })), n
}
},
4536: function(e, t, n) {

    var r = n(852)(Object, "create");
    e.exports = r
},
6916: function(e, t, n) {

    var r = n(5569)(Object.keys, Object);
    e.exports = r
},
1167: function(e, t, n) {

    e = n.nmd(e);
    var r = n(1957),
    i = t  &&  !t.nodeType  &&  t,
    o = i  &&  e  &&  !e.nodeType  &&  e,
    a = o  &&  o.exports   == =  i  &&  r.process,
    u = function() {

        try {

            return o  &&  o.require  &&  o.require("util").types  ||  a  &&  a.binding  &&  a.binding("util")
        } catch (e) {
    }
}();
e.exports = u
},
2333: function(e) {

    var t = Object.prototype.toString;
    e.exports = function(e) {

        return t.call(e)
    }
},
5569: function(e) {

    e.exports = function(e, t) {

        return function(n) {

            return e(t(n))
        }
}
},
5639: function(e, t, n) {

    var r = n(1957),
    i = "object"  ==  ("undefined"  ==  typeof self ? "undefined" : u(self))  &&  self  &&  self.Object   == =  Object  &&  self,
    o = r  ||  i  ||  Function("return this")();
    e.exports = o
},
619: function(e) {

    e.exports = function(e) {

        return this.__data__.set(e, "__lodash_hash_undefined__"), this
    }
},
2385: function(e) {

    e.exports = function(e) {

        return this.__data__.has(e)
    }
},
1814: function(e) {

    e.exports = function(e) {

        var t = -1,
        n = Array(e.size);
        return e.forEach((function(e) {

            n[++t] = e
        })), n
}
},
7465: function(e, t, n) {

    var r = n(8407);
    e.exports = function() {

        this.__data__ = new r, this.size = 0
    }
},
3779: function(e) {

    e.exports = function(e) {

        var t = this.__data__,
        n = t.delete(e);
        return this.size = t.size, n
    }
},
7599: function(e) {

    e.exports = function(e) {

        return this.__data__.get(e)
    }
},
4758: function(e) {

    e.exports = function(e) {

        return this.__data__.has(e)
    }
},
4309: function(e, t, n) {

    var r = n(8407),
    i = n(7071),
    o = n(3369);
    e.exports = function(e, t) {

        var n = this.__data__;
        if (n instanceof r) {

            var a = n.__data__;
            if (!i  ||  a.length < 199) return a.push([e, t]), this.size = ++n.size, this;
            n = this.__data__ = new o(a)
        }
    return n.set(e, t), this.size = n.size, this
}
},
346: function(e) {

    var t = Function.prototype.toString;
    e.exports = function(e) {

        if (null  !=  e) {

            try {

                return t.call(e)
            } catch (e) {
        }
    try {

        return e + ""
    } catch (e) {
}
}
return ""
}
},
7813: function(e) {

    e.exports = function(e, t) {

        return e   == =  t  ||  e  !=  e  &&  t  !=  t
    }
},
5694: function(e, t, n) {

    var r = n(9454),
    i = n(7005),
    o = Object.prototype,
    a = o.hasOwnProperty,
    u = o.propertyIsEnumerable,
    s = r(function() {

        return arguments
    }()) ? r : function(e) {

    return i(e)  &&  a.call(e, "callee")  &&  !u.call(e, "callee")
};
e.exports = s
},
1469: function(e) {

    var t = Array.isArray;
    e.exports = t
},
8612: function(e, t, n) {

    var r = n(3560),
    i = n(1780);
    e.exports = function(e) {

        return null  !=  e  &&  i(e.length)  &&  !r(e)
    }
},
4144: function(e, t, n) {

    e = n.nmd(e);
    var r = n(5639),
    i = n(5062),
    o = t  &&  !t.nodeType  &&  t,
    a = o  &&  e  &&  !e.nodeType  &&  e,
    u = a  &&  a.exports   == =  o ? r.Buffer : void 0,
    s = (u ? u.isBuffer : void 0)  ||  i;
    e.exports = s
},
8446: function(e, t, n) {

    var r = n(939);
    e.exports = function(e, t) {

        return r(e, t)
    }
},
3560: function(e, t, n) {

    var r = n(4239),
    i = n(3218);
    e.exports = function(e) {

        if (!i(e)) return !1;
        var t = r(e);
        return "[object Function]"  ==  t  ||  "[object GeneratorFunction]"  ==  t  ||  "[object AsyncFunction]"  ==  t  ||  "[object Proxy]"  ==  t
    }
},
1780: function(e) {

    e.exports = function(e) {

        return "number"  ==  typeof e  &&  e > -1  &&  e % 1  ==  0  &&  e  <=  9007199254740991
    }
},
3218: function(e) {

    e.exports = function(e) {

        var t = u(e);
        return null  !=  e  &&  ("object"  ==  t  ||  "function"  ==  t)
    }
},
7005: function(e) {

    e.exports = function(e) {

        return null  !=  e  &&  "object"  ==  u(e)
    }
},
6719: function(e, t, n) {

    var r = n(8749),
    i = n(1717),
    o = n(1167),
    a = o  &&  o.isTypedArray,
    u = a ? i(a) : r;
    e.exports = u
},
3674: function(e, t, n) {

    var r = n(4636),
    i = n(280),
    o = n(8612);
    e.exports = function(e) {

        return o(e) ? r(e) : i(e)
    }
},
479: function(e) {

    e.exports = function() {

        return []
    }
},
5062: function(e) {

    e.exports = function() {

        return !1
    }
},
75: function(e) {

    (function() {

        var t, n, r, i, o, a;
        "undefined"  !=  typeof performance  &&  null  ! ==   performance  &&  performance.now ? e.exports = function() {

            return performance.now()
        } : "undefined"  !=  typeof process  &&  null  ! ==   process  &&  process.hrtime ? (e.exports = function() {

        return (t() - o) / 1e6
    }, n = process.hrtime, i = (t = function() {

    var e;
    return 1e9 * (e = n())[0] + e[1]
})(), a = 1e9 * process.uptime(), o = i - a) : Date.now ? (e.exports = function() {

return Date.now() - r
}, r = Date.now()) : (e.exports = function() {

return (new Date).getTime() - r
}, r = (new Date).getTime())
}).call(this)
},
4087: function(e, t, n) {

    for (var r = n(75), i = "undefined"  ==  typeof window ? n.g : window, o = ["moz", "webkit"], a = "AnimationFrame", u = i["request" + a], s = i["cancel" + a]  ||  i["cancelRequest" + a], l = 0; !u  &&  l < o.length; l++) u = i[o[l] + "Request" + a], s = i[o[l] + "Cancel" + a]  ||  i[o[l] + "CancelRequest" + a];
    if (!u  ||  !s) {

        var c = 0,
        f = 0,
        d = [];
        u = function(e) {

            if (0   == =  d.length) {

                var t = r(),
                n = Math.max(0, 16.666666666666668 - (t - c));
                c = n + t, setTimeout((function() {

                    var e = d.slice(0);
                    d.length = 0;
                    for (var t = function() {

                        if (!e[n].cancelled) try {

                            e[n].callback(c)
                        } catch (e) {

                        setTimeout((function() {

                            throw e
                        }), 0)
                }
        }, n = 0; n < e.length; n++) t()
}), Math.round(n))
}
return d.push({

    handle: ++f,
    callback: e,
    cancelled: !1
}), f
}, s = function(e) {

for (var t = 0; t < d.length; t++) d[t].handle   == =  e  &&  (d[t].cancelled = !0)
}
}
e.exports = function(e) {

    return u.call(i, e)
}, e.exports.cancel = function() {

s.apply(i, arguments)
}, e.exports.polyfill = function(e) {

e  ||  (e = i), e.requestAnimationFrame = u, e.cancelAnimationFrame = s
}
},
8156: function(t) {

    "use strict";
    t.exports = e
}
},
n = {
};

function r(e) {

    var i = n[e];
    if (void 0  ! ==   i) return i.exports;
    var o = n[e] = {

        id: e,
        loaded: !1,
        exports: {
        }
};
return t[e].call(o.exports, o, o.exports, r), o.loaded = !0, o.exports
}
r.n = function(e) {

    var t = e  &&  e.__esModule ? function() {

        return e.default
    } : function() {

    return e
};
return r.d(t, {

    a: t
}), t
}, r.d = function(e, t) {

for (var n in t) r.o(t, n)  &&  !r.o(e, n)  &&  Object.defineProperty(e, n, {

    enumerable: !0,
    get: t[n]
})
}, r.g = function() {

if ("object"  ==  ("undefined"  ==  typeof globalThis ? "undefined" : u(globalThis))) return globalThis;
try {

    return this  ||  new Function("return this")()
} catch (e) {

if ("object"  ==  ("undefined"  ==  typeof window ? "undefined" : u(window))) return window
}
}(), r.o = function(e, t) {

return Object.prototype.hasOwnProperty.call(e, t)
}, r.nmd = function(e) {

return e.paths = [], e.children  ||  (e.children = []), e
};
var i = {
};
return function() {

    "use strict";
    r.d(i, {

        default: function() {

            return h
        }
});
var e = r(8156),
t = r.n(e),
n = r(7403),
o = r(8446),
a = r.n(o);

function s(e) {

    return s = "function"  ==  typeof Symbol  &&  "symbol"  ==  u(Symbol.iterator) ? function(e) {

        return u(e)
    } : function(e) {

    return e  &&  "function"  ==  typeof Symbol  &&  e.constructor   == =  Symbol  &&  e  ! ==   Symbol.prototype ? "symbol" : u(e)
}, s(e)
}

function l(e, t) {

    return l = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {

        return e.__proto__ = t, e
    }, l(e, t)
}

function c(e) {

    if (void 0   == =  e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return e
}

function f(e) {

    return f = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {

        return e.__proto__  ||  Object.getPrototypeOf(e)
    }, f(e)
}

function d(e) {

    var t = function(e, t) {

        if ("object"  ! ==   s(e)  ||  null   == =  e) return e;
        var n = e[Symbol.toPrimitive];
        if (void 0  ! ==   n) {

            var r = n.call(e, "string");
            if ("object"  ! ==   s(r)) return r;
            throw new TypeError("@@toPrimitive must return a primitive value.")
        }
    return String(e)
}(e);
return "symbol"   == =  s(t) ? t : String(t)
}
var p = function(e) {

    ! function(e, t) {

        if ("function"  !=  typeof t  &&  null  ! ==   t) throw new TypeError("Super expression must either be null or a function");
        e.prototype = Object.create(t  &&  t.prototype, {

            constructor: {

                value: e,
                writable: !0,
                configurable: !0
            }
    }), Object.defineProperty(e, "prototype", {

    writable: !1
}), t  &&  l(e, t)
}(h, e);
var r, i, o, u, p = (o = h, u = function() {

    if ("undefined"  ==  typeof Reflect  ||  !Reflect.construct) return !1;
    if (Reflect.construct.sham) return !1;
    if ("function"  ==  typeof Proxy) return !0;
    try {

        return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        }))), !0
} catch (e) {

return !1
}
}(), function() {

var e, t = f(o);
if (u) {

    var n = f(this).constructor;
    e = Reflect.construct(t, arguments, n)
} else e = t.apply(this, arguments);
return function(e, t) {

    if (t  &&  ("object"   == =  s(t)  ||  "function"  ==  typeof t)) return t;
    if (void 0  ! ==   t) throw new TypeError("Derived constructors may only return object or undefined");
    return c(e)
}(this, e)
});

function h() {

    var e, t, n, r;
    ! function(e, t) {

        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
    }(this, h);
for (var i = arguments.length, o = new Array(i), a = 0; a < i; a++) o[a] = arguments[a];
return t = c(e = p.call.apply(p, [this].concat(o))), r = {

    instance: null
}, (n = d(n = "state")) in t ? Object.defineProperty(t, n, {

value: r,
enumerable: !0,
configurable: !0,
writable: !0
}) : t[n] = r, e
}
return r = h, (i = [{

        key: "componentDidMount",
        value: function() {

            var e = this,
            t = new n.default(this.typewriter, this.props.options);
            this.setState({

                instance: t
            }, (function() {

            var n = e.props.onInit;
            n  &&  n(t)
        }))
}
}, {

key: "componentDidUpdate",
value: function(e) {

    a()(this.props.options, e.options)  ||  this.setState({

        instance: new n.default(this.typewriter, this.props.options)
    })
}
}, {

key: "componentWillUnmount",
value: function() {

    this.state.instance  &&  this.state.instance.stop()
}
}, {

key: "render",
value: function() {

    var e = this,
    n = this.props.component;
    return t().createElement(n, {

        ref: function(t) {

            return e.typewriter = t
        },
    className: "Typewriter",
    "data-testid": "typewriter-wrapper"
})
}
}])  &&  function(e, t) {

for (var n = 0; n < t.length; n++) {

    var r = t[n];
    r.enumerable = r.enumerable  ||  !1, r.configurable = !0, "value" in r  &&  (r.writable = !0), Object.defineProperty(e, d(r.key), r)
}
}(r.prototype, i), Object.defineProperty(r, "prototype", {

writable: !1
}), h
}(e.Component);
p.defaultProps = {

    component: "div"
};
var h = p
}(), i.default
}()
}, "object"  ==  u(t)  &&  "object"  ==  u(e) ? e.exports = a(n(304883)) : (i = [n(304883)], void 0   == =  (o = "function"  ==  typeof(r = a) ? r.apply(t, i) : r)  ||  (e.exports = o))
}

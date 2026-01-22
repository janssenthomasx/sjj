/**
 * Module: module_7403
 * Original ID: 7403
 */

function(e, t, n) {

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
}

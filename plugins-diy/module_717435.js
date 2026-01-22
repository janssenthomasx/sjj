/**
 * Module: module_717435
 * Original ID: 717435
 */

function(e, t, n) {

    var a = n(194243);

    function o(t) {

        var o = {
        };
    Object.keys(t).forEach((function(e) {

        o[e] = t[e]
    }));
o = void 0  ! ==   o ? o : {
};
var i,
r = {
};
for (i in o) o.hasOwnProperty(i)  &&  (r[i] = o[i]);
o.arguments = [],
o.thisProgram = "./this.program",
o.quit = function(e, t) {

    throw t
},
o.preRun = [],
o.postRun = [];
var l,
s,
c,
d = !1;
l = "object"   == =  ("undefined"  ==  typeof window ? "undefined" : a(window)),
s = "function"  ==  typeof importScripts,
d = "object"   == =  ("undefined"  ==  typeof process ? "undefined" : a(process))  &&  !l  &&  !s,
c = !l  &&  !d  &&  !s;
var u,
p,
g = "";

function f(e) {

    return o.locateFile ? o.locateFile(e, g) : g + e
}
d ? (g = "//", o.read = function(e, t) {

    var a;
    return (a = le(e))  ||  (u  ||  (u = n(992495)), p  ||  (p = n(299346)), e = p.normalize(e), a = u.readFileSync(e)), t ? a : a.toString()
}, o.readBinary = function(e) {

var t = o.read(e, !0);
return t.buffer  ||  (t = new Uint8Array(t)), w(t.buffer), t
}, process.argv.length > 1  &&  (o.thisProgram = process.argv[1].replace(/\\/g, "/")), o.arguments = process.argv.slice(2), e.exports = o, process.on("uncaughtException", (function(e) {

if (!(e instanceof ue)) throw e
})), process.on("unhandledRejection", ge), o.quit = function(e) {

process.exit(e)
}, o.inspect = function() {

return "[Emscripten Module object]"
}) : c ? ("undefined"  !=  typeof read  &&  (o.read = function(e) {

var t = le(e);
return t ? ie(t) : read(e)
}), o.readBinary = function(e) {

var t;
return (t = le(e)) ? t : "function"  ==  typeof readbuffer ? new Uint8Array(readbuffer(e)) : (t = read(e, "binary"), w("object"   == =  a(t)), t)
}, "undefined"  !=  typeof scriptArgs ? o.arguments = scriptArgs : void 0  ! ==   arguments  &&  (o.arguments = arguments), "function"  ==  typeof quit  &&  (o.quit = function(e) {

quit(e)
})) : (l  ||  s)  &&  (s ? g = self.location.href : document.currentScript  &&  (g = document.currentScript.src), g = 0  ! ==   g.indexOf("blob:") ? g.substr(0, g.lastIndexOf("/") + 1) : "", o.read = function(e) {

try {

    var t = new XMLHttpRequest;
    return t.open("GET", e, !1), t.send(null), t.responseText
} catch (t) {

var n = le(e);
if (n) return ie(n);
throw t
}
}, s  &&  (o.readBinary = function(e) {

try {

    var t = new XMLHttpRequest;
    return t.open("GET", e, !1), t.responseType = "arraybuffer", t.send(null), new Uint8Array(t.response)
} catch (t) {

var n = le(e);
if (n) return n;
throw t
}
}), o.readAsync = function(e, t, n) {

var a = new XMLHttpRequest;
a.open("GET", e, !0), a.responseType = "arraybuffer", a.onload = function() {

    if (200  ==  a.status  ||  0  ==  a.status  &&  a.response) t(a.response);
    else {

        var o = le(e);
        o ? t(o.buffer) : n()
    }
}, a.onerror = n, a.send(null)
}, o.setWindowTitle = function(e) {

document.title = e
});
var h = o.print  ||  ("undefined"  !=  typeof console ? console.log.bind(console) : "undefined"  !=  typeof print ? print : null),
m = o.printErr  ||  ("undefined"  !=  typeof printErr ? printErr : "undefined"  !=  typeof console  &&  console.warn.bind(console)  ||  h);
for (i in r) r.hasOwnProperty(i)  &&  (o[i] = r[i]);
r = void 0;

function y(e) {

    var t = H;
    return H = H + e + 15 & -16,
    t
}

function _(e) {

    var t = E[B >> 2],
    n = t + e + 15 & -16;
    if ((E[B >> 2] = n, n  >=  W)  &&  !F()) return E[B >> 2] = t,
    0;
    return t
}

function v(e, t) {

    return t  ||  (t = 16),
    e = Math.ceil(e / t) * t
}

function C(e) {

    switch (e) {

        case "i1":
        case "i8":
        return 1;
        case "i16":
        return 2;
        case "i32":
        case "float":
        return 4;
        case "i64":
        case "double":
        return 8;
        default:
        if ("*"   == =  e[e.length - 1]) return 4;
        if ("i"   == =  e[0]) {

            var t = parseInt(e.substr(1));
            return w(t % 8  ==  0),
            t / 8
        }
    return 0
}
}
var b = {

    "f64-rem": function(e, t) {

        return e % t
    },
debugger: function() {
}
},
S = (new Array(0), !1);

function w(e, t) {

    e  ||  ge("Assertion failed: " + t)
}

function I(e, t, n, a) {

    switch ("*"   == =  (n = n  ||  "i8").charAt(n.length - 1)  &&  (n = "i32"), n) {

        case "i1":
        case "i8":
        A[e >> 0] = t;
        break;
        case "i16":
        x[e >> 1] = t;
        break;
        case "i32":
        E[e >> 2] = t;
        break;
        case "i64":
        tempI64 = [t >>> 0,
            (tempDouble = t, +Z(tempDouble)  >=  1 ? tempDouble > 0 ? (0 | J(+K(tempDouble / 4294967296), 4294967295)) >>> 0 : ~~+X((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)],
        E[e >> 2] = tempI64[0],
        E[e + 4 >> 2] = tempI64[1];
        break;
        case "float":
        k[e >> 2] = t;
        break;
        case "double":
        P[e >> 3] = t;
        break;
        default:
        ge("invalid type for setValue: " + n)
    }
}
"undefined"  !=  typeof TextDecoder  &&  new TextDecoder("utf8");
"undefined"  !=  typeof TextDecoder  &&  new TextDecoder("utf-16le");
var M,
A,
T,
x,
E,
k,
P,
H,
D,
R,
z,
B,
L = 65536;

function U() {

    o.HEAP8 = A = new Int8Array(M),
    o.HEAP16 = x = new Int16Array(M),
    o.HEAP32 = E = new Int32Array(M),
    o.HEAPU8 = T = new Uint8Array(M),
    o.HEAPU16 = new Uint16Array(M),
    o.HEAPU32 = new Uint32Array(M),
    o.HEAPF32 = k = new Float32Array(M),
    o.HEAPF64 = P = new Float64Array(M)
}

function O() {

    ge("Cannot enlarge memory arrays. Either (1) compile with -s TOTAL_MEMORY=X with X higher than the current value " + W + ", (2) compile with -s ALLOW_MEMORY_GROWTH=1 which allows increasing the size at runtime, or (3) if you want malloc to return NULL (0) instead of this abort, compile with -s ABORTING_MALLOC=0 ")
}

function F() {

    O()
}
H = B = 0;
var N = o.TOTAL_STACK  ||  5242880,
W = o.TOTAL_MEMORY  ||  16777216;

function V(e) {

    for (; e.length > 0;) {

        var t = e.shift();
        if ("function"  !=  typeof t) {

            var n = t.func;
            "number"  ==  typeof n ? void 0   == =  t.arg ? o.dynCall_v(n) : o.dynCall_vi(n, t.arg) : n(void 0   == =  t.arg ? null : t.arg)
        } else t()
}
}
W < N  &&  m("TOTAL_MEMORY should be larger than TOTAL_STACK, was " + W + "! (TOTAL_STACK=" + N + ")"),
o.buffer ? M = o.buffer : ("object"   == =  ("undefined"  ==  typeof WebAssembly ? "undefined" : a(WebAssembly))  &&  "function"  ==  typeof WebAssembly.Memory ? (o.wasmMemory = new WebAssembly.Memory({

    initial: W / L,
    maximum: W / L
}), M = o.wasmMemory.buffer) : M = new ArrayBuffer(W), o.buffer = M),
U();
var j = [],
q = [],
G = [],
Q = [],
Y = !1;
var Z = Math.abs,
X = Math.ceil,
K = Math.floor,
J = Math.min,
$ = 0,
ee = null,
te = null;
o.preloadedImages = {
},
o.preloadedAudios = {
};
var ne = "data:application/octet-stream;
base64, ";

function ae(e) {

    return String.prototype.startsWith ? e.startsWith(ne) : 0   == =  e.indexOf(ne)
}! function() {

var e = "",
t = "data:application/octet-stream;
base64, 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 == ",
n = "";
ae(e)  ||  (e = f(e)),
ae(t)  ||  (t = f(t)),
ae(n)  ||  (n = f(n));
var i = {

    global: null,
    env: null,
    asm2wasm: b,
    parent: o
},
r = null;

function c(e) {

    var t = o.buffer;
    e.byteLength < t.byteLength  &&  m("the new buffer in mergeMemory is smaller than the previous one. in native wasm, we should grow memory here");
    var n,
    a = new Int8Array(t);
    new Int8Array(e).set(a),
    n = e,
    o.buffer = M = n,
    U()
}

function d() {

    try {

        if (o.wasmBinary) return new Uint8Array(o.wasmBinary);
        var e = le(t);
        if (e) return e;
        if (o.readBinary) return o.readBinary(t);
        throw "both async and sync fetching of the wasm failed"
    } catch (e) {

    ge(e)
}
}

function u(e, n, u) {

    if ("object"  ! ==   ("undefined"  ==  typeof WebAssembly ? "undefined" : a(WebAssembly))) return m("no native wasm support detected"),
    !1;
    if (!(o.wasmMemory instanceof WebAssembly.Memory)) return m("no native wasm Memory in use"),
    !1;

    function p(e, t) {

        (r = e.exports).memory  &&  c(r.memory),
        o.asm = r,
        o.usingWasm = !0,
        function(e) {

            if ($--, o.monitorRunDependencies  &&  o.monitorRunDependencies($), 0  ==  $  &&  (null  ! ==   ee  &&  (clearInterval(ee), ee = null), te)) {

                var t = te;
                te = null,
                t()
            }
    }()
}
if (n.memory = o.wasmMemory, i.global = {

    NaN: NaN,
    Infinity: 1 / 0
}, i["global.Math"] = Math, i.env = n, $++, o.monitorRunDependencies  &&  o.monitorRunDependencies($), o.instantiateWasm) try {

return o.instantiateWasm(i, p)
} catch (e) {

return m("Module.instantiateWasm callback failed with error: " + e),
!1
}

function g(e) {

    p(e.instance, e.module)
}

function f(e) {

    (o.wasmBinary  ||  !l  &&  !s  ||  "function"  !=  typeof fetch ? new Promise((function(e, t) {

        e(d())
    })) : fetch(t, {

    credentials: "same-origin"
}).then((function(e) {

if (!e.ok) throw "failed to load wasm binary file at '" + t + "'";
return e.arrayBuffer()
})).catch((function() {

return d()
}))).then((function(e) {

return WebAssembly.instantiate(e, i)
})).then(e, (function(e) {

m("failed to asynchronously prepare wasm: " + e), ge(e)
}))
}
return o.wasmBinary  ||  "function"  !=  typeof WebAssembly.instantiateStreaming  ||  ae(t)  ||  "function"  !=  typeof fetch ? f(g) : WebAssembly.instantiateStreaming(fetch(t, {

    credentials: "same-origin"
}), i).then(g, (function(e) {

m("wasm streaming compile failed: " + e), m("falling back to ArrayBuffer instantiation"), f(g)
})),
{
}
}
o.asmPreload = o.asm;
var p = o.reallocBuffer;
o.reallocBuffer = function(e) {

    return "asmjs"   == =  g ? p(e) : function(e) {

        var t,
        n,
        a = o.usingWasm ? L : 16777216;
        (t = e) % (n = a) > 0  &&  (t  +=  n - t % n),
        e = t;
        var i = o.buffer.byteLength;
        if (o.usingWasm) try {

            return -1  ! ==   o.wasmMemory.grow((e - i) / 65536) ? o.buffer = o.wasmMemory.buffer : null
        } catch (e) {

        return null
    }
}(e)
};
var g = "";
o.asm = function(e, t, n) {

    if (!t.table) {

        var i = o.wasmTableSize;
        void 0   == =  i  &&  (i = 1024);
        var r = o.wasmMaxTableSize;
        "object"   == =  ("undefined"  ==  typeof WebAssembly ? "undefined" : a(WebAssembly))  &&  "function"  ==  typeof WebAssembly.Table ? t.table = void 0  ! ==   r ? new WebAssembly.Table({

            initial: i,
            maximum: r,
            element: "anyfunc"
        }) : new WebAssembly.Table({

        initial: i,
        element: "anyfunc"
    }) : t.table = new Array(i),
o.wasmTable = t.table
}
var l;
return t.__memory_base  ||  (t.__memory_base = o.STATIC_BASE),
t.__table_base  ||  (t.__table_base = 0),
w(l = u(0, t), "no binaryen method succeeded."),
l
}
}(),
H = 2560,
q.push();
o.STATIC_BASE = 1024,
o.STATIC_BUMP = 1536,
H  +=  16,
B = y(4),
D = R = v(H),
z = v(D + N),
E[B >> 2] = z;
var oe = !1;

function ie(e) {

    for (var t = [], n = 0; n < e.length; n++) {

        var a = e[n];
        a > 255  &&  (oe  &&  w(!1, "Character code " + a + " (" + String.fromCharCode(a) + ") at offset " + n + " not in 0x00-0xFF."), a &= 255),
        t.push(String.fromCharCode(a))
    }
return t.join("")
}
var re = "function"  ==  typeof atob ? atob : function(e) {

    var t,
    n,
    a,
    o,
    i,
    r,
    l = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+ /= ",
    s = "",
    c = 0;
    e = e.replace(/[^A-Za-z0-9\+\/\=]/g, "");
    do {

        t = l.indexOf(e.charAt(c++)) << 2 | (o = l.indexOf(e.charAt(c++))) >> 4,
        n = (15 & o) << 4 | (i = l.indexOf(e.charAt(c++))) >> 2,
        a = (3 & i) << 6 | (r = l.indexOf(e.charAt(c++))),
        s  +=  String.fromCharCode(t),
        64  ! ==   i  &&  (s  +=  String.fromCharCode(n)),
        64  ! ==   r  &&  (s  +=  String.fromCharCode(a))
    } while (c < e.length);
return s
};

function le(e) {

    if (ae(e)) return function(e) {

        if ("boolean"  ==  typeof d  &&  d) {

            var t;
            try {

                t = Buffer.from(e, "base64")
            } catch (n) {

            t = new Buffer(e, "base64")
        }
    return new Uint8Array(t.buffer, t.byteOffset, t.byteLength)
}
try {

    for (var n = re(e), a = new Uint8Array(n.length), o = 0; o < n.length; ++o) a[o] = n.charCodeAt(o);
    return a
} catch (e) {

throw new Error("Converting base64 string to bytes failed.")
}
}(e.slice(ne.length))
}
o.wasmTableSize = 0,
o.wasmMaxTableSize = 0,
o.asmGlobalArg = {
},
o.asmLibraryArg = {

    f: F,
    e: function() {

        return W
    },
d: O,
c: function(e) {

    return o.___errno_location  &&  (E[o.___errno_location() >> 2] = e),
    e
},
a: B,
b: R
};
var se = o.asm(o.asmGlobalArg, o.asmLibraryArg, M);
o.asm = se;
o.___errno_location = function() {

    return o.asm.g.apply(null, arguments)
},
o._encryptString = function() {

    return o.asm.h.apply(null, arguments)
};
var ce = o._malloc = function() {

    return o.asm.i.apply(null, arguments)
},
de = o.stackAlloc = function() {

    return o.asm.j.apply(null, arguments)
};

function ue(e) {

    this.name = "ExitStatus",
    this.message = "Program terminated with exit(" + e + ")",
    this.status = e
}

function pe(e) {

    function t() {

        o.calledRun  ||  (o.calledRun = !0, S  ||  (Y  ||  (Y = !0, V(q)), V(G), o.onRuntimeInitialized  &&  o.onRuntimeInitialized(), function() {

            if (o.postRun)
            for ("function"  ==  typeof o.postRun  &&  (o.postRun = [o.postRun]); o.postRun.length;) e = o.postRun.shift(), Q.unshift(e);
            var e;
            V(Q)
        }()))
}
e = e  ||  o.arguments,
$ > 0  ||  (! function() {

    if (o.preRun)
    for ("function"  ==  typeof o.preRun  &&  (o.preRun = [o.preRun]); o.preRun.length;) e = o.preRun.shift(), j.unshift(e);
    var e;
    V(j)
}(), $ > 0  ||  o.calledRun  ||  (o.setStatus ? (o.setStatus("Running..."), setTimeout((function() {

setTimeout((function() {

    o.setStatus("")
}), 1), t()
}), 1)) : t()))
}

function ge(e) {

    throw o.onAbort  &&  o.onAbort(e),
    void 0  ! ==   e ? (h(e), m(e), e = JSON.stringify(e)) : e = "",
    S = !0,
    1,
    "abort(" + e + "). Build with -s ASSERTIONS=1 for more info."
}
if (o.asm = se, o.intArrayFromString = function(e, t, n) {

    var a = n > 0 ? n : function(e) {

        for (var t = 0, n = 0; n < e.length; ++n) {

            var a = e.charCodeAt(n);
            a  >=  55296  &&  a  <=  57343  &&  (a = 65536 + ((1023 & a) << 10) | 1023 & e.charCodeAt(++n)), a  <=  127 ? ++t : t  +=  a  <=  2047 ? 2 : a  <=  65535 ? 3 : a  <=  2097151 ? 4 : a  <=  67108863 ? 5 : 6
        }
    return t
}(e) + 1,
o = new Array(a),
i = function(e, t, n, a) {

    if (!(a > 0)) return 0;
    for (var o = n, i = n + a - 1, r = 0; r < e.length; ++r) {

        var l = e.charCodeAt(r);
        if (l  >=  55296  &&  l  <=  57343  &&  (l = 65536 + ((1023 & l) << 10) | 1023 & e.charCodeAt(++r)), l  <=  127) {

            if (n  >=  i) break;
            t[n++] = l
        } else if (l  <=  2047) {

        if (n + 1  >=  i) break;
        t[n++] = 192 | l >> 6, t[n++] = 128 | 63 & l
    } else if (l  <=  65535) {

    if (n + 2  >=  i) break;
    t[n++] = 224 | l >> 12, t[n++] = 128 | l >> 6 & 63, t[n++] = 128 | 63 & l
} else if (l  <=  2097151) {

if (n + 3  >=  i) break;
t[n++] = 240 | l >> 18, t[n++] = 128 | l >> 12 & 63, t[n++] = 128 | l >> 6 & 63, t[n++] = 128 | 63 & l
} else if (l  <=  67108863) {

if (n + 4  >=  i) break;
t[n++] = 248 | l >> 24, t[n++] = 128 | l >> 18 & 63, t[n++] = 128 | l >> 12 & 63, t[n++] = 128 | l >> 6 & 63, t[n++] = 128 | 63 & l
} else {

if (n + 5  >=  i) break;
t[n++] = 252 | l >> 30, t[n++] = 128 | l >> 24 & 63, t[n++] = 128 | l >> 18 & 63, t[n++] = 128 | l >> 12 & 63, t[n++] = 128 | l >> 6 & 63, t[n++] = 128 | 63 & l
}
}
return t[n] = 0, n - o
}(e, o, 0, o.length);
return t  &&  (o.length = i), o
}, o.allocate = function(e, t, n, a) {

var o, i;
"number"  ==  typeof e ? (o = !0, i = e) : (o = !1, i = e.length);
var r, l = "string"  ==  typeof t ? t : null;
if (r = 4  ==  n ? a : ["function"  ==  typeof ce ? ce : y, de, y, _][void 0   == =  n ? 2 : n](Math.max(i, l ? 1 : t.length)), o) {

    var s;
    for (a = r, w(0  ==  (3 & r)), s = r + (-4 & i); a < s; a  +=  4) E[a >> 2] = 0;
    for (s = r + i; a < s;) A[a++ >> 0] = 0;
    return r
}
if ("i8"   == =  l) return e.subarray  ||  e.slice ? T.set(e, r) : T.set(new Uint8Array(e), r), r;
for (var c, d, u, p = 0; p < i;) {

    var g = e[p];
    0  ! ==   (c = l  ||  t[p]) ? ("i64"  ==  c  &&  (c = "i32"), I(r + p, g, c), u  ! ==   c  &&  (d = C(c), u = c), p  +=  d) : p++
}
return r
}, ue.prototype = new Error, ue.prototype.constructor = ue, te = function e() {

o.calledRun  ||  pe(), o.calledRun  ||  (te = e)
}, o.run = pe, o.abort = ge, o.preInit)
for ("function"  ==  typeof o.preInit  &&  (o.preInit = [o.preInit]); o.preInit.length > 0;) o.preInit.pop()();
return o.noExitRuntime = !0,
pe(),
o
}
var i,
r,
l = function() {

    function e(e) {

        this.instance = e
    }
return e.prototype.generateKey = function(e) {

    var t = this.instance.allocate(this.instance.intArrayFromString(e), "i8", this.instance.ALLOC_NORMAL);
    return this.instance._encryptString(t).toString()
},
e
}(),
s = this  &&  this.__awaiter  ||  function(e, t, n, a) {

    return new(n  ||  (n = Promise))((function(o, i) {

        function r(e) {

            try {

                s(a.next(e))
            } catch (e) {

            i(e)
        }
}

function l(e) {

    try {

        s(a.throw(e))
    } catch (e) {

    i(e)
}
}

function s(e) {

    e.done ? o(e.value) : new n((function(t) {

        t(e.value)
    })).then(r, l)
}
s((a = a.apply(e, t  ||  [])).next())
}))
},
c = this  &&  this.__generator  ||  function(e, t) {

    var n,
    a,
    o,
    i,
    r = {

        label: 0,
        sent: function() {

            if (1 & o[0]) throw o[1];
            return o[1]
        },
    trys: [],
    ops: []
};
return i = {

    next: l(0),
    throw: l(1),
    return: l(2)
},
"function"  ==  typeof Symbol  &&  (i[Symbol.iterator] = function() {

    return this
}),
i;

function l(i) {

    return function(l) {

        return function(i) {

            if (n) throw new TypeError("Generator is already executing.");
            for (; r;) try {

                if (n = 1, a  &&  (o = 2 & i[0] ? a.return : i[0] ? a.throw  ||  ((o = a.return)  &&  o.call(a), 0) : a.next)  &&  !(o = o.call(a, i[1])).done) return o;
                switch (a = 0, o  &&  (i = [2 & i[0], o.value]), i[0]) {

                    case 0:
                    case 1:
                    o = i;
                    break;
                    case 4:
                    return r.label++,
                    {

                        value: i[1],
                        done: !1
                    };
                case 5:
                r.label++,
                a = i[1],
                i = [0];
                continue;
                case 7:
                i = r.ops.pop(),
                r.trys.pop();
                continue;
                default:
                if (!(o = r.trys, (o = o.length > 0  &&  o[o.length - 1])  ||  6  ! ==   i[0]  &&  2  ! ==   i[0])) {

                    r = 0;
                    continue
                }
            if (3   == =  i[0]  &&  (!o  ||  i[1] > o[0]  &&  i[1] < o[3])) {

                r.label = i[1];
                break
            }
        if (6   == =  i[0]  &&  r.label < o[1]) {

            r.label = o[1],
            o = i;
            break
        }
    if (o  &&  r.label < o[2]) {

        r.label = o[2],
        r.ops.push(i);
        break
    }
o[2]  &&  r.ops.pop(),
r.trys.pop();
continue
}
i = t.call(e, r)
} catch (e) {

i = [6,
    e],
a = 0
} finally {

n = o = 0
}
if (5 & i[0]) throw i[1];
return {

    value: i[0] ? i[1] : void 0,
    done: !0
}
}([i, l])
}
}
},
d = this;
e.exports = function() {

    return s(d, void 0, void 0, (function() {

        function e(e) {

            return new Promise((function(t, n) {

                var a;
                a = e({

                    noExitRuntime: !0,
                    preRun: function() {

                        a ? t(a) : setTimeout((function() {

                            t(a)
                        }), 1)
                },
            quit: function(e, t) {

                n(t)
            }
    })
}))
}
var t, n, a;
return c(this, (function(s) {

    switch (s.label) {

        case 0:
        return !0, t = !0, i instanceof Error ? [3, 7] : [3, 1];
        case 1:
        if (void 0  ! ==   i) return [3, 6];
        s.label = 2;
        case 2:
        return s.trys.push([2, 4, , 5]), [4, e(o)];
        case 3:
        return i = s.sent(), [2, new l(i)];
        case 4:
        return n = s.sent(), i = n, [3, 5];
        case 5:
        return [3, 7];
        case 6:
        return [2, new l(i)];
        case 7:
        return t ? r instanceof Error ? [3, 14] : [3, 8] : [3, 14];
        case 8:
        if (void 0  ! ==   r) return [3, 13];
        s.label = 9;
        case 9:
        return s.trys.push([9, 11, , 12]), [4, e(o)];
        case 10:
        return r = s.sent(), [2, new l(r)];
        case 11:
        return a = s.sent(), r = a, [3, 12];
        case 12:
        return [3, 14];
        case 13:
        return [2, new l(r)];
        case 14:
        throw new Error("Could not load Dockey in the desired format")
    }
}))
}))
}
}

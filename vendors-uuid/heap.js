/**
 * Module: HEAP
 * Original ID: 700180
 * Exports: HEAP8, HEAP16, HEAP32, HEAPU8, HEAPU16, HEAPU32, HEAPF32, HEAPF64
 */

(t, e, n) => {

    var o,
    r = (o = "undefined"  !=  typeof document  &&  document.currentScript ? document.currentScript.src : void 0, function(t = {
    }) {

    var e, r;
    (t = void 0  ! ==   t ? t : {
    }).ready = new Promise((function(t, n) {

    e = t, r = n
})), t.locateFile = function(e) {

return e.endsWith("wasm") ? t["#useInModule"] ? "//zstdNode.wasm" : (c ? "//" : "") + ("string"  ==  typeof(o = n(533034)) ? o : o.default) : e;
var o
};
var i, a = Object.assign({
}, t),
s = !0,
l = !1,
c = !1,
u = "";
(s  ||  l)  &&  (l ? u = self.location.href : "undefined"  !=  typeof document  &&  document.currentScript  &&  (u = document.currentScript.src), o  &&  (u = o), u = 0  ! ==   u.indexOf("blob:") ? u.substr(0, u.replace(/[?#].*/, "").lastIndexOf("/") + 1) : "", l  &&  (i = t => {

    var e = new XMLHttpRequest;
    return e.open("GET", t, !1), e.responseType = "arraybuffer", e.send(null), new Uint8Array(e.response)
}));
var h, p, d = t.print  ||  console.log.bind(console),
f = t.printErr  ||  console.warn.bind(console);
Object.assign(t, a), a = null, t.arguments  &&  t.arguments, t.thisProgram  &&  t.thisProgram, t.quit  &&  t.quit, t.wasmBinary  &&  (h = t.wasmBinary), t.noExitRuntime, "object"  !=  typeof WebAssembly  &&  C("no native wasm support detected");
var m, g, v, y, b = !1,
x = "undefined"  !=  typeof TextDecoder ? new TextDecoder("utf8") : void 0;

function w(t, e, n) {

    for (var o = e + n, r = e; t[r]  &&  !(r  >=  o);) ++r;
    if (r - e > 16  &&  t.buffer  &&  x) return x.decode(t.subarray(e, r));
    for (var i = ""; e < r;) {

        var a = t[e++];
        if (128 & a) {

            var s = 63 & t[e++];
            if (192  !=  (224 & a)) {

                var l = 63 & t[e++];
                if ((a = 224  ==  (240 & a) ? (15 & a) << 12 | s << 6 | l : (7 & a) << 18 | s << 12 | l << 6 | 63 & t[e++]) < 65536) i  +=  String.fromCharCode(a);
                else {

                    var c = a - 65536;
                    i  +=  String.fromCharCode(55296 | c >> 10, 56320 | 1023 & c)
                }
        } else i  +=  String.fromCharCode((31 & a) << 6 | s)
} else i  +=  String.fromCharCode(a)
}
return i
}

function P() {

    var e = p.buffer;
    t.HEAP8 = m = new Int8Array(e), t.HEAP16 = new Int16Array(e), t.HEAP32 = v = new Int32Array(e), t.HEAPU8 = g = new Uint8Array(e), t.HEAPU16 = new Uint16Array(e), t.HEAPU32 = y = new Uint32Array(e), t.HEAPF32 = new Float32Array(e), t.HEAPF64 = new Float64Array(e)
}
var E = [],
S = [],
D = [],
k = 0,
M = null,
_ = null;

function C(e) {

    t.onAbort  &&  t.onAbort(e), f(e = "Aborted(" + e + ")"), b = !0, e  +=  ". Build with -sASSERTIONS for more info.";
    var n = new WebAssembly.RuntimeError(e);
    throw r(n), n
}
var I, N, T = "data:application/octet-stream;
base64, ";

function R(t) {

    return t.startsWith(T)
}

function L(t) {

    try {

        if (t  ==  I  &&  h) return new Uint8Array(h);
        if (i) return i(t);
        throw "both async and sync fetching of the wasm failed"
    } catch (t) {

    C(t)
}
}

function O(e) {

    for (; e.length > 0;) e.shift()(t)
}

function A(t) {

    this.excPtr = t, this.ptr = t - 24, this.set_type = function(t) {

        y[this.ptr + 4 >> 2] = t
    }, this.get_type = function() {

    return y[this.ptr + 4 >> 2]
}, this.set_destructor = function(t) {

y[this.ptr + 8 >> 2] = t
}, this.get_destructor = function() {

return y[this.ptr + 8 >> 2]
}, this.set_refcount = function(t) {

v[this.ptr >> 2] = t
}, this.set_caught = function(t) {

t = t ? 1 : 0, m[this.ptr + 12 >> 0] = t
}, this.get_caught = function() {

return 0  !=  m[this.ptr + 12 >> 0]
}, this.set_rethrown = function(t) {

t = t ? 1 : 0, m[this.ptr + 13 >> 0] = t
}, this.get_rethrown = function() {

return 0  !=  m[this.ptr + 13 >> 0]
}, this.init = function(t, e) {

this.set_adjusted_ptr(0), this.set_type(t), this.set_destructor(e), this.set_refcount(0), this.set_caught(!1), this.set_rethrown(!1)
}, this.add_ref = function() {

var t = v[this.ptr >> 2];
v[this.ptr >> 2] = t + 1
}, this.release_ref = function() {

var t = v[this.ptr >> 2];
return v[this.ptr >> 2] = t - 1, 1   == =  t
}, this.set_adjusted_ptr = function(t) {

y[this.ptr + 16 >> 2] = t
}, this.get_adjusted_ptr = function() {

return y[this.ptr + 16 >> 2]
}, this.get_exception_ptr = function() {

if (j(this.get_type())) return y[this.excPtr >> 2];
var t = this.get_adjusted_ptr();
return 0  ! ==   t ? t : this.excPtr
}
}

function z(t) {

    var e = p.buffer;
    try {

        return p.grow(t - e.byteLength + 65535 >>> 16), P(), 1
    } catch (t) {
}
}
R(I = "zstdWeb.wasm")  ||  (N = I, I = t.locateFile ? t.locateFile(N, u) : u + N);
var B, F = [null, [],
    []
],
V = {

    e: function(t, e, n) {

        throw new A(t).init(e, n), t
    },
b: function() {

    C("")
},
d: function(t, e, n) {

    g.copyWithin(t, e, e + n)
},
c: function(t) {

    var e = g.length,
    n = 2147483648;
    if ((t >> >=  0) > n) return !1;
    let o = (t, e) => t + (e - t % e) % e;
    for (var r = 1; r  <=  4; r  *=  2) {

        var i = e * (1 + .2 / r);
        if (i = Math.min(i, t + 100663296), z(Math.min(n, o(Math.max(t, i), 65536)))) return !0
    }
return !1
},
a: function(t, e, n, o) {

    for (var r, i, a, s = 0, l = 0; l < n; l++) {

        var c = y[e >> 2],
        u = y[e + 4 >> 2];
        e  +=  8;
        for (var h = 0; h < u; h++) r = t, i = g[c + h], a = void 0, a = F[r], 0   == =  i  ||  10   == =  i ? ((1   == =  r ? d : f)(w(a, 0)), a.length = 0) : a.push(i);
        s  +=  u
    }
return y[o >> 2] = s, 0
},
f: function(t) {

    globalThis.book  &&  globalThis.book.use(t)
}
},
j = (function() {

    var e = {

        a: V
    };

function n(e, n) {

    var o, r = e.exports;
    t.asm = r, p = t.asm.g, P(), t.asm.A, o = t.asm.h, S.unshift(o),
    function(e) {

        if (k--, t.monitorRunDependencies  &&  t.monitorRunDependencies(k), 0  ==  k  &&  (null  ! ==   M  &&  (clearInterval(M), M = null), _)) {

            var n = _;
            _ = null, n()
        }
}()
}

function o(t) {

    n(t.instance)
}

function i(t) {

    return (h  ||  !s  &&  !l  ||  "function"  !=  typeof fetch ? Promise.resolve().then((function() {

        return L(I)
    })) : fetch(I, {

    credentials: "same-origin"
}).then((function(t) {

if (!t.ok) throw "failed to load wasm binary file at '" + I + "'";
return t.arrayBuffer()
})).catch((function() {

return L(I)
}))).then((function(t) {

return WebAssembly.instantiate(t, e)
})).then((function(t) {

return t
})).then(t, (function(t) {

f("failed to asynchronously prepare wasm: " + t), C(t)
}))
}
if (k++, t.monitorRunDependencies  &&  t.monitorRunDependencies(k), t.instantiateWasm) try {

    return t.instantiateWasm(e, n)
} catch (t) {

f("Module.instantiateWasm callback failed with error: " + t), r(t)
}(h  ||  "function"  !=  typeof WebAssembly.instantiateStreaming  ||  R(I)  ||  "function"  !=  typeof fetch ? i(o) : fetch(I, {

credentials: "same-origin"
}).then((function(t) {

return WebAssembly.instantiateStreaming(t, e).then(o, (function(t) {

    return f("wasm streaming compile failed: " + t), f("falling back to ArrayBuffer instantiation"), i(o)
}))
}))).catch(r)
}(), t._testImtJs = function() {

return (t._testImtJs = t.asm.i).apply(null, arguments)
}, t._emsAlloc = function() {

return (t._emsAlloc = t.asm.j).apply(null, arguments)
}, t._emsFree = function() {

return (t._emsFree = t.asm.k).apply(null, arguments)
}, t._setPackageCompressFile = function() {

return (t._setPackageCompressFile = t.asm.l).apply(null, arguments)
}, t._getFormulaById = function() {

return (t._getFormulaById = t.asm.m).apply(null, arguments)
}, t._getPropsById = function() {

return (t._getPropsById = t.asm.n).apply(null, arguments)
}, t._getRestrictionById = function() {

return (t._getRestrictionById = t.asm.o).apply(null, arguments)
}, t._getStyleRestrictionById = function() {

return (t._getStyleRestrictionById = t.asm.p).apply(null, arguments)
}, t._getGroupTypeAllByPackage = function() {

return (t._getGroupTypeAllByPackage = t.asm.q).apply(null, arguments)
}, t._getTypeRestrictionByPackage = function() {

return (t._getTypeRestrictionByPackage = t.asm.r).apply(null, arguments)
}, t._compressBuffer = function() {

return (t._compressBuffer = t.asm.s).apply(null, arguments)
}, t._decompressBuffer = function() {

return (t._decompressBuffer = t.asm.t).apply(null, arguments)
}, t._gzip = function() {

return (t._gzip = t.asm.u).apply(null, arguments)
}, t._ungzip = function() {

return (t._ungzip = t.asm.v).apply(null, arguments)
}, t._base64Encode = function() {

return (t._base64Encode = t.asm.w).apply(null, arguments)
}, t._base64Decode = function() {

return (t._base64Decode = t.asm.x).apply(null, arguments)
}, t._compressToBase64ZstBuffer = function() {

return (t._compressToBase64ZstBuffer = t.asm.y).apply(null, arguments)
}, t._decompressBase64ZstBuffer = function() {

return (t._decompressBase64ZstBuffer = t.asm.z).apply(null, arguments)
}, function() {

return (j = t.asm.B).apply(null, arguments)
});

function H() {

    function n() {

        B  ||  (B = !0, t.calledRun = !0, b  ||  (O(S), e(t), t.onRuntimeInitialized  &&  t.onRuntimeInitialized(), function() {

            if (t.postRun)
            for ("function"  ==  typeof t.postRun  &&  (t.postRun = [t.postRun]); t.postRun.length;) e = t.postRun.shift(), D.unshift(e);
            var e;
            O(D)
        }()))
}
k > 0  ||  (function() {

    if (t.preRun)
    for ("function"  ==  typeof t.preRun  &&  (t.preRun = [t.preRun]); t.preRun.length;) e = t.preRun.shift(), E.unshift(e);
    var e;
    O(E)
}(), k > 0  ||  (t.setStatus ? (t.setStatus("Running..."), setTimeout((function() {

setTimeout((function() {

    t.setStatus("")
}), 1), n()
}), 1)) : n()))
}
if (_ = function t() {

    B  ||  H(), B  ||  (_ = t)
}, t.preInit)
for ("function"  ==  typeof t.preInit  &&  (t.preInit = [t.preInit]); t.preInit.length > 0;) t.preInit.pop()();
return H(),
function() {

    const e = new TextDecoder,
    n = new TextEncoder;
    t.emsAlloc = function(t) {

        return this._emsAlloc(t)
    }, t.emsFree = function(t) {

    return this._emsFree(t)
}, t.getStringValue = function(t) {

if (!t) return "";
const n = this.HEAP32[t >> 2],
o = new Uint8Array(this.HEAPU8.buffer, t + 4, n);
return e.decode(o)
}, t.compressString = function(t) {

return this._compressInternal(this._compressBuffer, t)
}, t.decompressString = function(t) {

return this._decompressInternal(this._decompressBuffer, t)
}, t.compressUsingGzip = function(t) {

return this._compressInternal(this._gzip, t)
}, t.decompressUsingGzip = function(t) {

return this._decompressInternal(this._ungzip, t)
}, t.decompressUsingGzipShared = function(t) {

return this._decompressInternalShared(this._ungzip, t)
}, t.base64Encode = function(t) {

return this._decompressInternal(this._base64Encode, t)
}, t.base64Decode = function(t) {

return this._compressInternal(this._base64Decode, t)
}, t.compressToBase64ZstBuffer = function(t) {

return this._encodeInternal(this._compressToBase64ZstBuffer, t)
}, t.decompressBase64ZstBuffer = function(t) {

return this._encodeInternal(this._decompressBase64ZstBuffer, t)
}, t.compressBuffer = function(t) {

const e = this._emsAlloc(t.length + 4);
this.HEAP32[e >> 2] = t.length, this.HEAPU8.set(t, e + 4);
const n = this._compressBuffer(e, 3);
this._emsFree(e);
const o = this.HEAP32[n >> 2],
r = new Uint8Array(this.HEAPU8.buffer, n + 4, o),
i = new Uint8Array(o);
return i.set(r), i
}, t.decompressBuffer = function(t) {

const e = this._emsAlloc(t.length + 4);
this.HEAP32[e >> 2] = t.length, this.HEAPU8.set(t, e + 4);
const n = this._decompressBuffer(e);
this._emsFree(e);
const o = this.HEAP32[n >> 2],
r = new Uint8Array(this.HEAPU8.buffer, n + 4, o),
i = new Uint8Array(o);
return i.set(r), i
}, t.decompressBufferShared = function(t) {

const e = this._emsAlloc(t.length + 4);
this.HEAP32[e >> 2] = t.length, this.HEAPU8.set(t, e + 4);
const n = this._decompressBuffer(e);
this._emsFree(e);
const o = this.HEAP32[n >> 2];
return new Uint8Array(this.HEAPU8.buffer, n + 4, o)
}, t.setPackageCompressFile = function(t, e) {

const n = this._emsAlloc(e.byteLength);
return this.HEAPU8.set(new Uint8Array(e), n), this._setPackageCompressFile(t, n)   == =  t
}, t.getGroupTypeAllByPackage = function(t) {

return this.getStringValue(this._getGroupTypeAllByPackage(t))
}, t.getTypeRestrictionByPackage = function(t) {

return this.getStringValue(this._getTypeRestrictionByPackage(t))
}, t.getFormulaById = function(t, e) {

return this.getStringValue(this._getFormulaById(t, e))
}, t.getPropsById = function(t, e) {

return this.getStringValue(this._getPropsById(t, e))
}, t.getRestrictionById = function(t, e) {

return this.getStringValue(this._getRestrictionById(t, e))
}, t.getStyleRestrictionById = function(t, e) {

return this.getStringValue(this._getStyleRestrictionById(t, e))
}, t._compressInternal = function(t, e) {

const o = n.encode(e),
r = this._emsAlloc(o.length + 4);
this.HEAP32[r >> 2] = o.length, this.HEAPU8.set(o, r + 4);
const i = t(r, 3);
this._emsFree(r);
const a = this.HEAP32[i >> 2],
s = new Uint8Array(this.HEAPU8.buffer, i + 4, a),
l = new Uint8Array(a);
return l.set(s), l
}, t._decompressInternal = function(t, n) {

const o = this._emsAlloc(n.length + 4);
this.HEAP32[o >> 2] = n.length, this.HEAPU8.set(n, o + 4);
const r = t(o);
this._emsFree(o);
const i = this.HEAP32[r >> 2],
a = new Uint8Array(this.HEAPU8.buffer, r + 4, i);
return e.decode(a)
}, t._decompressInternalShared = function(t, e) {

const n = this._emsAlloc(e.length + 4);
this.HEAP32[n >> 2] = e.length, this.HEAPU8.set(e, n + 4);
const o = t(n);
this._emsFree(n);
const r = this.HEAP32[o >> 2];
return new Uint8Array(this.HEAPU8.buffer, o + 4, r)
}, t._encodeInternal = function(t, o) {

const r = n.encode(o),
i = this._emsAlloc(r.length + 4);
this.HEAP32[i >> 2] = r.length, this.HEAPU8.set(r, i + 4);
const a = t(i, 3);
this._emsFree(i);
const s = this.HEAP32[a >> 2],
l = new Uint8Array(this.HEAPU8.buffer, a + 4, s);
return e.decode(l)
}
}(), t.ready
});
t.exports = r
}

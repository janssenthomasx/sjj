/**
 * Module: module_833324
 * Original ID: 833324
 */

(e, n, t) => {

    "use strict";
    var r,
    a = t(194243),
    o = t(855749),
    i = t(746844),
    l = t(39848),
    c = t(2673),
    s = t(295329),
    u = t(915377),
    d = t(504106),
    f = t(573978),
    p = t(806970),
    m = t(38712),
    h = t(393324),
    b = t(520450),
    g = t(713832),
    v = t(935758),
    y = t(287589),
    w = Function,
    x = function(e) {

        try {

            return w('"use strict";
            return (' + e + ").constructor;
            ")()
        } catch (e) {
    }
},
k = t(199281),
O = t(381402),
E = function() {

    throw new d
},
C = k ? function() {

    try {

        return E
    } catch (e) {

    try {

        return k(arguments, "callee").get
    } catch (e) {

    return E
}
}
}() : E,
P = t(265494)(),
_ = t(839470),
M = t(465146),
j = t(264498),
S = t(542652),
N = t(281939),
I = {
},
T = "undefined"  !=  typeof Uint8Array  &&  _ ? _(Uint8Array) : r,
D = {

    __proto__: null,
    "%AggregateError%": "undefined"  ==  typeof AggregateError ? r : AggregateError,
    "%Array%": Array,
    "%ArrayBuffer%": "undefined"  ==  typeof ArrayBuffer ? r : ArrayBuffer,
    "%ArrayIteratorPrototype%": P  &&  _ ? _([][Symbol.iterator]()) : r,
    "%AsyncFromSyncIteratorPrototype%": r,
    "%AsyncFunction%": I,
    "%AsyncGenerator%": I,
    "%AsyncGeneratorFunction%": I,
    "%AsyncIteratorPrototype%": I,
    "%Atomics%": "undefined"  ==  typeof Atomics ? r : Atomics,
    "%BigInt%": "undefined"  ==  typeof BigInt ? r : BigInt,
    "%BigInt64Array%": "undefined"  ==  typeof BigInt64Array ? r : BigInt64Array,
    "%BigUint64Array%": "undefined"  ==  typeof BigUint64Array ? r : BigUint64Array,
    "%Boolean%": Boolean,
    "%DataView%": "undefined"  ==  typeof DataView ? r : DataView,
    "%Date%": Date,
    "%decodeURI%": decodeURI,
    "%decodeURIComponent%": decodeURIComponent,
    "%encodeURI%": encodeURI,
    "%encodeURIComponent%": encodeURIComponent,
    "%Error%": i,
    "%eval%": eval,
    "%EvalError%": l,
    "%Float16Array%": "undefined"  ==  typeof Float16Array ? r : Float16Array,
    "%Float32Array%": "undefined"  ==  typeof Float32Array ? r : Float32Array,
    "%Float64Array%": "undefined"  ==  typeof Float64Array ? r : Float64Array,
    "%FinalizationRegistry%": "undefined"  ==  typeof FinalizationRegistry ? r : FinalizationRegistry,
    "%Function%": w,
    "%GeneratorFunction%": I,
    "%Int8Array%": "undefined"  ==  typeof Int8Array ? r : Int8Array,
    "%Int16Array%": "undefined"  ==  typeof Int16Array ? r : Int16Array,
    "%Int32Array%": "undefined"  ==  typeof Int32Array ? r : Int32Array,
    "%isFinite%": isFinite,
    "%isNaN%": isNaN,
    "%IteratorPrototype%": P  &&  _ ? _(_([][Symbol.iterator]())) : r,
    "%JSON%": "object"   == =  ("undefined"  ==  typeof JSON ? "undefined" : a(JSON)) ? JSON : r,
    "%Map%": "undefined"  ==  typeof Map ? r : Map,
    "%MapIteratorPrototype%": "undefined"  !=  typeof Map  &&  P  &&  _ ? _((new Map)[Symbol.iterator]()) : r,
    "%Math%": Math,
    "%Number%": Number,
    "%Object%": o,
    "%Object.getOwnPropertyDescriptor%": k,
    "%parseFloat%": parseFloat,
    "%parseInt%": parseInt,
    "%Promise%": "undefined"  ==  typeof Promise ? r : Promise,
    "%Proxy%": "undefined"  ==  typeof Proxy ? r : Proxy,
    "%RangeError%": c,
    "%ReferenceError%": s,
    "%Reflect%": "undefined"  ==  typeof Reflect ? r : Reflect,
    "%RegExp%": RegExp,
    "%Set%": "undefined"  ==  typeof Set ? r : Set,
    "%SetIteratorPrototype%": "undefined"  !=  typeof Set  &&  P  &&  _ ? _((new Set)[Symbol.iterator]()) : r,
    "%SharedArrayBuffer%": "undefined"  ==  typeof SharedArrayBuffer ? r : SharedArrayBuffer,
    "%String%": String,
    "%StringIteratorPrototype%": P  &&  _ ? _("" [Symbol.iterator]()) : r,
    "%Symbol%": P ? Symbol : r,
    "%SyntaxError%": u,
    "%ThrowTypeError%": C,
    "%TypedArray%": T,
    "%TypeError%": d,
    "%Uint8Array%": "undefined"  ==  typeof Uint8Array ? r : Uint8Array,
    "%Uint8ClampedArray%": "undefined"  ==  typeof Uint8ClampedArray ? r : Uint8ClampedArray,
    "%Uint16Array%": "undefined"  ==  typeof Uint16Array ? r : Uint16Array,
    "%Uint32Array%": "undefined"  ==  typeof Uint32Array ? r : Uint32Array,
    "%URIError%": f,
    "%WeakMap%": "undefined"  ==  typeof WeakMap ? r : WeakMap,
    "%WeakRef%": "undefined"  ==  typeof WeakRef ? r : WeakRef,
    "%WeakSet%": "undefined"  ==  typeof WeakSet ? r : WeakSet,
    "%Function.prototype.call%": N,
    "%Function.prototype.apply%": S,
    "%Object.defineProperty%": O,
    "%Object.getPrototypeOf%": M,
    "%Math.abs%": p,
    "%Math.floor%": m,
    "%Math.max%": h,
    "%Math.min%": b,
    "%Math.pow%": g,
    "%Math.round%": v,
    "%Math.sign%": y,
    "%Reflect.getPrototypeOf%": j
};
if (_) try {

    null.error
} catch (e) {

var R = _(_(e));
D["%Error.prototype%"] = R
}
var z = function e(n) {

    var t;
    if ("%AsyncFunction%"   == =  n) t = x("async function () {
    }");
else if ("%GeneratorFunction%"   == =  n) t = x("function* () {
}");
else if ("%AsyncGeneratorFunction%"   == =  n) t = x("async function* () {
}");
else if ("%AsyncGenerator%"   == =  n) {

    var r = e("%AsyncGeneratorFunction%");
    r  &&  (t = r.prototype)
} else if ("%AsyncIteratorPrototype%"   == =  n) {

var a = e("%AsyncGenerator%");
a  &&  _  &&  (t = _(a.prototype))
}
return D[n] = t,
t
},
A = {

    __proto__: null,
    "%ArrayBufferPrototype%": ["ArrayBuffer",
        "prototype"],
    "%ArrayPrototype%": ["Array",
        "prototype"],
    "%ArrayProto_entries%": ["Array",
        "prototype",
        "entries"],
    "%ArrayProto_forEach%": ["Array",
        "prototype",
        "forEach"],
    "%ArrayProto_keys%": ["Array",
        "prototype",
        "keys"],
    "%ArrayProto_values%": ["Array",
        "prototype",
        "values"],
    "%AsyncFunctionPrototype%": ["AsyncFunction",
        "prototype"],
    "%AsyncGenerator%": ["AsyncGeneratorFunction",
        "prototype"],
    "%AsyncGeneratorPrototype%": ["AsyncGeneratorFunction",
        "prototype",
        "prototype"],
    "%BooleanPrototype%": ["Boolean",
        "prototype"],
    "%DataViewPrototype%": ["DataView",
        "prototype"],
    "%DatePrototype%": ["Date",
        "prototype"],
    "%ErrorPrototype%": ["Error",
        "prototype"],
    "%EvalErrorPrototype%": ["EvalError",
        "prototype"],
    "%Float32ArrayPrototype%": ["Float32Array",
        "prototype"],
    "%Float64ArrayPrototype%": ["Float64Array",
        "prototype"],
    "%FunctionPrototype%": ["Function",
        "prototype"],
    "%Generator%": ["GeneratorFunction",
        "prototype"],
    "%GeneratorPrototype%": ["GeneratorFunction",
        "prototype",
        "prototype"],
    "%Int8ArrayPrototype%": ["Int8Array",
        "prototype"],
    "%Int16ArrayPrototype%": ["Int16Array",
        "prototype"],
    "%Int32ArrayPrototype%": ["Int32Array",
        "prototype"],
    "%JSONParse%": ["JSON",
        "parse"],
    "%JSONStringify%": ["JSON",
        "stringify"],
    "%MapPrototype%": ["Map",
        "prototype"],
    "%NumberPrototype%": ["Number",
        "prototype"],
    "%ObjectPrototype%": ["Object",
        "prototype"],
    "%ObjProto_toString%": ["Object",
        "prototype",
        "toString"],
    "%ObjProto_valueOf%": ["Object",
        "prototype",
        "valueOf"],
    "%PromisePrototype%": ["Promise",
        "prototype"],
    "%PromiseProto_then%": ["Promise",
        "prototype",
        "then"],
    "%Promise_all%": ["Promise",
        "all"],
    "%Promise_reject%": ["Promise",
        "reject"],
    "%Promise_resolve%": ["Promise",
        "resolve"],
    "%RangeErrorPrototype%": ["RangeError",
        "prototype"],
    "%ReferenceErrorPrototype%": ["ReferenceError",
        "prototype"],
    "%RegExpPrototype%": ["RegExp",
        "prototype"],
    "%SetPrototype%": ["Set",
        "prototype"],
    "%SharedArrayBufferPrototype%": ["SharedArrayBuffer",
        "prototype"],
    "%StringPrototype%": ["String",
        "prototype"],
    "%SymbolPrototype%": ["Symbol",
        "prototype"],
    "%SyntaxErrorPrototype%": ["SyntaxError",
        "prototype"],
    "%TypedArrayPrototype%": ["TypedArray",
        "prototype"],
    "%TypeErrorPrototype%": ["TypeError",
        "prototype"],
    "%Uint8ArrayPrototype%": ["Uint8Array",
        "prototype"],
    "%Uint8ClampedArrayPrototype%": ["Uint8ClampedArray",
        "prototype"],
    "%Uint16ArrayPrototype%": ["Uint16Array",
        "prototype"],
    "%Uint32ArrayPrototype%": ["Uint32Array",
        "prototype"],
    "%URIErrorPrototype%": ["URIError",
        "prototype"],
    "%WeakMapPrototype%": ["WeakMap",
        "prototype"],
    "%WeakSetPrototype%": ["WeakSet",
        "prototype"]
},
W = t(46872),
L = t(570938),
F = W.call(N, Array.prototype.concat),
B = W.call(S, Array.prototype.splice),
U = W.call(N, String.prototype.replace),
H = W.call(N, String.prototype.slice),
Y = W.call(N, RegExp.prototype.exec),
X = /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g,
q = /\\(\\)?/g,
V = function(e, n) {

    var t, r = e;
    if (L(A, r)  &&  (r = "%" + (t = A[r])[0] + "%"), L(D, r)) {

        var a = D[r];
        if (a   == =  I  &&  (a = z(r)), void 0   == =  a  &&  !n) throw new d("intrinsic " + e + " exists, but is not available. Please file an issue!");
        return {

            alias: t,
            name: r,
            value: a
        }
}
throw new u("intrinsic " + e + " does not exist!")
};
e.exports = function(e, n) {

    if ("string"  !=  typeof e  ||  0   == =  e.length) throw new d("intrinsic name must be a non-empty string");
    if (arguments.length > 1  &&  "boolean"  !=  typeof n) throw new d('"allowMissing" argument must be a boolean');
    if (null   == =  Y(/^%?[^%]*%?$/, e)) throw new u("`%` may not be present anywhere but at the beginning and end of the intrinsic name");
    var t = function(e) {

        var n = H(e, 0, 1),
        t = H(e, -1);
        if ("%"   == =  n  &&  "%"  ! ==   t) throw new u("invalid intrinsic syntax, expected closing `%`");
        if ("%"   == =  t  &&  "%"  ! ==   n) throw new u("invalid intrinsic syntax, expected opening `%`");
        var r = [];
        return U(e, X, (function(e, n, t, a) {

            r[r.length] = t ? U(a, q, "$1") : n  ||  e
        })), r
}(e),
r = t.length > 0 ? t[0] : "",
a = V("%" + r + "%", n),
o = a.name,
i = a.value,
l = !1,
c = a.alias;
c  &&  (r = c[0], B(t, F([0, 1], c)));
for (var s = 1, f = !0; s < t.length; s  +=  1) {

    var p = t[s],
    m = H(p, 0, 1),
    h = H(p, -1);
    if (('"'   == =  m  ||  "'"   == =  m  ||  "`"   == =  m  ||  '"'   == =  h  ||  "'"   == =  h  ||  "`"   == =  h)  &&  m  ! ==   h) throw new u("property names with quotes must have matching quotes");
    if ("constructor"  ! ==   p  &&  f  ||  (l = !0), L(D, o = "%" + (r  +=  "." + p) + "%")) i = D[o];
    else if (null  !=  i) {

        if (!(p in i)) {

            if (!n) throw new d("base intrinsic for " + e + " exists, but the property is not available.");
            return
        }
    if (k  &&  s + 1  >=  t.length) {

        var b = k(i, p);
        i = (f = !!b)  &&  "get" in b  &&  !("originalValue" in b.get) ? b.get : i[p]
    } else f = L(i, p), i = i[p];
f  &&  !l  &&  (D[o] = i)
}
}
return i
}
}

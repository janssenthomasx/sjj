/**
 * Module: Buffer
 * Original ID: GmLw
 * Exports: Buffer, SlowBuffer, INSPECT_MAX_BYTES
 * Dependencies: dEMF, 1TxV, 4EFQ, fRV1
 */

function(e, t, n) {

    "use strict";
    (function(e) {

        var o = n("dEMF"),
        r = n("1TxV"),
        a = n("4EFQ");

        function i() {

            return c.TYPED_ARRAY_SUPPORT ? 2147483647 : 1073741823
        }

    function s(e, t) {

        if (i() < t) throw new RangeError("Invalid typed array length");
        return c.TYPED_ARRAY_SUPPORT ? (e = new Uint8Array(t)).__proto__ = c.prototype : (null   == =  e  &&  (e = new c(t)), e.length = t), e
    }

function c(e, t, n) {

    if (!(c.TYPED_ARRAY_SUPPORT  ||  this instanceof c)) return new c(e, t, n);
    if ("number"  ==  typeof e) {

        if ("string"  ==  typeof t) throw new Error("If encoding is specified then the first argument must be a string");
        return u(this, e)
    }
return l(this, e, t, n)
}

function l(e, t, n, o) {

    if ("number"  ==  typeof t) throw new TypeError('"value" argument must not be a number');
    return "undefined"  !=  typeof ArrayBuffer  &&  t instanceof ArrayBuffer ? function(e, t, n, o) {

        if (t.byteLength, n < 0  ||  t.byteLength < n) throw new RangeError("'offset' is out of bounds");
        if (t.byteLength < n + (o  ||  0)) throw new RangeError("'length' is out of bounds");
        return t = void 0   == =  n  &&  void 0   == =  o ? new Uint8Array(t) : void 0   == =  o ? new Uint8Array(t, n) : new Uint8Array(t, n, o), c.TYPED_ARRAY_SUPPORT ? (e = t, e.__proto__ = c.prototype) : e = h(e, t), e
    }(e, t, n, o) : "string"  ==  typeof t ? function(e, t, n) {

    if ("string"  ==  typeof n  &&  ""  ! ==   n  ||  (n = "utf8"), !c.isEncoding(n)) throw new TypeError('"encoding" must be a valid string encoding');
    var o = 0 | g(t, n);
    e = s(e, o);
    var r = e.write(t, n);
    return r  ! ==   o  &&  (e = e.slice(0, r)), e
}(e, t, n) : function(e, t) {

if (c.isBuffer(t)) {

    var n = 0 | f(t.length);
    return 0   == =  (e = s(e, n)).length  ||  t.copy(e, 0, 0, n), e
}
if (t) {

    if ("undefined"  !=  typeof ArrayBuffer  &&  t.buffer instanceof ArrayBuffer  ||  "length" in t) return "number"  !=  typeof t.length  ||  function(e) {

        return e  !=  e
    }(t.length) ? s(e, 0) : h(e, t);
if ("Buffer"   == =  t.type  &&  a(t.data)) return h(e, t.data)
}
throw new TypeError("First argument must be a string, Buffer, ArrayBuffer, Array, or array-like object.")
}(e, t)
}

function d(e) {

    if ("number"  !=  typeof e) throw new TypeError('"size" argument must be a number');
    if (e < 0) throw new RangeError('"size" argument must not be negative')
}

function u(e, t) {

    if (d(t), e = s(e, t < 0 ? 0 : 0 | f(t)), !c.TYPED_ARRAY_SUPPORT)
    for (var n = 0; n < t; ++n) e[n] = 0;
    return e
}

function h(e, t) {

    var n = t.length < 0 ? 0 : 0 | f(t.length);
    e = s(e, n);
    for (var o = 0; o < n; o  +=  1) e[o] = 255 & t[o];
    return e
}

function f(e) {

    if (e  >=  i()) throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x" + i().toString(16) + " bytes");
    return 0 | e
}

function g(e, t) {

    if (c.isBuffer(e)) return e.length;
    if ("undefined"  !=  typeof ArrayBuffer  &&  "function"  ==  typeof ArrayBuffer.isView  &&  (ArrayBuffer.isView(e)  ||  e instanceof ArrayBuffer)) return e.byteLength;
    "string"  !=  typeof e  &&  (e = "" + e);
    var n = e.length;
    if (0   == =  n) return 0;
    for (var o = !1;;) switch (t) {

        case "ascii":
        case "latin1":
        case "binary":
        return n;
        case "utf8":
        case "utf-8":
        case void 0:
        return z(e).length;
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
        return 2 * n;
        case "hex":
        return n >>> 1;
        case "base64":
        return V(e).length;
        default:
        if (o) return z(e).length;
        t = ("" + t).toLowerCase(), o = !0
    }
}

function p(e, t, n) {

    var o = !1;
    if ((void 0   == =  t  ||  t < 0)  &&  (t = 0), t > this.length) return "";
    if ((void 0   == =  n  ||  n > this.length)  &&  (n = this.length), n  <=  0) return "";
    if ((n >> >=  0)  <=  (t >> >=  0)) return "";
    for (e  ||  (e = "utf8");;) switch (e) {

        case "hex":
        return M(this, t, n);
        case "utf8":
        case "utf-8":
        return I(this, t, n);
        case "ascii":
        return w(this, t, n);
        case "latin1":
        case "binary":
        return R(this, t, n);
        case "base64":
        return S(this, t, n);
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
        return L(this, t, n);
        default:
        if (o) throw new TypeError("Unknown encoding: " + e);
        e = (e + "").toLowerCase(), o = !0
    }
}

function y(e, t, n) {

    var o = e[t];
    e[t] = e[n], e[n] = o
}

function m(e, t, n, o, r) {

    if (0   == =  e.length) return -1;
    if ("string"  ==  typeof n ? (o = n, n = 0) : n > 2147483647 ? n = 2147483647 : n < -2147483648  &&  (n = -2147483648), n = +n, isNaN(n)  &&  (n = r ? 0 : e.length - 1), n < 0  &&  (n = e.length + n), n  >=  e.length) {

        if (r) return -1;
        n = e.length - 1
    } else if (n < 0) {

    if (!r) return -1;
    n = 0
}
if ("string"  ==  typeof t  &&  (t = c.from(t, o)), c.isBuffer(t)) return 0   == =  t.length ? -1 : b(e, t, n, o, r);
if ("number"  ==  typeof t) return t &= 255, c.TYPED_ARRAY_SUPPORT  &&  "function"  ==  typeof Uint8Array.prototype.indexOf ? r ? Uint8Array.prototype.indexOf.call(e, t, n) : Uint8Array.prototype.lastIndexOf.call(e, t, n) : b(e, [t], n, o, r);
throw new TypeError("val must be string, number or Buffer")
}

function b(e, t, n, o, r) {

    var a, i = 1,
    s = e.length,
    c = t.length;
    if (void 0  ! ==   o  &&  ("ucs2"   == =  (o = String(o).toLowerCase())  ||  "ucs-2"   == =  o  ||  "utf16le"   == =  o  ||  "utf-16le"   == =  o)) {

        if (e.length < 2  ||  t.length < 2) return -1;
        i = 2, s  /=  2, c  /=  2, n  /=  2
    }

function l(e, t) {

    return 1   == =  i ? e[t] : e.readUInt16BE(t * i)
}
if (r) {

    var d = -1;
    for (a = n; a < s; a++)
    if (l(e, a)   == =  l(t, -1   == =  d ? 0 : a - d)) {

        if (-1   == =  d  &&  (d = a), a - d + 1   == =  c) return d * i
    } else -1  ! ==   d  &&  (a  -=  a - d), d = -1
} else
for (n + c > s  &&  (n = s - c), a = n; a  >=  0; a--) {

    for (var u = !0, h = 0; h < c; h++)
    if (l(e, a + h)  ! ==   l(t, h)) {

        u = !1;
        break
    }
if (u) return a
}
return -1
}

function v(e, t, n, o) {

    n = Number(n)  ||  0;
    var r = e.length - n;
    o ? (o = Number(o)) > r  &&  (o = r) : o = r;
    var a = t.length;
    if (a % 2  !=  0) throw new TypeError("Invalid hex string");
    o > a / 2  &&  (o = a / 2);
    for (var i = 0; i < o; ++i) {

        var s = parseInt(t.substr(2 * i, 2), 16);
        if (isNaN(s)) return i;
        e[n + i] = s
    }
return i
}

function T(e, t, n, o) {

    return Y(z(t, e.length - n), e, n, o)
}

function _(e, t, n, o) {

    return Y(function(e) {

        for (var t = [], n = 0; n < e.length; ++n) t.push(255 & e.charCodeAt(n));
        return t
    }(t), e, n, o)
}

function C(e, t, n, o) {

    return _(e, t, n, o)
}

function E(e, t, n, o) {

    return Y(V(t), e, n, o)
}

function x(e, t, n, o) {

    return Y(function(e, t) {

        for (var n, o, r, a = [], i = 0; i < e.length  &&  !((t  -=  2) < 0); ++i) o = (n = e.charCodeAt(i)) >> 8, r = n % 256, a.push(r), a.push(o);
        return a
    }(t, e.length - n), e, n, o)
}

function S(e, t, n) {

    return 0   == =  t  &&  n   == =  e.length ? o.fromByteArray(e) : o.fromByteArray(e.slice(t, n))
}

function I(e, t, n) {

    n = Math.min(e.length, n);
    for (var o = [], r = t; r < n;) {

        var a, i, s, c, l = e[r],
        d = null,
        u = l > 239 ? 4 : l > 223 ? 3 : l > 191 ? 2 : 1;
        if (r + u  <=  n) switch (u) {

            case 1:
            l < 128  &&  (d = l);
            break;
            case 2:
            128  ==  (192 & (a = e[r + 1]))  &&  ((c = (31 & l) << 6 | 63 & a) > 127  &&  (d = c));
            break;
            case 3:
            a = e[r + 1], i = e[r + 2], 128  ==  (192 & a)  &&  128  ==  (192 & i)  &&  ((c = (15 & l) << 12 | (63 & a) << 6 | 63 & i) > 2047  &&  (c < 55296  ||  c > 57343)  &&  (d = c));
            break;
            case 4:
            a = e[r + 1], i = e[r + 2], s = e[r + 3], 128  ==  (192 & a)  &&  128  ==  (192 & i)  &&  128  ==  (192 & s)  &&  ((c = (15 & l) << 18 | (63 & a) << 12 | (63 & i) << 6 | 63 & s) > 65535  &&  c < 1114112  &&  (d = c))
        }
    null   == =  d ? (d = 65533, u = 1) : d > 65535  &&  (d  -=  65536, o.push(d >>> 10 & 1023 | 55296), d = 56320 | 1023 & d), o.push(d), r  +=  u
}
return function(e) {

    var t = e.length;
    if (t  <=  P) return String.fromCharCode.apply(String, e);
    var n = "",
    o = 0;
    for (; o < t;) n  +=  String.fromCharCode.apply(String, e.slice(o, o  +=  P));
    return n
}(o)
}
t.Buffer = c, t.SlowBuffer = function(e) {

    return +e  !=  e  &&  (e = 0), c.alloc(+e)
}, t.INSPECT_MAX_BYTES = 50, c.TYPED_ARRAY_SUPPORT = void 0  ! ==   e.TYPED_ARRAY_SUPPORT ? e.TYPED_ARRAY_SUPPORT : function() {

try {

    var e = new Uint8Array(1);
    return e.__proto__ = {

        __proto__: Uint8Array.prototype,
        foo: function() {

            return 42
        }
}, 42   == =  e.foo()  &&  "function"  ==  typeof e.subarray  &&  0   == =  e.subarray(1, 1).byteLength
} catch (e) {

return !1
}
}(), t.kMaxLength = i(), c.poolSize = 8192, c._augment = function(e) {

return e.__proto__ = c.prototype, e
}, c.from = function(e, t, n) {

return l(null, e, t, n)
}, c.TYPED_ARRAY_SUPPORT  &&  (c.prototype.__proto__ = Uint8Array.prototype, c.__proto__ = Uint8Array, "undefined"  !=  typeof Symbol  &&  Symbol.species  &&  c[Symbol.species]   == =  c  &&  Object.defineProperty(c, Symbol.species, {

value: null,
configurable: !0
})), c.alloc = function(e, t, n) {

return function(e, t, n, o) {

    return d(t), t  <=  0 ? s(e, t) : void 0  ! ==   n ? "string"  ==  typeof o ? s(e, t).fill(n, o) : s(e, t).fill(n) : s(e, t)
}(null, e, t, n)
}, c.allocUnsafe = function(e) {

return u(null, e)
}, c.allocUnsafeSlow = function(e) {

return u(null, e)
}, c.isBuffer = function(e) {

return !(null  ==  e  ||  !e._isBuffer)
}, c.compare = function(e, t) {

if (!c.isBuffer(e)  ||  !c.isBuffer(t)) throw new TypeError("Arguments must be Buffers");
if (e   == =  t) return 0;
for (var n = e.length, o = t.length, r = 0, a = Math.min(n, o); r < a; ++r)
if (e[r]  ! ==   t[r]) {

    n = e[r], o = t[r];
    break
}
return n < o ? -1 : o < n ? 1 : 0
}, c.isEncoding = function(e) {

switch (String(e).toLowerCase()) {

    case "hex":
    case "utf8":
    case "utf-8":
    case "ascii":
    case "latin1":
    case "binary":
    case "base64":
    case "ucs2":
    case "ucs-2":
    case "utf16le":
    case "utf-16le":
    return !0;
    default:
    return !1
}
}, c.concat = function(e, t) {

if (!a(e)) throw new TypeError('"list" argument must be an Array of Buffers');
if (0   == =  e.length) return c.alloc(0);
var n;
if (void 0   == =  t)
for (t = 0, n = 0; n < e.length; ++n) t  +=  e[n].length;
var o = c.allocUnsafe(t),
r = 0;
for (n = 0; n < e.length; ++n) {

    var i = e[n];
    if (!c.isBuffer(i)) throw new TypeError('"list" argument must be an Array of Buffers');
    i.copy(o, r), r  +=  i.length
}
return o
}, c.byteLength = g, c.prototype._isBuffer = !0, c.prototype.swap16 = function() {

var e = this.length;
if (e % 2  !=  0) throw new RangeError("Buffer size must be a multiple of 16-bits");
for (var t = 0; t < e; t  +=  2) y(this, t, t + 1);
return this
}, c.prototype.swap32 = function() {

var e = this.length;
if (e % 4  !=  0) throw new RangeError("Buffer size must be a multiple of 32-bits");
for (var t = 0; t < e; t  +=  4) y(this, t, t + 3), y(this, t + 1, t + 2);
return this
}, c.prototype.swap64 = function() {

var e = this.length;
if (e % 8  !=  0) throw new RangeError("Buffer size must be a multiple of 64-bits");
for (var t = 0; t < e; t  +=  8) y(this, t, t + 7), y(this, t + 1, t + 6), y(this, t + 2, t + 5), y(this, t + 3, t + 4);
return this
}, c.prototype.toString = function() {

var e = 0 | this.length;
return 0   == =  e ? "" : 0   == =  arguments.length ? I(this, 0, e) : p.apply(this, arguments)
}, c.prototype.equals = function(e) {

if (!c.isBuffer(e)) throw new TypeError("Argument must be a Buffer");
return this   == =  e  ||  0   == =  c.compare(this, e)
}, c.prototype.inspect = function() {

var e = "",
n = t.INSPECT_MAX_BYTES;
return this.length > 0  &&  (e = this.toString("hex", 0, n).match(/.{
    2
}/g).join(" "), this.length > n  &&  (e  +=  " ... ")), "<Buffer " + e + ">"
}, c.prototype.compare = function(e, t, n, o, r) {

if (!c.isBuffer(e)) throw new TypeError("Argument must be a Buffer");
if (void 0   == =  t  &&  (t = 0), void 0   == =  n  &&  (n = e ? e.length : 0), void 0   == =  o  &&  (o = 0), void 0   == =  r  &&  (r = this.length), t < 0  ||  n > e.length  ||  o < 0  ||  r > this.length) throw new RangeError("out of range index");
if (o  >=  r  &&  t  >=  n) return 0;
if (o  >=  r) return -1;
if (t  >=  n) return 1;
if (this   == =  e) return 0;
for (var a = (r >> >=  0) - (o >> >=  0), i = (n >> >=  0) - (t >> >=  0), s = Math.min(a, i), l = this.slice(o, r), d = e.slice(t, n), u = 0; u < s; ++u)
if (l[u]  ! ==   d[u]) {

    a = l[u], i = d[u];
    break
}
return a < i ? -1 : i < a ? 1 : 0
}, c.prototype.includes = function(e, t, n) {

return -1  ! ==   this.indexOf(e, t, n)
}, c.prototype.indexOf = function(e, t, n) {

return m(this, e, t, n, !0)
}, c.prototype.lastIndexOf = function(e, t, n) {

return m(this, e, t, n, !1)
}, c.prototype.write = function(e, t, n, o) {

if (void 0   == =  t) o = "utf8", n = this.length, t = 0;
else if (void 0   == =  n  &&  "string"  ==  typeof t) o = t, n = this.length, t = 0;
else {

    if (!isFinite(t)) throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");
    t |= 0, isFinite(n) ? (n |= 0, void 0   == =  o  &&  (o = "utf8")) : (o = n, n = void 0)
}
var r = this.length - t;
if ((void 0   == =  n  ||  n > r)  &&  (n = r), e.length > 0  &&  (n < 0  ||  t < 0)  ||  t > this.length) throw new RangeError("Attempt to write outside buffer bounds");
o  ||  (o = "utf8");
for (var a = !1;;) switch (o) {

    case "hex":
    return v(this, e, t, n);
    case "utf8":
    case "utf-8":
    return T(this, e, t, n);
    case "ascii":
    return _(this, e, t, n);
    case "latin1":
    case "binary":
    return C(this, e, t, n);
    case "base64":
    return E(this, e, t, n);
    case "ucs2":
    case "ucs-2":
    case "utf16le":
    case "utf-16le":
    return x(this, e, t, n);
    default:
    if (a) throw new TypeError("Unknown encoding: " + o);
    o = ("" + o).toLowerCase(), a = !0
}
}, c.prototype.toJSON = function() {

return {

    type: "Buffer",
    data: Array.prototype.slice.call(this._arr  ||  this, 0)
}
};
var P = 4096;

function w(e, t, n) {

    var o = "";
    n = Math.min(e.length, n);
    for (var r = t; r < n; ++r) o  +=  String.fromCharCode(127 & e[r]);
    return o
}

function R(e, t, n) {

    var o = "";
    n = Math.min(e.length, n);
    for (var r = t; r < n; ++r) o  +=  String.fromCharCode(e[r]);
    return o
}

function M(e, t, n) {

    var o = e.length;
    (!t  ||  t < 0)  &&  (t = 0), (!n  ||  n < 0  ||  n > o)  &&  (n = o);
    for (var r = "", a = t; a < n; ++a) r  +=  U(e[a]);
    return r
}

function L(e, t, n) {

    for (var o = e.slice(t, n), r = "", a = 0; a < o.length; a  +=  2) r  +=  String.fromCharCode(o[a] + 256 * o[a + 1]);
    return r
}

function D(e, t, n) {

    if (e % 1  !=  0  ||  e < 0) throw new RangeError("offset is not uint");
    if (e + t > n) throw new RangeError("Trying to access beyond buffer length")
}

function O(e, t, n, o, r, a) {

    if (!c.isBuffer(e)) throw new TypeError('"buffer" argument must be a Buffer instance');
    if (t > r  ||  t < a) throw new RangeError('"value" argument is out of bounds');
    if (n + o > e.length) throw new RangeError("Index out of range")
}

function A(e, t, n, o) {

    t < 0  &&  (t = 65535 + t + 1);
    for (var r = 0, a = Math.min(e.length - n, 2); r < a; ++r) e[n + r] = (t & 255 << 8 * (o ? r : 1 - r)) >>> 8 * (o ? r : 1 - r)
}

function B(e, t, n, o) {

    t < 0  &&  (t = 4294967295 + t + 1);
    for (var r = 0, a = Math.min(e.length - n, 4); r < a; ++r) e[n + r] = t >>> 8 * (o ? r : 3 - r) & 255
}

function F(e, t, n, o, r, a) {

    if (n + o > e.length) throw new RangeError("Index out of range");
    if (n < 0) throw new RangeError("Index out of range")
}

function k(e, t, n, o, a) {

    return a  ||  F(e, 0, n, 4), r.write(e, t, n, o, 23, 4), n + 4
}

function N(e, t, n, o, a) {

    return a  ||  F(e, 0, n, 8), r.write(e, t, n, o, 52, 8), n + 8
}
c.prototype.slice = function(e, t) {

    var n, o = this.length;
    if ((e = ~~e) < 0 ? (e  +=  o) < 0  &&  (e = 0) : e > o  &&  (e = o), (t = void 0   == =  t ? o : ~~t) < 0 ? (t  +=  o) < 0  &&  (t = 0) : t > o  &&  (t = o), t < e  &&  (t = e), c.TYPED_ARRAY_SUPPORT)(n = this.subarray(e, t)).__proto__ = c.prototype;
    else {

        var r = t - e;
        n = new c(r, void 0);
        for (var a = 0; a < r; ++a) n[a] = this[a + e]
    }
return n
}, c.prototype.readUIntLE = function(e, t, n) {

e |= 0, t |= 0, n  ||  D(e, t, this.length);
for (var o = this[e], r = 1, a = 0; ++a < t  &&  (r  *=  256);) o  +=  this[e + a] * r;
return o
}, c.prototype.readUIntBE = function(e, t, n) {

e |= 0, t |= 0, n  ||  D(e, t, this.length);
for (var o = this[e + --t], r = 1; t > 0  &&  (r  *=  256);) o  +=  this[e + --t] * r;
return o
}, c.prototype.readUInt8 = function(e, t) {

return t  ||  D(e, 1, this.length), this[e]
}, c.prototype.readUInt16LE = function(e, t) {

return t  ||  D(e, 2, this.length), this[e] | this[e + 1] << 8
}, c.prototype.readUInt16BE = function(e, t) {

return t  ||  D(e, 2, this.length), this[e] << 8 | this[e + 1]
}, c.prototype.readUInt32LE = function(e, t) {

return t  ||  D(e, 4, this.length), (this[e] | this[e + 1] << 8 | this[e + 2] << 16) + 16777216 * this[e + 3]
}, c.prototype.readUInt32BE = function(e, t) {

return t  ||  D(e, 4, this.length), 16777216 * this[e] + (this[e + 1] << 16 | this[e + 2] << 8 | this[e + 3])
}, c.prototype.readIntLE = function(e, t, n) {

e |= 0, t |= 0, n  ||  D(e, t, this.length);
for (var o = this[e], r = 1, a = 0; ++a < t  &&  (r  *=  256);) o  +=  this[e + a] * r;
return o  >=  (r  *=  128)  &&  (o  -=  Math.pow(2, 8 * t)), o
}, c.prototype.readIntBE = function(e, t, n) {

e |= 0, t |= 0, n  ||  D(e, t, this.length);
for (var o = t, r = 1, a = this[e + --o]; o > 0  &&  (r  *=  256);) a  +=  this[e + --o] * r;
return a  >=  (r  *=  128)  &&  (a  -=  Math.pow(2, 8 * t)), a
}, c.prototype.readInt8 = function(e, t) {

return t  ||  D(e, 1, this.length), 128 & this[e] ? -1 * (255 - this[e] + 1) : this[e]
}, c.prototype.readInt16LE = function(e, t) {

t  ||  D(e, 2, this.length);
var n = this[e] | this[e + 1] << 8;
return 32768 & n ? 4294901760 | n : n
}, c.prototype.readInt16BE = function(e, t) {

t  ||  D(e, 2, this.length);
var n = this[e + 1] | this[e] << 8;
return 32768 & n ? 4294901760 | n : n
}, c.prototype.readInt32LE = function(e, t) {

return t  ||  D(e, 4, this.length), this[e] | this[e + 1] << 8 | this[e + 2] << 16 | this[e + 3] << 24
}, c.prototype.readInt32BE = function(e, t) {

return t  ||  D(e, 4, this.length), this[e] << 24 | this[e + 1] << 16 | this[e + 2] << 8 | this[e + 3]
}, c.prototype.readFloatLE = function(e, t) {

return t  ||  D(e, 4, this.length), r.read(this, e, !0, 23, 4)
}, c.prototype.readFloatBE = function(e, t) {

return t  ||  D(e, 4, this.length), r.read(this, e, !1, 23, 4)
}, c.prototype.readDoubleLE = function(e, t) {

return t  ||  D(e, 8, this.length), r.read(this, e, !0, 52, 8)
}, c.prototype.readDoubleBE = function(e, t) {

return t  ||  D(e, 8, this.length), r.read(this, e, !1, 52, 8)
}, c.prototype.writeUIntLE = function(e, t, n, o) {

(e = +e, t |= 0, n |= 0, o)  ||  O(this, e, t, n, Math.pow(2, 8 * n) - 1, 0);
var r = 1,
a = 0;
for (this[t] = 255 & e; ++a < n  &&  (r  *=  256);) this[t + a] = e / r & 255;
return t + n
}, c.prototype.writeUIntBE = function(e, t, n, o) {

(e = +e, t |= 0, n |= 0, o)  ||  O(this, e, t, n, Math.pow(2, 8 * n) - 1, 0);
var r = n - 1,
a = 1;
for (this[t + r] = 255 & e; --r  >=  0  &&  (a  *=  256);) this[t + r] = e / a & 255;
return t + n
}, c.prototype.writeUInt8 = function(e, t, n) {

return e = +e, t |= 0, n  ||  O(this, e, t, 1, 255, 0), c.TYPED_ARRAY_SUPPORT  ||  (e = Math.floor(e)), this[t] = 255 & e, t + 1
}, c.prototype.writeUInt16LE = function(e, t, n) {

return e = +e, t |= 0, n  ||  O(this, e, t, 2, 65535, 0), c.TYPED_ARRAY_SUPPORT ? (this[t] = 255 & e, this[t + 1] = e >>> 8) : A(this, e, t, !0), t + 2
}, c.prototype.writeUInt16BE = function(e, t, n) {

return e = +e, t |= 0, n  ||  O(this, e, t, 2, 65535, 0), c.TYPED_ARRAY_SUPPORT ? (this[t] = e >>> 8, this[t + 1] = 255 & e) : A(this, e, t, !1), t + 2
}, c.prototype.writeUInt32LE = function(e, t, n) {

return e = +e, t |= 0, n  ||  O(this, e, t, 4, 4294967295, 0), c.TYPED_ARRAY_SUPPORT ? (this[t + 3] = e >>> 24, this[t + 2] = e >>> 16, this[t + 1] = e >>> 8, this[t] = 255 & e) : B(this, e, t, !0), t + 4
}, c.prototype.writeUInt32BE = function(e, t, n) {

return e = +e, t |= 0, n  ||  O(this, e, t, 4, 4294967295, 0), c.TYPED_ARRAY_SUPPORT ? (this[t] = e >>> 24, this[t + 1] = e >>> 16, this[t + 2] = e >>> 8, this[t + 3] = 255 & e) : B(this, e, t, !1), t + 4
}, c.prototype.writeIntLE = function(e, t, n, o) {

if (e = +e, t |= 0, !o) {

    var r = Math.pow(2, 8 * n - 1);
    O(this, e, t, n, r - 1, -r)
}
var a = 0,
i = 1,
s = 0;
for (this[t] = 255 & e; ++a < n  &&  (i  *=  256);) e < 0  &&  0   == =  s  &&  0  ! ==   this[t + a - 1]  &&  (s = 1), this[t + a] = (e / i >> 0) - s & 255;
return t + n
}, c.prototype.writeIntBE = function(e, t, n, o) {

if (e = +e, t |= 0, !o) {

    var r = Math.pow(2, 8 * n - 1);
    O(this, e, t, n, r - 1, -r)
}
var a = n - 1,
i = 1,
s = 0;
for (this[t + a] = 255 & e; --a  >=  0  &&  (i  *=  256);) e < 0  &&  0   == =  s  &&  0  ! ==   this[t + a + 1]  &&  (s = 1), this[t + a] = (e / i >> 0) - s & 255;
return t + n
}, c.prototype.writeInt8 = function(e, t, n) {

return e = +e, t |= 0, n  ||  O(this, e, t, 1, 127, -128), c.TYPED_ARRAY_SUPPORT  ||  (e = Math.floor(e)), e < 0  &&  (e = 255 + e + 1), this[t] = 255 & e, t + 1
}, c.prototype.writeInt16LE = function(e, t, n) {

return e = +e, t |= 0, n  ||  O(this, e, t, 2, 32767, -32768), c.TYPED_ARRAY_SUPPORT ? (this[t] = 255 & e, this[t + 1] = e >>> 8) : A(this, e, t, !0), t + 2
}, c.prototype.writeInt16BE = function(e, t, n) {

return e = +e, t |= 0, n  ||  O(this, e, t, 2, 32767, -32768), c.TYPED_ARRAY_SUPPORT ? (this[t] = e >>> 8, this[t + 1] = 255 & e) : A(this, e, t, !1), t + 2
}, c.prototype.writeInt32LE = function(e, t, n) {

return e = +e, t |= 0, n  ||  O(this, e, t, 4, 2147483647, -2147483648), c.TYPED_ARRAY_SUPPORT ? (this[t] = 255 & e, this[t + 1] = e >>> 8, this[t + 2] = e >>> 16, this[t + 3] = e >>> 24) : B(this, e, t, !0), t + 4
}, c.prototype.writeInt32BE = function(e, t, n) {

return e = +e, t |= 0, n  ||  O(this, e, t, 4, 2147483647, -2147483648), e < 0  &&  (e = 4294967295 + e + 1), c.TYPED_ARRAY_SUPPORT ? (this[t] = e >>> 24, this[t + 1] = e >>> 16, this[t + 2] = e >>> 8, this[t + 3] = 255 & e) : B(this, e, t, !1), t + 4
}, c.prototype.writeFloatLE = function(e, t, n) {

return k(this, e, t, !0, n)
}, c.prototype.writeFloatBE = function(e, t, n) {

return k(this, e, t, !1, n)
}, c.prototype.writeDoubleLE = function(e, t, n) {

return N(this, e, t, !0, n)
}, c.prototype.writeDoubleBE = function(e, t, n) {

return N(this, e, t, !1, n)
}, c.prototype.copy = function(e, t, n, o) {

if (n  ||  (n = 0), o  ||  0   == =  o  ||  (o = this.length), t  >=  e.length  &&  (t = e.length), t  ||  (t = 0), o > 0  &&  o < n  &&  (o = n), o   == =  n) return 0;
if (0   == =  e.length  ||  0   == =  this.length) return 0;
if (t < 0) throw new RangeError("targetStart out of bounds");
if (n < 0  ||  n  >=  this.length) throw new RangeError("sourceStart out of bounds");
if (o < 0) throw new RangeError("sourceEnd out of bounds");
o > this.length  &&  (o = this.length), e.length - t < o - n  &&  (o = e.length - t + n);
var r, a = o - n;
if (this   == =  e  &&  n < t  &&  t < o)
for (r = a - 1; r  >=  0; --r) e[r + t] = this[r + n];
else if (a < 1e3  ||  !c.TYPED_ARRAY_SUPPORT)
for (r = 0; r < a; ++r) e[r + t] = this[r + n];
else Uint8Array.prototype.set.call(e, this.subarray(n, n + a), t);
return a
}, c.prototype.fill = function(e, t, n, o) {

if ("string"  ==  typeof e) {

    if ("string"  ==  typeof t ? (o = t, t = 0, n = this.length) : "string"  ==  typeof n  &&  (o = n, n = this.length), 1   == =  e.length) {

        var r = e.charCodeAt(0);
        r < 256  &&  (e = r)
    }
if (void 0  ! ==   o  &&  "string"  !=  typeof o) throw new TypeError("encoding must be a string");
if ("string"  ==  typeof o  &&  !c.isEncoding(o)) throw new TypeError("Unknown encoding: " + o)
} else "number"  ==  typeof e  &&  (e &= 255);
if (t < 0  ||  this.length < t  ||  this.length < n) throw new RangeError("Out of range index");
if (n  <=  t) return this;
var a;
if (t >> >=  0, n = void 0   == =  n ? this.length : n >>> 0, e  ||  (e = 0), "number"  ==  typeof e)
for (a = t; a < n; ++a) this[a] = e;
else {

    var i = c.isBuffer(e) ? e : z(new c(e, o).toString()),
    s = i.length;
    for (a = 0; a < n - t; ++a) this[a + t] = i[a % s]
}
return this
};
var G = /[^+\/0-9A-Za-z-_]/g;

function U(e) {

    return e < 16 ? "0" + e.toString(16) : e.toString(16)
}

function z(e, t) {

    var n;
    t = t  ||  1 / 0;
    for (var o = e.length, r = null, a = [], i = 0; i < o; ++i) {

        if ((n = e.charCodeAt(i)) > 55295  &&  n < 57344) {

            if (!r) {

                if (n > 56319) {

                    (t  -=  3) > -1  &&  a.push(239, 191, 189);
                    continue
                }
            if (i + 1   == =  o) {

                (t  -=  3) > -1  &&  a.push(239, 191, 189);
                continue
            }
        r = n;
        continue
    }
if (n < 56320) {

    (t  -=  3) > -1  &&  a.push(239, 191, 189), r = n;
    continue
}
n = 65536 + (r - 55296 << 10 | n - 56320)
} else r  &&  (t  -=  3) > -1  &&  a.push(239, 191, 189);
if (r = null, n < 128) {

    if ((t  -=  1) < 0) break;
    a.push(n)
} else if (n < 2048) {

if ((t  -=  2) < 0) break;
a.push(n >> 6 | 192, 63 & n | 128)
} else if (n < 65536) {

if ((t  -=  3) < 0) break;
a.push(n >> 12 | 224, n >> 6 & 63 | 128, 63 & n | 128)
} else {

if (!(n < 1114112)) throw new Error("Invalid code point");
if ((t  -=  4) < 0) break;
a.push(n >> 18 | 240, n >> 12 & 63 | 128, n >> 6 & 63 | 128, 63 & n | 128)
}
}
return a
}

function V(e) {

    return o.toByteArray(function(e) {

        if ((e = function(e) {

            return e.trim ? e.trim() : e.replace(/^\s+|\s+$/g, "")
        }(e).replace(G, "")).length < 2) return "";
    for (; e.length % 4  !=  0;) e  +=  "=";
    return e
}(e))
}

function Y(e, t, n, o) {

    for (var r = 0; r < o  &&  !(r + n  >=  t.length  ||  r  >=  e.length); ++r) t[r + n] = e[r];
    return r
}
}).call(this, n("fRV1"))
}

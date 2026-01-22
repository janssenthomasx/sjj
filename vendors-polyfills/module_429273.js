/**
 * Module: module_429273
 * Original ID: 429273
 */

(e, n, t) => {

    "use strict";
    var r = t(194243),
    a = t(452033),
    o = t(804924),
    i = "function"  ==  typeof Symbol  &&  "function"  ==  typeof Symbol.for ? Symbol.for("nodejs.util.inspect.custom") : null;
    /*!
    * The buffer module from node.js,
    for the browser.
    *
    * @author Feross Aboukhadijeh <https://feross.org>
    * @license MIT
    */
    n.hp = s,
    n.IS = 50;
    var l = 2147483647;

    function c(e) {

        if (e > l) throw new RangeError('The value "' + e + '" is invalid for option "size"');
        var n = new Uint8Array(e);
        return Object.setPrototypeOf(n, s.prototype),
        n
    }

function s(e, n, t) {

    if ("number"  ==  typeof e) {

        if ("string"  ==  typeof n) throw new TypeError('The "string" argument must be of type string. Received type number');
        return f(e)
    }
return u(e, n, t)
}

function u(e, n, t) {

    if ("string"  ==  typeof e) return function(e, n) {

        "string"  ==  typeof n  &&  ""  ! ==   n  ||  (n = "utf8");
        if (!s.isEncoding(n)) throw new TypeError("Unknown encoding: " + n);
        var t = 0 | b(e, n),
        r = c(t),
        a = r.write(e, n);
        a  ! ==   t  &&  (r = r.slice(0, a));
        return r
    }(e, n);
if (ArrayBuffer.isView(e)) return function(e) {

    if (U(e, Uint8Array)) {

        var n = new Uint8Array(e);
        return m(n.buffer, n.byteOffset, n.byteLength)
    }
return p(e)
}(e);
if (null  ==  e) throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + r(e));
if (U(e, ArrayBuffer)  ||  e  &&  U(e.buffer, ArrayBuffer)) return m(e, n, t);
if ("undefined"  !=  typeof SharedArrayBuffer  &&  (U(e, SharedArrayBuffer)  ||  e  &&  U(e.buffer, SharedArrayBuffer))) return m(e, n, t);
if ("number"  ==  typeof e) throw new TypeError('The "value" argument must not be of type number. Received type number');
var a = e.valueOf  &&  e.valueOf();
if (null  !=  a  &&  a  ! ==   e) return s.from(a, n, t);
var o = function(e) {

    if (s.isBuffer(e)) {

        var n = 0 | h(e.length),
        t = c(n);
        return 0   == =  t.length  ||  e.copy(t, 0, 0, n),
        t
    }
if (void 0  ! ==   e.length) return "number"  !=  typeof e.length  ||  H(e.length) ? c(0) : p(e);
if ("Buffer"   == =  e.type  &&  Array.isArray(e.data)) return p(e.data)
}(e);
if (o) return o;
if ("undefined"  !=  typeof Symbol  &&  null  !=  Symbol.toPrimitive  &&  "function"  ==  typeof e[Symbol.toPrimitive]) return s.from(e[Symbol.toPrimitive]("string"), n, t);
throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + r(e))
}

function d(e) {

    if ("number"  !=  typeof e) throw new TypeError('"size" argument must be of type number');
    if (e < 0) throw new RangeError('The value "' + e + '" is invalid for option "size"')
}

function f(e) {

    return d(e),
    c(e < 0 ? 0 : 0 | h(e))
}

function p(e) {

    for (var n = e.length < 0 ? 0 : 0 | h(e.length), t = c(n), r = 0; r < n; r  +=  1) t[r] = 255 & e[r];
    return t
}

function m(e, n, t) {

    if (n < 0  ||  e.byteLength < n) throw new RangeError('"offset" is outside of buffer bounds');
    if (e.byteLength < n + (t  ||  0)) throw new RangeError('"length" is outside of buffer bounds');
    var r;
    return r = void 0   == =  n  &&  void 0   == =  t ? new Uint8Array(e) : void 0   == =  t ? new Uint8Array(e, n) : new Uint8Array(e, n, t),
    Object.setPrototypeOf(r, s.prototype),
    r
}

function h(e) {

    if (e  >=  l) throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x" + l.toString(16) + " bytes");
    return 0 | e
}

function b(e, n) {

    if (s.isBuffer(e)) return e.length;
    if (ArrayBuffer.isView(e)  ||  U(e, ArrayBuffer)) return e.byteLength;
    if ("string"  !=  typeof e) throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type ' + r(e));
    var t = e.length,
    a = arguments.length > 2  &&  !0   == =  arguments[2];
    if (!a  &&  0   == =  t) return 0;
    for (var o = !1;;) switch (n) {

        case "ascii":
        case "latin1":
        case "binary":
        return t;
        case "utf8":
        case "utf-8":
        return L(e).length;
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
        return 2 * t;
        case "hex":
        return t >>> 1;
        case "base64":
        return F(e).length;
        default:
        if (o) return a ? -1 : L(e).length;
        n = ("" + n).toLowerCase(),
        o = !0
    }
}

function g(e, n, t) {

    var r = !1;
    if ((void 0   == =  n  ||  n < 0)  &&  (n = 0), n > this.length) return "";
    if ((void 0   == =  t  ||  t > this.length)  &&  (t = this.length), t  <=  0) return "";
    if ((t >> >=  0)  <=  (n >> >=  0)) return "";
    for (e  ||  (e = "utf8");;) switch (e) {

        case "hex":
        return N(this, n, t);
        case "utf8":
        case "utf-8":
        return _(this, n, t);
        case "ascii":
        return j(this, n, t);
        case "latin1":
        case "binary":
        return S(this, n, t);
        case "base64":
        return P(this, n, t);
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
        return I(this, n, t);
        default:
        if (r) throw new TypeError("Unknown encoding: " + e);
        e = (e + "").toLowerCase(),
        r = !0
    }
}

function v(e, n, t) {

    var r = e[n];
    e[n] = e[t],
    e[t] = r
}

function y(e, n, t, r, a) {

    if (0   == =  e.length) return -1;
    if ("string"  ==  typeof t ? (r = t, t = 0) : t > 2147483647 ? t = 2147483647 : t < -2147483648  &&  (t = -2147483648), H(t = +t)  &&  (t = a ? 0 : e.length - 1), t < 0  &&  (t = e.length + t), t  >=  e.length) {

        if (a) return -1;
        t = e.length - 1
    } else if (t < 0) {

    if (!a) return -1;
    t = 0
}
if ("string"  ==  typeof n  &&  (n = s.from(n, r)), s.isBuffer(n)) return 0   == =  n.length ? -1 : w(e, n, t, r, a);
if ("number"  ==  typeof n) return n &= 255,
"function"  ==  typeof Uint8Array.prototype.indexOf ? a ? Uint8Array.prototype.indexOf.call(e, n, t) : Uint8Array.prototype.lastIndexOf.call(e, n, t) : w(e, [n], t, r, a);
throw new TypeError("val must be string, number or Buffer")
}

function w(e, n, t, r, a) {

    var o,
    i = 1,
    l = e.length,
    c = n.length;
    if (void 0  ! ==   r  &&  ("ucs2"   == =  (r = String(r).toLowerCase())  ||  "ucs-2"   == =  r  ||  "utf16le"   == =  r  ||  "utf-16le"   == =  r)) {

        if (e.length < 2  ||  n.length < 2) return -1;
        i = 2,
        l  /=  2,
        c  /=  2,
        t  /=  2
    }

function s(e, n) {

    return 1   == =  i ? e[n] : e.readUInt16BE(n * i)
}
if (a) {

    var u = -1;
    for (o = t; o < l; o++)
    if (s(e, o)   == =  s(n, -1   == =  u ? 0 : o - u)) {

        if (-1   == =  u  &&  (u = o), o - u + 1   == =  c) return u * i
    } else -1  ! ==   u  &&  (o  -=  o - u),
u = -1
} else
for (t + c > l  &&  (t = l - c), o = t; o  >=  0; o--) {

    for (var d = !0, f = 0; f < c; f++)
    if (s(e, o + f)  ! ==   s(n, f)) {

        d = !1;
        break
    }
if (d) return o
}
return -1
}

function x(e, n, t, r) {

    t = Number(t)  ||  0;
    var a = e.length - t;
    r ? (r = Number(r)) > a  &&  (r = a) : r = a;
    var o = n.length;
    r > o / 2  &&  (r = o / 2);
    for (var i = 0; i < r; ++i) {

        var l = parseInt(n.substr(2 * i, 2), 16);
        if (H(l)) return i;
        e[t + i] = l
    }
return i
}

function k(e, n, t, r) {

    return B(L(n, e.length - t), e, t, r)
}

function O(e, n, t, r) {

    return B(function(e) {

        for (var n = [], t = 0; t < e.length; ++t) n.push(255 & e.charCodeAt(t));
        return n
    }(n), e, t, r)
}

function E(e, n, t, r) {

    return B(F(n), e, t, r)
}

function C(e, n, t, r) {

    return B(function(e, n) {

        for (var t, r, a, o = [], i = 0; i < e.length  &&  !((n  -=  2) < 0); ++i) r = (t = e.charCodeAt(i)) >> 8, a = t % 256, o.push(a), o.push(r);
        return o
    }(n, e.length - t), e, t, r)
}

function P(e, n, t) {

    return 0   == =  n  &&  t   == =  e.length ? a.fromByteArray(e) : a.fromByteArray(e.slice(n, t))
}

function _(e, n, t) {

    t = Math.min(e.length, t);
    for (var r = [], a = n; a < t;) {

        var o,
        i,
        l,
        c,
        s = e[a],
        u = null,
        d = s > 239 ? 4 : s > 223 ? 3 : s > 191 ? 2 : 1;
        if (a + d  <=  t) switch (d) {

            case 1:
            s < 128  &&  (u = s);
            break;
            case 2:
            128  ==  (192 & (o = e[a + 1]))  &&  (c = (31 & s) << 6 | 63 & o) > 127  &&  (u = c);
            break;
            case 3:
            o = e[a + 1],
            i = e[a + 2],
            128  ==  (192 & o)  &&  128  ==  (192 & i)  &&  (c = (15 & s) << 12 | (63 & o) << 6 | 63 & i) > 2047  &&  (c < 55296  ||  c > 57343)  &&  (u = c);
            break;
            case 4:
            o = e[a + 1],
            i = e[a + 2],
            l = e[a + 3],
            128  ==  (192 & o)  &&  128  ==  (192 & i)  &&  128  ==  (192 & l)  &&  (c = (15 & s) << 18 | (63 & o) << 12 | (63 & i) << 6 | 63 & l) > 65535  &&  c < 1114112  &&  (u = c)
        }
    null   == =  u ? (u = 65533, d = 1) : u > 65535  &&  (u  -=  65536, r.push(u >>> 10 & 1023 | 55296), u = 56320 | 1023 & u),
    r.push(u),
    a  +=  d
}
return function(e) {

    var n = e.length;
    if (n  <=  M) return String.fromCharCode.apply(String, e);
    var t = "",
    r = 0;
    for (; r < n;) t  +=  String.fromCharCode.apply(String, e.slice(r, r  +=  M));
    return t
}(r)
}
s.TYPED_ARRAY_SUPPORT = function() {

    try {

        var e = new Uint8Array(1),
        n = {

            foo: function() {

                return 42
            }
    };
return Object.setPrototypeOf(n, Uint8Array.prototype),
Object.setPrototypeOf(e, n),
42   == =  e.foo()
} catch (e) {

return !1
}
}(),
s.TYPED_ARRAY_SUPPORT  ||  "undefined"  ==  typeof console  ||  "function"  !=  typeof console.error  ||  console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support."),
Object.defineProperty(s.prototype, "parent", {

    enumerable: !0,
    get: function() {

        if (s.isBuffer(this)) return this.buffer
    }
}),
Object.defineProperty(s.prototype, "offset", {

    enumerable: !0,
    get: function() {

        if (s.isBuffer(this)) return this.byteOffset
    }
}),
s.poolSize = 8192,
s.from = function(e, n, t) {

    return u(e, n, t)
},
Object.setPrototypeOf(s.prototype, Uint8Array.prototype),
Object.setPrototypeOf(s, Uint8Array),
s.alloc = function(e, n, t) {

    return function(e, n, t) {

        return d(e),
        e  <=  0 ? c(e) : void 0  ! ==   n ? "string"  ==  typeof t ? c(e).fill(n, t) : c(e).fill(n) : c(e)
    }(e, n, t)
},
s.allocUnsafe = function(e) {

    return f(e)
},
s.allocUnsafeSlow = function(e) {

    return f(e)
},
s.isBuffer = function(e) {

    return null  !=  e  &&  !0   == =  e._isBuffer  &&  e  ! ==   s.prototype
},
s.compare = function(e, n) {

    if (U(e, Uint8Array)  &&  (e = s.from(e, e.offset, e.byteLength)), U(n, Uint8Array)  &&  (n = s.from(n, n.offset, n.byteLength)), !s.isBuffer(e)  ||  !s.isBuffer(n)) throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');
    if (e   == =  n) return 0;
    for (var t = e.length, r = n.length, a = 0, o = Math.min(t, r); a < o; ++a)
    if (e[a]  ! ==   n[a]) {

        t = e[a],
        r = n[a];
        break
    }
return t < r ? -1 : r < t ? 1 : 0
},
s.isEncoding = function(e) {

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
},
s.concat = function(e, n) {

    if (!Array.isArray(e)) throw new TypeError('"list" argument must be an Array of Buffers');
    if (0   == =  e.length) return s.alloc(0);
    var t;
    if (void 0   == =  n)
    for (n = 0, t = 0; t < e.length; ++t) n  +=  e[t].length;
    var r = s.allocUnsafe(n),
    a = 0;
    for (t = 0; t < e.length; ++t) {

        var o = e[t];
        if (U(o, Uint8Array)) a + o.length > r.length ? s.from(o).copy(r, a) : Uint8Array.prototype.set.call(r, o, a);
        else {

            if (!s.isBuffer(o)) throw new TypeError('"list" argument must be an Array of Buffers');
            o.copy(r, a)
        }
    a  +=  o.length
}
return r
},
s.byteLength = b,
s.prototype._isBuffer = !0,
s.prototype.swap16 = function() {

    var e = this.length;
    if (e % 2  !=  0) throw new RangeError("Buffer size must be a multiple of 16-bits");
    for (var n = 0; n < e; n  +=  2) v(this, n, n + 1);
    return this
},
s.prototype.swap32 = function() {

    var e = this.length;
    if (e % 4  !=  0) throw new RangeError("Buffer size must be a multiple of 32-bits");
    for (var n = 0; n < e; n  +=  4) v(this, n, n + 3),
    v(this, n + 1, n + 2);
    return this
},
s.prototype.swap64 = function() {

    var e = this.length;
    if (e % 8  !=  0) throw new RangeError("Buffer size must be a multiple of 64-bits");
    for (var n = 0; n < e; n  +=  8) v(this, n, n + 7),
    v(this, n + 1, n + 6),
    v(this, n + 2, n + 5),
    v(this, n + 3, n + 4);
    return this
},
s.prototype.toString = function() {

    var e = this.length;
    return 0   == =  e ? "" : 0   == =  arguments.length ? _(this, 0, e) : g.apply(this, arguments)
},
s.prototype.toLocaleString = s.prototype.toString,
s.prototype.equals = function(e) {

    if (!s.isBuffer(e)) throw new TypeError("Argument must be a Buffer");
    return this   == =  e  ||  0   == =  s.compare(this, e)
},
s.prototype.inspect = function() {

    var e = "",
    t = n.IS;
    return e = this.toString("hex", 0, t).replace(/(.{
        2
    })/g, "$1 ").trim(),
this.length > t  &&  (e  +=  " ... "),
"<Buffer " + e + ">"
},
i  &&  (s.prototype[i] = s.prototype.inspect),
s.prototype.compare = function(e, n, t, a, o) {

    if (U(e, Uint8Array)  &&  (e = s.from(e, e.offset, e.byteLength)), !s.isBuffer(e)) throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type ' + r(e));
    if (void 0   == =  n  &&  (n = 0), void 0   == =  t  &&  (t = e ? e.length : 0), void 0   == =  a  &&  (a = 0), void 0   == =  o  &&  (o = this.length), n < 0  ||  t > e.length  ||  a < 0  ||  o > this.length) throw new RangeError("out of range index");
    if (a  >=  o  &&  n  >=  t) return 0;
    if (a  >=  o) return -1;
    if (n  >=  t) return 1;
    if (this   == =  e) return 0;
    for (var i = (o >> >=  0) - (a >> >=  0), l = (t >> >=  0) - (n >> >=  0), c = Math.min(i, l), u = this.slice(a, o), d = e.slice(n, t), f = 0; f < c; ++f)
    if (u[f]  ! ==   d[f]) {

        i = u[f],
        l = d[f];
        break
    }
return i < l ? -1 : l < i ? 1 : 0
},
s.prototype.includes = function(e, n, t) {

    return -1  ! ==   this.indexOf(e, n, t)
},
s.prototype.indexOf = function(e, n, t) {

    return y(this, e, n, t, !0)
},
s.prototype.lastIndexOf = function(e, n, t) {

    return y(this, e, n, t, !1)
},
s.prototype.write = function(e, n, t, r) {

    if (void 0   == =  n) r = "utf8",
    t = this.length,
    n = 0;
    else if (void 0   == =  t  &&  "string"  ==  typeof n) r = n,
    t = this.length,
    n = 0;
    else {

        if (!isFinite(n)) throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");
        n >> >=  0,
        isFinite(t) ? (t >> >=  0, void 0   == =  r  &&  (r = "utf8")) : (r = t, t = void 0)
    }
var a = this.length - n;
if ((void 0   == =  t  ||  t > a)  &&  (t = a), e.length > 0  &&  (t < 0  ||  n < 0)  ||  n > this.length) throw new RangeError("Attempt to write outside buffer bounds");
r  ||  (r = "utf8");
for (var o = !1;;) switch (r) {

    case "hex":
    return x(this, e, n, t);
    case "utf8":
    case "utf-8":
    return k(this, e, n, t);
    case "ascii":
    case "latin1":
    case "binary":
    return O(this, e, n, t);
    case "base64":
    return E(this, e, n, t);
    case "ucs2":
    case "ucs-2":
    case "utf16le":
    case "utf-16le":
    return C(this, e, n, t);
    default:
    if (o) throw new TypeError("Unknown encoding: " + r);
    r = ("" + r).toLowerCase(),
    o = !0
}
},
s.prototype.toJSON = function() {

    return {

        type: "Buffer",
        data: Array.prototype.slice.call(this._arr  ||  this, 0)
    }
};
var M = 4096;

function j(e, n, t) {

    var r = "";
    t = Math.min(e.length, t);
    for (var a = n; a < t; ++a) r  +=  String.fromCharCode(127 & e[a]);
    return r
}

function S(e, n, t) {

    var r = "";
    t = Math.min(e.length, t);
    for (var a = n; a < t; ++a) r  +=  String.fromCharCode(e[a]);
    return r
}

function N(e, n, t) {

    var r = e.length;
    (!n  ||  n < 0)  &&  (n = 0),
    (!t  ||  t < 0  ||  t > r)  &&  (t = r);
    for (var a = "", o = n; o < t; ++o) a  +=  Y[e[o]];
    return a
}

function I(e, n, t) {

    for (var r = e.slice(n, t), a = "", o = 0; o < r.length - 1; o  +=  2) a  +=  String.fromCharCode(r[o] + 256 * r[o + 1]);
    return a
}

function T(e, n, t) {

    if (e % 1  !=  0  ||  e < 0) throw new RangeError("offset is not uint");
    if (e + n > t) throw new RangeError("Trying to access beyond buffer length")
}

function D(e, n, t, r, a, o) {

    if (!s.isBuffer(e)) throw new TypeError('"buffer" argument must be a Buffer instance');
    if (n > a  ||  n < o) throw new RangeError('"value" argument is out of bounds');
    if (t + r > e.length) throw new RangeError("Index out of range")
}

function R(e, n, t, r, a, o) {

    if (t + r > e.length) throw new RangeError("Index out of range");
    if (t < 0) throw new RangeError("Index out of range")
}

function z(e, n, t, r, a) {

    return n = +n,
    t >> >=  0,
    a  ||  R(e, 0, t, 4),
    o.write(e, n, t, r, 23, 4),
    t + 4
}

function A(e, n, t, r, a) {

    return n = +n,
    t >> >=  0,
    a  ||  R(e, 0, t, 8),
    o.write(e, n, t, r, 52, 8),
    t + 8
}
s.prototype.slice = function(e, n) {

    var t = this.length;
    (e = ~~e) < 0 ? (e  +=  t) < 0  &&  (e = 0) : e > t  &&  (e = t),
    (n = void 0   == =  n ? t : ~~n) < 0 ? (n  +=  t) < 0  &&  (n = 0) : n > t  &&  (n = t),
    n < e  &&  (n = e);
    var r = this.subarray(e, n);
    return Object.setPrototypeOf(r, s.prototype),
    r
},
s.prototype.readUintLE = s.prototype.readUIntLE = function(e, n, t) {

    e >> >=  0,
    n >> >=  0,
    t  ||  T(e, n, this.length);
    for (var r = this[e], a = 1, o = 0; ++o < n  &&  (a  *=  256);) r  +=  this[e + o] * a;
    return r
},
s.prototype.readUintBE = s.prototype.readUIntBE = function(e, n, t) {

    e >> >=  0,
    n >> >=  0,
    t  ||  T(e, n, this.length);
    for (var r = this[e + --n], a = 1; n > 0  &&  (a  *=  256);) r  +=  this[e + --n] * a;
    return r
},
s.prototype.readUint8 = s.prototype.readUInt8 = function(e, n) {

    return e >> >=  0,
    n  ||  T(e, 1, this.length),
    this[e]
},
s.prototype.readUint16LE = s.prototype.readUInt16LE = function(e, n) {

    return e >> >=  0,
    n  ||  T(e, 2, this.length),
    this[e] | this[e + 1] << 8
},
s.prototype.readUint16BE = s.prototype.readUInt16BE = function(e, n) {

    return e >> >=  0,
    n  ||  T(e, 2, this.length),
    this[e] << 8 | this[e + 1]
},
s.prototype.readUint32LE = s.prototype.readUInt32LE = function(e, n) {

    return e >> >=  0,
    n  ||  T(e, 4, this.length),
    (this[e] | this[e + 1] << 8 | this[e + 2] << 16) + 16777216 * this[e + 3]
},
s.prototype.readUint32BE = s.prototype.readUInt32BE = function(e, n) {

    return e >> >=  0,
    n  ||  T(e, 4, this.length),
    16777216 * this[e] + (this[e + 1] << 16 | this[e + 2] << 8 | this[e + 3])
},
s.prototype.readIntLE = function(e, n, t) {

    e >> >=  0,
    n >> >=  0,
    t  ||  T(e, n, this.length);
    for (var r = this[e], a = 1, o = 0; ++o < n  &&  (a  *=  256);) r  +=  this[e + o] * a;
    return r  >=  (a  *=  128)  &&  (r  -=  Math.pow(2, 8 * n)),
    r
},
s.prototype.readIntBE = function(e, n, t) {

    e >> >=  0,
    n >> >=  0,
    t  ||  T(e, n, this.length);
    for (var r = n, a = 1, o = this[e + --r]; r > 0  &&  (a  *=  256);) o  +=  this[e + --r] * a;
    return o  >=  (a  *=  128)  &&  (o  -=  Math.pow(2, 8 * n)),
    o
},
s.prototype.readInt8 = function(e, n) {

    return e >> >=  0,
    n  ||  T(e, 1, this.length),
    128 & this[e] ? -1 * (255 - this[e] + 1) : this[e]
},
s.prototype.readInt16LE = function(e, n) {

    e >> >=  0,
    n  ||  T(e, 2, this.length);
    var t = this[e] | this[e + 1] << 8;
    return 32768 & t ? 4294901760 | t : t
},
s.prototype.readInt16BE = function(e, n) {

    e >> >=  0,
    n  ||  T(e, 2, this.length);
    var t = this[e + 1] | this[e] << 8;
    return 32768 & t ? 4294901760 | t : t
},
s.prototype.readInt32LE = function(e, n) {

    return e >> >=  0,
    n  ||  T(e, 4, this.length),
    this[e] | this[e + 1] << 8 | this[e + 2] << 16 | this[e + 3] << 24
},
s.prototype.readInt32BE = function(e, n) {

    return e >> >=  0,
    n  ||  T(e, 4, this.length),
    this[e] << 24 | this[e + 1] << 16 | this[e + 2] << 8 | this[e + 3]
},
s.prototype.readFloatLE = function(e, n) {

    return e >> >=  0,
    n  ||  T(e, 4, this.length),
    o.read(this, e, !0, 23, 4)
},
s.prototype.readFloatBE = function(e, n) {

    return e >> >=  0,
    n  ||  T(e, 4, this.length),
    o.read(this, e, !1, 23, 4)
},
s.prototype.readDoubleLE = function(e, n) {

    return e >> >=  0,
    n  ||  T(e, 8, this.length),
    o.read(this, e, !0, 52, 8)
},
s.prototype.readDoubleBE = function(e, n) {

    return e >> >=  0,
    n  ||  T(e, 8, this.length),
    o.read(this, e, !1, 52, 8)
},
s.prototype.writeUintLE = s.prototype.writeUIntLE = function(e, n, t, r) {

    (e = +e, n >> >=  0, t >> >=  0, r)  ||  D(this, e, n, t, Math.pow(2, 8 * t) - 1, 0);
    var a = 1,
    o = 0;
    for (this[n] = 255 & e; ++o < t  &&  (a  *=  256);) this[n + o] = e / a & 255;
    return n + t
},
s.prototype.writeUintBE = s.prototype.writeUIntBE = function(e, n, t, r) {

    (e = +e, n >> >=  0, t >> >=  0, r)  ||  D(this, e, n, t, Math.pow(2, 8 * t) - 1, 0);
    var a = t - 1,
    o = 1;
    for (this[n + a] = 255 & e; --a  >=  0  &&  (o  *=  256);) this[n + a] = e / o & 255;
    return n + t
},
s.prototype.writeUint8 = s.prototype.writeUInt8 = function(e, n, t) {

    return e = +e,
    n >> >=  0,
    t  ||  D(this, e, n, 1, 255, 0),
    this[n] = 255 & e,
    n + 1
},
s.prototype.writeUint16LE = s.prototype.writeUInt16LE = function(e, n, t) {

    return e = +e,
    n >> >=  0,
    t  ||  D(this, e, n, 2, 65535, 0),
    this[n] = 255 & e,
    this[n + 1] = e >>> 8,
    n + 2
},
s.prototype.writeUint16BE = s.prototype.writeUInt16BE = function(e, n, t) {

    return e = +e,
    n >> >=  0,
    t  ||  D(this, e, n, 2, 65535, 0),
    this[n] = e >>> 8,
    this[n + 1] = 255 & e,
    n + 2
},
s.prototype.writeUint32LE = s.prototype.writeUInt32LE = function(e, n, t) {

    return e = +e,
    n >> >=  0,
    t  ||  D(this, e, n, 4, 4294967295, 0),
    this[n + 3] = e >>> 24,
    this[n + 2] = e >>> 16,
    this[n + 1] = e >>> 8,
    this[n] = 255 & e,
    n + 4
},
s.prototype.writeUint32BE = s.prototype.writeUInt32BE = function(e, n, t) {

    return e = +e,
    n >> >=  0,
    t  ||  D(this, e, n, 4, 4294967295, 0),
    this[n] = e >>> 24,
    this[n + 1] = e >>> 16,
    this[n + 2] = e >>> 8,
    this[n + 3] = 255 & e,
    n + 4
},
s.prototype.writeIntLE = function(e, n, t, r) {

    if (e = +e, n >> >=  0, !r) {

        var a = Math.pow(2, 8 * t - 1);
        D(this, e, n, t, a - 1, -a)
    }
var o = 0,
i = 1,
l = 0;
for (this[n] = 255 & e; ++o < t  &&  (i  *=  256);) e < 0  &&  0   == =  l  &&  0  ! ==   this[n + o - 1]  &&  (l = 1),
this[n + o] = (e / i >> 0) - l & 255;
return n + t
},
s.prototype.writeIntBE = function(e, n, t, r) {

    if (e = +e, n >> >=  0, !r) {

        var a = Math.pow(2, 8 * t - 1);
        D(this, e, n, t, a - 1, -a)
    }
var o = t - 1,
i = 1,
l = 0;
for (this[n + o] = 255 & e; --o  >=  0  &&  (i  *=  256);) e < 0  &&  0   == =  l  &&  0  ! ==   this[n + o + 1]  &&  (l = 1),
this[n + o] = (e / i >> 0) - l & 255;
return n + t
},
s.prototype.writeInt8 = function(e, n, t) {

    return e = +e,
    n >> >=  0,
    t  ||  D(this, e, n, 1, 127, -128),
    e < 0  &&  (e = 255 + e + 1),
    this[n] = 255 & e,
    n + 1
},
s.prototype.writeInt16LE = function(e, n, t) {

    return e = +e,
    n >> >=  0,
    t  ||  D(this, e, n, 2, 32767, -32768),
    this[n] = 255 & e,
    this[n + 1] = e >>> 8,
    n + 2
},
s.prototype.writeInt16BE = function(e, n, t) {

    return e = +e,
    n >> >=  0,
    t  ||  D(this, e, n, 2, 32767, -32768),
    this[n] = e >>> 8,
    this[n + 1] = 255 & e,
    n + 2
},
s.prototype.writeInt32LE = function(e, n, t) {

    return e = +e,
    n >> >=  0,
    t  ||  D(this, e, n, 4, 2147483647, -2147483648),
    this[n] = 255 & e,
    this[n + 1] = e >>> 8,
    this[n + 2] = e >>> 16,
    this[n + 3] = e >>> 24,
    n + 4
},
s.prototype.writeInt32BE = function(e, n, t) {

    return e = +e,
    n >> >=  0,
    t  ||  D(this, e, n, 4, 2147483647, -2147483648),
    e < 0  &&  (e = 4294967295 + e + 1),
    this[n] = e >>> 24,
    this[n + 1] = e >>> 16,
    this[n + 2] = e >>> 8,
    this[n + 3] = 255 & e,
    n + 4
},
s.prototype.writeFloatLE = function(e, n, t) {

    return z(this, e, n, !0, t)
},
s.prototype.writeFloatBE = function(e, n, t) {

    return z(this, e, n, !1, t)
},
s.prototype.writeDoubleLE = function(e, n, t) {

    return A(this, e, n, !0, t)
},
s.prototype.writeDoubleBE = function(e, n, t) {

    return A(this, e, n, !1, t)
},
s.prototype.copy = function(e, n, t, r) {

    if (!s.isBuffer(e)) throw new TypeError("argument should be a Buffer");
    if (t  ||  (t = 0), r  ||  0   == =  r  ||  (r = this.length), n  >=  e.length  &&  (n = e.length), n  ||  (n = 0), r > 0  &&  r < t  &&  (r = t), r   == =  t) return 0;
    if (0   == =  e.length  ||  0   == =  this.length) return 0;
    if (n < 0) throw new RangeError("targetStart out of bounds");
    if (t < 0  ||  t  >=  this.length) throw new RangeError("Index out of range");
    if (r < 0) throw new RangeError("sourceEnd out of bounds");
    r > this.length  &&  (r = this.length),
    e.length - n < r - t  &&  (r = e.length - n + t);
    var a = r - t;
    return this   == =  e  &&  "function"  ==  typeof Uint8Array.prototype.copyWithin ? this.copyWithin(n, t, r) : Uint8Array.prototype.set.call(e, this.subarray(t, r), n),
    a
},
s.prototype.fill = function(e, n, t, r) {

    if ("string"  ==  typeof e) {

        if ("string"  ==  typeof n ? (r = n, n = 0, t = this.length) : "string"  ==  typeof t  &&  (r = t, t = this.length), void 0  ! ==   r  &&  "string"  !=  typeof r) throw new TypeError("encoding must be a string");
        if ("string"  ==  typeof r  &&  !s.isEncoding(r)) throw new TypeError("Unknown encoding: " + r);
        if (1   == =  e.length) {

            var a = e.charCodeAt(0);
            ("utf8"   == =  r  &&  a < 128  ||  "latin1"   == =  r)  &&  (e = a)
        }
} else "number"  ==  typeof e ? e &= 255 : "boolean"  ==  typeof e  &&  (e = Number(e));
if (n < 0  ||  this.length < n  ||  this.length < t) throw new RangeError("Out of range index");
if (t  <=  n) return this;
var o;
if (n >> >=  0, t = void 0   == =  t ? this.length : t >>> 0, e  ||  (e = 0), "number"  ==  typeof e)
for (o = n; o < t; ++o) this[o] = e;
else {

    var i = s.isBuffer(e) ? e : s.from(e, r),
    l = i.length;
    if (0   == =  l) throw new TypeError('The value "' + e + '" is invalid for argument "value"');
    for (o = 0; o < t - n; ++o) this[o + n] = i[o % l]
}
return this
};
var W = /[^+/0-9A-Za-z-_]/g;

function L(e, n) {

    var t;
    n = n  ||  1 / 0;
    for (var r = e.length, a = null, o = [], i = 0; i < r; ++i) {

        if ((t = e.charCodeAt(i)) > 55295  &&  t < 57344) {

            if (!a) {

                if (t > 56319) {

                    (n  -=  3) > -1  &&  o.push(239, 191, 189);
                    continue
                }
            if (i + 1   == =  r) {

                (n  -=  3) > -1  &&  o.push(239, 191, 189);
                continue
            }
        a = t;
        continue
    }
if (t < 56320) {

    (n  -=  3) > -1  &&  o.push(239, 191, 189),
    a = t;
    continue
}
t = 65536 + (a - 55296 << 10 | t - 56320)
} else a  &&  (n  -=  3) > -1  &&  o.push(239, 191, 189);
if (a = null, t < 128) {

    if ((n  -=  1) < 0) break;
    o.push(t)
} else if (t < 2048) {

if ((n  -=  2) < 0) break;
o.push(t >> 6 | 192, 63 & t | 128)
} else if (t < 65536) {

if ((n  -=  3) < 0) break;
o.push(t >> 12 | 224, t >> 6 & 63 | 128, 63 & t | 128)
} else {

if (!(t < 1114112)) throw new Error("Invalid code point");
if ((n  -=  4) < 0) break;
o.push(t >> 18 | 240, t >> 12 & 63 | 128, t >> 6 & 63 | 128, 63 & t | 128)
}
}
return o
}

function F(e) {

    return a.toByteArray(function(e) {

        if ((e = (e = e.split("=")[0]).trim().replace(W, "")).length < 2) return "";
        for (; e.length % 4  !=  0;) e  +=  "=";
        return e
    }(e))
}

function B(e, n, t, r) {

    for (var a = 0; a < r  &&  !(a + t  >=  n.length  ||  a  >=  e.length); ++a) n[a + t] = e[a];
    return a
}

function U(e, n) {

    return e instanceof n  ||  null  !=  e  &&  null  !=  e.constructor  &&  null  !=  e.constructor.name  &&  e.constructor.name   == =  n.name
}

function H(e) {

    return e  !=  e
}
var Y = function() {

    for (var e = "0123456789abcdef", n = new Array(256), t = 0; t < 16; ++t)
    for (var r = 16 * t, a = 0; a < 16; ++a) n[r + a] = e[t] + e[a];
    return n
}()
}

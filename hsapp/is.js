/**
 * Module: IS
 * Original ID: 2205
 * Exports: IS
 */

(e, t, i) => {

    "use strict";
    var n = i(6365),
    s = i(4928),
    o = "function"  ==  typeof Symbol  &&  "function"  ==  typeof Symbol.for ? Symbol.for("nodejs.util.inspect.custom") : null;
    /*!
    * The buffer module from node.js,
    for the browser.
    *
    * @author Feross Aboukhadijeh <https://feross.org>
    * @license MIT
    */
    t.hp = l,
    t.IS = 50;
    var r = 2147483647;

    function a(e) {

        if (e > r) throw new RangeError('The value "' + e + '" is invalid for option "size"');
        var t = new Uint8Array(e);
        return Object.setPrototypeOf(t, l.prototype),
        t
    }

function l(e, t, i) {

    if ("number"  ==  typeof e) {

        if ("string"  ==  typeof t) throw new TypeError('The "string" argument must be of type string. Received type number');
        return d(e)
    }
return c(e, t, i)
}

function c(e, t, i) {

    if ("string"  ==  typeof e) return function(e, t) {

        if ("string"  ==  typeof t  &&  ""  ! ==   t  ||  (t = "utf8"), !l.isEncoding(t)) throw new TypeError("Unknown encoding: " + t);
        var i = 0 | m(e, t),
        n = a(i),
        s = n.write(e, t);
        return s  ! ==   i  &&  (n = n.slice(0, s)),
        n
    }(e, t);
if (ArrayBuffer.isView(e)) return function(e) {

    if (z(e, Uint8Array)) {

        var t = new Uint8Array(e);
        return p(t.buffer, t.byteOffset, t.byteLength)
    }
return u(e)
}(e);
if (null  ==  e) throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof e);
if (z(e, ArrayBuffer)  ||  e  &&  z(e.buffer, ArrayBuffer)) return p(e, t, i);
if ("undefined"  !=  typeof SharedArrayBuffer  &&  (z(e, SharedArrayBuffer)  ||  e  &&  z(e.buffer, SharedArrayBuffer))) return p(e, t, i);
if ("number"  ==  typeof e) throw new TypeError('The "value" argument must not be of type number. Received type number');
var n = e.valueOf  &&  e.valueOf();
if (null  !=  n  &&  n  ! ==   e) return l.from(n, t, i);
var s = function(e) {

    if (l.isBuffer(e)) {

        var t = 0 | g(e.length),
        i = a(t);
        return 0   == =  i.length  ||  e.copy(i, 0, 0, t),
        i
    }
return void 0  ! ==   e.length ? "number"  !=  typeof e.length  ||  B(e.length) ? a(0) : u(e) : "Buffer"   == =  e.type  &&  Array.isArray(e.data) ? u(e.data) : void 0
}(e);
if (s) return s;
if ("undefined"  !=  typeof Symbol  &&  null  !=  Symbol.toPrimitive  &&  "function"  ==  typeof e[Symbol.toPrimitive]) return l.from(e[Symbol.toPrimitive]("string"), t, i);
throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof e)
}

function h(e) {

    if ("number"  !=  typeof e) throw new TypeError('"size" argument must be of type number');
    if (e < 0) throw new RangeError('The value "' + e + '" is invalid for option "size"')
}

function d(e) {

    return h(e),
    a(e < 0 ? 0 : 0 | g(e))
}

function u(e) {

    for (var t = e.length < 0 ? 0 : 0 | g(e.length), i = a(t), n = 0; n < t; n  +=  1) i[n] = 255 & e[n];
    return i
}

function p(e, t, i) {

    if (t < 0  ||  e.byteLength < t) throw new RangeError('"offset" is outside of buffer bounds');
    if (e.byteLength < t + (i  ||  0)) throw new RangeError('"length" is outside of buffer bounds');
    var n;
    return n = void 0   == =  t  &&  void 0   == =  i ? new Uint8Array(e) : void 0   == =  i ? new Uint8Array(e, t) : new Uint8Array(e, t, i),
    Object.setPrototypeOf(n, l.prototype),
    n
}

function g(e) {

    if (e  >=  r) throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x" + r.toString(16) + " bytes");
    return 0 | e
}

function m(e, t) {

    if (l.isBuffer(e)) return e.length;
    if (ArrayBuffer.isView(e)  ||  z(e, ArrayBuffer)) return e.byteLength;
    if ("string"  !=  typeof e) throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type ' + typeof e);
    var i = e.length,
    n = arguments.length > 2  &&  !0   == =  arguments[2];
    if (!n  &&  0   == =  i) return 0;
    for (var s = !1;;) switch (t) {

        case "ascii":
        case "latin1":
        case "binary":
        return i;
        case "utf8":
        case "utf-8":
        return V(e).length;
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
        return 2 * i;
        case "hex":
        return i >>> 1;
        case "base64":
        return N(e).length;
        default:
        if (s) return n ? -1 : V(e).length;
        t = ("" + t).toLowerCase(),
        s = !0
    }
}

function f(e, t, i) {

    var n = !1;
    if ((void 0   == =  t  ||  t < 0)  &&  (t = 0), t > this.length) return "";
    if ((void 0   == =  i  ||  i > this.length)  &&  (i = this.length), i  <=  0) return "";
    if ((i >> >=  0)  <=  (t >> >=  0)) return "";
    for (e  ||  (e = "utf8");;) switch (e) {

        case "hex":
        return A(this, t, i);
        case "utf8":
        case "utf-8":
        return w(this, t, i);
        case "ascii":
        return H(this, t, i);
        case "latin1":
        case "binary":
        return b(this, t, i);
        case "base64":
        return T(this, t, i);
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
        return D(this, t, i);
        default:
        if (n) throw new TypeError("Unknown encoding: " + e);
        e = (e + "").toLowerCase(),
        n = !0
    }
}

function y(e, t, i) {

    var n = e[t];
    e[t] = e[i],
    e[i] = n
}

function C(e, t, i, n, s) {

    if (0   == =  e.length) return -1;
    if ("string"  ==  typeof i ? (n = i, i = 0) : i > 2147483647 ? i = 2147483647 : i < -2147483648  &&  (i = -2147483648), B(i = +i)  &&  (i = s ? 0 : e.length - 1), i < 0  &&  (i = e.length + i), i  >=  e.length) {

        if (s) return -1;
        i = e.length - 1
    } else if (i < 0) {

    if (!s) return -1;
    i = 0
}
if ("string"  ==  typeof t  &&  (t = l.from(t, n)), l.isBuffer(t)) return 0   == =  t.length ? -1 : S(e, t, i, n, s);
if ("number"  ==  typeof t) return t &= 255,
"function"  ==  typeof Uint8Array.prototype.indexOf ? s ? Uint8Array.prototype.indexOf.call(e, t, i) : Uint8Array.prototype.lastIndexOf.call(e, t, i) : S(e, [t], i, n, s);
throw new TypeError("val must be string, number or Buffer")
}

function S(e, t, i, n, s) {

    var o,
    r = 1,
    a = e.length,
    l = t.length;
    if (void 0  ! ==   n  &&  ("ucs2"   == =  (n = String(n).toLowerCase())  ||  "ucs-2"   == =  n  ||  "utf16le"   == =  n  ||  "utf-16le"   == =  n)) {

        if (e.length < 2  ||  t.length < 2) return -1;
        r = 2,
        a  /=  2,
        l  /=  2,
        i  /=  2
    }

function c(e, t) {

    return 1   == =  r ? e[t] : e.readUInt16BE(t * r)
}
if (s) {

    var h = -1;
    for (o = i; o < a; o++)
    if (c(e, o)   == =  c(t, -1   == =  h ? 0 : o - h)) {

        if (-1   == =  h  &&  (h = o), o - h + 1   == =  l) return h * r
    } else -1  ! ==   h  &&  (o  -=  o - h),
h = -1
} else
for (i + l > a  &&  (i = a - l), o = i; o  >=  0; o--) {

    for (var d = !0, u = 0; u < l; u++)
    if (c(e, o + u)  ! ==   c(t, u)) {

        d = !1;
        break
    }
if (d) return o
}
return -1
}

function _(e, t, i, n) {

    i = Number(i)  ||  0;
    var s = e.length - i;
    n ? (n = Number(n)) > s  &&  (n = s) : n = s;
    var o = t.length;
    n > o / 2  &&  (n = o / 2);
    for (var r = 0; r < n; ++r) {

        var a = parseInt(t.substr(2 * r, 2), 16);
        if (B(a)) return r;
        e[i + r] = a
    }
return r
}

function M(e, t, i, n) {

    return U(V(t, e.length - i), e, i, n)
}

function v(e, t, i, n) {

    return U(function(e) {

        for (var t = [], i = 0; i < e.length; ++i) t.push(255 & e.charCodeAt(i));
        return t
    }(t), e, i, n)
}

function E(e, t, i, n) {

    return U(N(t), e, i, n)
}

function x(e, t, i, n) {

    return U(function(e, t) {

        for (var i, n, s, o = [], r = 0; r < e.length  &&  !((t  -=  2) < 0); ++r) n = (i = e.charCodeAt(r)) >> 8, s = i % 256, o.push(s), o.push(n);
        return o
    }(t, e.length - i), e, i, n)
}

function T(e, t, i) {

    return 0   == =  t  &&  i   == =  e.length ? n.fromByteArray(e) : n.fromByteArray(e.slice(t, i))
}

function w(e, t, i) {

    i = Math.min(e.length, i);
    for (var n = [], s = t; s < i;) {

        var o,
        r,
        a,
        l,
        c = e[s],
        h = null,
        d = c > 239 ? 4 : c > 223 ? 3 : c > 191 ? 2 : 1;
        if (s + d  <=  i) switch (d) {

            case 1:
            c < 128  &&  (h = c);
            break;
            case 2:
            128  ==  (192 & (o = e[s + 1]))  &&  (l = (31 & c) << 6 | 63 & o) > 127  &&  (h = l);
            break;
            case 3:
            o = e[s + 1],
            r = e[s + 2],
            128  ==  (192 & o)  &&  128  ==  (192 & r)  &&  (l = (15 & c) << 12 | (63 & o) << 6 | 63 & r) > 2047  &&  (l < 55296  ||  l > 57343)  &&  (h = l);
            break;
            case 4:
            o = e[s + 1],
            r = e[s + 2],
            a = e[s + 3],
            128  ==  (192 & o)  &&  128  ==  (192 & r)  &&  128  ==  (192 & a)  &&  (l = (15 & c) << 18 | (63 & o) << 12 | (63 & r) << 6 | 63 & a) > 65535  &&  l < 1114112  &&  (h = l)
        }
    null   == =  h ? (h = 65533, d = 1) : h > 65535  &&  (h  -=  65536, n.push(h >>> 10 & 1023 | 55296), h = 56320 | 1023 & h),
    n.push(h),
    s  +=  d
}
return function(e) {

    var t = e.length;
    if (t  <=  P) return String.fromCharCode.apply(String, e);
    for (var i = "", n = 0; n < t;) i  +=  String.fromCharCode.apply(String, e.slice(n, n  +=  P));
    return i
}(n)
}
l.TYPED_ARRAY_SUPPORT = function() {

    try {

        var e = new Uint8Array(1),
        t = {

            foo: function() {

                return 42
            }
    };
return Object.setPrototypeOf(t, Uint8Array.prototype),
Object.setPrototypeOf(e, t),
42   == =  e.foo()
} catch (e) {

return !1
}
}(),
l.TYPED_ARRAY_SUPPORT  ||  "undefined"  ==  typeof console  ||  "function"  !=  typeof console.error  ||  console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support."),
Object.defineProperty(l.prototype, "parent", {

    enumerable: !0,
    get: function() {

        if (l.isBuffer(this)) return this.buffer
    }
}),
Object.defineProperty(l.prototype, "offset", {

    enumerable: !0,
    get: function() {

        if (l.isBuffer(this)) return this.byteOffset
    }
}),
l.poolSize = 8192,
l.from = function(e, t, i) {

    return c(e, t, i)
},
Object.setPrototypeOf(l.prototype, Uint8Array.prototype),
Object.setPrototypeOf(l, Uint8Array),
l.alloc = function(e, t, i) {

    return function(e, t, i) {

        return h(e),
        e  <=  0 ? a(e) : void 0  ! ==   t ? "string"  ==  typeof i ? a(e).fill(t, i) : a(e).fill(t) : a(e)
    }(e, t, i)
},
l.allocUnsafe = function(e) {

    return d(e)
},
l.allocUnsafeSlow = function(e) {

    return d(e)
},
l.isBuffer = function(e) {

    return null  !=  e  &&  !0   == =  e._isBuffer  &&  e  ! ==   l.prototype
},
l.compare = function(e, t) {

    if (z(e, Uint8Array)  &&  (e = l.from(e, e.offset, e.byteLength)), z(t, Uint8Array)  &&  (t = l.from(t, t.offset, t.byteLength)), !l.isBuffer(e)  ||  !l.isBuffer(t)) throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');
    if (e   == =  t) return 0;
    for (var i = e.length, n = t.length, s = 0, o = Math.min(i, n); s < o; ++s)
    if (e[s]  ! ==   t[s]) {

        i = e[s],
        n = t[s];
        break
    }
return i < n ? -1 : n < i ? 1 : 0
},
l.isEncoding = function(e) {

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
l.concat = function(e, t) {

    if (!Array.isArray(e)) throw new TypeError('"list" argument must be an Array of Buffers');
    if (0   == =  e.length) return l.alloc(0);
    var i;
    if (void 0   == =  t)
    for (t = 0, i = 0; i < e.length; ++i) t  +=  e[i].length;
    var n = l.allocUnsafe(t),
    s = 0;
    for (i = 0; i < e.length; ++i) {

        var o = e[i];
        if (z(o, Uint8Array)) s + o.length > n.length ? l.from(o).copy(n, s) : Uint8Array.prototype.set.call(n, o, s);
        else {

            if (!l.isBuffer(o)) throw new TypeError('"list" argument must be an Array of Buffers');
            o.copy(n, s)
        }
    s  +=  o.length
}
return n
},
l.byteLength = m,
l.prototype._isBuffer = !0,
l.prototype.swap16 = function() {

    var e = this.length;
    if (e % 2  !=  0) throw new RangeError("Buffer size must be a multiple of 16-bits");
    for (var t = 0; t < e; t  +=  2) y(this, t, t + 1);
    return this
},
l.prototype.swap32 = function() {

    var e = this.length;
    if (e % 4  !=  0) throw new RangeError("Buffer size must be a multiple of 32-bits");
    for (var t = 0; t < e; t  +=  4) y(this, t, t + 3),
    y(this, t + 1, t + 2);
    return this
},
l.prototype.swap64 = function() {

    var e = this.length;
    if (e % 8  !=  0) throw new RangeError("Buffer size must be a multiple of 64-bits");
    for (var t = 0; t < e; t  +=  8) y(this, t, t + 7),
    y(this, t + 1, t + 6),
    y(this, t + 2, t + 5),
    y(this, t + 3, t + 4);
    return this
},
l.prototype.toString = function() {

    var e = this.length;
    return 0   == =  e ? "" : 0   == =  arguments.length ? w(this, 0, e) : f.apply(this, arguments)
},
l.prototype.toLocaleString = l.prototype.toString,
l.prototype.equals = function(e) {

    if (!l.isBuffer(e)) throw new TypeError("Argument must be a Buffer");
    return this   == =  e  ||  0   == =  l.compare(this, e)
},
l.prototype.inspect = function() {

    var e = "",
    i = t.IS;
    return e = this.toString("hex", 0, i).replace(/(.{
        2
    })/g, "$1 ").trim(),
this.length > i  &&  (e  +=  " ... "),
"<Buffer " + e + ">"
},
o  &&  (l.prototype[o] = l.prototype.inspect),
l.prototype.compare = function(e, t, i, n, s) {

    if (z(e, Uint8Array)  &&  (e = l.from(e, e.offset, e.byteLength)), !l.isBuffer(e)) throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type ' + typeof e);
    if (void 0   == =  t  &&  (t = 0), void 0   == =  i  &&  (i = e ? e.length : 0), void 0   == =  n  &&  (n = 0), void 0   == =  s  &&  (s = this.length), t < 0  ||  i > e.length  ||  n < 0  ||  s > this.length) throw new RangeError("out of range index");
    if (n  >=  s  &&  t  >=  i) return 0;
    if (n  >=  s) return -1;
    if (t  >=  i) return 1;
    if (this   == =  e) return 0;
    for (var o = (s >> >=  0) - (n >> >=  0), r = (i >> >=  0) - (t >> >=  0), a = Math.min(o, r), c = this.slice(n, s), h = e.slice(t, i), d = 0; d < a; ++d)
    if (c[d]  ! ==   h[d]) {

        o = c[d],
        r = h[d];
        break
    }
return o < r ? -1 : r < o ? 1 : 0
},
l.prototype.includes = function(e, t, i) {

    return -1  ! ==   this.indexOf(e, t, i)
},
l.prototype.indexOf = function(e, t, i) {

    return C(this, e, t, i, !0)
},
l.prototype.lastIndexOf = function(e, t, i) {

    return C(this, e, t, i, !1)
},
l.prototype.write = function(e, t, i, n) {

    if (void 0   == =  t) n = "utf8",
    i = this.length,
    t = 0;
    else if (void 0   == =  i  &&  "string"  ==  typeof t) n = t,
    i = this.length,
    t = 0;
    else {

        if (!isFinite(t)) throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");
        t >> >=  0,
        isFinite(i) ? (i >> >=  0, void 0   == =  n  &&  (n = "utf8")) : (n = i, i = void 0)
    }
var s = this.length - t;
if ((void 0   == =  i  ||  i > s)  &&  (i = s), e.length > 0  &&  (i < 0  ||  t < 0)  ||  t > this.length) throw new RangeError("Attempt to write outside buffer bounds");
n  ||  (n = "utf8");
for (var o = !1;;) switch (n) {

    case "hex":
    return _(this, e, t, i);
    case "utf8":
    case "utf-8":
    return M(this, e, t, i);
    case "ascii":
    case "latin1":
    case "binary":
    return v(this, e, t, i);
    case "base64":
    return E(this, e, t, i);
    case "ucs2":
    case "ucs-2":
    case "utf16le":
    case "utf-16le":
    return x(this, e, t, i);
    default:
    if (o) throw new TypeError("Unknown encoding: " + n);
    n = ("" + n).toLowerCase(),
    o = !0
}
},
l.prototype.toJSON = function() {

    return {

        type: "Buffer",
        data: Array.prototype.slice.call(this._arr  ||  this, 0)
    }
};
var P = 4096;

function H(e, t, i) {

    var n = "";
    i = Math.min(e.length, i);
    for (var s = t; s < i; ++s) n  +=  String.fromCharCode(127 & e[s]);
    return n
}

function b(e, t, i) {

    var n = "";
    i = Math.min(e.length, i);
    for (var s = t; s < i; ++s) n  +=  String.fromCharCode(e[s]);
    return n
}

function A(e, t, i) {

    var n = e.length;
    (!t  ||  t < 0)  &&  (t = 0),
    (!i  ||  i < 0  ||  i > n)  &&  (i = n);
    for (var s = "", o = t; o < i; ++o) s  +=  G[e[o]];
    return s
}

function D(e, t, i) {

    for (var n = e.slice(t, i), s = "", o = 0; o < n.length - 1; o  +=  2) s  +=  String.fromCharCode(n[o] + 256 * n[o + 1]);
    return s
}

function I(e, t, i) {

    if (e % 1  !=  0  ||  e < 0) throw new RangeError("offset is not uint");
    if (e + t > i) throw new RangeError("Trying to access beyond buffer length")
}

function O(e, t, i, n, s, o) {

    if (!l.isBuffer(e)) throw new TypeError('"buffer" argument must be a Buffer instance');
    if (t > s  ||  t < o) throw new RangeError('"value" argument is out of bounds');
    if (i + n > e.length) throw new RangeError("Index out of range")
}

function L(e, t, i, n, s, o) {

    if (i + n > e.length) throw new RangeError("Index out of range");
    if (i < 0) throw new RangeError("Index out of range")
}

function k(e, t, i, n, o) {

    return t = +t,
    i >> >=  0,
    o  ||  L(e, 0, i, 4),
    s.write(e, t, i, n, 23, 4),
    i + 4
}

function R(e, t, i, n, o) {

    return t = +t,
    i >> >=  0,
    o  ||  L(e, 0, i, 8),
    s.write(e, t, i, n, 52, 8),
    i + 8
}
l.prototype.slice = function(e, t) {

    var i = this.length;
    (e = ~~e) < 0 ? (e  +=  i) < 0  &&  (e = 0) : e > i  &&  (e = i),
    (t = void 0   == =  t ? i : ~~t) < 0 ? (t  +=  i) < 0  &&  (t = 0) : t > i  &&  (t = i),
    t < e  &&  (t = e);
    var n = this.subarray(e, t);
    return Object.setPrototypeOf(n, l.prototype),
    n
},
l.prototype.readUintLE = l.prototype.readUIntLE = function(e, t, i) {

    e >> >=  0,
    t >> >=  0,
    i  ||  I(e, t, this.length);
    for (var n = this[e], s = 1, o = 0; ++o < t  &&  (s  *=  256);) n  +=  this[e + o] * s;
    return n
},
l.prototype.readUintBE = l.prototype.readUIntBE = function(e, t, i) {

    e >> >=  0,
    t >> >=  0,
    i  ||  I(e, t, this.length);
    for (var n = this[e + --t], s = 1; t > 0  &&  (s  *=  256);) n  +=  this[e + --t] * s;
    return n
},
l.prototype.readUint8 = l.prototype.readUInt8 = function(e, t) {

    return e >> >=  0,
    t  ||  I(e, 1, this.length),
    this[e]
},
l.prototype.readUint16LE = l.prototype.readUInt16LE = function(e, t) {

    return e >> >=  0,
    t  ||  I(e, 2, this.length),
    this[e] | this[e + 1] << 8
},
l.prototype.readUint16BE = l.prototype.readUInt16BE = function(e, t) {

    return e >> >=  0,
    t  ||  I(e, 2, this.length),
    this[e] << 8 | this[e + 1]
},
l.prototype.readUint32LE = l.prototype.readUInt32LE = function(e, t) {

    return e >> >=  0,
    t  ||  I(e, 4, this.length),
    (this[e] | this[e + 1] << 8 | this[e + 2] << 16) + 16777216 * this[e + 3]
},
l.prototype.readUint32BE = l.prototype.readUInt32BE = function(e, t) {

    return e >> >=  0,
    t  ||  I(e, 4, this.length),
    16777216 * this[e] + (this[e + 1] << 16 | this[e + 2] << 8 | this[e + 3])
},
l.prototype.readIntLE = function(e, t, i) {

    e >> >=  0,
    t >> >=  0,
    i  ||  I(e, t, this.length);
    for (var n = this[e], s = 1, o = 0; ++o < t  &&  (s  *=  256);) n  +=  this[e + o] * s;
    return n  >=  (s  *=  128)  &&  (n  -=  Math.pow(2, 8 * t)),
    n
},
l.prototype.readIntBE = function(e, t, i) {

    e >> >=  0,
    t >> >=  0,
    i  ||  I(e, t, this.length);
    for (var n = t, s = 1, o = this[e + --n]; n > 0  &&  (s  *=  256);) o  +=  this[e + --n] * s;
    return o  >=  (s  *=  128)  &&  (o  -=  Math.pow(2, 8 * t)),
    o
},
l.prototype.readInt8 = function(e, t) {

    return e >> >=  0,
    t  ||  I(e, 1, this.length),
    128 & this[e] ? -1 * (255 - this[e] + 1) : this[e]
},
l.prototype.readInt16LE = function(e, t) {

    e >> >=  0,
    t  ||  I(e, 2, this.length);
    var i = this[e] | this[e + 1] << 8;
    return 32768 & i ? 4294901760 | i : i
},
l.prototype.readInt16BE = function(e, t) {

    e >> >=  0,
    t  ||  I(e, 2, this.length);
    var i = this[e + 1] | this[e] << 8;
    return 32768 & i ? 4294901760 | i : i
},
l.prototype.readInt32LE = function(e, t) {

    return e >> >=  0,
    t  ||  I(e, 4, this.length),
    this[e] | this[e + 1] << 8 | this[e + 2] << 16 | this[e + 3] << 24
},
l.prototype.readInt32BE = function(e, t) {

    return e >> >=  0,
    t  ||  I(e, 4, this.length),
    this[e] << 24 | this[e + 1] << 16 | this[e + 2] << 8 | this[e + 3]
},
l.prototype.readFloatLE = function(e, t) {

    return e >> >=  0,
    t  ||  I(e, 4, this.length),
    s.read(this, e, !0, 23, 4)
},
l.prototype.readFloatBE = function(e, t) {

    return e >> >=  0,
    t  ||  I(e, 4, this.length),
    s.read(this, e, !1, 23, 4)
},
l.prototype.readDoubleLE = function(e, t) {

    return e >> >=  0,
    t  ||  I(e, 8, this.length),
    s.read(this, e, !0, 52, 8)
},
l.prototype.readDoubleBE = function(e, t) {

    return e >> >=  0,
    t  ||  I(e, 8, this.length),
    s.read(this, e, !1, 52, 8)
},
l.prototype.writeUintLE = l.prototype.writeUIntLE = function(e, t, i, n) {

    e = +e,
    t >> >=  0,
    i >> >=  0,
    n  ||  O(this, e, t, i, Math.pow(2, 8 * i) - 1, 0);
    var s = 1,
    o = 0;
    for (this[t] = 255 & e; ++o < i  &&  (s  *=  256);) this[t + o] = e / s & 255;
    return t + i
},
l.prototype.writeUintBE = l.prototype.writeUIntBE = function(e, t, i, n) {

    e = +e,
    t >> >=  0,
    i >> >=  0,
    n  ||  O(this, e, t, i, Math.pow(2, 8 * i) - 1, 0);
    var s = i - 1,
    o = 1;
    for (this[t + s] = 255 & e; --s  >=  0  &&  (o  *=  256);) this[t + s] = e / o & 255;
    return t + i
},
l.prototype.writeUint8 = l.prototype.writeUInt8 = function(e, t, i) {

    return e = +e,
    t >> >=  0,
    i  ||  O(this, e, t, 1, 255, 0),
    this[t] = 255 & e,
    t + 1
},
l.prototype.writeUint16LE = l.prototype.writeUInt16LE = function(e, t, i) {

    return e = +e,
    t >> >=  0,
    i  ||  O(this, e, t, 2, 65535, 0),
    this[t] = 255 & e,
    this[t + 1] = e >>> 8,
    t + 2
},
l.prototype.writeUint16BE = l.prototype.writeUInt16BE = function(e, t, i) {

    return e = +e,
    t >> >=  0,
    i  ||  O(this, e, t, 2, 65535, 0),
    this[t] = e >>> 8,
    this[t + 1] = 255 & e,
    t + 2
},
l.prototype.writeUint32LE = l.prototype.writeUInt32LE = function(e, t, i) {

    return e = +e,
    t >> >=  0,
    i  ||  O(this, e, t, 4, 4294967295, 0),
    this[t + 3] = e >>> 24,
    this[t + 2] = e >>> 16,
    this[t + 1] = e >>> 8,
    this[t] = 255 & e,
    t + 4
},
l.prototype.writeUint32BE = l.prototype.writeUInt32BE = function(e, t, i) {

    return e = +e,
    t >> >=  0,
    i  ||  O(this, e, t, 4, 4294967295, 0),
    this[t] = e >>> 24,
    this[t + 1] = e >>> 16,
    this[t + 2] = e >>> 8,
    this[t + 3] = 255 & e,
    t + 4
},
l.prototype.writeIntLE = function(e, t, i, n) {

    if (e = +e, t >> >=  0, !n) {

        var s = Math.pow(2, 8 * i - 1);
        O(this, e, t, i, s - 1, -s)
    }
var o = 0,
r = 1,
a = 0;
for (this[t] = 255 & e; ++o < i  &&  (r  *=  256);) e < 0  &&  0   == =  a  &&  0  ! ==   this[t + o - 1]  &&  (a = 1),
this[t + o] = (e / r >> 0) - a & 255;
return t + i
},
l.prototype.writeIntBE = function(e, t, i, n) {

    if (e = +e, t >> >=  0, !n) {

        var s = Math.pow(2, 8 * i - 1);
        O(this, e, t, i, s - 1, -s)
    }
var o = i - 1,
r = 1,
a = 0;
for (this[t + o] = 255 & e; --o  >=  0  &&  (r  *=  256);) e < 0  &&  0   == =  a  &&  0  ! ==   this[t + o + 1]  &&  (a = 1),
this[t + o] = (e / r >> 0) - a & 255;
return t + i
},
l.prototype.writeInt8 = function(e, t, i) {

    return e = +e,
    t >> >=  0,
    i  ||  O(this, e, t, 1, 127, -128),
    e < 0  &&  (e = 255 + e + 1),
    this[t] = 255 & e,
    t + 1
},
l.prototype.writeInt16LE = function(e, t, i) {

    return e = +e,
    t >> >=  0,
    i  ||  O(this, e, t, 2, 32767, -32768),
    this[t] = 255 & e,
    this[t + 1] = e >>> 8,
    t + 2
},
l.prototype.writeInt16BE = function(e, t, i) {

    return e = +e,
    t >> >=  0,
    i  ||  O(this, e, t, 2, 32767, -32768),
    this[t] = e >>> 8,
    this[t + 1] = 255 & e,
    t + 2
},
l.prototype.writeInt32LE = function(e, t, i) {

    return e = +e,
    t >> >=  0,
    i  ||  O(this, e, t, 4, 2147483647, -2147483648),
    this[t] = 255 & e,
    this[t + 1] = e >>> 8,
    this[t + 2] = e >>> 16,
    this[t + 3] = e >>> 24,
    t + 4
},
l.prototype.writeInt32BE = function(e, t, i) {

    return e = +e,
    t >> >=  0,
    i  ||  O(this, e, t, 4, 2147483647, -2147483648),
    e < 0  &&  (e = 4294967295 + e + 1),
    this[t] = e >>> 24,
    this[t + 1] = e >>> 16,
    this[t + 2] = e >>> 8,
    this[t + 3] = 255 & e,
    t + 4
},
l.prototype.writeFloatLE = function(e, t, i) {

    return k(this, e, t, !0, i)
},
l.prototype.writeFloatBE = function(e, t, i) {

    return k(this, e, t, !1, i)
},
l.prototype.writeDoubleLE = function(e, t, i) {

    return R(this, e, t, !0, i)
},
l.prototype.writeDoubleBE = function(e, t, i) {

    return R(this, e, t, !1, i)
},
l.prototype.copy = function(e, t, i, n) {

    if (!l.isBuffer(e)) throw new TypeError("argument should be a Buffer");
    if (i  ||  (i = 0), n  ||  0   == =  n  ||  (n = this.length), t  >=  e.length  &&  (t = e.length), t  ||  (t = 0), n > 0  &&  n < i  &&  (n = i), n   == =  i) return 0;
    if (0   == =  e.length  ||  0   == =  this.length) return 0;
    if (t < 0) throw new RangeError("targetStart out of bounds");
    if (i < 0  ||  i  >=  this.length) throw new RangeError("Index out of range");
    if (n < 0) throw new RangeError("sourceEnd out of bounds");
    n > this.length  &&  (n = this.length),
    e.length - t < n - i  &&  (n = e.length - t + i);
    var s = n - i;
    return this   == =  e  &&  "function"  ==  typeof Uint8Array.prototype.copyWithin ? this.copyWithin(t, i, n) : Uint8Array.prototype.set.call(e, this.subarray(i, n), t),
    s
},
l.prototype.fill = function(e, t, i, n) {

    if ("string"  ==  typeof e) {

        if ("string"  ==  typeof t ? (n = t, t = 0, i = this.length) : "string"  ==  typeof i  &&  (n = i, i = this.length), void 0  ! ==   n  &&  "string"  !=  typeof n) throw new TypeError("encoding must be a string");
        if ("string"  ==  typeof n  &&  !l.isEncoding(n)) throw new TypeError("Unknown encoding: " + n);
        if (1   == =  e.length) {

            var s = e.charCodeAt(0);
            ("utf8"   == =  n  &&  s < 128  ||  "latin1"   == =  n)  &&  (e = s)
        }
} else "number"  ==  typeof e ? e &= 255 : "boolean"  ==  typeof e  &&  (e = Number(e));
if (t < 0  ||  this.length < t  ||  this.length < i) throw new RangeError("Out of range index");
if (i  <=  t) return this;
var o;
if (t >> >=  0, i = void 0   == =  i ? this.length : i >>> 0, e  ||  (e = 0), "number"  ==  typeof e)
for (o = t; o < i; ++o) this[o] = e;
else {

    var r = l.isBuffer(e) ? e : l.from(e, n),
    a = r.length;
    if (0   == =  a) throw new TypeError('The value "' + e + '" is invalid for argument "value"');
    for (o = 0; o < i - t; ++o) this[o + t] = r[o % a]
}
return this
};
var F = /[^+/0-9A-Za-z-_]/g;

function V(e, t) {

    var i;
    t = t  ||  1 / 0;
    for (var n = e.length, s = null, o = [], r = 0; r < n; ++r) {

        if ((i = e.charCodeAt(r)) > 55295  &&  i < 57344) {

            if (!s) {

                if (i > 56319) {

                    (t  -=  3) > -1  &&  o.push(239, 191, 189);
                    continue
                }
            if (r + 1   == =  n) {

                (t  -=  3) > -1  &&  o.push(239, 191, 189);
                continue
            }
        s = i;
        continue
    }
if (i < 56320) {

    (t  -=  3) > -1  &&  o.push(239, 191, 189),
    s = i;
    continue
}
i = 65536 + (s - 55296 << 10 | i - 56320)
} else s  &&  (t  -=  3) > -1  &&  o.push(239, 191, 189);
if (s = null, i < 128) {

    if ((t  -=  1) < 0) break;
    o.push(i)
} else if (i < 2048) {

if ((t  -=  2) < 0) break;
o.push(i >> 6 | 192, 63 & i | 128)
} else if (i < 65536) {

if ((t  -=  3) < 0) break;
o.push(i >> 12 | 224, i >> 6 & 63 | 128, 63 & i | 128)
} else {

if (!(i < 1114112)) throw new Error("Invalid code point");
if ((t  -=  4) < 0) break;
o.push(i >> 18 | 240, i >> 12 & 63 | 128, i >> 6 & 63 | 128, 63 & i | 128)
}
}
return o
}

function N(e) {

    return n.toByteArray(function(e) {

        if ((e = (e = e.split("=")[0]).trim().replace(F, "")).length < 2) return "";
        for (; e.length % 4  !=  0;) e  +=  "=";
        return e
    }(e))
}

function U(e, t, i, n) {

    for (var s = 0; s < n  &&  !(s + i  >=  t.length  ||  s  >=  e.length); ++s) t[s + i] = e[s];
    return s
}

function z(e, t) {

    return e instanceof t  ||  null  !=  e  &&  null  !=  e.constructor  &&  null  !=  e.constructor.name  &&  e.constructor.name   == =  t.name
}

function B(e) {

    return e  !=  e
}
var G = function() {

    for (var e = "0123456789abcdef", t = new Array(256), i = 0; i < 16; ++i)
    for (var n = 16 * i, s = 0; s < 16; ++s) t[n + s] = e[i] + e[s];
    return t
}()
}

/**
 * Module: Mode
 * Original ID: 681439
 * Exports: QRCodeCanvas, QRCodeSVG, Mode
 */

(e, t, n) => {

    "use strict";
    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.QRCodeCanvas = j,
t.QRCodeSVG = E,
t.default = void 0;
var i = r(n(684190)),
s = r(n(999944)),
o = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    r = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var i,
        s,
        o = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return o;
    if (i = t ? r : n) {

        if (i.has(e)) return i.get(e);
        i.set(e, o)
    }
for (var d in e) "default"  ! ==   d  &&  {
}.hasOwnProperty.call(e, d)  &&  ((s = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, d))  &&  (s.get  ||  s.set) ? i(o, d, s) : o[d] = e[d]);
return o
}(e, t)
}(n(304883));

function d(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return l(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? l(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var r = 0,
a = function() {
};
return {

    s: a,
    n: function() {

        return r  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[r++]
    }
},
e: function(e) {

    throw e
},
f: a
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var i,
s = !0,
o = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return s = e.done,
    e
},
e: function(e) {

    o = !0,
    i = e
},
f: function() {

    try {

        s  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (o) throw i
}
}
}
}

function l(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
    return r
}
var u,
_,
c,
m,
h,
f = Object.defineProperty,
p = Object.getOwnPropertySymbols,
y = Object.prototype.hasOwnProperty,
M = Object.prototype.propertyIsEnumerable,
L = function(e, t, n) {

    return t in e ? f(e, t, {

        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
    }) : e[t] = n
},
g = function(e, t) {

    for (var n in t  ||  (t = {
    })) y.call(t, n)  &&  L(e, n, t[n]);
if (p) {

    var r,
    a = d(p(t));
    try {

        for (a.s(); !(r = a.n()).done;) {

            n = r.value;
            M.call(t, n)  &&  L(e, n, t[n])
        }
} catch (e) {

a.e(e)
} finally {

a.f()
}
}
return e
},
Y = function(e, t) {

    var n = {
    };
for (var r in e) y.call(e, r)  &&  t.indexOf(r) < 0  &&  (n[r] = e[r]);
if (null  !=  e  &&  p) {

    var a,
    i = d(p(e));
    try {

        for (i.s(); !(a = i.n()).done;) {

            r = a.value;
            t.indexOf(r) < 0  &&  M.call(e, r)  &&  (n[r] = e[r])
        }
} catch (e) {

i.e(e)
} finally {

i.f()
}
}
return n
};
! function(e) {

    var t = function() {

        return (0, s.default)((function e(n, r, a, s) {

            if ((0, i.default)(this, e), this.version = n, this.errorCorrectionLevel = r, this.modules = [], this.isFunction = [], n < t.MIN_VERSION  ||  n > t.MAX_VERSION) throw "Version value out of range";
            if (s < -1  ||  s > 7) throw "Mask value out of range";
            this.size = 4 * n + 17;
            for (var d = [], l = 0; l < this.size; l++) d.push(!1);
            for (var u = 0; u < this.size; u++) this.modules.push(d.slice()), this.isFunction.push(d.slice());
            this.drawFunctionPatterns();
            var _ = this.addEccAndInterleave(a);
            if (this.drawCodewords(_), -1  ==  s)
            for (var c = 1e9, m = 0; m < 8; m++) {

                this.applyMask(m), this.drawFormatBits(m);
                var h = this.getPenaltyScore();
                h < c  &&  (s = m, c = h), this.applyMask(m)
            }
        o(0  <=  s  &&  s  <=  7), this.mask = s, this.applyMask(s), this.drawFormatBits(s), this.isFunction = []
    }), [{

        key: "getModule",
        value: function(e, t) {

            return 0  <=  e  &&  e < this.size  &&  0  <=  t  &&  t < this.size  &&  this.modules[t][e]
        }
}, {

key: "getModules",
value: function() {

    return this.modules
}
}, {

key: "drawFunctionPatterns",
value: function() {

    for (var e = 0; e < this.size; e++) this.setFunctionModule(6, e, e % 2  ==  0), this.setFunctionModule(e, 6, e % 2  ==  0);
    this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
    for (var t = this.getAlignmentPatternPositions(), n = t.length, r = 0; r < n; r++)
    for (var a = 0; a < n; a++) 0  ==  r  &&  0  ==  a  ||  0  ==  r  &&  a  ==  n - 1  ||  r  ==  n - 1  &&  0  ==  a  ||  this.drawAlignmentPattern(t[r], t[a]);
    this.drawFormatBits(0), this.drawVersion()
}
}, {

key: "drawFormatBits",
value: function(e) {

    for (var t = this.errorCorrectionLevel.formatBits << 3 | e, n = t, r = 0; r < 10; r++) n = n << 1 ^ 1335 * (n >>> 9);
    var i = 21522 ^ (t << 10 | n);
    o(i >>> 15  ==  0);
    for (var s = 0; s  <=  5; s++) this.setFunctionModule(8, s, a(i, s));
    this.setFunctionModule(8, 7, a(i, 6)), this.setFunctionModule(8, 8, a(i, 7)), this.setFunctionModule(7, 8, a(i, 8));
    for (var d = 9; d < 15; d++) this.setFunctionModule(14 - d, 8, a(i, d));
    for (var l = 0; l < 8; l++) this.setFunctionModule(this.size - 1 - l, 8, a(i, l));
    for (var u = 8; u < 15; u++) this.setFunctionModule(8, this.size - 15 + u, a(i, u));
    this.setFunctionModule(8, this.size - 8, !0)
}
}, {

key: "drawVersion",
value: function() {

    if (!(this.version < 7)) {

        for (var e = this.version, t = 0; t < 12; t++) e = e << 1 ^ 7973 * (e >>> 11);
        var n = this.version << 12 | e;
        o(n >>> 18  ==  0);
        for (var r = 0; r < 18; r++) {

            var i = a(n, r),
            s = this.size - 11 + r % 3,
            d = Math.floor(r / 3);
            this.setFunctionModule(s, d, i), this.setFunctionModule(d, s, i)
        }
}
}
}, {

key: "drawFinderPattern",
value: function(e, t) {

    for (var n = -4; n  <=  4; n++)
    for (var r = -4; r  <=  4; r++) {

        var a = Math.max(Math.abs(r), Math.abs(n)),
        i = e + r,
        s = t + n;
        0  <=  i  &&  i < this.size  &&  0  <=  s  &&  s < this.size  &&  this.setFunctionModule(i, s, 2  !=  a  &&  4  !=  a)
    }
}
}, {

key: "drawAlignmentPattern",
value: function(e, t) {

    for (var n = -2; n  <=  2; n++)
    for (var r = -2; r  <=  2; r++) this.setFunctionModule(e + r, t + n, 1  !=  Math.max(Math.abs(r), Math.abs(n)))
}
}, {

key: "setFunctionModule",
value: function(e, t, n) {

    this.modules[t][e] = n, this.isFunction[t][e] = !0
}
}, {

key: "addEccAndInterleave",
value: function(e) {

    var n = this.version,
    r = this.errorCorrectionLevel;
    if (e.length  !=  t.getNumDataCodewords(n, r)) throw "Invalid argument";
    for (var a = t.NUM_ERROR_CORRECTION_BLOCKS[r.ordinal][n], i = t.ECC_CODEWORDS_PER_BLOCK[r.ordinal][n], s = Math.floor(t.getNumRawDataModules(n) / 8), d = a - s % a, l = Math.floor(s / a), u = [], _ = t.reedSolomonComputeDivisor(i), c = 0, m = 0; c < a; c++) {

        var h = e.slice(m, m + l - i + (c < d ? 0 : 1));
        m  +=  h.length;
        var f = t.reedSolomonComputeRemainder(h, _);
        c < d  &&  h.push(0), u.push(h.concat(f))
    }
for (var p = [], y = function(e) {

    u.forEach((function(t, n) {

        (e  !=  l - i  ||  n  >=  d)  &&  p.push(t[e])
    }))
}, M = 0; M < u[0].length; M++) y(M);
return o(p.length  ==  s), p
}
}, {

key: "drawCodewords",
value: function(e) {

    if (e.length  !=  Math.floor(t.getNumRawDataModules(this.version) / 8)) throw "Invalid argument";
    for (var n = 0, r = this.size - 1; r  >=  1; r  -=  2) {

        6  ==  r  &&  (r = 5);
        for (var i = 0; i < this.size; i++)
        for (var s = 0; s < 2; s++) {

            var d = r - s,
            l = 0  ==  (r + 1 & 2) ? this.size - 1 - i : i;
            !this.isFunction[l][d]  &&  n < 8 * e.length  &&  (this.modules[l][d] = a(e[n >>> 3], 7 - (7 & n)), n++)
        }
}
o(n  ==  8 * e.length)
}
}, {

key: "applyMask",
value: function(e) {

    if (e < 0  ||  e > 7) throw "Mask value out of range";
    for (var t = 0; t < this.size; t++)
    for (var n = 0; n < this.size; n++) {

        var r = void 0;
        switch (e) {

            case 0:
            r = (n + t) % 2  ==  0;
            break;
            case 1:
            r = t % 2  ==  0;
            break;
            case 2:
            r = n % 3  ==  0;
            break;
            case 3:
            r = (n + t) % 3  ==  0;
            break;
            case 4:
            r = (Math.floor(n / 3) + Math.floor(t / 2)) % 2  ==  0;
            break;
            case 5:
            r = n * t % 2 + n * t % 3  ==  0;
            break;
            case 6:
            r = (n * t % 2 + n * t % 3) % 2  ==  0;
            break;
            case 7:
            r = ((n + t) % 2 + n * t % 3) % 2  ==  0;
            break;
            default:
            throw "Unreachable"
        }!this.isFunction[t][n]  &&  r  &&  (this.modules[t][n] = !this.modules[t][n])
}
}
}, {

key: "getPenaltyScore",
value: function() {

    for (var e = 0, n = 0; n < this.size; n++) {

        for (var r = !1, a = 0, i = [0, 0, 0, 0, 0, 0, 0], s = 0; s < this.size; s++) this.modules[n][s]  ==  r ? 5  ==  ++a ? e  +=  t.PENALTY_N1 : a > 5  &&  e++ : (this.finderPenaltyAddHistory(a, i), r  ||  (e  +=  this.finderPenaltyCountPatterns(i) * t.PENALTY_N3), r = this.modules[n][s], a = 1);
        e  +=  this.finderPenaltyTerminateAndCount(r, a, i) * t.PENALTY_N3
    }
for (var l = 0; l < this.size; l++) {

    for (var u = !1, _ = 0, c = [0, 0, 0, 0, 0, 0, 0], m = 0; m < this.size; m++) this.modules[m][l]  ==  u ? 5  ==  ++_ ? e  +=  t.PENALTY_N1 : _ > 5  &&  e++ : (this.finderPenaltyAddHistory(_, c), u  ||  (e  +=  this.finderPenaltyCountPatterns(c) * t.PENALTY_N3), u = this.modules[m][l], _ = 1);
    e  +=  this.finderPenaltyTerminateAndCount(u, _, c) * t.PENALTY_N3
}
for (var h = 0; h < this.size - 1; h++)
for (var f = 0; f < this.size - 1; f++) {

    var p = this.modules[h][f];
    p  ==  this.modules[h][f + 1]  &&  p  ==  this.modules[h + 1][f]  &&  p  ==  this.modules[h + 1][f + 1]  &&  (e  +=  t.PENALTY_N2)
}
var y, M = 0,
L = d(this.modules);
try {

    for (L.s(); !(y = L.n()).done;) {

        M = y.value.reduce((function(e, t) {

            return e + (t ? 1 : 0)
        }), M)
}
} catch (e) {

L.e(e)
} finally {

L.f()
}
var g = this.size * this.size,
Y = Math.ceil(Math.abs(20 * M - 10 * g) / g) - 1;
return o(0  <=  Y  &&  Y  <=  9), o(0  <=  (e  +=  Y * t.PENALTY_N4)  &&  e  <=  2568888), e
}
}, {

key: "getAlignmentPatternPositions",
value: function() {

    if (1  ==  this.version) return [];
    for (var e = Math.floor(this.version / 7) + 2, t = 32  ==  this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * e - 2)), n = [6], r = this.size - 7; n.length < e; r  -=  t) n.splice(1, 0, r);
    return n
}
}, {

key: "finderPenaltyCountPatterns",
value: function(e) {

    var t = e[1];
    o(t  <=  3 * this.size);
    var n = t > 0  &&  e[2]  ==  t  &&  e[3]  ==  3 * t  &&  e[4]  ==  t  &&  e[5]  ==  t;
    return (n  &&  e[0]  >=  4 * t  &&  e[6]  >=  t ? 1 : 0) + (n  &&  e[6]  >=  4 * t  &&  e[0]  >=  t ? 1 : 0)
}
}, {

key: "finderPenaltyTerminateAndCount",
value: function(e, t, n) {

    return e  &&  (this.finderPenaltyAddHistory(t, n), t = 0), t  +=  this.size, this.finderPenaltyAddHistory(t, n), this.finderPenaltyCountPatterns(n)
}
}, {

key: "finderPenaltyAddHistory",
value: function(e, t) {

    0  ==  t[0]  &&  (e  +=  this.size), t.pop(), t.unshift(e)
}
}], [{

key: "encodeText",
value: function(n, r) {

    var a = e.QrSegment.makeSegments(n);
    return t.encodeSegments(a, r)
}
}, {

key: "encodeBinary",
value: function(n, r) {

    var a = e.QrSegment.makeBytes(n);
    return t.encodeSegments([a], r)
}
}, {

key: "encodeSegments",
value: function(e, n) {

    var a, i, s = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : 1,
    l = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : 40,
    _ = arguments.length > 4  &&  void 0  ! ==   arguments[4] ? arguments[4] : -1,
    c = !(arguments.length > 5  &&  void 0  ! ==   arguments[5])  ||  arguments[5];
    if (!(t.MIN_VERSION  <=  s  &&  s  <=  l  &&  l  <=  t.MAX_VERSION)  ||  _ < -1  ||  _ > 7) throw "Invalid value";
    for (a = s;; a++) {

        var m = 8 * t.getNumDataCodewords(a, n),
        h = u.getTotalBits(e, a);
        if (h  <=  m) {

            i = h;
            break
        }
    if (a  >=  l) throw "Data too long"
}
for (var f = 0, p = [t.Ecc.MEDIUM, t.Ecc.QUARTILE, t.Ecc.HIGH]; f < p.length; f++) {

    var y = p[f];
    c  &&  i  <=  8 * t.getNumDataCodewords(a, y)  &&  (n = y)
}
var M, L = [],
g = d(e);
try {

    for (g.s(); !(M = g.n()).done;) {

        var Y = M.value;
        r(Y.mode.modeBits, 4, L), r(Y.numChars, Y.mode.numCharCountBits(a), L);
        var v, b = d(Y.getData());
        try {

            for (b.s(); !(v = b.n()).done;) {

                var w = v.value;
                L.push(w)
            }
    } catch (e) {

    b.e(e)
} finally {

b.f()
}
}
} catch (e) {

g.e(e)
} finally {

g.f()
}
o(L.length  ==  i);
var k = 8 * t.getNumDataCodewords(a, n);
o(L.length  <=  k), r(0, Math.min(4, k - L.length), L), r(0, (8 - L.length % 8) % 8, L), o(L.length % 8  ==  0);
for (var D = 236; L.length < k; D ^= 253) r(D, 8, L);
for (var T = []; 8 * T.length < L.length;) T.push(0);
return L.forEach((function(e, t) {

    return T[t >>> 3] |= e << 7 - (7 & t)
})), new t(a, n, T, _)
}
}, {

key: "getNumRawDataModules",
value: function(e) {

    if (e < t.MIN_VERSION  ||  e > t.MAX_VERSION) throw "Version number out of range";
    var n = (16 * e + 128) * e + 64;
    if (e  >=  2) {

        var r = Math.floor(e / 7) + 2;
        n  -=  (25 * r - 10) * r - 55, e  >=  7  &&  (n  -=  36)
    }
return o(208  <=  n  &&  n  <=  29648), n
}
}, {

key: "getNumDataCodewords",
value: function(e, n) {

    return Math.floor(t.getNumRawDataModules(e) / 8) - t.ECC_CODEWORDS_PER_BLOCK[n.ordinal][e] * t.NUM_ERROR_CORRECTION_BLOCKS[n.ordinal][e]
}
}, {

key: "reedSolomonComputeDivisor",
value: function(e) {

    if (e < 1  ||  e > 255) throw "Degree out of range";
    for (var n = [], r = 0; r < e - 1; r++) n.push(0);
    n.push(1);
    for (var a = 1, i = 0; i < e; i++) {

        for (var s = 0; s < n.length; s++) n[s] = t.reedSolomonMultiply(n[s], a), s + 1 < n.length  &&  (n[s] ^= n[s + 1]);
        a = t.reedSolomonMultiply(a, 2)
    }
return n
}
}, {

key: "reedSolomonComputeRemainder",
value: function(e, n) {

    var r, a = n.map((function(e) {

        return 0
    })),
i = d(e);
try {

    var s = function() {

        var e = r.value ^ a.shift();
        a.push(0), n.forEach((function(n, r) {

            return a[r] ^= t.reedSolomonMultiply(n, e)
        }))
};
for (i.s(); !(r = i.n()).done;) s()
} catch (e) {

i.e(e)
} finally {

i.f()
}
return a
}
}, {

key: "reedSolomonMultiply",
value: function(e, t) {

    if (e >>> 8  !=  0  ||  t >>> 8  !=  0) throw "Byte out of range";
    for (var n = 0, r = 7; r  >=  0; r--) n = n << 1 ^ 285 * (n >>> 7), n ^= (t >>> r & 1) * e;
    return o(n >>> 8  ==  0), n
}
}])
}(),
n = t;

function r(e, t, n) {

    if (t < 0  ||  t > 31  ||  e >>> t  !=  0) throw "Value out of range";
    for (var r = t - 1; r  >=  0; r--) n.push(e >>> r & 1)
}

function a(e, t) {

    return 0  !=  (e >>> t & 1)
}

function o(e) {

    if (!e) throw "Assertion error"
}
n.MIN_VERSION = 1,
n.MAX_VERSION = 40,
n.PENALTY_N1 = 3,
n.PENALTY_N2 = 3,
n.PENALTY_N3 = 40,
n.PENALTY_N4 = 10,
n.ECC_CODEWORDS_PER_BLOCK = [
    [-1,
        7,
        10,
        15,
        20,
        26,
        18,
        20,
        24,
        30,
        18,
        20,
        24,
        26,
        30,
        22,
        24,
        28,
        30,
        28,
        28,
        28,
        28,
        30,
        30,
        26,
        28,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30],
    [-1,
        10,
        16,
        26,
        18,
        24,
        16,
        18,
        22,
        22,
        26,
        30,
        22,
        22,
        24,
        24,
        28,
        28,
        26,
        26,
        26,
        26,
        28,
        28,
        28,
        28,
        28,
        28,
        28,
        28,
        28,
        28,
        28,
        28,
        28,
        28,
        28,
        28,
        28,
        28,
        28],
    [-1,
        13,
        22,
        18,
        26,
        18,
        24,
        18,
        22,
        20,
        24,
        28,
        26,
        24,
        20,
        30,
        24,
        28,
        28,
        26,
        30,
        28,
        30,
        30,
        30,
        30,
        28,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30],
    [-1,
        17,
        28,
        22,
        16,
        22,
        28,
        26,
        26,
        24,
        28,
        24,
        28,
        22,
        24,
        24,
        30,
        28,
        28,
        26,
        28,
        30,
        24,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30]
],
n.NUM_ERROR_CORRECTION_BLOCKS = [
    [-1,
        1,
        1,
        1,
        1,
        1,
        2,
        2,
        2,
        2,
        4,
        4,
        4,
        4,
        4,
        6,
        6,
        6,
        6,
        7,
        8,
        8,
        9,
        9,
        10,
        12,
        12,
        12,
        13,
        14,
        15,
        16,
        17,
        18,
        19,
        19,
        20,
        21,
        22,
        24,
        25],
    [-1,
        1,
        1,
        1,
        2,
        2,
        4,
        4,
        4,
        5,
        5,
        5,
        8,
        9,
        9,
        10,
        10,
        11,
        13,
        14,
        16,
        17,
        17,
        18,
        20,
        21,
        23,
        25,
        26,
        28,
        29,
        31,
        33,
        35,
        37,
        38,
        40,
        43,
        45,
        47,
        49],
    [-1,
        1,
        1,
        2,
        2,
        4,
        4,
        6,
        6,
        8,
        8,
        8,
        10,
        12,
        16,
        12,
        17,
        16,
        18,
        21,
        20,
        23,
        23,
        25,
        27,
        29,
        34,
        34,
        35,
        38,
        40,
        43,
        45,
        48,
        51,
        53,
        56,
        59,
        62,
        65,
        68],
    [-1,
        1,
        1,
        2,
        4,
        4,
        4,
        5,
        6,
        8,
        8,
        11,
        11,
        16,
        16,
        18,
        16,
        19,
        21,
        25,
        25,
        25,
        34,
        30,
        32,
        35,
        37,
        40,
        42,
        45,
        48,
        51,
        54,
        57,
        60,
        63,
        66,
        70,
        74,
        77,
        81]
],
e.QrCode = n;
var l = function() {

    return (0, s.default)((function e(t, n, r) {

        if ((0, i.default)(this, e), this.mode = t, this.numChars = n, this.bitData = r, n < 0) throw "Invalid argument";
        this.bitData = r.slice()
    }), [{

        key: "getData",
        value: function() {

            return this.bitData.slice()
        }
}], [{

key: "makeBytes",
value: function(e) {

    var t, n = [],
    a = d(e);
    try {

        for (a.s(); !(t = a.n()).done;) {

            r(t.value, 8, n)
        }
} catch (e) {

a.e(e)
} finally {

a.f()
}
return new l(l.Mode.BYTE, e.length, n)
}
}, {

key: "makeNumeric",
value: function(e) {

    if (!l.isNumeric(e)) throw "String contains non-numeric characters";
    for (var t = [], n = 0; n < e.length;) {

        var a = Math.min(e.length - n, 3);
        r(parseInt(e.substr(n, a), 10), 3 * a + 1, t), n  +=  a
    }
return new l(l.Mode.NUMERIC, e.length, t)
}
}, {

key: "makeAlphanumeric",
value: function(e) {

    if (!l.isAlphanumeric(e)) throw "String contains unencodable characters in alphanumeric mode";
    var t, n = [];
    for (t = 0; t + 2  <=  e.length; t  +=  2) {

        var a = 45 * l.ALPHANUMERIC_CHARSET.indexOf(e.charAt(t));
        r(a  +=  l.ALPHANUMERIC_CHARSET.indexOf(e.charAt(t + 1)), 11, n)
    }
return t < e.length  &&  r(l.ALPHANUMERIC_CHARSET.indexOf(e.charAt(t)), 6, n), new l(l.Mode.ALPHANUMERIC, e.length, n)
}
}, {

key: "makeSegments",
value: function(e) {

    return ""  ==  e ? [] : l.isNumeric(e) ? [l.makeNumeric(e)] : l.isAlphanumeric(e) ? [l.makeAlphanumeric(e)] : [l.makeBytes(l.toUtf8ByteArray(e))]
}
}, {

key: "makeEci",
value: function(e) {

    var t = [];
    if (e < 0) throw "ECI assignment value out of range";
    if (e < 128) r(e, 8, t);
    else if (e < 16384) r(2, 2, t), r(e, 14, t);
    else {

        if (!(e < 1e6)) throw "ECI assignment value out of range";
        r(6, 3, t), r(e, 21, t)
    }
return new l(l.Mode.ECI, 0, t)
}
}, {

key: "isNumeric",
value: function(e) {

    return l.NUMERIC_REGEX.test(e)
}
}, {

key: "isAlphanumeric",
value: function(e) {

    return l.ALPHANUMERIC_REGEX.test(e)
}
}, {

key: "getTotalBits",
value: function(e, t) {

    var n, r = 0,
    a = d(e);
    try {

        for (a.s(); !(n = a.n()).done;) {

            var i = n.value,
            s = i.mode.numCharCountBits(t);
            if (i.numChars  >=  1 << s) return 1 / 0;
            r  +=  4 + s + i.bitData.length
        }
} catch (e) {

a.e(e)
} finally {

a.f()
}
return r
}
}, {

key: "toUtf8ByteArray",
value: function(e) {

    e = encodeURI(e);
    for (var t = [], n = 0; n < e.length; n++) "%"  !=  e.charAt(n) ? t.push(e.charCodeAt(n)) : (t.push(parseInt(e.substr(n + 1, 2), 16)), n  +=  2);
    return t
}
}])
}(),
u = l;
u.NUMERIC_REGEX = /^[0-9]*$/,
u.ALPHANUMERIC_REGEX = /^[A-Z0-9 $%*+.\/:-]*$/,
u.ALPHANUMERIC_CHARSET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
e.QrSegment = u
}(u  ||  (u = {
})),
_ = u  ||  (u = {
}),
c = _.QrCode  ||  (_.QrCode = {
}),
(h = m = (0, s.default)((function e(t, n) {

    (0, i.default)(this, e), this.ordinal = t, this.formatBits = n
}))).LOW = new m(0, 1),
h.MEDIUM = new m(1, 0),
h.QUARTILE = new m(2, 3),
h.HIGH = new m(3, 2),
c.Ecc = h,
function(e) {

    var t,
    n,
    r;
    t = e.QrSegment  ||  (e.QrSegment = {
    }),
(r = n = function() {

    return (0, s.default)((function e(t, n) {

        (0, i.default)(this, e), this.modeBits = t, this.numBitsCharCount = n
    }), [{

        key: "numCharCountBits",
        value: function(e) {

            return this.numBitsCharCount[Math.floor((e + 7) / 17)]
        }
}])
}()).NUMERIC = new n(1, [10, 12, 14]),
r.ALPHANUMERIC = new n(2, [9, 11, 13]),
r.BYTE = new n(4, [8, 16, 16]),
r.KANJI = new n(8, [8, 10, 12]),
r.ECI = new n(7, [0, 0, 0]),
t.Mode = r
}(u  ||  (u = {
}));
var v = u,
b = {

    L: v.QrCode.Ecc.LOW,
    M: v.QrCode.Ecc.MEDIUM,
    Q: v.QrCode.Ecc.QUARTILE,
    H: v.QrCode.Ecc.HIGH
},
w = {

    size: 128,
    level: "L",
    bgColor: "#FFFFFF",
    fgColor: "#000000",
    includeMargin: !1
},
k = 4,
D = .1;
/**
* @license qrcode.react
* Copyright (c) Paul O'Shannessy
* SPDX-License-Identifier: ISC
*/
function T(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : 0,
    n = [];
    return e.forEach((function(e, r) {

        var a = null;
        e.forEach((function(i, s) {

            if (!i  &&  null  ! ==   a) return n.push("M".concat(a + t, " ").concat(r + t, "h").concat(s - a, "v1H").concat(a + t, "z")), void(a = null);
            if (s  ! ==   e.length - 1) i  &&  null   == =  a  &&  (a = s);
            else {

                if (!i) return;
                null   == =  a ? n.push("M".concat(s + t, ", ").concat(r + t, " h1v1H").concat(s + t, "z")) : n.push("M".concat(a + t, ", ").concat(r + t, " h").concat(s + 1 - a, "v1H").concat(a + t, "z"))
            }
    }))
})), n.join("")
}

function S(e, t) {

    return e.slice().map((function(e, n) {

        return n < t.y  ||  n  >=  t.y + t.h ? e : e.map((function(e, n) {

            return (n < t.x  ||  n  >=  t.x + t.w)  &&  e
        }))
}))
}

function x(e, t) {

    var n = e.imageSettings,
    r = e.size,
    a = e.includeMargin;
    if (null  ==  n) return null;
    var i = a ? k : 0,
    s = t.length + 2 * i,
    o = Math.floor(r * D),
    d = s / r,
    l = (n.width  ||  o) * d,
    u = (n.height  ||  o) * d,
    _ = null  ==  n.x ? t.length / 2 - l / 2 : n.x * d,
    c = null  ==  n.y ? t.length / 2 - u / 2 : n.y * d,
    m = null;
    if (n.excavate) {

        var h = Math.floor(_),
        f = Math.floor(c);
        m = {

            x: h,
            y: f,
            w: Math.ceil(l + _ - h),
            h: Math.ceil(u + c - f)
        }
}
return {

    x: _,
    y: c,
    h: u,
    w: l,
    excavation: m
}
}
var H = function() {

    try {

        (new Path2D).addPath(new Path2D)
    } catch (e) {

    return !1
}
return !0
}();

function j(e) {

    var t = (0, o.useRef)(null),
    n = (0, o.useRef)(null);

    function r() {

        var r = e.value,
        a = e.size,
        i = e.level,
        s = e.bgColor,
        o = e.fgColor,
        d = e.includeMargin;
        if (null  !=  t.current) {

            var l = t.current,
            u = l.getContext("2d");
            if (!u) return;
            var _ = v.QrCode.encodeText(r, b[i]).getModules(),
            c = d ? k : 0,
            m = _.length + 2 * c,
            h = x(e, _),
            f = n.current,
            p = null  !=  h  &&  null  ! ==   f  &&  f.complete  &&  0  ! ==   f.naturalHeight  &&  0  ! ==   f.naturalWidth;
            p  &&  null  !=  h.excavation  &&  (_ = S(_, h.excavation));
            var y = window.devicePixelRatio  ||  1;
            l.height = l.width = a * y;
            var M = a / m * y;
            u.scale(M, M), u.fillStyle = s, u.fillRect(0, 0, m, m), u.fillStyle = o, H ? u.fill(new Path2D(T(_, c))) : _.forEach((function(e, t) {

                e.forEach((function(e, n) {

                    e  &&  u.fillRect(n + c, t + c, 1, 1)
                }))
        })), p  &&  u.drawImage(f, h.x + c, h.y + c, h.w, h.h)
}
}(0, o.useEffect)((function() {

r()
}));
var a = e,
i = (a.value, a.size),
s = (a.level, a.bgColor, a.fgColor, a.style),
d = (a.includeMargin, a.imageSettings),
l = Y(a, ["value", "size", "level", "bgColor", "fgColor", "style", "includeMargin", "imageSettings"]),
u = g({

    height: i,
    width: i
}, s),
_ = null,
c = null  ==  d ? void 0 : d.src;
return null  !=  c  &&  (_ = o.default.createElement("img", {

    src: c,
    key: c,
    style: {

        display: "none"
    },
onLoad: function() {

    r()
},
ref: n
})), o.default.createElement(o.default.Fragment, null, o.default.createElement("canvas", g({

style: u,
height: i,
width: i,
ref: t
}, l)), _)
}

function E(e) {

    var t = e,
    n = t.value,
    r = t.size,
    a = t.level,
    i = t.bgColor,
    s = t.fgColor,
    d = t.includeMargin,
    l = t.imageSettings,
    u = Y(t, ["value", "size", "level", "bgColor", "fgColor", "includeMargin", "imageSettings"]),
    _ = v.QrCode.encodeText(n, b[a]).getModules(),
    c = d ? k : 0,
    m = _.length + 2 * c,
    h = x(e, _),
    f = null;
    null  !=  l  &&  null  !=  h  &&  (null  !=  h.excavation  &&  (_ = S(_, h.excavation)), f = o.default.createElement("image", {

        xlinkHref: l.src,
        height: h.h,
        width: h.w,
        x: h.x + c,
        y: h.y + c,
        preserveAspectRatio: "none"
    }));
var p = T(_, c);
return o.default.createElement("svg", g({

    shapeRendering: "crispEdges",
    height: r,
    width: r,
    viewBox: "0 0 ".concat(m, " ").concat(m)
}, u), o.default.createElement("path", {

fill: i,
d: "M0, 0 h".concat(m, "v").concat(m, "H0z")
}), o.default.createElement("path", {

fill: s,
d: p
}), f)
}
j.defaultProps = w, E.defaultProps = w, (t.default = function(e) {

    var t = e,
    n = t.renderAs,
    r = Y(t, ["renderAs"]),
    a = "svg"   == =  n ? E : j;
    return o.default.createElement(a, g({
    }, r))
}).defaultProps = g({

renderAs: "canvas"
}, w)
}

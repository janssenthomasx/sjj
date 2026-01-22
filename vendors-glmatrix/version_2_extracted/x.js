/**
 * Module: X
 * Original ID: X6dZ
 * Exports: X, Y, Value, Next, OutIdx, Pts, NextInAEL, PrevInAEL, Prev, IsHole, NextInSEL, PrevInSEL, Side, FirstLeft, BottomPt, WindCnt, WindDelta, WindCnt2, PolyTyp, Left, Right, Dir, Idx
 */

function(A, t, e) {

    var g,
    I;
    ! function() {

        "use strict";
        var i,
        o = {

            version: "6.4.2.2",
            use_lines: !0,
            use_xyz: !1
        },
    r = !1;
    if (A.exports ? (A.exports = o, r = !0) : (void 0   == =  (I = "function"  ==  typeof(g = o) ? g.call(t, e, t, A) : g)  ||  (A.exports = I), "undefined"  !=  typeof document ? window.ClipperLib = o : self.ClipperLib = o), r) C = "chrome",
    i = "Netscape";
    else {

        var C = navigator.userAgent.toString().toLowerCase();
        i = navigator.appName
    }
var n,
s = {
};
- 1  !=  C.indexOf("chrome")  &&  -1  ==  C.indexOf("chromium") ? s.chrome = 1 : s.chrome = 0,
-1  !=  C.indexOf("chromium") ? s.chromium = 1 : s.chromium = 0,
-1  !=  C.indexOf("safari")  &&  -1  ==  C.indexOf("chrome")  &&  -1  ==  C.indexOf("chromium") ? s.safari = 1 : s.safari = 0,
-1  !=  C.indexOf("firefox") ? s.firefox = 1 : s.firefox = 0,
-1  !=  C.indexOf("firefox/17") ? s.firefox17 = 1 : s.firefox17 = 0,
-1  !=  C.indexOf("firefox/15") ? s.firefox15 = 1 : s.firefox15 = 0,
-1  !=  C.indexOf("firefox/3") ? s.firefox3 = 1 : s.firefox3 = 0,
-1  !=  C.indexOf("opera") ? s.opera = 1 : s.opera = 0,
-1  !=  C.indexOf("msie 10") ? s.msie10 = 1 : s.msie10 = 0,
-1  !=  C.indexOf("msie 9") ? s.msie9 = 1 : s.msie9 = 0,
-1  !=  C.indexOf("msie 8") ? s.msie8 = 1 : s.msie8 = 0,
-1  !=  C.indexOf("msie 7") ? s.msie7 = 1 : s.msie7 = 0,
-1  !=  C.indexOf("msie ") ? s.msie = 1 : s.msie = 0,
o.biginteger_used = null;

function a(A, t, e) {

    o.biginteger_used = 1,
    null  !=  A  &&  ("number"  ==  typeof A  &&  void 0   == =  t ? this.fromInt(A) : "number"  ==  typeof A ? this.fromNumber(A, t, e) : null  ==  t  &&  "string"  !=  typeof A ? this.fromString(A, 256) : this.fromString(A, t))
}

function B() {

    return new a(null, void 0, void 0)
}
"Microsoft Internet Explorer"  ==  i ? (a.prototype.am = function(A, t, e, g, I, i) {

    for (var o = 32767 & t, r = t >> 15; --i  >=  0;) {

        var C = 32767 & this[A],
        n = this[A++] >> 15,
        s = r * C + n * o;
        I = ((C = o * C + ((32767 & s) << 15) + e[g] + (1073741823 & I)) >>> 30) + (s >>> 15) + r * n + (I >>> 30), e[g++] = 1073741823 & C
    }
return I
}, n = 30) : "Netscape"  !=  i ? (a.prototype.am = function(A, t, e, g, I, i) {

for (; --i  >=  0;) {

    var o = t * this[A++] + e[g] + I;
    I = Math.floor(o / 67108864), e[g++] = 67108863 & o
}
return I
}, n = 26) : (a.prototype.am = function(A, t, e, g, I, i) {

for (var o = 16383 & t, r = t >> 14; --i  >=  0;) {

    var C = 16383 & this[A],
    n = this[A++] >> 14,
    s = r * C + n * o;
    I = ((C = o * C + ((16383 & s) << 14) + e[g] + I) >> 28) + (s >> 14) + r * n, e[g++] = 268435455 & C
}
return I
}, n = 28),
a.prototype.DB = n,
a.prototype.DM = (1 << n) - 1,
a.prototype.DV = 1 << n;
a.prototype.FV = Math.pow(2, 52),
a.prototype.F1 = 52 - n,
a.prototype.F2 = 2 * n - 52;
var E,
Q,
c = "0123456789abcdefghijklmnopqrstuvwxyz",
h = new Array;
for (E = "0".charCodeAt(0), Q = 0; Q  <=  9; ++Q) h[E++] = Q;
for (E = "a".charCodeAt(0), Q = 10; Q < 36; ++Q) h[E++] = Q;
for (E = "A".charCodeAt(0), Q = 10; Q < 36; ++Q) h[E++] = Q;

function l(A) {

    return c.charAt(A)
}

function u(A, t) {

    var e = h[A.charCodeAt(t)];
    return null  ==  e ? -1 : e
}

function D(A) {

    var t = B();
    return t.fromInt(A),
    t
}

function d(A) {

    var t,
    e = 1;
    return 0  !=  (t = A >>> 16)  &&  (A = t, e  +=  16),
    0  !=  (t = A >> 8)  &&  (A = t, e  +=  8),
    0  !=  (t = A >> 4)  &&  (A = t, e  +=  4),
    0  !=  (t = A >> 2)  &&  (A = t, e  +=  2),
    0  !=  (t = A >> 1)  &&  (A = t, e  +=  1),
    e
}

function f(A) {

    this.m = A
}

function p(A) {

    this.m = A,
    this.mp = A.invDigit(),
    this.mpl = 32767 & this.mp,
    this.mph = this.mp >> 15,
    this.um = (1 << A.DB - 15) - 1,
    this.mt2 = 2 * A.t
}

function w(A, t) {

    return A & t
}

function M(A, t) {

    return A | t
}

function y(A, t) {

    return A ^ t
}

function m(A, t) {

    return A & ~t
}

function N(A) {

    if (0  ==  A) return -1;
    var t = 0;
    return 0  ==  (65535 & A)  &&  (A > >=  16, t  +=  16),
    0  ==  (255 & A)  &&  (A > >=  8, t  +=  8),
    0  ==  (15 & A)  &&  (A > >=  4, t  +=  4),
    0  ==  (3 & A)  &&  (A > >=  2, t  +=  2),
    0  ==  (1 & A)  &&  ++t,
    t
}

function S(A) {

    for (var t = 0; 0  !=  A;) A &= A - 1,
    ++t;
    return t
}

function R() {
}

function G(A) {

    return A
}

function _(A) {

    this.r2 = B(),
    this.q3 = B(),
    a.ONE.dlShiftTo(2 * A.t, this.r2),
    this.mu = this.r2.divide(A),
    this.m = A
}
f.prototype.convert = function(A) {

    return A.s < 0  ||  A.compareTo(this.m)  >=  0 ? A.mod(this.m) : A
},
f.prototype.revert = function(A) {

    return A
},
f.prototype.reduce = function(A) {

    A.divRemTo(this.m, null, A)
},
f.prototype.mulTo = function(A, t, e) {

    A.multiplyTo(t, e),
    this.reduce(e)
},
f.prototype.sqrTo = function(A, t) {

    A.squareTo(t),
    this.reduce(t)
},
p.prototype.convert = function(A) {

    var t = B();
    return A.abs().dlShiftTo(this.m.t, t),
    t.divRemTo(this.m, null, t),
    A.s < 0  &&  t.compareTo(a.ZERO) > 0  &&  this.m.subTo(t, t),
    t
},
p.prototype.revert = function(A) {

    var t = B();
    return A.copyTo(t),
    this.reduce(t),
    t
},
p.prototype.reduce = function(A) {

    for (; A.t  <=  this.mt2;) A[A.t++] = 0;
    for (var t = 0; t < this.m.t; ++t) {

        var e = 32767 & A[t],
        g = e * this.mpl + ((e * this.mph + (A[t] >> 15) * this.mpl & this.um) << 15) & A.DM;
        for (A[e = t + this.m.t]  +=  this.m.am(0, g, A, t, 0, this.m.t); A[e]  >=  A.DV;) A[e]  -=  A.DV,
        A[++e]++
    }
A.clamp(),
A.drShiftTo(this.m.t, A),
A.compareTo(this.m)  >=  0  &&  A.subTo(this.m, A)
},
p.prototype.mulTo = function(A, t, e) {

    A.multiplyTo(t, e),
    this.reduce(e)
},
p.prototype.sqrTo = function(A, t) {

    A.squareTo(t),
    this.reduce(t)
},
a.prototype.copyTo = function(A) {

    for (var t = this.t - 1; t  >=  0; --t) A[t] = this[t];
    A.t = this.t,
    A.s = this.s
},
a.prototype.fromInt = function(A) {

    this.t = 1,
    this.s = A < 0 ? -1 : 0,
    A > 0 ? this[0] = A : A < -1 ? this[0] = A + this.DV : this.t = 0
},
a.prototype.fromString = function(A, t) {

    var e;
    if (16  ==  t) e = 4;
    else if (8  ==  t) e = 3;
    else if (256  ==  t) e = 8;
    else if (2  ==  t) e = 1;
    else if (32  ==  t) e = 5;
    else {

        if (4  !=  t) return void this.fromRadix(A, t);
        e = 2
    }
this.t = 0,
this.s = 0;
for (var g = A.length, I = !1, i = 0; --g  >=  0;) {

    var o = 8  ==  e ? 255 & A[g] : u(A, g);
    o < 0 ? "-"  ==  A.charAt(g)  &&  (I = !0) : (I = !1, 0  ==  i ? this[this.t++] = o : i + e > this.DB ? (this[this.t - 1] |= (o & (1 << this.DB - i) - 1) << i, this[this.t++] = o >> this.DB - i) : this[this.t - 1] |= o << i, (i  +=  e)  >=  this.DB  &&  (i  -=  this.DB))
}
8  ==  e  &&  0  !=  (128 & A[0])  &&  (this.s = -1, i > 0  &&  (this[this.t - 1] |= (1 << this.DB - i) - 1 << i)),
this.clamp(),
I  &&  a.ZERO.subTo(this, this)
},
a.prototype.clamp = function() {

    for (var A = this.s & this.DM; this.t > 0  &&  this[this.t - 1]  ==  A;) --this.t
},
a.prototype.dlShiftTo = function(A, t) {

    var e;
    for (e = this.t - 1; e  >=  0; --e) t[e + A] = this[e];
    for (e = A - 1; e  >=  0; --e) t[e] = 0;
    t.t = this.t + A,
    t.s = this.s
},
a.prototype.drShiftTo = function(A, t) {

    for (var e = A; e < this.t; ++e) t[e - A] = this[e];
    t.t = Math.max(this.t - A, 0),
    t.s = this.s
},
a.prototype.lShiftTo = function(A, t) {

    var e,
    g = A % this.DB,
    I = this.DB - g,
    i = (1 << I) - 1,
    o = Math.floor(A / this.DB),
    r = this.s << g & this.DM;
    for (e = this.t - 1; e  >=  0; --e) t[e + o + 1] = this[e] >> I | r,
    r = (this[e] & i) << g;
    for (e = o - 1; e  >=  0; --e) t[e] = 0;
    t[o] = r,
    t.t = this.t + o + 1,
    t.s = this.s,
    t.clamp()
},
a.prototype.rShiftTo = function(A, t) {

    t.s = this.s;
    var e = Math.floor(A / this.DB);
    if (e  >=  this.t) t.t = 0;
    else {

        var g = A % this.DB,
        I = this.DB - g,
        i = (1 << g) - 1;
        t[0] = this[e] >> g;
        for (var o = e + 1; o < this.t; ++o) t[o - e - 1] |= (this[o] & i) << I,
        t[o - e] = this[o] >> g;
        g > 0  &&  (t[this.t - e - 1] |= (this.s & i) << I),
        t.t = this.t - e,
        t.clamp()
    }
},
a.prototype.subTo = function(A, t) {

    for (var e = 0, g = 0, I = Math.min(A.t, this.t); e < I;) g  +=  this[e] - A[e],
    t[e++] = g & this.DM,
    g > >=  this.DB;
    if (A.t < this.t) {

        for (g  -=  A.s; e < this.t;) g  +=  this[e],
        t[e++] = g & this.DM,
        g > >=  this.DB;
        g  +=  this.s
    } else {

    for (g  +=  this.s; e < A.t;) g  -=  A[e],
    t[e++] = g & this.DM,
    g > >=  this.DB;
    g  -=  A.s
}
t.s = g < 0 ? -1 : 0,
g < -1 ? t[e++] = this.DV + g : g > 0  &&  (t[e++] = g),
t.t = e,
t.clamp()
},
a.prototype.multiplyTo = function(A, t) {

    var e = this.abs(),
    g = A.abs(),
    I = e.t;
    for (t.t = I + g.t; --I  >=  0;) t[I] = 0;
    for (I = 0; I < g.t; ++I) t[I + e.t] = e.am(0, g[I], t, I, 0, e.t);
    t.s = 0,
    t.clamp(),
    this.s  !=  A.s  &&  a.ZERO.subTo(t, t)
},
a.prototype.squareTo = function(A) {

    for (var t = this.abs(), e = A.t = 2 * t.t; --e  >=  0;) A[e] = 0;
    for (e = 0; e < t.t - 1; ++e) {

        var g = t.am(e, t[e], A, 2 * e, 0, 1);
        (A[e + t.t]  +=  t.am(e + 1, 2 * t[e], A, 2 * e + 1, g, t.t - e - 1))  >=  t.DV  &&  (A[e + t.t]  -=  t.DV, A[e + t.t + 1] = 1)
    }
A.t > 0  &&  (A[A.t - 1]  +=  t.am(e, t[e], A, 2 * e, 0, 1)),
A.s = 0,
A.clamp()
},
a.prototype.divRemTo = function(A, t, e) {

    var g = A.abs();
    if (!(g.t  <=  0)) {

        var I = this.abs();
        if (I.t < g.t) return null  !=  t  &&  t.fromInt(0),
        void(null  !=  e  &&  this.copyTo(e));
        null  ==  e  &&  (e = B());
        var i = B(),
        o = this.s,
        r = A.s,
        C = this.DB - d(g[g.t - 1]);
        C > 0 ? (g.lShiftTo(C, i), I.lShiftTo(C, e)) : (g.copyTo(i), I.copyTo(e));
        var n = i.t,
        s = i[n - 1];
        if (0  !=  s) {

            var E = s * (1 << this.F1) + (n > 1 ? i[n - 2] >> this.F2 : 0),
            Q = this.FV / E,
            c = (1 << this.F1) / E,
            h = 1 << this.F2,
            l = e.t,
            u = l - n,
            D = null  ==  t ? B() : t;
            for (i.dlShiftTo(u, D), e.compareTo(D)  >=  0  &&  (e[e.t++] = 1, e.subTo(D, e)), a.ONE.dlShiftTo(n, D), D.subTo(i, i); i.t < n;) i[i.t++] = 0;
            for (; --u  >=  0;) {

                var f = e[--l]  ==  s ? this.DM : Math.floor(e[l] * Q + (e[l - 1] + h) * c);
                if ((e[l]  +=  i.am(0, f, e, u, 0, n)) < f)
                for (i.dlShiftTo(u, D), e.subTo(D, e); e[l] < --f;) e.subTo(D, e)
            }
        null  !=  t  &&  (e.drShiftTo(n, t), o  !=  r  &&  a.ZERO.subTo(t, t)),
        e.t = n,
        e.clamp(),
        C > 0  &&  e.rShiftTo(C, e),
        o < 0  &&  a.ZERO.subTo(e, e)
    }
}
},
a.prototype.invDigit = function() {

    if (this.t < 1) return 0;
    var A = this[0];
    if (0  ==  (1 & A)) return 0;
    var t = 3 & A;
    return (t = (t = (t = (t = t * (2 - (15 & A) * t) & 15) * (2 - (255 & A) * t) & 255) * (2 - ((65535 & A) * t & 65535)) & 65535) * (2 - A * t % this.DV) % this.DV) > 0 ? this.DV - t : -t
},
a.prototype.isEven = function() {

    return 0  ==  (this.t > 0 ? 1 & this[0] : this.s)
},
a.prototype.exp = function(A, t) {

    if (A > 4294967295  ||  A < 1) return a.ONE;
    var e = B(),
    g = B(),
    I = t.convert(this),
    i = d(A) - 1;
    for (I.copyTo(e); --i  >=  0;)
    if (t.sqrTo(e, g), (A & 1 << i) > 0) t.mulTo(g, I, e);
    else {

        var o = e;
        e = g,
        g = o
    }
return t.revert(e)
},
a.prototype.toString = function(A) {

    if (this.s < 0) return "-" + this.negate().toString(A);
    var t;
    if (16  ==  A) t = 4;
    else if (8  ==  A) t = 3;
    else if (2  ==  A) t = 1;
    else if (32  ==  A) t = 5;
    else {

        if (4  !=  A) return this.toRadix(A);
        t = 2
    }
var e,
g = (1 << t) - 1,
I = !1,
i = "",
o = this.t,
r = this.DB - o * this.DB % t;
if (o-- > 0)
for (r < this.DB  &&  (e = this[o] >> r) > 0  &&  (I = !0, i = l(e)); o  >=  0;) r < t ? (e = (this[o] & (1 << r) - 1) << t - r, e |= this[--o] >> (r  +=  this.DB - t)) : (e = this[o] >> (r  -=  t) & g, r  <=  0  &&  (r  +=  this.DB, --o)),
e > 0  &&  (I = !0),
I  &&  (i  +=  l(e));
return I ? i : "0"
},
a.prototype.negate = function() {

    var A = B();
    return a.ZERO.subTo(this, A),
    A
},
a.prototype.abs = function() {

    return this.s < 0 ? this.negate() : this
},
a.prototype.compareTo = function(A) {

    var t = this.s - A.s;
    if (0  !=  t) return t;
    var e = this.t;
    if (0  !=  (t = e - A.t)) return this.s < 0 ? -t : t;
    for (; --e  >=  0;)
    if (0  !=  (t = this[e] - A[e])) return t;
    return 0
},
a.prototype.bitLength = function() {

    return this.t  <=  0 ? 0 : this.DB * (this.t - 1) + d(this[this.t - 1] ^ this.s & this.DM)
},
a.prototype.mod = function(A) {

    var t = B();
    return this.abs().divRemTo(A, null, t),
    this.s < 0  &&  t.compareTo(a.ZERO) > 0  &&  A.subTo(t, t),
    t
},
a.prototype.modPowInt = function(A, t) {

    var e;
    return e = A < 256  ||  t.isEven() ? new f(t) : new p(t),
    this.exp(A, e)
},
a.ZERO = D(0),
a.ONE = D(1),
R.prototype.convert = G,
R.prototype.revert = G,
R.prototype.mulTo = function(A, t, e) {

    A.multiplyTo(t, e)
},
R.prototype.sqrTo = function(A, t) {

    A.squareTo(t)
},
_.prototype.convert = function(A) {

    if (A.s < 0  ||  A.t > 2 * this.m.t) return A.mod(this.m);
    if (A.compareTo(this.m) < 0) return A;
    var t = B();
    return A.copyTo(t),
    this.reduce(t),
    t
},
_.prototype.revert = function(A) {

    return A
},
_.prototype.reduce = function(A) {

    for (A.drShiftTo(this.m.t - 1, this.r2), A.t > this.m.t + 1  &&  (A.t = this.m.t + 1, A.clamp()), this.mu.multiplyUpperTo(this.r2, this.m.t + 1, this.q3), this.m.multiplyLowerTo(this.q3, this.m.t + 1, this.r2); A.compareTo(this.r2) < 0;) A.dAddOffset(1, this.m.t + 1);
    for (A.subTo(this.r2, A); A.compareTo(this.m)  >=  0;) A.subTo(this.m, A)
},
_.prototype.mulTo = function(A, t, e) {

    A.multiplyTo(t, e),
    this.reduce(e)
},
_.prototype.sqrTo = function(A, t) {

    A.squareTo(t),
    this.reduce(t)
};
var Y = [2,
    3,
    5,
    7,
    11,
    13,
    17,
    19,
    23,
    29,
    31,
    37,
    41,
    43,
    47,
    53,
    59,
    61,
    67,
    71,
    73,
    79,
    83,
    89,
    97,
    101,
    103,
    107,
    109,
    113,
    127,
    131,
    137,
    139,
    149,
    151,
    157,
    163,
    167,
    173,
    179,
    181,
    191,
    193,
    197,
    199,
    211,
    223,
    227,
    229,
    233,
    239,
    241,
    251,
    257,
    263,
    269,
    271,
    277,
    281,
    283,
    293,
    307,
    311,
    313,
    317,
    331,
    337,
    347,
    349,
    353,
    359,
    367,
    373,
    379,
    383,
    389,
    397,
    401,
    409,
    419,
    421,
    431,
    433,
    439,
    443,
    449,
    457,
    461,
    463,
    467,
    479,
    487,
    491,
    499,
    503,
    509,
    521,
    523,
    541,
    547,
    557,
    563,
    569,
    571,
    577,
    587,
    593,
    599,
    601,
    607,
    613,
    617,
    619,
    631,
    641,
    643,
    647,
    653,
    659,
    661,
    673,
    677,
    683,
    691,
    701,
    709,
    719,
    727,
    733,
    739,
    743,
    751,
    757,
    761,
    769,
    773,
    787,
    797,
    809,
    811,
    821,
    823,
    827,
    829,
    839,
    853,
    857,
    859,
    863,
    877,
    881,
    883,
    887,
    907,
    911,
    919,
    929,
    937,
    941,
    947,
    953,
    967,
    971,
    977,
    983,
    991,
    997],
K = (1 << 26) / Y[Y.length - 1];
a.prototype.chunkSize = function(A) {

    return Math.floor(Math.LN2 * this.DB / Math.log(A))
},
a.prototype.toRadix = function(A) {

    if (null  ==  A  &&  (A = 10), 0  ==  this.signum()  ||  A < 2  ||  A > 36) return "0";
    var t = this.chunkSize(A),
    e = Math.pow(A, t),
    g = D(e),
    I = B(),
    i = B(),
    o = "";
    for (this.divRemTo(g, I, i); I.signum() > 0;) o = (e + i.intValue()).toString(A).substr(1) + o,
    I.divRemTo(g, I, i);
    return i.intValue().toString(A) + o
},
a.prototype.fromRadix = function(A, t) {

    this.fromInt(0),
    null  ==  t  &&  (t = 10);
    for (var e = this.chunkSize(t), g = Math.pow(t, e), I = !1, i = 0, o = 0, r = 0; r < A.length; ++r) {

        var C = u(A, r);
        C < 0 ? "-"  ==  A.charAt(r)  &&  0  ==  this.signum()  &&  (I = !0) : (o = t * o + C, ++i  >=  e  &&  (this.dMultiply(g), this.dAddOffset(o, 0), i = 0, o = 0))
    }
i > 0  &&  (this.dMultiply(Math.pow(t, i)), this.dAddOffset(o, 0)),
I  &&  a.ZERO.subTo(this, this)
},
a.prototype.fromNumber = function(A, t, e) {

    if ("number"  ==  typeof t)
    if (A < 2) this.fromInt(1);
    else
    for (this.fromNumber(A, e), this.testBit(A - 1)  ||  this.bitwiseTo(a.ONE.shiftLeft(A - 1), M, this), this.isEven()  &&  this.dAddOffset(1, 0); !this.isProbablePrime(t);) this.dAddOffset(2, 0),
    this.bitLength() > A  &&  this.subTo(a.ONE.shiftLeft(A - 1), this);
    else {

        var g = new Array,
        I = 7 & A;
        g.length = 1 + (A >> 3),
        t.nextBytes(g),
        I > 0 ? g[0] &= (1 << I) - 1 : g[0] = 0,
        this.fromString(g, 256)
    }
},
a.prototype.bitwiseTo = function(A, t, e) {

    var g,
    I,
    i = Math.min(A.t, this.t);
    for (g = 0; g < i; ++g) e[g] = t(this[g], A[g]);
    if (A.t < this.t) {

        for (I = A.s & this.DM, g = i; g < this.t; ++g) e[g] = t(this[g], I);
        e.t = this.t
    } else {

    for (I = this.s & this.DM, g = i; g < A.t; ++g) e[g] = t(I, A[g]);
    e.t = A.t
}
e.s = t(this.s, A.s),
e.clamp()
},
a.prototype.changeBit = function(A, t) {

    var e = a.ONE.shiftLeft(A);
    return this.bitwiseTo(e, t, e),
    e
},
a.prototype.addTo = function(A, t) {

    for (var e = 0, g = 0, I = Math.min(A.t, this.t); e < I;) g  +=  this[e] + A[e],
    t[e++] = g & this.DM,
    g > >=  this.DB;
    if (A.t < this.t) {

        for (g  +=  A.s; e < this.t;) g  +=  this[e],
        t[e++] = g & this.DM,
        g > >=  this.DB;
        g  +=  this.s
    } else {

    for (g  +=  this.s; e < A.t;) g  +=  A[e],
    t[e++] = g & this.DM,
    g > >=  this.DB;
    g  +=  A.s
}
t.s = g < 0 ? -1 : 0,
g > 0 ? t[e++] = g : g < -1  &&  (t[e++] = this.DV + g),
t.t = e,
t.clamp()
},
a.prototype.dMultiply = function(A) {

    this[this.t] = this.am(0, A - 1, this, 0, 0, this.t),
    ++this.t,
    this.clamp()
},
a.prototype.dAddOffset = function(A, t) {

    if (0  !=  A) {

        for (; this.t  <=  t;) this[this.t++] = 0;
        for (this[t]  +=  A; this[t]  >=  this.DV;) this[t]  -=  this.DV,
        ++t  >=  this.t  &&  (this[this.t++] = 0),
        ++this[t]
    }
},
a.prototype.multiplyLowerTo = function(A, t, e) {

    var g,
    I = Math.min(this.t + A.t, t);
    for (e.s = 0, e.t = I; I > 0;) e[--I] = 0;
    for (g = e.t - this.t; I < g; ++I) e[I + this.t] = this.am(0, A[I], e, I, 0, this.t);
    for (g = Math.min(A.t, t); I < g; ++I) this.am(0, A[I], e, I, 0, t - I);
    e.clamp()
},
a.prototype.multiplyUpperTo = function(A, t, e) {

    --t;
    var g = e.t = this.t + A.t - t;
    for (e.s = 0; --g  >=  0;) e[g] = 0;
    for (g = Math.max(t - this.t, 0); g < A.t; ++g) e[this.t + g - t] = this.am(t - g, A[g], e, 0, 0, this.t + g - t);
    e.clamp(),
    e.drShiftTo(1, e)
},
a.prototype.modInt = function(A) {

    if (A  <=  0) return 0;
    var t = this.DV % A,
    e = this.s < 0 ? A - 1 : 0;
    if (this.t > 0)
    if (0  ==  t) e = this[0] % A;
    else
    for (var g = this.t - 1; g  >=  0; --g) e = (t * e + this[g]) % A;
    return e
},
a.prototype.millerRabin = function(A) {

    var t = this.subtract(a.ONE),
    e = t.getLowestSetBit();
    if (e  <=  0) return !1;
    var g = t.shiftRight(e);
    (A = A + 1 >> 1) > Y.length  &&  (A = Y.length);
    for (var I = B(), i = 0; i < A; ++i) {

        I.fromInt(Y[Math.floor(Math.random() * Y.length)]);
        var o = I.modPow(g, this);
        if (0  !=  o.compareTo(a.ONE)  &&  0  !=  o.compareTo(t)) {

            for (var r = 1; r++ < e  &&  0  !=  o.compareTo(t);)
            if (0  ==  (o = o.modPowInt(2, this)).compareTo(a.ONE)) return !1;
            if (0  !=  o.compareTo(t)) return !1
        }
}
return !0
},
a.prototype.clone = function() {

    var A = B();
    return this.copyTo(A),
    A
},
a.prototype.intValue = function() {

    if (this.s < 0) {

        if (1  ==  this.t) return this[0] - this.DV;
        if (0  ==  this.t) return -1
    } else {

    if (1  ==  this.t) return this[0];
    if (0  ==  this.t) return 0
}
return (this[1] & (1 << 32 - this.DB) - 1) << this.DB | this[0]
},
a.prototype.byteValue = function() {

    return 0  ==  this.t ? this.s : this[0] << 24 >> 24
},
a.prototype.shortValue = function() {

    return 0  ==  this.t ? this.s : this[0] << 16 >> 16
},
a.prototype.signum = function() {

    return this.s < 0 ? -1 : this.t  <=  0  ||  1  ==  this.t  &&  this[0]  <=  0 ? 0 : 1
},
a.prototype.toByteArray = function() {

    var A = this.t,
    t = new Array;
    t[0] = this.s;
    var e,
    g = this.DB - A * this.DB % 8,
    I = 0;
    if (A-- > 0)
    for (g < this.DB  &&  (e = this[A] >> g)  !=  (this.s & this.DM) >> g  &&  (t[I++] = e | this.s << this.DB - g); A  >=  0;) g < 8 ? (e = (this[A] & (1 << g) - 1) << 8 - g, e |= this[--A] >> (g  +=  this.DB - 8)) : (e = this[A] >> (g  -=  8) & 255, g  <=  0  &&  (g  +=  this.DB, --A)),
    0  !=  (128 & e)  &&  (e |= -256),
    0  ==  I  &&  (128 & this.s)  !=  (128 & e)  &&  ++I,
    (I > 0  ||  e  !=  this.s)  &&  (t[I++] = e);
    return t
},
a.prototype.equals = function(A) {

    return 0  ==  this.compareTo(A)
},
a.prototype.min = function(A) {

    return this.compareTo(A) < 0 ? this : A
},
a.prototype.max = function(A) {

    return this.compareTo(A) > 0 ? this : A
},
a.prototype.and = function(A) {

    var t = B();
    return this.bitwiseTo(A, w, t),
    t
},
a.prototype.or = function(A) {

    var t = B();
    return this.bitwiseTo(A, M, t),
    t
},
a.prototype.xor = function(A) {

    var t = B();
    return this.bitwiseTo(A, y, t),
    t
},
a.prototype.andNot = function(A) {

    var t = B();
    return this.bitwiseTo(A, m, t),
    t
},
a.prototype.not = function() {

    for (var A = B(), t = 0; t < this.t; ++t) A[t] = this.DM & ~this[t];
    return A.t = this.t,
    A.s = ~this.s,
    A
},
a.prototype.shiftLeft = function(A) {

    var t = B();
    return A < 0 ? this.rShiftTo(-A, t) : this.lShiftTo(A, t),
    t
},
a.prototype.shiftRight = function(A) {

    var t = B();
    return A < 0 ? this.lShiftTo(-A, t) : this.rShiftTo(A, t),
    t
},
a.prototype.getLowestSetBit = function() {

    for (var A = 0; A < this.t; ++A)
    if (0  !=  this[A]) return A * this.DB + N(this[A]);
    return this.s < 0 ? this.t * this.DB : -1
},
a.prototype.bitCount = function() {

    for (var A = 0, t = this.s & this.DM, e = 0; e < this.t; ++e) A  +=  S(this[e] ^ t);
    return A
},
a.prototype.testBit = function(A) {

    var t = Math.floor(A / this.DB);
    return t  >=  this.t ? 0  !=  this.s : 0  !=  (this[t] & 1 << A % this.DB)
},
a.prototype.setBit = function(A) {

    return this.changeBit(A, M)
},
a.prototype.clearBit = function(A) {

    return this.changeBit(A, m)
},
a.prototype.flipBit = function(A) {

    return this.changeBit(A, y)
},
a.prototype.add = function(A) {

    var t = B();
    return this.addTo(A, t),
    t
},
a.prototype.subtract = function(A) {

    var t = B();
    return this.subTo(A, t),
    t
},
a.prototype.multiply = function(A) {

    var t = B();
    return this.multiplyTo(A, t),
    t
},
a.prototype.divide = function(A) {

    var t = B();
    return this.divRemTo(A, t, null),
    t
},
a.prototype.remainder = function(A) {

    var t = B();
    return this.divRemTo(A, null, t),
    t
},
a.prototype.divideAndRemainder = function(A) {

    var t = B(),
    e = B();
    return this.divRemTo(A, t, e),
    new Array(t, e)
},
a.prototype.modPow = function(A, t) {

    var e,
    g,
    I = A.bitLength(),
    i = D(1);
    if (I  <=  0) return i;
    e = I < 18 ? 1 : I < 48 ? 3 : I < 144 ? 4 : I < 768 ? 5 : 6,
    g = I < 8 ? new f(t) : t.isEven() ? new _(t) : new p(t);
    var o = new Array,
    r = 3,
    C = e - 1,
    n = (1 << e) - 1;
    if (o[1] = g.convert(this), e > 1) {

        var s = B();
        for (g.sqrTo(o[1], s); r  <=  n;) o[r] = B(),
        g.mulTo(s, o[r - 2], o[r]),
        r  +=  2
    }
var a,
E,
Q = A.t - 1,
c = !0,
h = B();
for (I = d(A[Q]) - 1; Q  >=  0;) {

    for (I  >=  C ? a = A[Q] >> I - C & n : (a = (A[Q] & (1 << I + 1) - 1) << C - I, Q > 0  &&  (a |= A[Q - 1] >> this.DB + I - C)), r = e; 0  ==  (1 & a);) a > >=  1,
    --r;
    if ((I  -=  r) < 0  &&  (I  +=  this.DB, --Q), c) o[a].copyTo(i),
    c = !1;
    else {

        for (; r > 1;) g.sqrTo(i, h),
        g.sqrTo(h, i),
        r  -=  2;
        r > 0 ? g.sqrTo(i, h) : (E = i, i = h, h = E),
        g.mulTo(h, o[a], i)
    }
for (; Q  >=  0  &&  0  ==  (A[Q] & 1 << I);) g.sqrTo(i, h),
E = i,
i = h,
h = E,
--I < 0  &&  (I = this.DB - 1, --Q)
}
return g.revert(i)
},
a.prototype.modInverse = function(A) {

    var t = A.isEven();
    if (this.isEven()  &&  t  ||  0  ==  A.signum()) return a.ZERO;
    for (var e = A.clone(), g = this.clone(), I = D(1), i = D(0), o = D(0), r = D(1); 0  !=  e.signum();) {

        for (; e.isEven();) e.rShiftTo(1, e),
        t ? (I.isEven()  &&  i.isEven()  ||  (I.addTo(this, I), i.subTo(A, i)), I.rShiftTo(1, I)) : i.isEven()  ||  i.subTo(A, i),
        i.rShiftTo(1, i);
        for (; g.isEven();) g.rShiftTo(1, g),
        t ? (o.isEven()  &&  r.isEven()  ||  (o.addTo(this, o), r.subTo(A, r)), o.rShiftTo(1, o)) : r.isEven()  ||  r.subTo(A, r),
        r.rShiftTo(1, r);
        e.compareTo(g)  >=  0 ? (e.subTo(g, e), t  &&  I.subTo(o, I), i.subTo(r, i)) : (g.subTo(e, g), t  &&  o.subTo(I, o), r.subTo(i, r))
    }
return 0  !=  g.compareTo(a.ONE) ? a.ZERO : r.compareTo(A)  >=  0 ? r.subtract(A) : r.signum() < 0 ? (r.addTo(A, r), r.signum() < 0 ? r.add(A) : r) : r
},
a.prototype.pow = function(A) {

    return this.exp(A, new R)
},
a.prototype.gcd = function(A) {

    var t = this.s < 0 ? this.negate() : this.clone(),
    e = A.s < 0 ? A.negate() : A.clone();
    if (t.compareTo(e) < 0) {

        var g = t;
        t = e,
        e = g
    }
var I = t.getLowestSetBit(),
i = e.getLowestSetBit();
if (i < 0) return t;
for (I < i  &&  (i = I), i > 0  &&  (t.rShiftTo(i, t), e.rShiftTo(i, e)); t.signum() > 0;)(I = t.getLowestSetBit()) > 0  &&  t.rShiftTo(I, t),
(I = e.getLowestSetBit()) > 0  &&  e.rShiftTo(I, e),
t.compareTo(e)  >=  0 ? (t.subTo(e, t), t.rShiftTo(1, t)) : (e.subTo(t, e), e.rShiftTo(1, e));
return i > 0  &&  e.lShiftTo(i, e),
e
},
a.prototype.isProbablePrime = function(A) {

    var t,
    e = this.abs();
    if (1  ==  e.t  &&  e[0]  <=  Y[Y.length - 1]) {

        for (t = 0; t < Y.length; ++t)
        if (e[0]  ==  Y[t]) return !0;
        return !1
    }
if (e.isEven()) return !1;
for (t = 1; t < Y.length;) {

    for (var g = Y[t], I = t + 1; I < Y.length  &&  g < K;) g  *=  Y[I++];
    for (g = e.modInt(g); t < I;)
    if (g % Y[t++]  ==  0) return !1
}
return e.millerRabin(A)
},
a.prototype.square = function() {

    var A = B();
    return this.squareTo(A),
    A
};
var F = a;
F.prototype.IsNegative = function() {

    return -1  ==  this.compareTo(F.ZERO)
},
F.op_Equality = function(A, t) {

    return 0  ==  A.compareTo(t)
},
F.op_Inequality = function(A, t) {

    return 0  !=  A.compareTo(t)
},
F.op_GreaterThan = function(A, t) {

    return A.compareTo(t) > 0
},
F.op_LessThan = function(A, t) {

    return A.compareTo(t) < 0
},
F.op_Addition = function(A, t) {

    return new F(A, void 0, void 0).add(new F(t, void 0, void 0))
},
F.op_Subtraction = function(A, t) {

    return new F(A, void 0, void 0).subtract(new F(t, void 0, void 0))
},
F.Int128Mul = function(A, t) {

    return new F(A, void 0, void 0).multiply(new F(t, void 0, void 0))
},
F.op_Division = function(A, t) {

    return A.divide(t)
},
F.prototype.ToDouble = function() {

    return parseFloat(this.toString())
};
var k = function(A, t) {

    var e;
    if (void 0   == =  Object.getOwnPropertyNames) {

        for (e in t.prototype) void 0  ! ==   A.prototype[e]  &&  A.prototype[e]  ! ==   Object.prototype[e]  ||  (A.prototype[e] = t.prototype[e]);
        for (e in t) void 0   == =  A[e]  &&  (A[e] = t[e]);
        A.$baseCtor = t
    } else {

    for (var g = Object.getOwnPropertyNames(t.prototype), I = 0; I < g.length; I++) void 0   == =  Object.getOwnPropertyDescriptor(A.prototype, g[I])  &&  Object.defineProperty(A.prototype, g[I], Object.getOwnPropertyDescriptor(t.prototype, g[I]));
    for (e in t) void 0   == =  A[e]  &&  (A[e] = t[e]);
    A.$baseCtor = t
}
};
o.Path = function() {

    return []
},
o.Path.prototype.push = Array.prototype.push,
o.Paths = function() {

    return []
},
o.Paths.prototype.push = Array.prototype.push,
o.DoublePoint = function() {

    var A = arguments;
    this.X = 0,
    this.Y = 0,
    1   == =  A.length ? (this.X = A[0].X, this.Y = A[0].Y) : 2   == =  A.length  &&  (this.X = A[0], this.Y = A[1])
},
o.DoublePoint0 = function() {

    this.X = 0,
    this.Y = 0
},
o.DoublePoint0.prototype = o.DoublePoint.prototype,
o.DoublePoint1 = function(A) {

    this.X = A.X,
    this.Y = A.Y
},
o.DoublePoint1.prototype = o.DoublePoint.prototype,
o.DoublePoint2 = function(A, t) {

    this.X = A,
    this.Y = t
},
o.DoublePoint2.prototype = o.DoublePoint.prototype,
o.PolyNode = function() {

    this.m_Parent = null,
    this.m_polygon = new o.Path,
    this.m_Index = 0,
    this.m_jointype = 0,
    this.m_endtype = 0,
    this.m_Childs = [],
    this.IsOpen = !1
},
o.PolyNode.prototype.IsHoleNode = function() {

    for (var A = !0, t = this.m_Parent; null  ! ==   t;) A = !A,
    t = t.m_Parent;
    return A
},
o.PolyNode.prototype.ChildCount = function() {

    return this.m_Childs.length
},
o.PolyNode.prototype.Contour = function() {

    return this.m_polygon
},
o.PolyNode.prototype.AddChild = function(A) {

    var t = this.m_Childs.length;
    this.m_Childs.push(A),
    A.m_Parent = this,
    A.m_Index = t
},
o.PolyNode.prototype.GetNext = function() {

    return this.m_Childs.length > 0 ? this.m_Childs[0] : this.GetNextSiblingUp()
},
o.PolyNode.prototype.GetNextSiblingUp = function() {

    return null   == =  this.m_Parent ? null : this.m_Index   == =  this.m_Parent.m_Childs.length - 1 ? this.m_Parent.GetNextSiblingUp() : this.m_Parent.m_Childs[this.m_Index + 1]
},
o.PolyNode.prototype.Childs = function() {

    return this.m_Childs
},
o.PolyNode.prototype.Parent = function() {

    return this.m_Parent
},
o.PolyNode.prototype.IsHole = function() {

    return this.IsHoleNode()
},
o.PolyTree = function() {

    this.m_AllPolys = [],
    o.PolyNode.call(this)
},
o.PolyTree.prototype.Clear = function() {

    for (var A = 0, t = this.m_AllPolys.length; A < t; A++) this.m_AllPolys[A] = null;
    this.m_AllPolys.length = 0,
    this.m_Childs.length = 0
},
o.PolyTree.prototype.GetFirst = function() {

    return this.m_Childs.length > 0 ? this.m_Childs[0] : null
},
o.PolyTree.prototype.Total = function() {

    var A = this.m_AllPolys.length;
    return A > 0  &&  this.m_Childs[0]  ! ==   this.m_AllPolys[0]  &&  A--,
    A
},
k(o.PolyTree, o.PolyNode),
o.Math_Abs_Int64 = o.Math_Abs_Int32 = o.Math_Abs_Double = function(A) {

    return Math.abs(A)
},
o.Math_Max_Int32_Int32 = function(A, t) {

    return Math.max(A, t)
},
s.msie  ||  s.opera  ||  s.safari ? o.Cast_Int32 = function(A) {

    return 0 | A
} : o.Cast_Int32 = function(A) {

return ~~A
},
void 0   == =  Number.toInteger  &&  (Number.toInteger = null),
s.chrome ? o.Cast_Int64 = function(A) {

    return A < -2147483648  ||  A > 2147483647 ? A < 0 ? Math.ceil(A) : Math.floor(A) : ~~A
} : s.firefox  &&  "function"  ==  typeof Number.toInteger ? o.Cast_Int64 = function(A) {

return Number.toInteger(A)
} : s.msie7  ||  s.msie8 ? o.Cast_Int64 = function(A) {

return parseInt(A, 10)
} : s.msie ? o.Cast_Int64 = function(A) {

return A < -2147483648  ||  A > 2147483647 ? A < 0 ? Math.ceil(A) : Math.floor(A) : 0 | A
} : o.Cast_Int64 = function(A) {

return A < 0 ? Math.ceil(A) : Math.floor(A)
},
o.Clear = function(A) {

    A.length = 0
},
o.PI = 3.141592653589793,
o.PI2 = 6.283185307179586,
o.IntPoint = function() {

    var A = arguments,
    t = A.length;
    if (this.X = 0, this.Y = 0, o.use_xyz)
    if (this.Z = 0, 3   == =  t) this.X = A[0],
    this.Y = A[1],
    this.Z = A[2];
    else if (2   == =  t) this.X = A[0],
    this.Y = A[1],
    this.Z = 0;
    else if (1   == =  t)
    if (A[0] instanceof o.DoublePoint) {

        var e = A[0];
        this.X = o.Clipper.Round(e.X),
        this.Y = o.Clipper.Round(e.Y),
        this.Z = 0
    } else {

    var g = A[0];
    void 0   == =  g.Z  &&  (g.Z = 0),
    this.X = g.X,
    this.Y = g.Y,
    this.Z = g.Z
}
else this.X = 0,
this.Y = 0,
this.Z = 0;
else 2   == =  t ? (this.X = A[0], this.Y = A[1]) : 1   == =  t ? A[0] instanceof o.DoublePoint ? (e = A[0], this.X = o.Clipper.Round(e.X), this.Y = o.Clipper.Round(e.Y)) : (g = A[0], this.X = g.X, this.Y = g.Y) : (this.X = 0, this.Y = 0)
},
o.IntPoint.op_Equality = function(A, t) {

    return A.X   == =  t.X  &&  A.Y   == =  t.Y
},
o.IntPoint.op_Inequality = function(A, t) {

    return A.X  ! ==   t.X  ||  A.Y  ! ==   t.Y
},
o.IntPoint0 = function() {

    this.X = 0,
    this.Y = 0,
    o.use_xyz  &&  (this.Z = 0)
},
o.IntPoint0.prototype = o.IntPoint.prototype,
o.IntPoint1 = function(A) {

    this.X = A.X,
    this.Y = A.Y,
    o.use_xyz  &&  (void 0   == =  A.Z ? this.Z = 0 : this.Z = A.Z)
},
o.IntPoint1.prototype = o.IntPoint.prototype,
o.IntPoint1dp = function(A) {

    this.X = o.Clipper.Round(A.X),
    this.Y = o.Clipper.Round(A.Y),
    o.use_xyz  &&  (this.Z = 0)
},
o.IntPoint1dp.prototype = o.IntPoint.prototype,
o.IntPoint2 = function(A, t, e) {

    this.X = A,
    this.Y = t,
    o.use_xyz  &&  (this.Z = void 0   == =  e ? 0 : e)
},
o.IntPoint2.prototype = o.IntPoint.prototype,
o.IntRect = function() {

    var A = arguments,
    t = A.length;
    if (4   == =  t) this.left = A[0],
    this.top = A[1],
    this.right = A[2],
    this.bottom = A[3];
    else if (1   == =  t) {

        var e = A[0];
        this.left = e.left,
        this.top = e.top,
        this.right = e.right,
        this.bottom = e.bottom
    } else this.left = 0,
this.top = 0,
this.right = 0,
this.bottom = 0
},
o.IntRect0 = function() {

    this.left = 0,
    this.top = 0,
    this.right = 0,
    this.bottom = 0
},
o.IntRect0.prototype = o.IntRect.prototype,
o.IntRect1 = function(A) {

    this.left = A.left,
    this.top = A.top,
    this.right = A.right,
    this.bottom = A.bottom
},
o.IntRect1.prototype = o.IntRect.prototype,
o.IntRect4 = function(A, t, e, g) {

    this.left = A,
    this.top = t,
    this.right = e,
    this.bottom = g
},
o.IntRect4.prototype = o.IntRect.prototype,
o.ClipType = {

    ctIntersection: 0,
    ctUnion: 1,
    ctDifference: 2,
    ctXor: 3
},
o.PolyType = {

    ptSubject: 0,
    ptClip: 1
},
o.PolyFillType = {

    pftEvenOdd: 0,
    pftNonZero: 1,
    pftPositive: 2,
    pftNegative: 3
},
o.JoinType = {

    jtSquare: 0,
    jtRound: 1,
    jtMiter: 2
},
o.EndType = {

    etOpenSquare: 0,
    etOpenRound: 1,
    etOpenButt: 2,
    etClosedLine: 3,
    etClosedPolygon: 4
},
o.EdgeSide = {

    esLeft: 0,
    esRight: 1
},
o.Direction = {

    dRightToLeft: 0,
    dLeftToRight: 1
},
o.TEdge = function() {

    this.Bot = new o.IntPoint0,
    this.Curr = new o.IntPoint0,
    this.Top = new o.IntPoint0,
    this.Delta = new o.IntPoint0,
    this.Dx = 0,
    this.PolyTyp = o.PolyType.ptSubject,
    this.Side = o.EdgeSide.esLeft,
    this.WindDelta = 0,
    this.WindCnt = 0,
    this.WindCnt2 = 0,
    this.OutIdx = 0,
    this.Next = null,
    this.Prev = null,
    this.NextInLML = null,
    this.NextInAEL = null,
    this.PrevInAEL = null,
    this.NextInSEL = null,
    this.PrevInSEL = null
},
o.IntersectNode = function() {

    this.Edge1 = null,
    this.Edge2 = null,
    this.Pt = new o.IntPoint0
},
o.MyIntersectNodeSort = function() {
},
o.MyIntersectNodeSort.Compare = function(A, t) {

    var e = t.Pt.Y - A.Pt.Y;
    return e > 0 ? 1 : e < 0 ? -1 : 0
},
o.LocalMinima = function() {

    this.Y = 0,
    this.LeftBound = null,
    this.RightBound = null,
    this.Next = null
},
o.Scanbeam = function() {

    this.Y = 0,
    this.Next = null
},
o.Maxima = function() {

    this.X = 0,
    this.Next = null,
    this.Prev = null
},
o.OutRec = function() {

    this.Idx = 0,
    this.IsHole = !1,
    this.IsOpen = !1,
    this.FirstLeft = null,
    this.Pts = null,
    this.BottomPt = null,
    this.PolyNode = null
},
o.OutPt = function() {

    this.Idx = 0,
    this.Pt = new o.IntPoint0,
    this.Next = null,
    this.Prev = null
},
o.Join = function() {

    this.OutPt1 = null,
    this.OutPt2 = null,
    this.OffPt = new o.IntPoint0
},
o.ClipperBase = function() {

    this.m_MinimaList = null,
    this.m_CurrentLM = null,
    this.m_edges = new Array,
    this.m_UseFullRange = !1,
    this.m_HasOpenPaths = !1,
    this.PreserveCollinear = !1,
    this.m_Scanbeam = null,
    this.m_PolyOuts = null,
    this.m_ActiveEdges = null
},
o.ClipperBase.horizontal = -9007199254740992,
o.ClipperBase.Skip = -2,
o.ClipperBase.Unassigned = -1,
o.ClipperBase.tolerance = 1e-20,
o.ClipperBase.loRange = 47453132,
o.ClipperBase.hiRange = 0xfffffffffffff,
o.ClipperBase.near_zero = function(A) {

    return A > -o.ClipperBase.tolerance  &&  A < o.ClipperBase.tolerance
},
o.ClipperBase.IsHorizontal = function(A) {

    return 0   == =  A.Delta.Y
},
o.ClipperBase.prototype.PointIsVertex = function(A, t) {

    var e = t;
    do {

        if (o.IntPoint.op_Equality(e.Pt, A)) return !0;
        e = e.Next
    } while (e  ! ==   t);
return !1
},
o.ClipperBase.prototype.PointOnLineSegment = function(A, t, e, g) {

    return g ? A.X   == =  t.X  &&  A.Y   == =  t.Y  ||  A.X   == =  e.X  &&  A.Y   == =  e.Y  ||  A.X > t.X  ==  A.X < e.X  &&  A.Y > t.Y  ==  A.Y < e.Y  &&  F.op_Equality(F.Int128Mul(A.X - t.X, e.Y - t.Y), F.Int128Mul(e.X - t.X, A.Y - t.Y)) : A.X   == =  t.X  &&  A.Y   == =  t.Y  ||  A.X   == =  e.X  &&  A.Y   == =  e.Y  ||  A.X > t.X  ==  A.X < e.X  &&  A.Y > t.Y  ==  A.Y < e.Y  &&  (A.X - t.X) * (e.Y - t.Y)  ==  (e.X - t.X) * (A.Y - t.Y)
},
o.ClipperBase.prototype.PointOnPolygon = function(A, t, e) {

    for (var g = t;;) {

        if (this.PointOnLineSegment(A, g.Pt, g.Next.Pt, e)) return !0;
        if ((g = g.Next)   == =  t) break
    }
return !1
},
o.ClipperBase.prototype.SlopesEqual = o.ClipperBase.SlopesEqual = function() {

    var A,
    t,
    e,
    g,
    I,
    i,
    r = arguments,
    C = r.length;
    return 3   == =  C ? (A = r[0], t = r[1], r[2] ? F.op_Equality(F.Int128Mul(A.Delta.Y, t.Delta.X), F.Int128Mul(A.Delta.X, t.Delta.Y)) : o.Cast_Int64(A.Delta.Y * t.Delta.X)   == =  o.Cast_Int64(A.Delta.X * t.Delta.Y)) : 4   == =  C ? (e = r[0], g = r[1], I = r[2], r[3] ? F.op_Equality(F.Int128Mul(e.Y - g.Y, g.X - I.X), F.Int128Mul(e.X - g.X, g.Y - I.Y)) : o.Cast_Int64((e.Y - g.Y) * (g.X - I.X)) - o.Cast_Int64((e.X - g.X) * (g.Y - I.Y))  ==  0) : (e = r[0], g = r[1], I = r[2], i = r[3], r[4] ? F.op_Equality(F.Int128Mul(e.Y - g.Y, I.X - i.X), F.Int128Mul(e.X - g.X, I.Y - i.Y)) : o.Cast_Int64((e.Y - g.Y) * (I.X - i.X)) - o.Cast_Int64((e.X - g.X) * (I.Y - i.Y))  ==  0)
},
o.ClipperBase.SlopesEqual3 = function(A, t, e) {

    return e ? F.op_Equality(F.Int128Mul(A.Delta.Y, t.Delta.X), F.Int128Mul(A.Delta.X, t.Delta.Y)) : o.Cast_Int64(A.Delta.Y * t.Delta.X)   == =  o.Cast_Int64(A.Delta.X * t.Delta.Y)
},
o.ClipperBase.SlopesEqual4 = function(A, t, e, g) {

    return g ? F.op_Equality(F.Int128Mul(A.Y - t.Y, t.X - e.X), F.Int128Mul(A.X - t.X, t.Y - e.Y)) : o.Cast_Int64((A.Y - t.Y) * (t.X - e.X)) - o.Cast_Int64((A.X - t.X) * (t.Y - e.Y))  ==  0
},
o.ClipperBase.SlopesEqual5 = function(A, t, e, g, I) {

    return I ? F.op_Equality(F.Int128Mul(A.Y - t.Y, e.X - g.X), F.Int128Mul(A.X - t.X, e.Y - g.Y)) : o.Cast_Int64((A.Y - t.Y) * (e.X - g.X)) - o.Cast_Int64((A.X - t.X) * (e.Y - g.Y))  ==  0
},
o.ClipperBase.prototype.Clear = function() {

    this.DisposeLocalMinimaList();
    for (var A = 0, t = this.m_edges.length; A < t; ++A) {

        for (var e = 0, g = this.m_edges[A].length; e < g; ++e) this.m_edges[A][e] = null;
        o.Clear(this.m_edges[A])
    }
o.Clear(this.m_edges),
this.m_UseFullRange = !1,
this.m_HasOpenPaths = !1
},
o.ClipperBase.prototype.DisposeLocalMinimaList = function() {

    for (; null  ! ==   this.m_MinimaList;) {

        var A = this.m_MinimaList.Next;
        this.m_MinimaList = null,
        this.m_MinimaList = A
    }
this.m_CurrentLM = null
},
o.ClipperBase.prototype.RangeTest = function(A, t) {

    t.Value ? (A.X > o.ClipperBase.hiRange  ||  A.Y > o.ClipperBase.hiRange  ||  -A.X > o.ClipperBase.hiRange  ||  -A.Y > o.ClipperBase.hiRange)  &&  o.Error("Coordinate outside allowed range in RangeTest().") : (A.X > o.ClipperBase.loRange  ||  A.Y > o.ClipperBase.loRange  ||  -A.X > o.ClipperBase.loRange  ||  -A.Y > o.ClipperBase.loRange)  &&  (t.Value = !0, this.RangeTest(A, t))
},
o.ClipperBase.prototype.InitEdge = function(A, t, e, g) {

    A.Next = t,
    A.Prev = e,
    A.Curr.X = g.X,
    A.Curr.Y = g.Y,
    o.use_xyz  &&  (A.Curr.Z = g.Z),
    A.OutIdx = -1
},
o.ClipperBase.prototype.InitEdge2 = function(A, t) {

    A.Curr.Y  >=  A.Next.Curr.Y ? (A.Bot.X = A.Curr.X, A.Bot.Y = A.Curr.Y, o.use_xyz  &&  (A.Bot.Z = A.Curr.Z), A.Top.X = A.Next.Curr.X, A.Top.Y = A.Next.Curr.Y, o.use_xyz  &&  (A.Top.Z = A.Next.Curr.Z)) : (A.Top.X = A.Curr.X, A.Top.Y = A.Curr.Y, o.use_xyz  &&  (A.Top.Z = A.Curr.Z), A.Bot.X = A.Next.Curr.X, A.Bot.Y = A.Next.Curr.Y, o.use_xyz  &&  (A.Bot.Z = A.Next.Curr.Z)),
    this.SetDx(A),
    A.PolyTyp = t
},
o.ClipperBase.prototype.FindNextLocMin = function(A) {

    for (var t;;) {

        for (; o.IntPoint.op_Inequality(A.Bot, A.Prev.Bot)  ||  o.IntPoint.op_Equality(A.Curr, A.Top);) A = A.Next;
        if (A.Dx  ! ==   o.ClipperBase.horizontal  &&  A.Prev.Dx  ! ==   o.ClipperBase.horizontal) break;
        for (; A.Prev.Dx   == =  o.ClipperBase.horizontal;) A = A.Prev;
        for (t = A; A.Dx   == =  o.ClipperBase.horizontal;) A = A.Next;
        if (A.Top.Y  ! ==   A.Prev.Bot.Y) {

            t.Prev.Bot.X < A.Bot.X  &&  (A = t);
            break
        }
}
return A
},
o.ClipperBase.prototype.ProcessBound = function(A, t) {

    var e,
    g,
    I = A;
    if (I.OutIdx   == =  o.ClipperBase.Skip) {

        if (A = I, t) {

            for (; A.Top.Y   == =  A.Next.Bot.Y;) A = A.Next;
            for (; A  ! ==   I  &&  A.Dx   == =  o.ClipperBase.horizontal;) A = A.Prev
        } else {

        for (; A.Top.Y   == =  A.Prev.Bot.Y;) A = A.Prev;
        for (; A  ! ==   I  &&  A.Dx   == =  o.ClipperBase.horizontal;) A = A.Next
    }
if (A   == =  I) I = t ? A.Next : A.Prev;
else {

    A = t ? I.Next : I.Prev;
    var i = new o.LocalMinima;
    i.Next = null,
    i.Y = A.Bot.Y,
    i.LeftBound = null,
    i.RightBound = A,
    A.WindDelta = 0,
    I = this.ProcessBound(A, t),
    this.InsertLocalMinima(i)
}
return I
}
if (A.Dx   == =  o.ClipperBase.horizontal  &&  ((e = t ? A.Prev : A.Next).Dx   == =  o.ClipperBase.horizontal ? e.Bot.X  ! ==   A.Bot.X  &&  e.Top.X  ! ==   A.Bot.X  &&  this.ReverseHorizontal(A) : e.Bot.X  ! ==   A.Bot.X  &&  this.ReverseHorizontal(A)), e = A, t) {

    for (; I.Top.Y   == =  I.Next.Bot.Y  &&  I.Next.OutIdx  ! ==   o.ClipperBase.Skip;) I = I.Next;
    if (I.Dx   == =  o.ClipperBase.horizontal  &&  I.Next.OutIdx  ! ==   o.ClipperBase.Skip) {

        for (g = I; g.Prev.Dx   == =  o.ClipperBase.horizontal;) g = g.Prev;
        g.Prev.Top.X > I.Next.Top.X  &&  (I = g.Prev)
    }
for (; A  ! ==   I;) A.NextInLML = A.Next,
A.Dx   == =  o.ClipperBase.horizontal  &&  A  ! ==   e  &&  A.Bot.X  ! ==   A.Prev.Top.X  &&  this.ReverseHorizontal(A),
A = A.Next;
A.Dx   == =  o.ClipperBase.horizontal  &&  A  ! ==   e  &&  A.Bot.X  ! ==   A.Prev.Top.X  &&  this.ReverseHorizontal(A),
I = I.Next
} else {

for (; I.Top.Y   == =  I.Prev.Bot.Y  &&  I.Prev.OutIdx  ! ==   o.ClipperBase.Skip;) I = I.Prev;
if (I.Dx   == =  o.ClipperBase.horizontal  &&  I.Prev.OutIdx  ! ==   o.ClipperBase.Skip) {

    for (g = I; g.Next.Dx   == =  o.ClipperBase.horizontal;) g = g.Next;
    (g.Next.Top.X   == =  I.Prev.Top.X  ||  g.Next.Top.X > I.Prev.Top.X)  &&  (I = g.Next)
}
for (; A  ! ==   I;) A.NextInLML = A.Prev,
A.Dx   == =  o.ClipperBase.horizontal  &&  A  ! ==   e  &&  A.Bot.X  ! ==   A.Next.Top.X  &&  this.ReverseHorizontal(A),
A = A.Prev;
A.Dx   == =  o.ClipperBase.horizontal  &&  A  ! ==   e  &&  A.Bot.X  ! ==   A.Next.Top.X  &&  this.ReverseHorizontal(A),
I = I.Prev
}
return I
},
o.ClipperBase.prototype.AddPath = function(A, t, e) {

    o.use_lines ? e  ||  t  ! ==   o.PolyType.ptClip  ||  o.Error("AddPath: Open paths must be subject.") : e  ||  o.Error("AddPath: Open paths have been disabled.");
    var g = A.length - 1;
    if (e)
    for (; g > 0  &&  o.IntPoint.op_Equality(A[g], A[0]);) --g;
    for (; g > 0  &&  o.IntPoint.op_Equality(A[g], A[g - 1]);) --g;
    if (e  &&  g < 2  ||  !e  &&  g < 1) return !1;
    for (var I = new Array, i = 0; i  <=  g; i++) I.push(new o.TEdge);
    var r = !0;
    I[1].Curr.X = A[1].X,
    I[1].Curr.Y = A[1].Y,
    o.use_xyz  &&  (I[1].Curr.Z = A[1].Z);
    var C = {

        Value: this.m_UseFullRange
    };
for (this.RangeTest(A[0], C), this.m_UseFullRange = C.Value, C.Value = this.m_UseFullRange, this.RangeTest(A[g], C), this.m_UseFullRange = C.Value, this.InitEdge(I[0], I[1], I[g], A[0]), this.InitEdge(I[g], I[0], I[g - 1], A[g]), i = g - 1; i  >=  1; --i) C.Value = this.m_UseFullRange,
this.RangeTest(A[i], C),
this.m_UseFullRange = C.Value,
this.InitEdge(I[i], I[i + 1], I[i - 1], A[i]);
for (var n, s = I[0], a = s, B = s;;)
if (a.Curr  ! ==   a.Next.Curr  ||  !e  &&  a.Next   == =  s) {

    if (a.Prev   == =  a.Next) break;
    if (!e  ||  !o.ClipperBase.SlopesEqual4(a.Prev.Curr, a.Curr, a.Next.Curr, this.m_UseFullRange)  ||  this.PreserveCollinear  &&  this.Pt2IsBetweenPt1AndPt3(a.Prev.Curr, a.Curr, a.Next.Curr)) {

        if ((a = a.Next)   == =  B  ||  !e  &&  a.Next   == =  s) break
    } else a   == =  s  &&  (s = a.Next),
B = a = (a = this.RemoveEdge(a)).Prev
} else {

if (a   == =  a.Next) break;
a   == =  s  &&  (s = a.Next),
B = a = this.RemoveEdge(a)
}
if (!e  &&  a   == =  a.Next  ||  e  &&  a.Prev   == =  a.Next) return !1;
e  ||  (this.m_HasOpenPaths = !0, s.Prev.OutIdx = o.ClipperBase.Skip),
a = s;
do {

    this.InitEdge2(a, t),
    a = a.Next,
    r  &&  a.Curr.Y  ! ==   s.Curr.Y  &&  (r = !1)
} while (a  ! ==   s);
if (r) {

    if (e) return !1;
    a.Prev.OutIdx = o.ClipperBase.Skip;
    var E = new o.LocalMinima;
    for (E.Next = null, E.Y = a.Bot.Y, E.LeftBound = null, E.RightBound = a, E.RightBound.Side = o.EdgeSide.esRight, E.RightBound.WindDelta = 0; a.Bot.X  ! ==   a.Prev.Top.X  &&  this.ReverseHorizontal(a), a.Next.OutIdx  ! ==   o.ClipperBase.Skip;) a.NextInLML = a.Next,
    a = a.Next;
    return this.InsertLocalMinima(E),
    this.m_edges.push(I),
    !0
}
this.m_edges.push(I);
var Q = null;
for (o.IntPoint.op_Equality(a.Prev.Bot, a.Prev.Top)  &&  (a = a.Next);
(a = this.FindNextLocMin(a))  ! ==   Q;) {

    null   == =  Q  &&  (Q = a),
    (E = new o.LocalMinima).Next = null,
    E.Y = a.Bot.Y,
    a.Dx < a.Prev.Dx ? (E.LeftBound = a.Prev, E.RightBound = a, n = !1) : (E.LeftBound = a, E.RightBound = a.Prev, n = !0),
    E.LeftBound.Side = o.EdgeSide.esLeft,
    E.RightBound.Side = o.EdgeSide.esRight,
    e ? E.LeftBound.Next   == =  E.RightBound ? E.LeftBound.WindDelta = -1 : E.LeftBound.WindDelta = 1 : E.LeftBound.WindDelta = 0,
    E.RightBound.WindDelta = -E.LeftBound.WindDelta,
    (a = this.ProcessBound(E.LeftBound, n)).OutIdx   == =  o.ClipperBase.Skip  &&  (a = this.ProcessBound(a, n));
    var c = this.ProcessBound(E.RightBound, !n);
    c.OutIdx   == =  o.ClipperBase.Skip  &&  (c = this.ProcessBound(c, !n)),
    E.LeftBound.OutIdx   == =  o.ClipperBase.Skip ? E.LeftBound = null : E.RightBound.OutIdx   == =  o.ClipperBase.Skip  &&  (E.RightBound = null),
    this.InsertLocalMinima(E),
    n  ||  (a = c)
}
return !0
},
o.ClipperBase.prototype.AddPaths = function(A, t, e) {

    for (var g = !1, I = 0, i = A.length; I < i; ++I) this.AddPath(A[I], t, e)  &&  (g = !0);
    return g
},
o.ClipperBase.prototype.Pt2IsBetweenPt1AndPt3 = function(A, t, e) {

    return !(o.IntPoint.op_Equality(A, e)  ||  o.IntPoint.op_Equality(A, t)  ||  o.IntPoint.op_Equality(e, t))  &&  (A.X  ! ==   e.X ? t.X > A.X  ==  t.X < e.X : t.Y > A.Y  ==  t.Y < e.Y)
},
o.ClipperBase.prototype.RemoveEdge = function(A) {

    A.Prev.Next = A.Next,
    A.Next.Prev = A.Prev;
    var t = A.Next;
    return A.Prev = null,
    t
},
o.ClipperBase.prototype.SetDx = function(A) {

    A.Delta.X = A.Top.X - A.Bot.X,
    A.Delta.Y = A.Top.Y - A.Bot.Y,
    0   == =  A.Delta.Y ? A.Dx = o.ClipperBase.horizontal : A.Dx = A.Delta.X / A.Delta.Y
},
o.ClipperBase.prototype.InsertLocalMinima = function(A) {

    if (null   == =  this.m_MinimaList) this.m_MinimaList = A;
    else if (A.Y  >=  this.m_MinimaList.Y) A.Next = this.m_MinimaList,
    this.m_MinimaList = A;
    else {

        for (var t = this.m_MinimaList; null  ! ==   t.Next  &&  A.Y < t.Next.Y;) t = t.Next;
        A.Next = t.Next,
        t.Next = A
    }
},
o.ClipperBase.prototype.PopLocalMinima = function(A, t) {

    return t.v = this.m_CurrentLM,
    null  ! ==   this.m_CurrentLM  &&  this.m_CurrentLM.Y   == =  A  &&  (this.m_CurrentLM = this.m_CurrentLM.Next, !0)
},
o.ClipperBase.prototype.ReverseHorizontal = function(A) {

    var t = A.Top.X;
    A.Top.X = A.Bot.X,
    A.Bot.X = t,
    o.use_xyz  &&  (t = A.Top.Z, A.Top.Z = A.Bot.Z, A.Bot.Z = t)
},
o.ClipperBase.prototype.Reset = function() {

    if (this.m_CurrentLM = this.m_MinimaList, null  ! ==   this.m_CurrentLM) {

        this.m_Scanbeam = null;
        for (var A = this.m_MinimaList; null  ! ==   A;) {

            this.InsertScanbeam(A.Y);
            var t = A.LeftBound;
            null  ! ==   t  &&  (t.Curr.X = t.Bot.X, t.Curr.Y = t.Bot.Y, o.use_xyz  &&  (t.Curr.Z = t.Bot.Z), t.OutIdx = o.ClipperBase.Unassigned),
            null  ! ==   (t = A.RightBound)  &&  (t.Curr.X = t.Bot.X, t.Curr.Y = t.Bot.Y, o.use_xyz  &&  (t.Curr.Z = t.Bot.Z), t.OutIdx = o.ClipperBase.Unassigned),
            A = A.Next
        }
    this.m_ActiveEdges = null
}
},
o.ClipperBase.prototype.InsertScanbeam = function(A) {

    if (null   == =  this.m_Scanbeam) this.m_Scanbeam = new o.Scanbeam,
    this.m_Scanbeam.Next = null,
    this.m_Scanbeam.Y = A;
    else if (A > this.m_Scanbeam.Y) {

        var t = new o.Scanbeam;
        t.Y = A,
        t.Next = this.m_Scanbeam,
        this.m_Scanbeam = t
    } else {

    for (var e = this.m_Scanbeam; null  ! ==   e.Next  &&  A  <=  e.Next.Y;) e = e.Next;
    if (A   == =  e.Y) return;
    var g = new o.Scanbeam;
    g.Y = A,
    g.Next = e.Next,
    e.Next = g
}
},
o.ClipperBase.prototype.PopScanbeam = function(A) {

    return null   == =  this.m_Scanbeam ? (A.v = 0, !1) : (A.v = this.m_Scanbeam.Y, this.m_Scanbeam = this.m_Scanbeam.Next, !0)
},
o.ClipperBase.prototype.LocalMinimaPending = function() {

    return null  ! ==   this.m_CurrentLM
},
o.ClipperBase.prototype.CreateOutRec = function() {

    var A = new o.OutRec;
    return A.Idx = o.ClipperBase.Unassigned,
    A.IsHole = !1,
    A.IsOpen = !1,
    A.FirstLeft = null,
    A.Pts = null,
    A.BottomPt = null,
    A.PolyNode = null,
    this.m_PolyOuts.push(A),
    A.Idx = this.m_PolyOuts.length - 1,
    A
},
o.ClipperBase.prototype.DisposeOutRec = function(A) {

    var t = this.m_PolyOuts[A];
    t.Pts = null,
    t = null,
    this.m_PolyOuts[A] = null
},
o.ClipperBase.prototype.UpdateEdgeIntoAEL = function(A) {

    null   == =  A.NextInLML  &&  o.Error("UpdateEdgeIntoAEL: invalid call");
    var t = A.PrevInAEL,
    e = A.NextInAEL;
    return A.NextInLML.OutIdx = A.OutIdx,
    null  ! ==   t ? t.NextInAEL = A.NextInLML : this.m_ActiveEdges = A.NextInLML,
    null  ! ==   e  &&  (e.PrevInAEL = A.NextInLML),
    A.NextInLML.Side = A.Side,
    A.NextInLML.WindDelta = A.WindDelta,
    A.NextInLML.WindCnt = A.WindCnt,
    A.NextInLML.WindCnt2 = A.WindCnt2,
    (A = A.NextInLML).Curr.X = A.Bot.X,
    A.Curr.Y = A.Bot.Y,
    A.PrevInAEL = t,
    A.NextInAEL = e,
    o.ClipperBase.IsHorizontal(A)  ||  this.InsertScanbeam(A.Top.Y),
    A
},
o.ClipperBase.prototype.SwapPositionsInAEL = function(A, t) {

    if (A.NextInAEL  ! ==   A.PrevInAEL  &&  t.NextInAEL  ! ==   t.PrevInAEL) {

        if (A.NextInAEL   == =  t) {

            var e = t.NextInAEL;
            null  ! ==   e  &&  (e.PrevInAEL = A);
            var g = A.PrevInAEL;
            null  ! ==   g  &&  (g.NextInAEL = t),
            t.PrevInAEL = g,
            t.NextInAEL = A,
            A.PrevInAEL = t,
            A.NextInAEL = e
        } else if (t.NextInAEL   == =  A) {

        var I = A.NextInAEL;
        null  ! ==   I  &&  (I.PrevInAEL = t);
        var i = t.PrevInAEL;
        null  ! ==   i  &&  (i.NextInAEL = A),
        A.PrevInAEL = i,
        A.NextInAEL = t,
        t.PrevInAEL = A,
        t.NextInAEL = I
    } else {

    var o = A.NextInAEL,
    r = A.PrevInAEL;
    A.NextInAEL = t.NextInAEL,
    null  ! ==   A.NextInAEL  &&  (A.NextInAEL.PrevInAEL = A),
    A.PrevInAEL = t.PrevInAEL,
    null  ! ==   A.PrevInAEL  &&  (A.PrevInAEL.NextInAEL = A),
    t.NextInAEL = o,
    null  ! ==   t.NextInAEL  &&  (t.NextInAEL.PrevInAEL = t),
    t.PrevInAEL = r,
    null  ! ==   t.PrevInAEL  &&  (t.PrevInAEL.NextInAEL = t)
}
null   == =  A.PrevInAEL ? this.m_ActiveEdges = A : null   == =  t.PrevInAEL  &&  (this.m_ActiveEdges = t)
}
},
o.ClipperBase.prototype.DeleteFromAEL = function(A) {

    var t = A.PrevInAEL,
    e = A.NextInAEL;
    null   == =  t  &&  null   == =  e  &&  A  ! ==   this.m_ActiveEdges  ||  (null  ! ==   t ? t.NextInAEL = e : this.m_ActiveEdges = e, null  ! ==   e  &&  (e.PrevInAEL = t), A.NextInAEL = null, A.PrevInAEL = null)
},
o.Clipper = function(A) {

    void 0   == =  A  &&  (A = 0),
    this.m_PolyOuts = null,
    this.m_ClipType = o.ClipType.ctIntersection,
    this.m_Scanbeam = null,
    this.m_Maxima = null,
    this.m_ActiveEdges = null,
    this.m_SortedEdges = null,
    this.m_IntersectList = null,
    this.m_IntersectNodeComparer = null,
    this.m_ExecuteLocked = !1,
    this.m_ClipFillType = o.PolyFillType.pftEvenOdd,
    this.m_SubjFillType = o.PolyFillType.pftEvenOdd,
    this.m_Joins = null,
    this.m_GhostJoins = null,
    this.m_UsingPolyTree = !1,
    this.ReverseSolution = !1,
    this.StrictlySimple = !1,
    o.ClipperBase.call(this),
    this.m_Scanbeam = null,
    this.m_Maxima = null,
    this.m_ActiveEdges = null,
    this.m_SortedEdges = null,
    this.m_IntersectList = new Array,
    this.m_IntersectNodeComparer = o.MyIntersectNodeSort.Compare,
    this.m_ExecuteLocked = !1,
    this.m_UsingPolyTree = !1,
    this.m_PolyOuts = new Array,
    this.m_Joins = new Array,
    this.m_GhostJoins = new Array,
    this.ReverseSolution = 0  !=  (1 & A),
    this.StrictlySimple = 0  !=  (2 & A),
    this.PreserveCollinear = 0  !=  (4 & A),
    o.use_xyz  &&  (this.ZFillFunction = null)
},
o.Clipper.ioReverseSolution = 1,
o.Clipper.ioStrictlySimple = 2,
o.Clipper.ioPreserveCollinear = 4,
o.Clipper.prototype.Clear = function() {

    0  ! ==   this.m_edges.length  &&  (this.DisposeAllPolyPts(), o.ClipperBase.prototype.Clear.call(this))
},
o.Clipper.prototype.InsertMaxima = function(A) {

    var t = new o.Maxima;
    if (t.X = A, null   == =  this.m_Maxima) this.m_Maxima = t,
    this.m_Maxima.Next = null,
    this.m_Maxima.Prev = null;
    else if (A < this.m_Maxima.X) t.Next = this.m_Maxima,
    t.Prev = null,
    this.m_Maxima = t;
    else {

        for (var e = this.m_Maxima; null  ! ==   e.Next  &&  A  >=  e.Next.X;) e = e.Next;
        if (A   == =  e.X) return;
        t.Next = e.Next,
        t.Prev = e,
        null  ! ==   e.Next  &&  (e.Next.Prev = t),
        e.Next = t
    }
},
o.Clipper.prototype.Execute = function() {

    var A = arguments,
    t = A.length,
    e = A[1] instanceof o.PolyTree;
    if (4   == =  t  &&  !e) {

        var g = A[0],
        I = A[1],
        i = A[2],
        r = A[3];
        if (this.m_ExecuteLocked) return !1;
        this.m_HasOpenPaths  &&  o.Error("Error: PolyTree struct is needed for open path clipping."),
        this.m_ExecuteLocked = !0,
        o.Clear(I),
        this.m_SubjFillType = i,
        this.m_ClipFillType = r,
        this.m_ClipType = g,
        this.m_UsingPolyTree = !1;
        try {

            var C = this.ExecuteInternal();
            C  &&  this.BuildResult(I)
        } finally {

        this.DisposeAllPolyPts(),
        this.m_ExecuteLocked = !1
    }
return C
}
if (4   == =  t  &&  e) {

    g = A[0];
    var n = A[1];
    if (i = A[2], r = A[3], this.m_ExecuteLocked) return !1;
    this.m_ExecuteLocked = !0,
    this.m_SubjFillType = i,
    this.m_ClipFillType = r,
    this.m_ClipType = g,
    this.m_UsingPolyTree = !0;
    try {

        (C = this.ExecuteInternal())  &&  this.BuildResult2(n)
    } finally {

    this.DisposeAllPolyPts(),
    this.m_ExecuteLocked = !1
}
return C
}
return 2  ! ==   t  ||  e ? 2   == =  t  &&  e ? (g = A[0], n = A[1], this.Execute(g, n, o.PolyFillType.pftEvenOdd, o.PolyFillType.pftEvenOdd)) : void 0 : (g = A[0], I = A[1], this.Execute(g, I, o.PolyFillType.pftEvenOdd, o.PolyFillType.pftEvenOdd))
},
o.Clipper.prototype.FixHoleLinkage = function(A) {

    if (null  ! ==   A.FirstLeft  &&  (A.IsHole   == =  A.FirstLeft.IsHole  ||  null   == =  A.FirstLeft.Pts)) {

        for (var t = A.FirstLeft; null  ! ==   t  &&  (t.IsHole   == =  A.IsHole  ||  null   == =  t.Pts);) t = t.FirstLeft;
        A.FirstLeft = t
    }
},
o.Clipper.prototype.ExecuteInternal = function() {

    try {

        this.Reset(),
        this.m_SortedEdges = null,
        this.m_Maxima = null;
        var A,
        t,
        e,
        g = {
        },
    I = {
    };
if (!this.PopScanbeam(g)) return !1;
for (this.InsertLocalMinimaIntoAEL(g.v); this.PopScanbeam(I)  ||  this.LocalMinimaPending();) {

    if (this.ProcessHorizontals(), this.m_GhostJoins.length = 0, !this.ProcessIntersections(I.v)) return !1;
    this.ProcessEdgesAtTopOfScanbeam(I.v),
    g.v = I.v,
    this.InsertLocalMinimaIntoAEL(g.v)
}
for (t = 0, e = this.m_PolyOuts.length; t < e; t++) null   == =  (A = this.m_PolyOuts[t]).Pts  ||  A.IsOpen  ||  (A.IsHole ^ this.ReverseSolution)  ==  this.Area$1(A) > 0  &&  this.ReversePolyPtLinks(A.Pts);
for (this.JoinCommonEdges(), t = 0, e = this.m_PolyOuts.length; t < e; t++) null  ! ==   (A = this.m_PolyOuts[t]).Pts  &&  (A.IsOpen ? this.FixupOutPolyline(A) : this.FixupOutPolygon(A));
return this.StrictlySimple  &&  this.DoSimplePolygons(),
!0
} finally {

this.m_Joins.length = 0,
this.m_GhostJoins.length = 0
}
},
o.Clipper.prototype.DisposeAllPolyPts = function() {

    for (var A = 0, t = this.m_PolyOuts.length; A < t; ++A) this.DisposeOutRec(A);
    o.Clear(this.m_PolyOuts)
},
o.Clipper.prototype.AddJoin = function(A, t, e) {

    var g = new o.Join;
    g.OutPt1 = A,
    g.OutPt2 = t,
    g.OffPt.X = e.X,
    g.OffPt.Y = e.Y,
    o.use_xyz  &&  (g.OffPt.Z = e.Z),
    this.m_Joins.push(g)
},
o.Clipper.prototype.AddGhostJoin = function(A, t) {

    var e = new o.Join;
    e.OutPt1 = A,
    e.OffPt.X = t.X,
    e.OffPt.Y = t.Y,
    o.use_xyz  &&  (e.OffPt.Z = t.Z),
    this.m_GhostJoins.push(e)
},
o.Clipper.prototype.SetZ = function(A, t, e) {

    if (null  ! ==   this.ZFillFunction) {

        if (0  ! ==   A.Z  ||  null   == =  this.ZFillFunction) return;
        o.IntPoint.op_Equality(A, t.Bot) ? A.Z = t.Bot.Z : o.IntPoint.op_Equality(A, t.Top) ? A.Z = t.Top.Z : o.IntPoint.op_Equality(A, e.Bot) ? A.Z = e.Bot.Z : o.IntPoint.op_Equality(A, e.Top) ? A.Z = e.Top.Z : this.ZFillFunction(t.Bot, t.Top, e.Bot, e.Top, A)
    }
},
o.Clipper.prototype.InsertLocalMinimaIntoAEL = function(A) {

    for (var t, e, g = {
    }; this.PopLocalMinima(A, g);) {

    t = g.v.LeftBound,
    e = g.v.RightBound;
    var I = null;
    if (null   == =  t ? (this.InsertEdgeIntoAEL(e, null), this.SetWindingCount(e), this.IsContributing(e)  &&  (I = this.AddOutPt(e, e.Bot))) : null   == =  e ? (this.InsertEdgeIntoAEL(t, null), this.SetWindingCount(t), this.IsContributing(t)  &&  (I = this.AddOutPt(t, t.Bot)), this.InsertScanbeam(t.Top.Y)) : (this.InsertEdgeIntoAEL(t, null), this.InsertEdgeIntoAEL(e, t), this.SetWindingCount(t), e.WindCnt = t.WindCnt, e.WindCnt2 = t.WindCnt2, this.IsContributing(t)  &&  (I = this.AddLocalMinPoly(t, e, t.Bot)), this.InsertScanbeam(t.Top.Y)), null  ! ==   e  &&  (o.ClipperBase.IsHorizontal(e) ? (null  ! ==   e.NextInLML  &&  this.InsertScanbeam(e.NextInLML.Top.Y), this.AddEdgeToSEL(e)) : this.InsertScanbeam(e.Top.Y)), null  ! ==   t  &&  null  ! ==   e) {

        if (null  ! ==   I  &&  o.ClipperBase.IsHorizontal(e)  &&  this.m_GhostJoins.length > 0  &&  0  ! ==   e.WindDelta)
        for (var i = 0, r = this.m_GhostJoins.length; i < r; i++) {

            var C = this.m_GhostJoins[i];
            this.HorzSegmentsOverlap(C.OutPt1.Pt.X, C.OffPt.X, e.Bot.X, e.Top.X)  &&  this.AddJoin(C.OutPt1, I, C.OffPt)
        }
    if (t.OutIdx  >=  0  &&  null  ! ==   t.PrevInAEL  &&  t.PrevInAEL.Curr.X   == =  t.Bot.X  &&  t.PrevInAEL.OutIdx  >=  0  &&  o.ClipperBase.SlopesEqual5(t.PrevInAEL.Curr, t.PrevInAEL.Top, t.Curr, t.Top, this.m_UseFullRange)  &&  0  ! ==   t.WindDelta  &&  0  ! ==   t.PrevInAEL.WindDelta) {

        var n = this.AddOutPt(t.PrevInAEL, t.Bot);
        this.AddJoin(I, n, t.Top)
    }
if (t.NextInAEL  ! ==   e) {

    e.OutIdx  >=  0  &&  e.PrevInAEL.OutIdx  >=  0  &&  o.ClipperBase.SlopesEqual5(e.PrevInAEL.Curr, e.PrevInAEL.Top, e.Curr, e.Top, this.m_UseFullRange)  &&  0  ! ==   e.WindDelta  &&  0  ! ==   e.PrevInAEL.WindDelta  &&  (n = this.AddOutPt(e.PrevInAEL, e.Bot), this.AddJoin(I, n, e.Top));
    var s = t.NextInAEL;
    if (null  ! ==   s)
    for (; s  ! ==   e;) this.IntersectEdges(e, s, t.Curr),
    s = s.NextInAEL
}
}
}
},
o.Clipper.prototype.InsertEdgeIntoAEL = function(A, t) {

    if (null   == =  this.m_ActiveEdges) A.PrevInAEL = null,
    A.NextInAEL = null,
    this.m_ActiveEdges = A;
    else if (null   == =  t  &&  this.E2InsertsBeforeE1(this.m_ActiveEdges, A)) A.PrevInAEL = null,
    A.NextInAEL = this.m_ActiveEdges,
    this.m_ActiveEdges.PrevInAEL = A,
    this.m_ActiveEdges = A;
    else {

        for (null   == =  t  &&  (t = this.m_ActiveEdges); null  ! ==   t.NextInAEL  &&  !this.E2InsertsBeforeE1(t.NextInAEL, A);) t = t.NextInAEL;
        A.NextInAEL = t.NextInAEL,
        null  ! ==   t.NextInAEL  &&  (t.NextInAEL.PrevInAEL = A),
        A.PrevInAEL = t,
        t.NextInAEL = A
    }
},
o.Clipper.prototype.E2InsertsBeforeE1 = function(A, t) {

    return t.Curr.X   == =  A.Curr.X ? t.Top.Y > A.Top.Y ? t.Top.X < o.Clipper.TopX(A, t.Top.Y) : A.Top.X > o.Clipper.TopX(t, A.Top.Y) : t.Curr.X < A.Curr.X
},
o.Clipper.prototype.IsEvenOddFillType = function(A) {

    return A.PolyTyp   == =  o.PolyType.ptSubject ? this.m_SubjFillType   == =  o.PolyFillType.pftEvenOdd : this.m_ClipFillType   == =  o.PolyFillType.pftEvenOdd
},
o.Clipper.prototype.IsEvenOddAltFillType = function(A) {

    return A.PolyTyp   == =  o.PolyType.ptSubject ? this.m_ClipFillType   == =  o.PolyFillType.pftEvenOdd : this.m_SubjFillType   == =  o.PolyFillType.pftEvenOdd
},
o.Clipper.prototype.IsContributing = function(A) {

    var t,
    e;
    switch (A.PolyTyp   == =  o.PolyType.ptSubject ? (t = this.m_SubjFillType, e = this.m_ClipFillType) : (t = this.m_ClipFillType, e = this.m_SubjFillType), t) {

        case o.PolyFillType.pftEvenOdd:
        if (0   == =  A.WindDelta  &&  1  ! ==   A.WindCnt) return !1;
        break;
        case o.PolyFillType.pftNonZero:
        if (1  ! ==   Math.abs(A.WindCnt)) return !1;
        break;
        case o.PolyFillType.pftPositive:
        if (1  ! ==   A.WindCnt) return !1;
        break;
        default:
        if (-1  ! ==   A.WindCnt) return !1
    }
switch (this.m_ClipType) {

    case o.ClipType.ctIntersection:
    switch (e) {

        case o.PolyFillType.pftEvenOdd:
        case o.PolyFillType.pftNonZero:
        return 0  ! ==   A.WindCnt2;
        case o.PolyFillType.pftPositive:
        return A.WindCnt2 > 0;
        default:
        return A.WindCnt2 < 0
    }
case o.ClipType.ctUnion:
switch (e) {

    case o.PolyFillType.pftEvenOdd:
    case o.PolyFillType.pftNonZero:
    return 0   == =  A.WindCnt2;
    case o.PolyFillType.pftPositive:
    return A.WindCnt2  <=  0;
    default:
    return A.WindCnt2  >=  0
}
case o.ClipType.ctDifference:
if (A.PolyTyp   == =  o.PolyType.ptSubject) switch (e) {

    case o.PolyFillType.pftEvenOdd:
    case o.PolyFillType.pftNonZero:
    return 0   == =  A.WindCnt2;
    case o.PolyFillType.pftPositive:
    return A.WindCnt2  <=  0;
    default:
    return A.WindCnt2  >=  0
} else switch (e) {

case o.PolyFillType.pftEvenOdd:
case o.PolyFillType.pftNonZero:
return 0  ! ==   A.WindCnt2;
case o.PolyFillType.pftPositive:
return A.WindCnt2 > 0;
default:
return A.WindCnt2 < 0
}
case o.ClipType.ctXor:
if (0  ! ==   A.WindDelta) return !0;
switch (e) {

    case o.PolyFillType.pftEvenOdd:
    case o.PolyFillType.pftNonZero:
    return 0   == =  A.WindCnt2;
    case o.PolyFillType.pftPositive:
    return A.WindCnt2  <=  0;
    default:
    return A.WindCnt2  >=  0
}
}
return !0
},
o.Clipper.prototype.SetWindingCount = function(A) {

    for (var t = A.PrevInAEL; null  ! ==   t  &&  (t.PolyTyp  ! ==   A.PolyTyp  ||  0   == =  t.WindDelta);) t = t.PrevInAEL;
    if (null   == =  t) {

        var e = A.PolyTyp   == =  o.PolyType.ptSubject ? this.m_SubjFillType : this.m_ClipFillType;
        0   == =  A.WindDelta ? A.WindCnt = e   == =  o.PolyFillType.pftNegative ? -1 : 1 : A.WindCnt = A.WindDelta,
        A.WindCnt2 = 0,
        t = this.m_ActiveEdges
    } else if (0   == =  A.WindDelta  &&  this.m_ClipType  ! ==   o.ClipType.ctUnion) A.WindCnt = 1,
A.WindCnt2 = t.WindCnt2,
t = t.NextInAEL;
else if (this.IsEvenOddFillType(A)) {

    if (0   == =  A.WindDelta) {

        for (var g = !0, I = t.PrevInAEL; null  ! ==   I;) I.PolyTyp   == =  t.PolyTyp  &&  0  ! ==   I.WindDelta  &&  (g = !g),
        I = I.PrevInAEL;
        A.WindCnt = g ? 0 : 1
    } else A.WindCnt = A.WindDelta;
A.WindCnt2 = t.WindCnt2,
t = t.NextInAEL
} else t.WindCnt * t.WindDelta < 0 ? Math.abs(t.WindCnt) > 1 ? t.WindDelta * A.WindDelta < 0 ? A.WindCnt = t.WindCnt : A.WindCnt = t.WindCnt + A.WindDelta : A.WindCnt = 0   == =  A.WindDelta ? 1 : A.WindDelta : 0   == =  A.WindDelta ? A.WindCnt = t.WindCnt < 0 ? t.WindCnt - 1 : t.WindCnt + 1 : t.WindDelta * A.WindDelta < 0 ? A.WindCnt = t.WindCnt : A.WindCnt = t.WindCnt + A.WindDelta,
A.WindCnt2 = t.WindCnt2,
t = t.NextInAEL;
if (this.IsEvenOddAltFillType(A))
for (; t  ! ==   A;) 0  ! ==   t.WindDelta  &&  (A.WindCnt2 = 0   == =  A.WindCnt2 ? 1 : 0),
t = t.NextInAEL;
else
for (; t  ! ==   A;) A.WindCnt2  +=  t.WindDelta,
t = t.NextInAEL
},
o.Clipper.prototype.AddEdgeToSEL = function(A) {

    null   == =  this.m_SortedEdges ? (this.m_SortedEdges = A, A.PrevInSEL = null, A.NextInSEL = null) : (A.NextInSEL = this.m_SortedEdges, A.PrevInSEL = null, this.m_SortedEdges.PrevInSEL = A, this.m_SortedEdges = A)
},
o.Clipper.prototype.PopEdgeFromSEL = function(A) {

    if (A.v = this.m_SortedEdges, null   == =  A.v) return !1;
    var t = A.v;
    return this.m_SortedEdges = A.v.NextInSEL,
    null  ! ==   this.m_SortedEdges  &&  (this.m_SortedEdges.PrevInSEL = null),
    t.NextInSEL = null,
    t.PrevInSEL = null,
    !0
},
o.Clipper.prototype.CopyAELToSEL = function() {

    var A = this.m_ActiveEdges;
    for (this.m_SortedEdges = A; null  ! ==   A;) A.PrevInSEL = A.PrevInAEL,
    A.NextInSEL = A.NextInAEL,
    A = A.NextInAEL
},
o.Clipper.prototype.SwapPositionsInSEL = function(A, t) {

    if (!(null   == =  A.NextInSEL  &&  null   == =  A.PrevInSEL  ||  null   == =  t.NextInSEL  &&  null   == =  t.PrevInSEL)) {

        if (A.NextInSEL   == =  t) {

            var e = t.NextInSEL;
            null  ! ==   e  &&  (e.PrevInSEL = A);
            var g = A.PrevInSEL;
            null  ! ==   g  &&  (g.NextInSEL = t),
            t.PrevInSEL = g,
            t.NextInSEL = A,
            A.PrevInSEL = t,
            A.NextInSEL = e
        } else t.NextInSEL   == =  A ? (null  ! ==   (e = A.NextInSEL)  &&  (e.PrevInSEL = t), null  ! ==   (g = t.PrevInSEL)  &&  (g.NextInSEL = A), A.PrevInSEL = g, A.NextInSEL = t, t.PrevInSEL = A, t.NextInSEL = e) : (e = A.NextInSEL, g = A.PrevInSEL, A.NextInSEL = t.NextInSEL, null  ! ==   A.NextInSEL  &&  (A.NextInSEL.PrevInSEL = A), A.PrevInSEL = t.PrevInSEL, null  ! ==   A.PrevInSEL  &&  (A.PrevInSEL.NextInSEL = A), t.NextInSEL = e, null  ! ==   t.NextInSEL  &&  (t.NextInSEL.PrevInSEL = t), t.PrevInSEL = g, null  ! ==   t.PrevInSEL  &&  (t.PrevInSEL.NextInSEL = t));
    null   == =  A.PrevInSEL ? this.m_SortedEdges = A : null   == =  t.PrevInSEL  &&  (this.m_SortedEdges = t)
}
},
o.Clipper.prototype.AddLocalMaxPoly = function(A, t, e) {

    this.AddOutPt(A, e),
    0   == =  t.WindDelta  &&  this.AddOutPt(t, e),
    A.OutIdx   == =  t.OutIdx ? (A.OutIdx = -1, t.OutIdx = -1) : A.OutIdx < t.OutIdx ? this.AppendPolygon(A, t) : this.AppendPolygon(t, A)
},
o.Clipper.prototype.AddLocalMinPoly = function(A, t, e) {

    var g,
    I,
    i;
    if (o.ClipperBase.IsHorizontal(t)  ||  A.Dx > t.Dx ? (g = this.AddOutPt(A, e), t.OutIdx = A.OutIdx, A.Side = o.EdgeSide.esLeft, t.Side = o.EdgeSide.esRight, i = (I = A).PrevInAEL   == =  t ? t.PrevInAEL : I.PrevInAEL) : (g = this.AddOutPt(t, e), A.OutIdx = t.OutIdx, A.Side = o.EdgeSide.esRight, t.Side = o.EdgeSide.esLeft, i = (I = t).PrevInAEL   == =  A ? A.PrevInAEL : I.PrevInAEL), null  ! ==   i  &&  i.OutIdx  >=  0  &&  i.Top.Y < e.Y  &&  I.Top.Y < e.Y) {

        var r = o.Clipper.TopX(i, e.Y),
        C = o.Clipper.TopX(I, e.Y);
        if (r   == =  C  &&  0  ! ==   I.WindDelta  &&  0  ! ==   i.WindDelta  &&  o.ClipperBase.SlopesEqual5(new o.IntPoint2(r, e.Y), i.Top, new o.IntPoint2(C, e.Y), I.Top, this.m_UseFullRange)) {

            var n = this.AddOutPt(i, e);
            this.AddJoin(g, n, I.Top)
        }
}
return g
},
o.Clipper.prototype.AddOutPt = function(A, t) {

    if (A.OutIdx < 0) {

        var e = this.CreateOutRec();
        e.IsOpen = 0   == =  A.WindDelta;
        var g = new o.OutPt;
        return e.Pts = g,
        g.Idx = e.Idx,
        g.Pt.X = t.X,
        g.Pt.Y = t.Y,
        o.use_xyz  &&  (g.Pt.Z = t.Z),
        g.Next = g,
        g.Prev = g,
        e.IsOpen  ||  this.SetHoleState(A, e),
        A.OutIdx = e.Idx,
        g
    }
var I = (e = this.m_PolyOuts[A.OutIdx]).Pts,
i = A.Side   == =  o.EdgeSide.esLeft;
return i  &&  o.IntPoint.op_Equality(t, I.Pt) ? I : !i  &&  o.IntPoint.op_Equality(t, I.Prev.Pt) ? I.Prev : ((g = new o.OutPt).Idx = e.Idx, g.Pt.X = t.X, g.Pt.Y = t.Y, o.use_xyz  &&  (g.Pt.Z = t.Z), g.Next = I, g.Prev = I.Prev, g.Prev.Next = g, I.Prev = g, i  &&  (e.Pts = g), g)
},
o.Clipper.prototype.GetLastOutPt = function(A) {

    var t = this.m_PolyOuts[A.OutIdx];
    return A.Side   == =  o.EdgeSide.esLeft ? t.Pts : t.Pts.Prev
},
o.Clipper.prototype.SwapPoints = function(A, t) {

    var e = new o.IntPoint1(A.Value);
    A.Value.X = t.Value.X,
    A.Value.Y = t.Value.Y,
    o.use_xyz  &&  (A.Value.Z = t.Value.Z),
    t.Value.X = e.X,
    t.Value.Y = e.Y,
    o.use_xyz  &&  (t.Value.Z = e.Z)
},
o.Clipper.prototype.HorzSegmentsOverlap = function(A, t, e, g) {

    var I;
    return A > t  &&  (I = A, A = t, t = I),
    e > g  &&  (I = e, e = g, g = I),
    A < g  &&  e < t
},
o.Clipper.prototype.SetHoleState = function(A, t) {

    for (var e = A.PrevInAEL, g = null; null  ! ==   e;) e.OutIdx  >=  0  &&  0  ! ==   e.WindDelta  &&  (null   == =  g ? g = e : g.OutIdx   == =  e.OutIdx  &&  (g = null)),
    e = e.PrevInAEL;
    null   == =  g ? (t.FirstLeft = null, t.IsHole = !1) : (t.FirstLeft = this.m_PolyOuts[g.OutIdx], t.IsHole = !t.FirstLeft.IsHole)
},
o.Clipper.prototype.GetDx = function(A, t) {

    return A.Y   == =  t.Y ? o.ClipperBase.horizontal : (t.X - A.X) / (t.Y - A.Y)
},
o.Clipper.prototype.FirstIsBottomPt = function(A, t) {

    for (var e = A.Prev; o.IntPoint.op_Equality(e.Pt, A.Pt)  &&  e  ! ==   A;) e = e.Prev;
    var g = Math.abs(this.GetDx(A.Pt, e.Pt));
    for (e = A.Next; o.IntPoint.op_Equality(e.Pt, A.Pt)  &&  e  ! ==   A;) e = e.Next;
    var I = Math.abs(this.GetDx(A.Pt, e.Pt));
    for (e = t.Prev; o.IntPoint.op_Equality(e.Pt, t.Pt)  &&  e  ! ==   t;) e = e.Prev;
    var i = Math.abs(this.GetDx(t.Pt, e.Pt));
    for (e = t.Next; o.IntPoint.op_Equality(e.Pt, t.Pt)  &&  e  ! ==   t;) e = e.Next;
    var r = Math.abs(this.GetDx(t.Pt, e.Pt));
    return Math.max(g, I)   == =  Math.max(i, r)  &&  Math.min(g, I)   == =  Math.min(i, r) ? this.Area(A) > 0 : g  >=  i  &&  g  >=  r  ||  I  >=  i  &&  I  >=  r
},
o.Clipper.prototype.GetBottomPt = function(A) {

    for (var t = null, e = A.Next; e  ! ==   A;) e.Pt.Y > A.Pt.Y ? (A = e, t = null) : e.Pt.Y   == =  A.Pt.Y  &&  e.Pt.X  <=  A.Pt.X  &&  (e.Pt.X < A.Pt.X ? (t = null, A = e) : e.Next  ! ==   A  &&  e.Prev  ! ==   A  &&  (t = e)),
    e = e.Next;
    if (null  ! ==   t)
    for (; t  ! ==   e;)
    for (this.FirstIsBottomPt(e, t)  ||  (A = t), t = t.Next; o.IntPoint.op_Inequality(t.Pt, A.Pt);) t = t.Next;
    return A
},
o.Clipper.prototype.GetLowermostRec = function(A, t) {

    null   == =  A.BottomPt  &&  (A.BottomPt = this.GetBottomPt(A.Pts)),
    null   == =  t.BottomPt  &&  (t.BottomPt = this.GetBottomPt(t.Pts));
    var e = A.BottomPt,
    g = t.BottomPt;
    return e.Pt.Y > g.Pt.Y ? A : e.Pt.Y < g.Pt.Y ? t : e.Pt.X < g.Pt.X ? A : e.Pt.X > g.Pt.X  ||  e.Next   == =  e ? t : g.Next   == =  g  ||  this.FirstIsBottomPt(e, g) ? A : t
},
o.Clipper.prototype.OutRec1RightOfOutRec2 = function(A, t) {

    do {

        if ((A = A.FirstLeft)   == =  t) return !0
    } while (null  ! ==   A);
return !1
},
o.Clipper.prototype.GetOutRec = function(A) {

    for (var t = this.m_PolyOuts[A]; t  ! ==   this.m_PolyOuts[t.Idx];) t = this.m_PolyOuts[t.Idx];
    return t
},
o.Clipper.prototype.AppendPolygon = function(A, t) {

    var e,
    g = this.m_PolyOuts[A.OutIdx],
    I = this.m_PolyOuts[t.OutIdx];
    e = this.OutRec1RightOfOutRec2(g, I) ? I : this.OutRec1RightOfOutRec2(I, g) ? g : this.GetLowermostRec(g, I);
    var i = g.Pts,
    r = i.Prev,
    C = I.Pts,
    n = C.Prev;
    A.Side   == =  o.EdgeSide.esLeft ? t.Side   == =  o.EdgeSide.esLeft ? (this.ReversePolyPtLinks(C), C.Next = i, i.Prev = C, r.Next = n, n.Prev = r, g.Pts = n) : (n.Next = i, i.Prev = n, C.Prev = r, r.Next = C, g.Pts = C) : t.Side   == =  o.EdgeSide.esRight ? (this.ReversePolyPtLinks(C), r.Next = n, n.Prev = r, C.Next = i, i.Prev = C) : (r.Next = C, C.Prev = r, i.Prev = n, n.Next = i),
    g.BottomPt = null,
    e   == =  I  &&  (I.FirstLeft  ! ==   g  &&  (g.FirstLeft = I.FirstLeft), g.IsHole = I.IsHole),
    I.Pts = null,
    I.BottomPt = null,
    I.FirstLeft = g;
    var s = A.OutIdx,
    a = t.OutIdx;
    A.OutIdx = -1,
    t.OutIdx = -1;
    for (var B = this.m_ActiveEdges; null  ! ==   B;) {

        if (B.OutIdx   == =  a) {

            B.OutIdx = s,
            B.Side = A.Side;
            break
        }
    B = B.NextInAEL
}
I.Idx = g.Idx
},
o.Clipper.prototype.ReversePolyPtLinks = function(A) {

    if (null  ! ==   A) {

        var t,
        e;
        t = A;
        do {

            e = t.Next,
            t.Next = t.Prev,
            t.Prev = e,
            t = e
        } while (t  ! ==   A)
}
},
o.Clipper.SwapSides = function(A, t) {

    var e = A.Side;
    A.Side = t.Side,
    t.Side = e
},
o.Clipper.SwapPolyIndexes = function(A, t) {

    var e = A.OutIdx;
    A.OutIdx = t.OutIdx,
    t.OutIdx = e
},
o.Clipper.prototype.IntersectEdges = function(A, t, e) {

    var g = A.OutIdx  >=  0,
    I = t.OutIdx  >=  0;
    if (o.use_xyz  &&  this.SetZ(e, A, t), !o.use_lines  ||  0  ! ==   A.WindDelta  &&  0  ! ==   t.WindDelta) {

        if (A.PolyTyp   == =  t.PolyTyp)
        if (this.IsEvenOddFillType(A)) {

            var i = A.WindCnt;
            A.WindCnt = t.WindCnt,
            t.WindCnt = i
        } else A.WindCnt + t.WindDelta   == =  0 ? A.WindCnt = -A.WindCnt : A.WindCnt  +=  t.WindDelta,
    t.WindCnt - A.WindDelta  ==  0 ? t.WindCnt = -t.WindCnt : t.WindCnt  -=  A.WindDelta;
    else this.IsEvenOddFillType(t) ? A.WindCnt2 = 0   == =  A.WindCnt2 ? 1 : 0 : A.WindCnt2  +=  t.WindDelta,
    this.IsEvenOddFillType(A) ? t.WindCnt2 = 0   == =  t.WindCnt2 ? 1 : 0 : t.WindCnt2  -=  A.WindDelta;
    var r,
    C,
    n,
    s,
    a,
    B;
    switch (A.PolyTyp   == =  o.PolyType.ptSubject ? (r = this.m_SubjFillType, n = this.m_ClipFillType) : (r = this.m_ClipFillType, n = this.m_SubjFillType), t.PolyTyp   == =  o.PolyType.ptSubject ? (C = this.m_SubjFillType, s = this.m_ClipFillType) : (C = this.m_ClipFillType, s = this.m_SubjFillType), r) {

        case o.PolyFillType.pftPositive:
        a = A.WindCnt;
        break;
        case o.PolyFillType.pftNegative:
        a = -A.WindCnt;
        break;
        default:
        a = Math.abs(A.WindCnt)
    }
switch (C) {

    case o.PolyFillType.pftPositive:
    B = t.WindCnt;
    break;
    case o.PolyFillType.pftNegative:
    B = -t.WindCnt;
    break;
    default:
    B = Math.abs(t.WindCnt)
}
if (g  &&  I) 0  ! ==   a  &&  1  ! ==   a  ||  0  ! ==   B  &&  1  ! ==   B  ||  A.PolyTyp  ! ==   t.PolyTyp  &&  this.m_ClipType  ! ==   o.ClipType.ctXor ? this.AddLocalMaxPoly(A, t, e) : (this.AddOutPt(A, e), this.AddOutPt(t, e), o.Clipper.SwapSides(A, t), o.Clipper.SwapPolyIndexes(A, t));
else if (g) 0  ! ==   B  &&  1  ! ==   B  ||  (this.AddOutPt(A, e), o.Clipper.SwapSides(A, t), o.Clipper.SwapPolyIndexes(A, t));
else if (I) 0  ! ==   a  &&  1  ! ==   a  ||  (this.AddOutPt(t, e), o.Clipper.SwapSides(A, t), o.Clipper.SwapPolyIndexes(A, t));
else if (!(0  ! ==   a  &&  1  ! ==   a  ||  0  ! ==   B  &&  1  ! ==   B)) {

    var E,
    Q;
    switch (n) {

        case o.PolyFillType.pftPositive:
        E = A.WindCnt2;
        break;
        case o.PolyFillType.pftNegative:
        E = -A.WindCnt2;
        break;
        default:
        E = Math.abs(A.WindCnt2)
    }
switch (s) {

    case o.PolyFillType.pftPositive:
    Q = t.WindCnt2;
    break;
    case o.PolyFillType.pftNegative:
    Q = -t.WindCnt2;
    break;
    default:
    Q = Math.abs(t.WindCnt2)
}
if (A.PolyTyp  ! ==   t.PolyTyp) this.AddLocalMinPoly(A, t, e);
else if (1   == =  a  &&  1   == =  B) switch (this.m_ClipType) {

    case o.ClipType.ctIntersection:
    E > 0  &&  Q > 0  &&  this.AddLocalMinPoly(A, t, e);
    break;
    case o.ClipType.ctUnion:
    E  <=  0  &&  Q  <=  0  &&  this.AddLocalMinPoly(A, t, e);
    break;
    case o.ClipType.ctDifference:
    (A.PolyTyp   == =  o.PolyType.ptClip  &&  E > 0  &&  Q > 0  ||  A.PolyTyp   == =  o.PolyType.ptSubject  &&  E  <=  0  &&  Q  <=  0)  &&  this.AddLocalMinPoly(A, t, e);
    break;
    case o.ClipType.ctXor:
    this.AddLocalMinPoly(A, t, e)
} else o.Clipper.SwapSides(A, t)
}
} else {

if (0   == =  A.WindDelta  &&  0   == =  t.WindDelta) return;
A.PolyTyp   == =  t.PolyTyp  &&  A.WindDelta  ! ==   t.WindDelta  &&  this.m_ClipType   == =  o.ClipType.ctUnion ? 0   == =  A.WindDelta ? I  &&  (this.AddOutPt(A, e), g  &&  (A.OutIdx = -1)) : g  &&  (this.AddOutPt(t, e), I  &&  (t.OutIdx = -1)) : A.PolyTyp  ! ==   t.PolyTyp  &&  (0  ! ==   A.WindDelta  ||  1  ! ==   Math.abs(t.WindCnt)  ||  this.m_ClipType   == =  o.ClipType.ctUnion  &&  0  ! ==   t.WindCnt2 ? 0  ! ==   t.WindDelta  ||  1  ! ==   Math.abs(A.WindCnt)  ||  this.m_ClipType   == =  o.ClipType.ctUnion  &&  0  ! ==   A.WindCnt2  ||  (this.AddOutPt(t, e), I  &&  (t.OutIdx = -1)) : (this.AddOutPt(A, e), g  &&  (A.OutIdx = -1)))
}
},
o.Clipper.prototype.DeleteFromSEL = function(A) {

    var t = A.PrevInSEL,
    e = A.NextInSEL;
    null   == =  t  &&  null   == =  e  &&  A  ! ==   this.m_SortedEdges  ||  (null  ! ==   t ? t.NextInSEL = e : this.m_SortedEdges = e, null  ! ==   e  &&  (e.PrevInSEL = t), A.NextInSEL = null, A.PrevInSEL = null)
},
o.Clipper.prototype.ProcessHorizontals = function() {

    for (var A = {
    }; this.PopEdgeFromSEL(A);) this.ProcessHorizontal(A.v)
},
o.Clipper.prototype.GetHorzDirection = function(A, t) {

    A.Bot.X < A.Top.X ? (t.Left = A.Bot.X, t.Right = A.Top.X, t.Dir = o.Direction.dLeftToRight) : (t.Left = A.Top.X, t.Right = A.Bot.X, t.Dir = o.Direction.dRightToLeft)
},
o.Clipper.prototype.ProcessHorizontal = function(A) {

    var t = {

        Dir: null,
        Left: null,
        Right: null
    };
this.GetHorzDirection(A, t);
for (var e = t.Dir, g = t.Left, I = t.Right, i = 0   == =  A.WindDelta, r = A, C = null; null  ! ==   r.NextInLML  &&  o.ClipperBase.IsHorizontal(r.NextInLML);) r = r.NextInLML;
null   == =  r.NextInLML  &&  (C = this.GetMaximaPair(r));
var n = this.m_Maxima;
if (null  ! ==   n)
if (e   == =  o.Direction.dLeftToRight) {

    for (; null  ! ==   n  &&  n.X  <=  A.Bot.X;) n = n.Next;
    null  ! ==   n  &&  n.X  >=  r.Top.X  &&  (n = null)
} else {

for (; null  ! ==   n.Next  &&  n.Next.X < A.Bot.X;) n = n.Next;
n.X  <=  r.Top.X  &&  (n = null)
}
for (var s = null;;) {

    for (var a = A   == =  r, B = this.GetNextInAEL(A, e); null  ! ==   B;) {

        if (null  ! ==   n)
        if (e   == =  o.Direction.dLeftToRight)
        for (; null  ! ==   n  &&  n.X < B.Curr.X;) A.OutIdx  >=  0  &&  !i  &&  this.AddOutPt(A, new o.IntPoint2(n.X, A.Bot.Y)),
        n = n.Next;
        else
        for (; null  ! ==   n  &&  n.X > B.Curr.X;) A.OutIdx  >=  0  &&  !i  &&  this.AddOutPt(A, new o.IntPoint2(n.X, A.Bot.Y)),
        n = n.Prev;
        if (e   == =  o.Direction.dLeftToRight  &&  B.Curr.X > I  ||  e   == =  o.Direction.dRightToLeft  &&  B.Curr.X < g) break;
        if (B.Curr.X   == =  A.Top.X  &&  null  ! ==   A.NextInLML  &&  B.Dx < A.NextInLML.Dx) break;
        if (A.OutIdx  >=  0  &&  !i) {

            o.use_xyz  &&  (e   == =  o.Direction.dLeftToRight ? this.SetZ(B.Curr, A, B) : this.SetZ(B.Curr, B, A)),
            s = this.AddOutPt(A, B.Curr);
            for (var E = this.m_SortedEdges; null  ! ==   E;) {

                if (E.OutIdx  >=  0  &&  this.HorzSegmentsOverlap(A.Bot.X, A.Top.X, E.Bot.X, E.Top.X)) {

                    var Q = this.GetLastOutPt(E);
                    this.AddJoin(Q, s, E.Top)
                }
            E = E.NextInSEL
        }
    this.AddGhostJoin(s, A.Bot)
}
if (B   == =  C  &&  a) return A.OutIdx  >=  0  &&  this.AddLocalMaxPoly(A, C, A.Top),
this.DeleteFromAEL(A),
void this.DeleteFromAEL(C);
if (e   == =  o.Direction.dLeftToRight) {

    var c = new o.IntPoint2(B.Curr.X, A.Curr.Y);
    this.IntersectEdges(A, B, c)
} else c = new o.IntPoint2(B.Curr.X, A.Curr.Y),
this.IntersectEdges(B, A, c);
var h = this.GetNextInAEL(B, e);
this.SwapPositionsInAEL(A, B),
B = h
}
if (null   == =  A.NextInLML  ||  !o.ClipperBase.IsHorizontal(A.NextInLML)) break;
(A = this.UpdateEdgeIntoAEL(A)).OutIdx  >=  0  &&  this.AddOutPt(A, A.Bot),
t = {

    Dir: e,
    Left: g,
    Right: I
},
this.GetHorzDirection(A, t),
e = t.Dir,
g = t.Left,
I = t.Right
}
if (A.OutIdx  >=  0  &&  null   == =  s) {

    for (s = this.GetLastOutPt(A), E = this.m_SortedEdges; null  ! ==   E;) E.OutIdx  >=  0  &&  this.HorzSegmentsOverlap(A.Bot.X, A.Top.X, E.Bot.X, E.Top.X)  &&  (Q = this.GetLastOutPt(E), this.AddJoin(Q, s, E.Top)),
    E = E.NextInSEL;
    this.AddGhostJoin(s, A.Top)
}
if (null  ! ==   A.NextInLML)
if (A.OutIdx  >=  0) {

    if (s = this.AddOutPt(A, A.Top), 0   == =  (A = this.UpdateEdgeIntoAEL(A)).WindDelta) return;
    var l = A.PrevInAEL;
    h = A.NextInAEL,
    null  ! ==   l  &&  l.Curr.X   == =  A.Bot.X  &&  l.Curr.Y   == =  A.Bot.Y  &&  0   == =  l.WindDelta  &&  l.OutIdx  >=  0  &&  l.Curr.Y > l.Top.Y  &&  o.ClipperBase.SlopesEqual3(A, l, this.m_UseFullRange) ? (Q = this.AddOutPt(l, A.Bot), this.AddJoin(s, Q, A.Top)) : null  ! ==   h  &&  h.Curr.X   == =  A.Bot.X  &&  h.Curr.Y   == =  A.Bot.Y  &&  0  ! ==   h.WindDelta  &&  h.OutIdx  >=  0  &&  h.Curr.Y > h.Top.Y  &&  o.ClipperBase.SlopesEqual3(A, h, this.m_UseFullRange)  &&  (Q = this.AddOutPt(h, A.Bot), this.AddJoin(s, Q, A.Top))
} else A = this.UpdateEdgeIntoAEL(A);
else A.OutIdx  >=  0  &&  this.AddOutPt(A, A.Top),
this.DeleteFromAEL(A)
},
o.Clipper.prototype.GetNextInAEL = function(A, t) {

    return t   == =  o.Direction.dLeftToRight ? A.NextInAEL : A.PrevInAEL
},
o.Clipper.prototype.IsMinima = function(A) {

    return null  ! ==   A  &&  A.Prev.NextInLML  ! ==   A  &&  A.Next.NextInLML  ! ==   A
},
o.Clipper.prototype.IsMaxima = function(A, t) {

    return null  ! ==   A  &&  A.Top.Y   == =  t  &&  null   == =  A.NextInLML
},
o.Clipper.prototype.IsIntermediate = function(A, t) {

    return A.Top.Y   == =  t  &&  null  ! ==   A.NextInLML
},
o.Clipper.prototype.GetMaximaPair = function(A) {

    return o.IntPoint.op_Equality(A.Next.Top, A.Top)  &&  null   == =  A.Next.NextInLML ? A.Next : o.IntPoint.op_Equality(A.Prev.Top, A.Top)  &&  null   == =  A.Prev.NextInLML ? A.Prev : null
},
o.Clipper.prototype.GetMaximaPairEx = function(A) {

    var t = this.GetMaximaPair(A);
    return null   == =  t  ||  t.OutIdx   == =  o.ClipperBase.Skip  ||  t.NextInAEL   == =  t.PrevInAEL  &&  !o.ClipperBase.IsHorizontal(t) ? null : t
},
o.Clipper.prototype.ProcessIntersections = function(A) {

    if (null   == =  this.m_ActiveEdges) return !0;
    try {

        if (this.BuildIntersectList(A), 0   == =  this.m_IntersectList.length) return !0;
        if (1  ! ==   this.m_IntersectList.length  &&  !this.FixupIntersectionOrder()) return !1;
        this.ProcessIntersectList()
    } catch (A) {

    this.m_SortedEdges = null,
    this.m_IntersectList.length = 0,
    o.Error("ProcessIntersections error")
}
return this.m_SortedEdges = null,
!0
},
o.Clipper.prototype.BuildIntersectList = function(A) {

    if (null  ! ==   this.m_ActiveEdges) {

        var t = this.m_ActiveEdges;
        for (this.m_SortedEdges = t; null  ! ==   t;) t.PrevInSEL = t.PrevInAEL,
        t.NextInSEL = t.NextInAEL,
        t.Curr.X = o.Clipper.TopX(t, A),
        t = t.NextInAEL;
        for (var e = !0; e  &&  null  ! ==   this.m_SortedEdges;) {

            for (e = !1, t = this.m_SortedEdges; null  ! ==   t.NextInSEL;) {

                var g = t.NextInSEL,
                I = new o.IntPoint0;
                if (t.Curr.X > g.Curr.X) {

                    this.IntersectPoint(t, g, I),
                    I.Y < A  &&  (I = new o.IntPoint2(o.Clipper.TopX(t, A), A));
                    var i = new o.IntersectNode;
                    i.Edge1 = t,
                    i.Edge2 = g,
                    i.Pt.X = I.X,
                    i.Pt.Y = I.Y,
                    o.use_xyz  &&  (i.Pt.Z = I.Z),
                    this.m_IntersectList.push(i),
                    this.SwapPositionsInSEL(t, g),
                    e = !0
                } else t = g
        }
    if (null   == =  t.PrevInSEL) break;
    t.PrevInSEL.NextInSEL = null
}
this.m_SortedEdges = null
}
},
o.Clipper.prototype.EdgesAdjacent = function(A) {

    return A.Edge1.NextInSEL   == =  A.Edge2  ||  A.Edge1.PrevInSEL   == =  A.Edge2
},
o.Clipper.IntersectNodeSort = function(A, t) {

    return t.Pt.Y - A.Pt.Y
},
o.Clipper.prototype.FixupIntersectionOrder = function() {

    this.m_IntersectList.sort(this.m_IntersectNodeComparer),
    this.CopyAELToSEL();
    for (var A = this.m_IntersectList.length, t = 0; t < A; t++) {

        if (!this.EdgesAdjacent(this.m_IntersectList[t])) {

            for (var e = t + 1; e < A  &&  !this.EdgesAdjacent(this.m_IntersectList[e]);) e++;
            if (e   == =  A) return !1;
            var g = this.m_IntersectList[t];
            this.m_IntersectList[t] = this.m_IntersectList[e],
            this.m_IntersectList[e] = g
        }
    this.SwapPositionsInSEL(this.m_IntersectList[t].Edge1, this.m_IntersectList[t].Edge2)
}
return !0
},
o.Clipper.prototype.ProcessIntersectList = function() {

    for (var A = 0, t = this.m_IntersectList.length; A < t; A++) {

        var e = this.m_IntersectList[A];
        this.IntersectEdges(e.Edge1, e.Edge2, e.Pt),
        this.SwapPositionsInAEL(e.Edge1, e.Edge2)
    }
this.m_IntersectList.length = 0
};
s.msie ? o.Clipper.Round = function(A) {

    return A < 0 ? Math.ceil(A - .5) : Math.round(A)
} : s.chromium ? o.Clipper.Round = function(A) {

return A < 0 ? -Math.round(Math.abs(A)) : Math.round(A)
} : s.safari ? o.Clipper.Round = function(A) {

return A < 0 ? (A  -=  .5) < -2147483648 ? Math.ceil(A) : 0 | A : (A  +=  .5) > 2147483647 ? Math.floor(A) : 0 | A
} : o.Clipper.Round = function(A) {

return A < 0 ? Math.ceil(A - .5) : Math.floor(A + .5)
},
o.Clipper.TopX = function(A, t) {

    return t   == =  A.Top.Y ? A.Top.X : A.Bot.X + o.Clipper.Round(A.Dx * (t - A.Bot.Y))
},
o.Clipper.prototype.IntersectPoint = function(A, t, e) {

    var g,
    I;
    if (e.X = 0, e.Y = 0, A.Dx   == =  t.Dx) return e.Y = A.Curr.Y,
    void(e.X = o.Clipper.TopX(A, e.Y));
    if (0   == =  A.Delta.X) e.X = A.Bot.X,
    o.ClipperBase.IsHorizontal(t) ? e.Y = t.Bot.Y : (I = t.Bot.Y - t.Bot.X / t.Dx, e.Y = o.Clipper.Round(e.X / t.Dx + I));
    else if (0   == =  t.Delta.X) e.X = t.Bot.X,
    o.ClipperBase.IsHorizontal(A) ? e.Y = A.Bot.Y : (g = A.Bot.Y - A.Bot.X / A.Dx, e.Y = o.Clipper.Round(e.X / A.Dx + g));
    else {

        g = A.Bot.X - A.Bot.Y * A.Dx;
        var i = ((I = t.Bot.X - t.Bot.Y * t.Dx) - g) / (A.Dx - t.Dx);
        e.Y = o.Clipper.Round(i),
        Math.abs(A.Dx) < Math.abs(t.Dx) ? e.X = o.Clipper.Round(A.Dx * i + g) : e.X = o.Clipper.Round(t.Dx * i + I)
    }
if (e.Y < A.Top.Y  ||  e.Y < t.Top.Y) {

    if (A.Top.Y > t.Top.Y) return e.Y = A.Top.Y,
    e.X = o.Clipper.TopX(t, A.Top.Y),
    e.X < A.Top.X;
    e.Y = t.Top.Y,
    Math.abs(A.Dx) < Math.abs(t.Dx) ? e.X = o.Clipper.TopX(A, e.Y) : e.X = o.Clipper.TopX(t, e.Y)
}
e.Y > A.Curr.Y  &&  (e.Y = A.Curr.Y, Math.abs(A.Dx) > Math.abs(t.Dx) ? e.X = o.Clipper.TopX(t, e.Y) : e.X = o.Clipper.TopX(A, e.Y))
},
o.Clipper.prototype.ProcessEdgesAtTopOfScanbeam = function(A) {

    for (var t = this.m_ActiveEdges; null  ! ==   t;) {

        var e = this.IsMaxima(t, A);
        if (e) {

            var g = this.GetMaximaPairEx(t);
            e = null   == =  g  ||  !o.ClipperBase.IsHorizontal(g)
        }
    if (e) {

        this.StrictlySimple  &&  this.InsertMaxima(t.Top.X);
        var I = t.PrevInAEL;
        this.DoMaxima(t),
        t = null   == =  I ? this.m_ActiveEdges : I.NextInAEL
    } else {

    if (this.IsIntermediate(t, A)  &&  o.ClipperBase.IsHorizontal(t.NextInLML) ? ((t = this.UpdateEdgeIntoAEL(t)).OutIdx  >=  0  &&  this.AddOutPt(t, t.Bot), this.AddEdgeToSEL(t)) : (t.Curr.X = o.Clipper.TopX(t, A), t.Curr.Y = A), o.use_xyz  &&  (t.Top.Y   == =  A ? t.Curr.Z = t.Top.Z : t.Bot.Y   == =  A ? t.Curr.Z = t.Bot.Z : t.Curr.Z = 0), this.StrictlySimple  &&  (I = t.PrevInAEL, t.OutIdx  >=  0  &&  0  ! ==   t.WindDelta  &&  null  ! ==   I  &&  I.OutIdx  >=  0  &&  I.Curr.X   == =  t.Curr.X  &&  0  ! ==   I.WindDelta)) {

        var i = new o.IntPoint1(t.Curr);
        o.use_xyz  &&  this.SetZ(i, I, t);
        var r = this.AddOutPt(I, i),
        C = this.AddOutPt(t, i);
        this.AddJoin(r, C, i)
    }
t = t.NextInAEL
}
}
for (this.ProcessHorizontals(), this.m_Maxima = null, t = this.m_ActiveEdges; null  ! ==   t;) {

    if (this.IsIntermediate(t, A)) {

        r = null,
        t.OutIdx  >=  0  &&  (r = this.AddOutPt(t, t.Top)),
        I = (t = this.UpdateEdgeIntoAEL(t)).PrevInAEL;
        var n = t.NextInAEL;
        null  ! ==   I  &&  I.Curr.X   == =  t.Bot.X  &&  I.Curr.Y   == =  t.Bot.Y  &&  null  ! ==   r  &&  I.OutIdx  >=  0  &&  I.Curr.Y   == =  I.Top.Y  &&  o.ClipperBase.SlopesEqual5(t.Curr, t.Top, I.Curr, I.Top, this.m_UseFullRange)  &&  0  ! ==   t.WindDelta  &&  0  ! ==   I.WindDelta ? (C = this.AddOutPt(ePrev2, t.Bot), this.AddJoin(r, C, t.Top)) : null  ! ==   n  &&  n.Curr.X   == =  t.Bot.X  &&  n.Curr.Y   == =  t.Bot.Y  &&  null  ! ==   r  &&  n.OutIdx  >=  0  &&  n.Curr.Y   == =  n.Top.Y  &&  o.ClipperBase.SlopesEqual5(t.Curr, t.Top, n.Curr, n.Top, this.m_UseFullRange)  &&  0  ! ==   t.WindDelta  &&  0  ! ==   n.WindDelta  &&  (C = this.AddOutPt(n, t.Bot), this.AddJoin(r, C, t.Top))
    }
t = t.NextInAEL
}
},
o.Clipper.prototype.DoMaxima = function(A) {

    var t = this.GetMaximaPairEx(A);
    if (null   == =  t) return A.OutIdx  >=  0  &&  this.AddOutPt(A, A.Top),
    void this.DeleteFromAEL(A);
    for (var e = A.NextInAEL; null  ! ==   e  &&  e  ! ==   t;) this.IntersectEdges(A, e, A.Top),
    this.SwapPositionsInAEL(A, e),
    e = A.NextInAEL;
    - 1   == =  A.OutIdx  &&  -1   == =  t.OutIdx ? (this.DeleteFromAEL(A), this.DeleteFromAEL(t)) : A.OutIdx  >=  0  &&  t.OutIdx  >=  0 ? (A.OutIdx  >=  0  &&  this.AddLocalMaxPoly(A, t, A.Top), this.DeleteFromAEL(A), this.DeleteFromAEL(t)) : o.use_lines  &&  0   == =  A.WindDelta ? (A.OutIdx  >=  0  &&  (this.AddOutPt(A, A.Top), A.OutIdx = o.ClipperBase.Unassigned), this.DeleteFromAEL(A), t.OutIdx  >=  0  &&  (this.AddOutPt(t, A.Top), t.OutIdx = o.ClipperBase.Unassigned), this.DeleteFromAEL(t)) : o.Error("DoMaxima error")
},
o.Clipper.ReversePaths = function(A) {

    for (var t = 0, e = A.length; t < e; t++) A[t].reverse()
},
o.Clipper.Orientation = function(A) {

    return o.Clipper.Area(A)  >=  0
},
o.Clipper.prototype.PointCount = function(A) {

    if (null   == =  A) return 0;
    var t = 0,
    e = A;
    do {

        t++,
        e = e.Next
    } while (e  ! ==   A);
return t
},
o.Clipper.prototype.BuildResult = function(A) {

    o.Clear(A);
    for (var t = 0, e = this.m_PolyOuts.length; t < e; t++) {

        var g = this.m_PolyOuts[t];
        if (null  ! ==   g.Pts) {

            var I = g.Pts.Prev,
            i = this.PointCount(I);
            if (!(i < 2)) {

                for (var r = new Array(i), C = 0; C < i; C++) r[C] = I.Pt,
                I = I.Prev;
                A.push(r)
            }
    }
}
},
o.Clipper.prototype.BuildResult2 = function(A) {

    A.Clear();
    for (var t = 0, e = this.m_PolyOuts.length; t < e; t++) {

        var g = this.m_PolyOuts[t],
        I = this.PointCount(g.Pts);
        if (!(g.IsOpen  &&  I < 2  ||  !g.IsOpen  &&  I < 3)) {

            this.FixHoleLinkage(g);
            var i = new o.PolyNode;
            A.m_AllPolys.push(i),
            g.PolyNode = i,
            i.m_polygon.length = I;
            for (var r = g.Pts.Prev, C = 0; C < I; C++) i.m_polygon[C] = r.Pt,
            r = r.Prev
        }
}
for (t = 0, e = this.m_PolyOuts.length; t < e; t++) null  ! ==   (g = this.m_PolyOuts[t]).PolyNode  &&  (g.IsOpen ? (g.PolyNode.IsOpen = !0, A.AddChild(g.PolyNode)) : null  ! ==   g.FirstLeft  &&  null  ! ==   g.FirstLeft.PolyNode ? g.FirstLeft.PolyNode.AddChild(g.PolyNode) : A.AddChild(g.PolyNode))
},
o.Clipper.prototype.FixupOutPolyline = function(A) {

    for (var t = A.Pts, e = t.Prev; t  ! ==   e;)
    if (t = t.Next, o.IntPoint.op_Equality(t.Pt, t.Prev.Pt)) {

        t   == =  e  &&  (e = t.Prev);
        var g = t.Prev;
        g.Next = t.Next,
        t.Next.Prev = g,
        t = g
    }
t   == =  t.Prev  &&  (A.Pts = null)
},
o.Clipper.prototype.FixupOutPolygon = function(A) {

    var t = null;
    A.BottomPt = null;
    for (var e = A.Pts, g = this.PreserveCollinear  ||  this.StrictlySimple;;) {

        if (e.Prev   == =  e  ||  e.Prev   == =  e.Next) return void(A.Pts = null);
        if (o.IntPoint.op_Equality(e.Pt, e.Next.Pt)  ||  o.IntPoint.op_Equality(e.Pt, e.Prev.Pt)  ||  o.ClipperBase.SlopesEqual4(e.Prev.Pt, e.Pt, e.Next.Pt, this.m_UseFullRange)  &&  (!g  ||  !this.Pt2IsBetweenPt1AndPt3(e.Prev.Pt, e.Pt, e.Next.Pt))) t = null,
        e.Prev.Next = e.Next,
        e.Next.Prev = e.Prev,
        e = e.Prev;
        else {

            if (e   == =  t) break;
            null   == =  t  &&  (t = e),
            e = e.Next
        }
}
A.Pts = e
},
o.Clipper.prototype.DupOutPt = function(A, t) {

    var e = new o.OutPt;
    return e.Pt.X = A.Pt.X,
    e.Pt.Y = A.Pt.Y,
    o.use_xyz  &&  (e.Pt.Z = A.Pt.Z),
    e.Idx = A.Idx,
    t ? (e.Next = A.Next, e.Prev = A, A.Next.Prev = e, A.Next = e) : (e.Prev = A.Prev, e.Next = A, A.Prev.Next = e, A.Prev = e),
    e
},
o.Clipper.prototype.GetOverlap = function(A, t, e, g, I) {

    return A < t ? e < g ? (I.Left = Math.max(A, e), I.Right = Math.min(t, g)) : (I.Left = Math.max(A, g), I.Right = Math.min(t, e)) : e < g ? (I.Left = Math.max(t, e), I.Right = Math.min(A, g)) : (I.Left = Math.max(t, g), I.Right = Math.min(A, e)),
    I.Left < I.Right
},
o.Clipper.prototype.JoinHorz = function(A, t, e, g, I, i) {

    var r = A.Pt.X > t.Pt.X ? o.Direction.dRightToLeft : o.Direction.dLeftToRight,
    C = e.Pt.X > g.Pt.X ? o.Direction.dRightToLeft : o.Direction.dLeftToRight;
    if (r   == =  C) return !1;
    if (r   == =  o.Direction.dLeftToRight) {

        for (; A.Next.Pt.X  <=  I.X  &&  A.Next.Pt.X  >=  A.Pt.X  &&  A.Next.Pt.Y   == =  I.Y;) A = A.Next;
        i  &&  A.Pt.X  ! ==   I.X  &&  (A = A.Next),
        t = this.DupOutPt(A, !i),
        o.IntPoint.op_Inequality(t.Pt, I)  &&  ((A = t).Pt.X = I.X, A.Pt.Y = I.Y, o.use_xyz  &&  (A.Pt.Z = I.Z), t = this.DupOutPt(A, !i))
    } else {

    for (; A.Next.Pt.X  >=  I.X  &&  A.Next.Pt.X  <=  A.Pt.X  &&  A.Next.Pt.Y   == =  I.Y;) A = A.Next;
    i  ||  A.Pt.X   == =  I.X  ||  (A = A.Next),
    t = this.DupOutPt(A, i),
    o.IntPoint.op_Inequality(t.Pt, I)  &&  ((A = t).Pt.X = I.X, A.Pt.Y = I.Y, o.use_xyz  &&  (A.Pt.Z = I.Z), t = this.DupOutPt(A, i))
}
if (C   == =  o.Direction.dLeftToRight) {

    for (; e.Next.Pt.X  <=  I.X  &&  e.Next.Pt.X  >=  e.Pt.X  &&  e.Next.Pt.Y   == =  I.Y;) e = e.Next;
    i  &&  e.Pt.X  ! ==   I.X  &&  (e = e.Next),
    g = this.DupOutPt(e, !i),
    o.IntPoint.op_Inequality(g.Pt, I)  &&  ((e = g).Pt.X = I.X, e.Pt.Y = I.Y, o.use_xyz  &&  (e.Pt.Z = I.Z), g = this.DupOutPt(e, !i))
} else {

for (; e.Next.Pt.X  >=  I.X  &&  e.Next.Pt.X  <=  e.Pt.X  &&  e.Next.Pt.Y   == =  I.Y;) e = e.Next;
i  ||  e.Pt.X   == =  I.X  ||  (e = e.Next),
g = this.DupOutPt(e, i),
o.IntPoint.op_Inequality(g.Pt, I)  &&  ((e = g).Pt.X = I.X, e.Pt.Y = I.Y, o.use_xyz  &&  (e.Pt.Z = I.Z), g = this.DupOutPt(e, i))
}
return r   == =  o.Direction.dLeftToRight   == =  i ? (A.Prev = e, e.Next = A, t.Next = g, g.Prev = t) : (A.Next = e, e.Prev = A, t.Prev = g, g.Next = t),
!0
},
o.Clipper.prototype.JoinPoints = function(A, t, e) {

    var g = A.OutPt1,
    I = new o.OutPt,
    i = A.OutPt2,
    r = new o.OutPt,
    C = A.OutPt1.Pt.Y   == =  A.OffPt.Y;
    if (C  &&  o.IntPoint.op_Equality(A.OffPt, A.OutPt1.Pt)  &&  o.IntPoint.op_Equality(A.OffPt, A.OutPt2.Pt)) {

        if (t  ! ==   e) return !1;
        for (I = A.OutPt1.Next; I  ! ==   g  &&  o.IntPoint.op_Equality(I.Pt, A.OffPt);) I = I.Next;
        var n = I.Pt.Y > A.OffPt.Y;
        for (r = A.OutPt2.Next; r  ! ==   i  &&  o.IntPoint.op_Equality(r.Pt, A.OffPt);) r = r.Next;
        return n  ! ==   r.Pt.Y > A.OffPt.Y  &&  (n ? (I = this.DupOutPt(g, !1), r = this.DupOutPt(i, !0), g.Prev = i, i.Next = g, I.Next = r, r.Prev = I, A.OutPt1 = g, A.OutPt2 = I, !0) : (I = this.DupOutPt(g, !0), r = this.DupOutPt(i, !1), g.Next = i, i.Prev = g, I.Prev = r, r.Next = I, A.OutPt1 = g, A.OutPt2 = I, !0))
    }
if (C) {

    for (I = g; g.Prev.Pt.Y   == =  g.Pt.Y  &&  g.Prev  ! ==   I  &&  g.Prev  ! ==   i;) g = g.Prev;
    for (; I.Next.Pt.Y   == =  I.Pt.Y  &&  I.Next  ! ==   g  &&  I.Next  ! ==   i;) I = I.Next;
    if (I.Next   == =  g  ||  I.Next   == =  i) return !1;
    for (r = i; i.Prev.Pt.Y   == =  i.Pt.Y  &&  i.Prev  ! ==   r  &&  i.Prev  ! ==   I;) i = i.Prev;
    for (; r.Next.Pt.Y   == =  r.Pt.Y  &&  r.Next  ! ==   i  &&  r.Next  ! ==   g;) r = r.Next;
    if (r.Next   == =  i  ||  r.Next   == =  g) return !1;
    var s = {

        Left: null,
        Right: null
    };
if (!this.GetOverlap(g.Pt.X, I.Pt.X, i.Pt.X, r.Pt.X, s)) return !1;
var a,
B = s.Left,
E = s.Right,
Q = new o.IntPoint0;
return g.Pt.X  >=  B  &&  g.Pt.X  <=  E ? (Q.X = g.Pt.X, Q.Y = g.Pt.Y, o.use_xyz  &&  (Q.Z = g.Pt.Z), a = g.Pt.X > I.Pt.X) : i.Pt.X  >=  B  &&  i.Pt.X  <=  E ? (Q.X = i.Pt.X, Q.Y = i.Pt.Y, o.use_xyz  &&  (Q.Z = i.Pt.Z), a = i.Pt.X > r.Pt.X) : I.Pt.X  >=  B  &&  I.Pt.X  <=  E ? (Q.X = I.Pt.X, Q.Y = I.Pt.Y, o.use_xyz  &&  (Q.Z = I.Pt.Z), a = I.Pt.X > g.Pt.X) : (Q.X = r.Pt.X, Q.Y = r.Pt.Y, o.use_xyz  &&  (Q.Z = r.Pt.Z), a = r.Pt.X > i.Pt.X),
A.OutPt1 = g,
A.OutPt2 = i,
this.JoinHorz(g, I, i, r, Q, a)
}
for (I = g.Next; o.IntPoint.op_Equality(I.Pt, g.Pt)  &&  I  ! ==   g;) I = I.Next;
var c = I.Pt.Y > g.Pt.Y  ||  !o.ClipperBase.SlopesEqual4(g.Pt, I.Pt, A.OffPt, this.m_UseFullRange);
if (c) {

    for (I = g.Prev; o.IntPoint.op_Equality(I.Pt, g.Pt)  &&  I  ! ==   g;) I = I.Prev;
    if (I.Pt.Y > g.Pt.Y  ||  !o.ClipperBase.SlopesEqual4(g.Pt, I.Pt, A.OffPt, this.m_UseFullRange)) return !1
}
for (r = i.Next; o.IntPoint.op_Equality(r.Pt, i.Pt)  &&  r  ! ==   i;) r = r.Next;
var h = r.Pt.Y > i.Pt.Y  ||  !o.ClipperBase.SlopesEqual4(i.Pt, r.Pt, A.OffPt, this.m_UseFullRange);
if (h) {

    for (r = i.Prev; o.IntPoint.op_Equality(r.Pt, i.Pt)  &&  r  ! ==   i;) r = r.Prev;
    if (r.Pt.Y > i.Pt.Y  ||  !o.ClipperBase.SlopesEqual4(i.Pt, r.Pt, A.OffPt, this.m_UseFullRange)) return !1
}
return !(I   == =  g  ||  r   == =  i  ||  I   == =  r  ||  t   == =  e  &&  c   == =  h  ||  (c ? (I = this.DupOutPt(g, !1), r = this.DupOutPt(i, !0), g.Prev = i, i.Next = g, I.Next = r, r.Prev = I, A.OutPt1 = g, A.OutPt2 = I, 0) : (I = this.DupOutPt(g, !0), r = this.DupOutPt(i, !1), g.Next = i, i.Prev = g, I.Prev = r, r.Next = I, A.OutPt1 = g, A.OutPt2 = I, 0)))
},
o.Clipper.GetBounds = function(A) {

    for (var t = 0, e = A.length; t < e  &&  0   == =  A[t].length;) t++;
    if (t   == =  e) return new o.IntRect(0, 0, 0, 0);
    var g = new o.IntRect;
    for (g.left = A[t][0].X, g.right = g.left, g.top = A[t][0].Y, g.bottom = g.top; t < e; t++)
    for (var I = 0, i = A[t].length; I < i; I++) A[t][I].X < g.left ? g.left = A[t][I].X : A[t][I].X > g.right  &&  (g.right = A[t][I].X),
    A[t][I].Y < g.top ? g.top = A[t][I].Y : A[t][I].Y > g.bottom  &&  (g.bottom = A[t][I].Y);
    return g
},
o.Clipper.prototype.GetBounds2 = function(A) {

    var t = A,
    e = new o.IntRect;
    for (e.left = A.Pt.X, e.right = A.Pt.X, e.top = A.Pt.Y, e.bottom = A.Pt.Y, A = A.Next; A  ! ==   t;) A.Pt.X < e.left  &&  (e.left = A.Pt.X),
    A.Pt.X > e.right  &&  (e.right = A.Pt.X),
    A.Pt.Y < e.top  &&  (e.top = A.Pt.Y),
    A.Pt.Y > e.bottom  &&  (e.bottom = A.Pt.Y),
    A = A.Next;
    return e
},
o.Clipper.PointInPolygon = function(A, t) {

    var e = 0,
    g = t.length;
    if (g < 3) return 0;
    for (var I = t[0], i = 1; i  <=  g; ++i) {

        var o = i   == =  g ? t[0] : t[i];
        if (o.Y   == =  A.Y  &&  (o.X   == =  A.X  ||  I.Y   == =  A.Y  &&  o.X > A.X  ==  I.X < A.X)) return -1;
        if (I.Y < A.Y  !=  o.Y < A.Y)
        if (I.X  >=  A.X)
        if (o.X > A.X) e = 1 - e;
        else {

            var r = (I.X - A.X) * (o.Y - A.Y) - (o.X - A.X) * (I.Y - A.Y);
            if (0   == =  r) return -1;
            r > 0  ==  o.Y > I.Y  &&  (e = 1 - e)
        }
    else if (o.X > A.X) {

        if (0   == =  (r = (I.X - A.X) * (o.Y - A.Y) - (o.X - A.X) * (I.Y - A.Y))) return -1;
        r > 0  ==  o.Y > I.Y  &&  (e = 1 - e)
    }
I = o
}
return e
},
o.Clipper.prototype.PointInPolygon = function(A, t) {

    var e = 0,
    g = t,
    I = A.X,
    i = A.Y,
    o = t.Pt.X,
    r = t.Pt.Y;
    do {

        var C = (t = t.Next).Pt.X,
        n = t.Pt.Y;
        if (n   == =  i  &&  (C   == =  I  ||  r   == =  i  &&  C > I  ==  o < I)) return -1;
        if (r < i  !=  n < i)
        if (o  >=  I)
        if (C > I) e = 1 - e;
        else {

            var s = (o - I) * (n - i) - (C - I) * (r - i);
            if (0   == =  s) return -1;
            s > 0  ==  n > r  &&  (e = 1 - e)
        }
    else if (C > I) {

        if (0   == =  (s = (o - I) * (n - i) - (C - I) * (r - i))) return -1;
        s > 0  ==  n > r  &&  (e = 1 - e)
    }
o = C,
r = n
} while (g  ! ==   t);
return e
},
o.Clipper.prototype.Poly2ContainsPoly1 = function(A, t) {

    var e = A;
    do {

        var g = this.PointInPolygon(e.Pt, t);
        if (g  >=  0) return g > 0;
        e = e.Next
    } while (e  ! ==   A);
return !0
},
o.Clipper.prototype.FixupFirstLefts1 = function(A, t) {

    for (var e, g, I = 0, i = this.m_PolyOuts.length; I < i; I++) e = this.m_PolyOuts[I],
    g = o.Clipper.ParseFirstLeft(e.FirstLeft),
    null  ! ==   e.Pts  &&  g   == =  A  &&  this.Poly2ContainsPoly1(e.Pts, t.Pts)  &&  (e.FirstLeft = t)
},
o.Clipper.prototype.FixupFirstLefts2 = function(A, t) {

    for (var e, g, I = t.FirstLeft, i = 0, r = this.m_PolyOuts.length; i < r; i++) null  ! ==   (e = this.m_PolyOuts[i]).Pts  &&  e  ! ==   t  &&  e  ! ==   A  &&  ((g = o.Clipper.ParseFirstLeft(e.FirstLeft))  ! ==   I  &&  g  ! ==   A  &&  g  ! ==   t  ||  (this.Poly2ContainsPoly1(e.Pts, A.Pts) ? e.FirstLeft = A : this.Poly2ContainsPoly1(e.Pts, t.Pts) ? e.FirstLeft = t : e.FirstLeft  ! ==   A  &&  e.FirstLeft  ! ==   t  ||  (e.FirstLeft = I)))
},
o.Clipper.prototype.FixupFirstLefts3 = function(A, t) {

    for (var e, g, I = 0, i = this.m_PolyOuts.length; I < i; I++) e = this.m_PolyOuts[I],
    g = o.Clipper.ParseFirstLeft(e.FirstLeft),
    null  ! ==   e.Pts  &&  g   == =  A  &&  (e.FirstLeft = t)
},
o.Clipper.ParseFirstLeft = function(A) {

    for (; null  ! ==   A  &&  null   == =  A.Pts;) A = A.FirstLeft;
    return A
},
o.Clipper.prototype.JoinCommonEdges = function() {

    for (var A = 0, t = this.m_Joins.length; A < t; A++) {

        var e,
        g = this.m_Joins[A],
        I = this.GetOutRec(g.OutPt1.Idx),
        i = this.GetOutRec(g.OutPt2.Idx);
        null  ! ==   I.Pts  &&  null  ! ==   i.Pts  &&  (I.IsOpen  ||  i.IsOpen  ||  (e = I   == =  i ? I : this.OutRec1RightOfOutRec2(I, i) ? i : this.OutRec1RightOfOutRec2(i, I) ? I : this.GetLowermostRec(I, i), this.JoinPoints(g, I, i)  &&  (I   == =  i ? (I.Pts = g.OutPt1, I.BottomPt = null, (i = this.CreateOutRec()).Pts = g.OutPt2, this.UpdateOutPtIdxs(i), this.Poly2ContainsPoly1(i.Pts, I.Pts) ? (i.IsHole = !I.IsHole, i.FirstLeft = I, this.m_UsingPolyTree  &&  this.FixupFirstLefts2(i, I), (i.IsHole ^ this.ReverseSolution)  ==  this.Area$1(i) > 0  &&  this.ReversePolyPtLinks(i.Pts)) : this.Poly2ContainsPoly1(I.Pts, i.Pts) ? (i.IsHole = I.IsHole, I.IsHole = !i.IsHole, i.FirstLeft = I.FirstLeft, I.FirstLeft = i, this.m_UsingPolyTree  &&  this.FixupFirstLefts2(I, i), (I.IsHole ^ this.ReverseSolution)  ==  this.Area$1(I) > 0  &&  this.ReversePolyPtLinks(I.Pts)) : (i.IsHole = I.IsHole, i.FirstLeft = I.FirstLeft, this.m_UsingPolyTree  &&  this.FixupFirstLefts1(I, i))) : (i.Pts = null, i.BottomPt = null, i.Idx = I.Idx, I.IsHole = e.IsHole, e   == =  i  &&  (I.FirstLeft = i.FirstLeft), i.FirstLeft = I, this.m_UsingPolyTree  &&  this.FixupFirstLefts3(i, I)))))
    }
},
o.Clipper.prototype.UpdateOutPtIdxs = function(A) {

    var t = A.Pts;
    do {

        t.Idx = A.Idx,
        t = t.Prev
    } while (t  ! ==   A.Pts)
},
o.Clipper.prototype.DoSimplePolygons = function() {

    for (var A = 0; A < this.m_PolyOuts.length;) {

        var t = this.m_PolyOuts[A++],
        e = t.Pts;
        if (null  ! ==   e  &&  !t.IsOpen)
        do {

            for (var g = e.Next; g  ! ==   t.Pts;) {

                if (o.IntPoint.op_Equality(e.Pt, g.Pt)  &&  g.Next  ! ==   e  &&  g.Prev  ! ==   e) {

                    var I = e.Prev,
                    i = g.Prev;
                    e.Prev = i,
                    i.Next = e,
                    g.Prev = I,
                    I.Next = g,
                    t.Pts = e;
                    var r = this.CreateOutRec();
                    r.Pts = g,
                    this.UpdateOutPtIdxs(r),
                    this.Poly2ContainsPoly1(r.Pts, t.Pts) ? (r.IsHole = !t.IsHole, r.FirstLeft = t, this.m_UsingPolyTree  &&  this.FixupFirstLefts2(r, t)) : this.Poly2ContainsPoly1(t.Pts, r.Pts) ? (r.IsHole = t.IsHole, t.IsHole = !r.IsHole, r.FirstLeft = t.FirstLeft, t.FirstLeft = r, this.m_UsingPolyTree  &&  this.FixupFirstLefts2(t, r)) : (r.IsHole = t.IsHole, r.FirstLeft = t.FirstLeft, this.m_UsingPolyTree  &&  this.FixupFirstLefts1(t, r)),
                    g = e
                }
            g = g.Next
        }
    e = e.Next
} while (e  ! ==   t.Pts)
}
},
o.Clipper.Area = function(A) {

    if (!Array.isArray(A)) return 0;
    var t = A.length;
    if (t < 3) return 0;
    for (var e = 0, g = 0, I = t - 1; g < t; ++g) e  +=  (A[I].X + A[g].X) * (A[I].Y - A[g].Y),
    I = g;
    return .5 * -e
},
o.Clipper.prototype.Area = function(A) {

    var t = A;
    if (null   == =  A) return 0;
    var e = 0;
    do {

        e  +=  (A.Prev.Pt.X + A.Pt.X) * (A.Prev.Pt.Y - A.Pt.Y),
        A = A.Next
    } while (A  ! ==   t);
return .5 * e
},
o.Clipper.prototype.Area$1 = function(A) {

    return this.Area(A.Pts)
},
o.Clipper.SimplifyPolygon = function(A, t) {

    var e = new Array,
    g = new o.Clipper(0);
    return g.StrictlySimple = !0,
    g.AddPath(A, o.PolyType.ptSubject, !0),
    g.Execute(o.ClipType.ctUnion, e, t, t),
    e
},
o.Clipper.SimplifyPolygons = function(A, t) {

    void 0   == =  t  &&  (t = o.PolyFillType.pftEvenOdd);
    var e = new Array,
    g = new o.Clipper(0);
    return g.StrictlySimple = !0,
    g.AddPaths(A, o.PolyType.ptSubject, !0),
    g.Execute(o.ClipType.ctUnion, e, t, t),
    e
},
o.Clipper.DistanceSqrd = function(A, t) {

    var e = A.X - t.X,
    g = A.Y - t.Y;
    return e * e + g * g
},
o.Clipper.DistanceFromLineSqrd = function(A, t, e) {

    var g = t.Y - e.Y,
    I = e.X - t.X,
    i = g * t.X + I * t.Y;
    return (i = g * A.X + I * A.Y - i) * i / (g * g + I * I)
},
o.Clipper.SlopesNearCollinear = function(A, t, e, g) {

    return Math.abs(A.X - t.X) > Math.abs(A.Y - t.Y) ? A.X > t.X  ==  A.X < e.X ? o.Clipper.DistanceFromLineSqrd(A, t, e) < g : t.X > A.X  ==  t.X < e.X ? o.Clipper.DistanceFromLineSqrd(t, A, e) < g : o.Clipper.DistanceFromLineSqrd(e, A, t) < g : A.Y > t.Y  ==  A.Y < e.Y ? o.Clipper.DistanceFromLineSqrd(A, t, e) < g : t.Y > A.Y  ==  t.Y < e.Y ? o.Clipper.DistanceFromLineSqrd(t, A, e) < g : o.Clipper.DistanceFromLineSqrd(e, A, t) < g
},
o.Clipper.PointsAreClose = function(A, t, e) {

    var g = A.X - t.X,
    I = A.Y - t.Y;
    return g * g + I * I  <=  e
},
o.Clipper.ExcludeOp = function(A) {

    var t = A.Prev;
    return t.Next = A.Next,
    A.Next.Prev = t,
    t.Idx = 0,
    t
},
o.Clipper.CleanPolygon = function(A, t) {

    void 0   == =  t  &&  (t = 1.415);
    var e = A.length;
    if (0   == =  e) return new Array;
    for (var g = new Array(e), I = 0; I < e; ++I) g[I] = new o.OutPt;
    for (I = 0; I < e; ++I) g[I].Pt = A[I],
    g[I].Next = g[(I + 1) % e],
    g[I].Next.Prev = g[I],
    g[I].Idx = 0;
    for (var i = t * t, r = g[0]; 0   == =  r.Idx  &&  r.Next  ! ==   r.Prev;) o.Clipper.PointsAreClose(r.Pt, r.Prev.Pt, i) ? (r = o.Clipper.ExcludeOp(r), e--) : o.Clipper.PointsAreClose(r.Prev.Pt, r.Next.Pt, i) ? (o.Clipper.ExcludeOp(r.Next), r = o.Clipper.ExcludeOp(r), e  -=  2) : o.Clipper.SlopesNearCollinear(r.Prev.Pt, r.Pt, r.Next.Pt, i) ? (r = o.Clipper.ExcludeOp(r), e--) : (r.Idx = 1, r = r.Next);
    e < 3  &&  (e = 0);
    var C = new Array(e);
    for (I = 0; I < e; ++I) C[I] = new o.IntPoint1(r.Pt),
    r = r.Next;
    return g = null,
    C
},
o.Clipper.CleanPolygons = function(A, t) {

    for (var e = new Array(A.length), g = 0, I = A.length; g < I; g++) e[g] = o.Clipper.CleanPolygon(A[g], t);
    return e
},
o.Clipper.Minkowski = function(A, t, e, g) {

    var I = g ? 1 : 0,
    i = A.length,
    r = t.length,
    C = new Array;
    if (e)
    for (var n = 0; n < r; n++) {

        for (var s = new Array(i), a = 0, B = A.length, E = A[a]; a < B; E = A[++a]) s[a] = new o.IntPoint2(t[n].X + E.X, t[n].Y + E.Y);
        C.push(s)
    } else
for (n = 0; n < r; n++) {

    for (s = new Array(i), a = 0, B = A.length, E = A[a]; a < B; E = A[++a]) s[a] = new o.IntPoint2(t[n].X - E.X, t[n].Y - E.Y);
    C.push(s)
}
var Q = new Array;
for (n = 0; n < r - 1 + I; n++)
for (a = 0; a < i; a++) {

    var c = new Array;
    c.push(C[n % r][a % i]),
    c.push(C[(n + 1) % r][a % i]),
    c.push(C[(n + 1) % r][(a + 1) % i]),
    c.push(C[n % r][(a + 1) % i]),
    o.Clipper.Orientation(c)  ||  c.reverse(),
    Q.push(c)
}
return Q
},
o.Clipper.MinkowskiSum = function(A, t, e) {

    if (t[0] instanceof Array) {

        C = t;
        for (var g = new o.Paths, I = (n = new o.Clipper, 0); I < C.length; ++I) {

            var i = o.Clipper.Minkowski(A, C[I], !0, e);
            n.AddPaths(i, o.PolyType.ptSubject, !0),
            e  &&  (r = o.Clipper.TranslatePath(C[I], A[0]), n.AddPath(r, o.PolyType.ptClip, !0))
        }
    return n.Execute(o.ClipType.ctUnion, g, o.PolyFillType.pftNonZero, o.PolyFillType.pftNonZero),
    g
}
var r = t,
C = o.Clipper.Minkowski(A, r, !0, e),
n = new o.Clipper;
return n.AddPaths(C, o.PolyType.ptSubject, !0),
n.Execute(o.ClipType.ctUnion, C, o.PolyFillType.pftNonZero, o.PolyFillType.pftNonZero),
C
},
o.Clipper.TranslatePath = function(A, t) {

    for (var e = new o.Path, g = 0; g < A.length; g++) e.push(new o.IntPoint2(A[g].X + t.X, A[g].Y + t.Y));
    return e
},
o.Clipper.MinkowskiDiff = function(A, t) {

    var e = o.Clipper.Minkowski(A, t, !1, !0),
    g = new o.Clipper;
    return g.AddPaths(e, o.PolyType.ptSubject, !0),
    g.Execute(o.ClipType.ctUnion, e, o.PolyFillType.pftNonZero, o.PolyFillType.pftNonZero),
    e
},
o.Clipper.PolyTreeToPaths = function(A) {

    var t = new Array;
    return o.Clipper.AddPolyNodeToPaths(A, o.Clipper.NodeType.ntAny, t),
    t
},
o.Clipper.AddPolyNodeToPaths = function(A, t, e) {

    var g = !0;
    switch (t) {

        case o.Clipper.NodeType.ntOpen:
        return;
        case o.Clipper.NodeType.ntClosed:
        g = !A.IsOpen
    }
A.m_polygon.length > 0  &&  g  &&  e.push(A.m_polygon);
for (var I = 0, i = A.Childs(), r = i.length, C = i[I]; I < r; C = i[++I]) o.Clipper.AddPolyNodeToPaths(C, t, e)
},
o.Clipper.OpenPathsFromPolyTree = function(A) {

    for (var t = new o.Paths, e = 0, g = A.ChildCount(); e < g; e++) A.Childs()[e].IsOpen  &&  t.push(A.Childs()[e].m_polygon);
    return t
},
o.Clipper.ClosedPathsFromPolyTree = function(A) {

    var t = new o.Paths;
    return o.Clipper.AddPolyNodeToPaths(A, o.Clipper.NodeType.ntClosed, t),
    t
},
k(o.Clipper, o.ClipperBase),
o.Clipper.NodeType = {

    ntAny: 0,
    ntOpen: 1,
    ntClosed: 2
},
o.ClipperOffset = function(A, t) {

    void 0   == =  A  &&  (A = 2),
    void 0   == =  t  &&  (t = o.ClipperOffset.def_arc_tolerance),
    this.m_destPolys = new o.Paths,
    this.m_srcPoly = new o.Path,
    this.m_destPoly = new o.Path,
    this.m_normals = new Array,
    this.m_delta = 0,
    this.m_sinA = 0,
    this.m_sin = 0,
    this.m_cos = 0,
    this.m_miterLim = 0,
    this.m_StepsPerRad = 0,
    this.m_lowest = new o.IntPoint0,
    this.m_polyNodes = new o.PolyNode,
    this.MiterLimit = A,
    this.ArcTolerance = t,
    this.m_lowest.X = -1
},
o.ClipperOffset.two_pi = 6.28318530717959,
o.ClipperOffset.def_arc_tolerance = .25,
o.ClipperOffset.prototype.Clear = function() {

    o.Clear(this.m_polyNodes.Childs()),
    this.m_lowest.X = -1
},
o.ClipperOffset.Round = o.Clipper.Round,
o.ClipperOffset.prototype.AddPath = function(A, t, e) {

    var g = A.length - 1;
    if (!(g < 0)) {

        var I = new o.PolyNode;
        if (I.m_jointype = t, I.m_endtype = e, e   == =  o.EndType.etClosedLine  ||  e   == =  o.EndType.etClosedPolygon)
        for (; g > 0  &&  o.IntPoint.op_Equality(A[0], A[g]);) g--;
        I.m_polygon.push(A[0]);
        for (var i = 0, r = 0, C = 1; C  <=  g; C++) o.IntPoint.op_Inequality(I.m_polygon[i], A[C])  &&  (i++, I.m_polygon.push(A[C]), (A[C].Y > I.m_polygon[r].Y  ||  A[C].Y   == =  I.m_polygon[r].Y  &&  A[C].X < I.m_polygon[r].X)  &&  (r = i));
        if (!(e   == =  o.EndType.etClosedPolygon  &&  i < 2)  &&  (this.m_polyNodes.AddChild(I), e   == =  o.EndType.etClosedPolygon))
        if (this.m_lowest.X < 0) this.m_lowest = new o.IntPoint2(this.m_polyNodes.ChildCount() - 1, r);
        else {

            var n = this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon[this.m_lowest.Y];
            (I.m_polygon[r].Y > n.Y  ||  I.m_polygon[r].Y   == =  n.Y  &&  I.m_polygon[r].X < n.X)  &&  (this.m_lowest = new o.IntPoint2(this.m_polyNodes.ChildCount() - 1, r))
        }
}
},
o.ClipperOffset.prototype.AddPaths = function(A, t, e) {

    for (var g = 0, I = A.length; g < I; g++) this.AddPath(A[g], t, e)
},
o.ClipperOffset.prototype.FixOrientations = function() {

    if (this.m_lowest.X  >=  0  &&  !o.Clipper.Orientation(this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon))
    for (var A = 0; A < this.m_polyNodes.ChildCount(); A++) {

        var t = this.m_polyNodes.Childs()[A];
        (t.m_endtype   == =  o.EndType.etClosedPolygon  ||  t.m_endtype   == =  o.EndType.etClosedLine  &&  o.Clipper.Orientation(t.m_polygon))  &&  t.m_polygon.reverse()
    } else
for (A = 0; A < this.m_polyNodes.ChildCount(); A++)(t = this.m_polyNodes.Childs()[A]).m_endtype  ! ==   o.EndType.etClosedLine  ||  o.Clipper.Orientation(t.m_polygon)  ||  t.m_polygon.reverse()
},
o.ClipperOffset.GetUnitNormal = function(A, t) {

    var e = t.X - A.X,
    g = t.Y - A.Y;
    if (0   == =  e  &&  0   == =  g) return new o.DoublePoint2(0, 0);
    var I = 1 / Math.sqrt(e * e + g * g);
    return e  *=  I,
    g  *=  I,
    new o.DoublePoint2(g, -e)
},
o.ClipperOffset.prototype.DoOffset = function(A) {

    if (this.m_destPolys = new Array, this.m_delta = A, o.ClipperBase.near_zero(A))
    for (var t = 0; t < this.m_polyNodes.ChildCount(); t++) {

        var e = this.m_polyNodes.Childs()[t];
        e.m_endtype   == =  o.EndType.etClosedPolygon  &&  this.m_destPolys.push(e.m_polygon)
    } else {

    var g;
    this.MiterLimit > 2 ? this.m_miterLim = 2 / (this.MiterLimit * this.MiterLimit) : this.m_miterLim = .5,
    g = this.ArcTolerance  <=  0 ? o.ClipperOffset.def_arc_tolerance : this.ArcTolerance > Math.abs(A) * o.ClipperOffset.def_arc_tolerance ? Math.abs(A) * o.ClipperOffset.def_arc_tolerance : this.ArcTolerance;
    var I = 3.14159265358979 / Math.acos(1 - g / Math.abs(A));
    for (this.m_sin = Math.sin(o.ClipperOffset.two_pi / I), this.m_cos = Math.cos(o.ClipperOffset.two_pi / I), this.m_StepsPerRad = I / o.ClipperOffset.two_pi, A < 0  &&  (this.m_sin = -this.m_sin), t = 0; t < this.m_polyNodes.ChildCount(); t++) {

        e = this.m_polyNodes.Childs()[t],
        this.m_srcPoly = e.m_polygon;
        var i = this.m_srcPoly.length;
        if (!(0   == =  i  ||  A  <=  0  &&  (i < 3  ||  e.m_endtype  ! ==   o.EndType.etClosedPolygon)))
        if (this.m_destPoly = new Array, 1  ! ==   i) {

            for (this.m_normals.length = 0, B = 0; B < i - 1; B++) this.m_normals.push(o.ClipperOffset.GetUnitNormal(this.m_srcPoly[B], this.m_srcPoly[B + 1]));
            if (e.m_endtype   == =  o.EndType.etClosedLine  ||  e.m_endtype   == =  o.EndType.etClosedPolygon ? this.m_normals.push(o.ClipperOffset.GetUnitNormal(this.m_srcPoly[i - 1], this.m_srcPoly[0])) : this.m_normals.push(new o.DoublePoint1(this.m_normals[i - 2])), e.m_endtype   == =  o.EndType.etClosedPolygon) {

                var r = i - 1;
                for (B = 0; B < i; B++) r = this.OffsetPoint(B, r, e.m_jointype);
                this.m_destPolys.push(this.m_destPoly)
            } else if (e.m_endtype   == =  o.EndType.etClosedLine) {

            for (r = i - 1, B = 0; B < i; B++) r = this.OffsetPoint(B, r, e.m_jointype);
            this.m_destPolys.push(this.m_destPoly),
            this.m_destPoly = new Array;
            var C = this.m_normals[i - 1];
            for (B = i - 1; B > 0; B--) this.m_normals[B] = new o.DoublePoint2(-this.m_normals[B - 1].X, -this.m_normals[B - 1].Y);
            for (this.m_normals[0] = new o.DoublePoint2(-C.X, -C.Y), r = 0, B = i - 1; B  >=  0; B--) r = this.OffsetPoint(B, r, e.m_jointype);
            this.m_destPolys.push(this.m_destPoly)
        } else {

        var n;
        for (r = 0, B = 1; B < i - 1; ++B) r = this.OffsetPoint(B, r, e.m_jointype);
        for (e.m_endtype   == =  o.EndType.etOpenButt ? (B = i - 1, n = new o.IntPoint2(o.ClipperOffset.Round(this.m_srcPoly[B].X + this.m_normals[B].X * A), o.ClipperOffset.Round(this.m_srcPoly[B].Y + this.m_normals[B].Y * A)), this.m_destPoly.push(n), n = new o.IntPoint2(o.ClipperOffset.Round(this.m_srcPoly[B].X - this.m_normals[B].X * A), o.ClipperOffset.Round(this.m_srcPoly[B].Y - this.m_normals[B].Y * A)), this.m_destPoly.push(n)) : (B = i - 1, r = i - 2, this.m_sinA = 0, this.m_normals[B] = new o.DoublePoint2(-this.m_normals[B].X, -this.m_normals[B].Y), e.m_endtype   == =  o.EndType.etOpenSquare ? this.DoSquare(B, r) : this.DoRound(B, r)), B = i - 1; B > 0; B--) this.m_normals[B] = new o.DoublePoint2(-this.m_normals[B - 1].X, -this.m_normals[B - 1].Y);
        for (this.m_normals[0] = new o.DoublePoint2(-this.m_normals[1].X, -this.m_normals[1].Y), B = (r = i - 1) - 1; B > 0; --B) r = this.OffsetPoint(B, r, e.m_jointype);
        e.m_endtype   == =  o.EndType.etOpenButt ? (n = new o.IntPoint2(o.ClipperOffset.Round(this.m_srcPoly[0].X - this.m_normals[0].X * A), o.ClipperOffset.Round(this.m_srcPoly[0].Y - this.m_normals[0].Y * A)), this.m_destPoly.push(n), n = new o.IntPoint2(o.ClipperOffset.Round(this.m_srcPoly[0].X + this.m_normals[0].X * A), o.ClipperOffset.Round(this.m_srcPoly[0].Y + this.m_normals[0].Y * A)), this.m_destPoly.push(n)) : (r = 1, this.m_sinA = 0, e.m_endtype   == =  o.EndType.etOpenSquare ? this.DoSquare(0, 1) : this.DoRound(0, 1)),
        this.m_destPolys.push(this.m_destPoly)
    }
} else {

if (e.m_jointype   == =  o.JoinType.jtRound)
for (var s = 1, a = 0, B = 1; B  <=  I; B++) {

    this.m_destPoly.push(new o.IntPoint2(o.ClipperOffset.Round(this.m_srcPoly[0].X + s * A), o.ClipperOffset.Round(this.m_srcPoly[0].Y + a * A)));
    var E = s;
    s = s * this.m_cos - this.m_sin * a,
    a = E * this.m_sin + a * this.m_cos
} else {

s = -1,
a = -1;
for (B = 0; B < 4; ++B) this.m_destPoly.push(new o.IntPoint2(o.ClipperOffset.Round(this.m_srcPoly[0].X + s * A), o.ClipperOffset.Round(this.m_srcPoly[0].Y + a * A))),
s < 0 ? s = 1 : a < 0 ? a = 1 : s = -1
}
this.m_destPolys.push(this.m_destPoly)
}
}
}
},
o.ClipperOffset.prototype.Execute = function() {

    var A = arguments;
    if (A[0] instanceof o.PolyTree)
    if (I = A[1], (g = A[0]).Clear(), this.FixOrientations(), this.DoOffset(I), (i = new o.Clipper(0)).AddPaths(this.m_destPolys, o.PolyType.ptSubject, !0), I > 0) i.Execute(o.ClipType.ctUnion, g, o.PolyFillType.pftPositive, o.PolyFillType.pftPositive);
    else if (r = o.Clipper.GetBounds(this.m_destPolys), (C = new o.Path).push(new o.IntPoint2(r.left - 10, r.bottom + 10)), C.push(new o.IntPoint2(r.right + 10, r.bottom + 10)), C.push(new o.IntPoint2(r.right + 10, r.top - 10)), C.push(new o.IntPoint2(r.left - 10, r.top - 10)), i.AddPath(C, o.PolyType.ptSubject, !0), i.ReverseSolution = !0, i.Execute(o.ClipType.ctUnion, g, o.PolyFillType.pftNegative, o.PolyFillType.pftNegative), 1   == =  g.ChildCount()  &&  g.Childs()[0].ChildCount() > 0) {

        var t = g.Childs()[0];
        g.Childs()[0] = t.Childs()[0],
        g.Childs()[0].m_Parent = g;
        for (var e = 1; e < t.ChildCount(); e++) g.AddChild(t.Childs()[e])
    } else g.Clear();
else {

    var g = A[0],
    I = A[1];
    o.Clear(g),
    this.FixOrientations(),
    this.DoOffset(I);
    var i = new o.Clipper(0);
    if (i.AddPaths(this.m_destPolys, o.PolyType.ptSubject, !0), I > 0) i.Execute(o.ClipType.ctUnion, g, o.PolyFillType.pftPositive, o.PolyFillType.pftPositive);
    else {

        var r = o.Clipper.GetBounds(this.m_destPolys),
        C = new o.Path;
        C.push(new o.IntPoint2(r.left - 10, r.bottom + 10)),
        C.push(new o.IntPoint2(r.right + 10, r.bottom + 10)),
        C.push(new o.IntPoint2(r.right + 10, r.top - 10)),
        C.push(new o.IntPoint2(r.left - 10, r.top - 10)),
        i.AddPath(C, o.PolyType.ptSubject, !0),
        i.ReverseSolution = !0,
        i.Execute(o.ClipType.ctUnion, g, o.PolyFillType.pftNegative, o.PolyFillType.pftNegative),
        g.length > 0  &&  g.splice(0, 1)
    }
}
},
o.ClipperOffset.prototype.OffsetPoint = function(A, t, e) {

    if (this.m_sinA = this.m_normals[t].X * this.m_normals[A].Y - this.m_normals[A].X * this.m_normals[t].Y, Math.abs(this.m_sinA * this.m_delta) < 1) {

        if (this.m_normals[t].X * this.m_normals[A].X + this.m_normals[A].Y * this.m_normals[t].Y > 0) return this.m_destPoly.push(new o.IntPoint2(o.ClipperOffset.Round(this.m_srcPoly[A].X + this.m_normals[t].X * this.m_delta), o.ClipperOffset.Round(this.m_srcPoly[A].Y + this.m_normals[t].Y * this.m_delta))),
        t
    } else this.m_sinA > 1 ? this.m_sinA = 1 : this.m_sinA < -1  &&  (this.m_sinA = -1);
if (this.m_sinA * this.m_delta < 0) this.m_destPoly.push(new o.IntPoint2(o.ClipperOffset.Round(this.m_srcPoly[A].X + this.m_normals[t].X * this.m_delta), o.ClipperOffset.Round(this.m_srcPoly[A].Y + this.m_normals[t].Y * this.m_delta))),
this.m_destPoly.push(new o.IntPoint1(this.m_srcPoly[A])),
this.m_destPoly.push(new o.IntPoint2(o.ClipperOffset.Round(this.m_srcPoly[A].X + this.m_normals[A].X * this.m_delta), o.ClipperOffset.Round(this.m_srcPoly[A].Y + this.m_normals[A].Y * this.m_delta)));
else switch (e) {

    case o.JoinType.jtMiter:
    var g = this.m_normals[A].X * this.m_normals[t].X + this.m_normals[A].Y * this.m_normals[t].Y + 1;
    g  >=  this.m_miterLim ? this.DoMiter(A, t, g) : this.DoSquare(A, t);
    break;
    case o.JoinType.jtSquare:
    this.DoSquare(A, t);
    break;
    case o.JoinType.jtRound:
    this.DoRound(A, t)
}
return t = A
},
o.ClipperOffset.prototype.DoSquare = function(A, t) {

    var e = Math.tan(Math.atan2(this.m_sinA, this.m_normals[t].X * this.m_normals[A].X + this.m_normals[t].Y * this.m_normals[A].Y) / 4);
    this.m_destPoly.push(new o.IntPoint2(o.ClipperOffset.Round(this.m_srcPoly[A].X + this.m_delta * (this.m_normals[t].X - this.m_normals[t].Y * e)), o.ClipperOffset.Round(this.m_srcPoly[A].Y + this.m_delta * (this.m_normals[t].Y + this.m_normals[t].X * e)))),
    this.m_destPoly.push(new o.IntPoint2(o.ClipperOffset.Round(this.m_srcPoly[A].X + this.m_delta * (this.m_normals[A].X + this.m_normals[A].Y * e)), o.ClipperOffset.Round(this.m_srcPoly[A].Y + this.m_delta * (this.m_normals[A].Y - this.m_normals[A].X * e))))
},
o.ClipperOffset.prototype.DoMiter = function(A, t, e) {

    var g = this.m_delta / e;
    this.m_destPoly.push(new o.IntPoint2(o.ClipperOffset.Round(this.m_srcPoly[A].X + (this.m_normals[t].X + this.m_normals[A].X) * g), o.ClipperOffset.Round(this.m_srcPoly[A].Y + (this.m_normals[t].Y + this.m_normals[A].Y) * g)))
},
o.ClipperOffset.prototype.DoRound = function(A, t) {

    for (var e, g = Math.atan2(this.m_sinA, this.m_normals[t].X * this.m_normals[A].X + this.m_normals[t].Y * this.m_normals[A].Y), I = Math.max(o.Cast_Int32(o.ClipperOffset.Round(this.m_StepsPerRad * Math.abs(g))), 1), i = this.m_normals[t].X, r = this.m_normals[t].Y, C = 0; C < I; ++C) this.m_destPoly.push(new o.IntPoint2(o.ClipperOffset.Round(this.m_srcPoly[A].X + i * this.m_delta), o.ClipperOffset.Round(this.m_srcPoly[A].Y + r * this.m_delta))),
    e = i,
    i = i * this.m_cos - this.m_sin * r,
    r = e * this.m_sin + r * this.m_cos;
    this.m_destPoly.push(new o.IntPoint2(o.ClipperOffset.Round(this.m_srcPoly[A].X + this.m_normals[A].X * this.m_delta), o.ClipperOffset.Round(this.m_srcPoly[A].Y + this.m_normals[A].Y * this.m_delta)))
},
o.Error = function(A) {

    try {

        throw new Error(A)
    } catch (A) {

    A.message
}
},
o.JS = {
},
o.JS.AreaOfPolygon = function(A, t) {

    return t  ||  (t = 1),
    o.Clipper.Area(A) / (t * t)
},
o.JS.AreaOfPolygons = function(A, t) {

    t  ||  (t = 1);
    for (var e = 0, g = 0; g < A.length; g++) e  +=  o.Clipper.Area(A[g]);
    return e / (t * t)
},
o.JS.BoundsOfPath = function(A, t) {

    return o.JS.BoundsOfPaths([A], t)
},
o.JS.BoundsOfPaths = function(A, t) {

    t  ||  (t = 1);
    var e = o.Clipper.GetBounds(A);
    return e.left  /=  t,
    e.bottom  /=  t,
    e.right  /=  t,
    e.top  /=  t,
    e
},
o.JS.Clean = function(A, t) {

    if (!(A instanceof Array)) return [];
    var e = A[0] instanceof Array;
    if (A = o.JS.Clone(A), "number"  !=  typeof t  ||  null   == =  t) return o.Error("Delta is not a number in Clean()."),
    A;
    if (0   == =  A.length  ||  1   == =  A.length  &&  0   == =  A[0].length  ||  t < 0) return A;
    e  ||  (A = [A]);
    for (var g, I, i, r, C, n, s, a = A.length, B = [], E = 0; E < a; E++)
    if (0  ! ==   (g = (I = A[E]).length))
    if (g < 3) i = I,
    B.push(i);
    else {

        for (i = I, r = t * t, C = I[0], n = 1, s = 1; s < g; s++)(I[s].X - C.X) * (I[s].X - C.X) + (I[s].Y - C.Y) * (I[s].Y - C.Y)  <=  r  ||  (i[n] = I[s], C = I[s], n++);
        C = I[n - 1],
        (I[0].X - C.X) * (I[0].X - C.X) + (I[0].Y - C.Y) * (I[0].Y - C.Y)  <=  r  &&  n--,
        n < g  &&  i.splice(n, g - n),
        i.length  &&  B.push(i)
    }
return !e  &&  B.length ? B = B[0] : e  ||  0  ! ==   B.length ? e  &&  0   == =  B.length  &&  (B = [
    []
]) : B = [],
B
},
o.JS.Clone = function(A) {

    if (!(A instanceof Array)) return [];
    if (0   == =  A.length) return [];
    if (1   == =  A.length  &&  0   == =  A[0].length) return [
        []
    ];
var t = A[0] instanceof Array;
t  ||  (A = [A]);
var e,
g,
I,
i,
o = A.length,
r = new Array(o);
for (g = 0; g < o; g++) {

    for (e = A[g].length, i = new Array(e), I = 0; I < e; I++) i[I] = {

        X: A[g][I].X,
        Y: A[g][I].Y
    };
r[g] = i
}
return t  ||  (r = r[0]),
r
},
o.JS.Lighten = function(A, t) {

    if (!(A instanceof Array)) return [];
    if ("number"  !=  typeof t  ||  null   == =  t) return o.Error("Tolerance is not a number in Lighten()."),
    o.JS.Clone(A);
    if (0   == =  A.length  ||  1   == =  A.length  &&  0   == =  A[0].length  ||  t < 0) return o.JS.Clone(A);
    var e,
    g,
    I,
    i,
    r,
    C,
    n,
    s,
    a,
    B,
    E,
    Q,
    c,
    h,
    l,
    u,
    D = A[0] instanceof Array;
    D  ||  (A = [A]);
    var d = A.length,
    f = t * t,
    p = [];
    for (e = 0; e < d; e++)
    if (0  ! ==   (C = (I = A[e]).length)) {

        for (i = 0; i < 1e6; i++) {

            for (r = [], I[(C = I.length) - 1].X  ! ==   I[0].X  ||  I[C - 1].Y  ! ==   I[0].Y ? (E = 1, I.push({

                X: I[0].X,
                Y: I[0].Y
            }), C = I.length) : E = 0, B = [], g = 0; g < C - 2; g++) n = I[g],
        a = I[g + 1],
        s = I[g + 2],
        l = n.X,
        u = n.Y,
        Q = s.X - l,
        c = s.Y - u,
        0   == =  Q  &&  0   == =  c  ||  ((h = ((a.X - l) * Q + (a.Y - u) * c) / (Q * Q + c * c)) > 1 ? (l = s.X, u = s.Y) : h > 0  &&  (l  +=  Q * h, u  +=  c * h)),
        (Q = a.X - l) * Q + (c = a.Y - u) * c  <=  f  &&  (B[g + 1] = 1, g++);
        for (r.push({

            X: I[0].X,
            Y: I[0].Y
        }), g = 1; g < C - 1; g++) B[g]  ||  r.push({

        X: I[g].X,
        Y: I[g].Y
    });
if (r.push({

    X: I[C - 1].X,
    Y: I[C - 1].Y
}), E  &&  I.pop(), !B.length) break;
I = r
}
r[(C = r.length) - 1].X   == =  r[0].X  &&  r[C - 1].Y   == =  r[0].Y  &&  r.pop(),
r.length > 2  &&  p.push(r)
}
return D  ||  (p = p[0]),
void 0   == =  p  &&  (p = []),
p
},
o.JS.PerimeterOfPath = function(A, t, e) {

    if (void 0   == =  A) return 0;
    var g,
    I,
    i = Math.sqrt,
    o = 0,
    r = 0,
    C = 0,
    n = 0,
    s = 0,
    a = A.length;
    if (a < 2) return 0;
    for (t  &&  (A[a] = A[0], a++); --a;) r = (g = A[a]).X,
    C = g.Y,
    o  +=  i((r - (n = (I = A[a - 1]).X)) * (r - n) + (C - (s = I.Y)) * (C - s));
    return t  &&  A.pop(),
    o / e
},
o.JS.PerimeterOfPaths = function(A, t, e) {

    e  ||  (e = 1);
    for (var g = 0, I = 0; I < A.length; I++) g  +=  o.JS.PerimeterOfPath(A[I], t, e);
    return g
},
o.JS.ScaleDownPath = function(A, t) {

    var e,
    g;
    for (t  ||  (t = 1), e = A.length; e--;)(g = A[e]).X = g.X / t,
    g.Y = g.Y / t
},
o.JS.ScaleDownPaths = function(A, t) {

    var e,
    g,
    I;
    for (t  ||  (t = 1), e = A.length; e--;)
    for (g = A[e].length; g--;)(I = A[e][g]).X = I.X / t,
    I.Y = I.Y / t
},
o.JS.ScaleUpPath = function(A, t) {

    var e,
    g,
    I = Math.round;
    for (t  ||  (t = 1), e = A.length; e--;)(g = A[e]).X = I(g.X * t),
    g.Y = I(g.Y * t)
},
o.JS.ScaleUpPaths = function(A, t) {

    var e,
    g,
    I,
    i = Math.round;
    for (t  ||  (t = 1), e = A.length; e--;)
    for (g = A[e].length; g--;)(I = A[e][g]).X = i(I.X * t),
    I.Y = i(I.Y * t)
},
o.ExPolygons = function() {

    return []
},
o.ExPolygon = function() {

    this.outer = null,
    this.holes = null
},
o.JS.AddOuterPolyNodeToExPolygons = function(A, t) {

    var e = new o.ExPolygon;
    e.outer = A.Contour();
    var g,
    I,
    i,
    r,
    C,
    n,
    s = A.Childs(),
    a = s.length;
    for (e.holes = new Array(a), i = 0; i < a; i++)
    for (g = s[i], e.holes[i] = g.Contour(), r = 0, n = (C = g.Childs()).length; r < n; r++) I = C[r],
    o.JS.AddOuterPolyNodeToExPolygons(I, t);
    t.push(e)
},
o.JS.ExPolygonsToPaths = function(A) {

    var t,
    e,
    g,
    I,
    i = new o.Paths;
    for (t = 0, g = A.length; t < g; t++)
    for (i.push(A[t].outer), e = 0, I = A[t].holes.length; e < I; e++) i.push(A[t].holes[e]);
    return i
},
o.JS.PolyTreeToExPolygons = function(A) {

    var t,
    e,
    g,
    I,
    i = new o.ExPolygons;
    for (e = 0, I = (g = A.Childs()).length; e < I; e++) t = g[e],
    o.JS.AddOuterPolyNodeToExPolygons(t, i);
    return i
}
}()
}

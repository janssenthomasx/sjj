/**
 * Module: module_495493
 * Original ID: 495493
 */

(A, t, e) => {

    var r = e(194243);
    A.exports = {

        init: function(t) {

            var n = {
            };
        Object.keys(t).forEach((function(A) {

            n[A] = t[A]
        })),
    n = void 0  ! ==   n ? n : {
    };
var i,
o = {
};
for (i in n) n.hasOwnProperty(i)  &&  (o[i] = n[i]);
var a,
g = [],
I = !1,
s = !1,
u = !1;
I = "object"   == =  ("undefined"  ==  typeof window ? "undefined" : r(window)),
s = "function"  ==  typeof importScripts,
u = "object"   == =  ("undefined"  ==  typeof process ? "undefined" : r(process))  &&  "object"   == =  r(process.versions)  &&  "string"  ==  typeof process.versions.node,
a = !I  &&  !u  &&  !s;
var C,
f,
c,
l,
B,
Q = "";
u ? (Q = s ? e(299346).dirname(Q) + "/" : "//", C = function(A, t) {

    var r = mt(A);
    return r ? t ? r : r.toString() : (l  ||  (l = e(335815)), B  ||  (B = e(299346)), A = B.normalize(A), l.readFileSync(A, t ? null : "utf8"))
}, c = function(A) {

var t = C(A, !0);
return t.buffer  ||  (t = new Uint8Array(t)), w(t.buffer), t
}, process.argv.length > 1  &&  process.argv[1].replace(/\\/g, "/"), g = process.argv.slice(2), A.exports = n, process.on("unhandledRejection", q), function(A) {

process.exit(A)
}, n.inspect = function() {

return "[Emscripten Module object]"
}) : a ? ("undefined"  !=  typeof read  &&  (C = function(A) {

var t = mt(A);
return t ? Ft(t) : read(A)
}), c = function(A) {

var t;
return (t = mt(A)) ? t : "function"  ==  typeof readbuffer ? new Uint8Array(readbuffer(A)) : (t = read(A, "binary"), w("object"   == =  r(t)), t)
}, "undefined"  !=  typeof scriptArgs ? g = scriptArgs : void 0  ! ==   arguments  &&  (g = arguments), "function"  ==  typeof quit  &&  function(A) {

quit(A)
}, "undefined"  !=  typeof print  &&  ("undefined"  ==  typeof console  &&  (console = {
}), console.log = print, console.warn = console.error = "undefined"  !=  typeof printErr ? printErr : print)) : (I  ||  s)  &&  (s ? Q = self.location.href : "undefined"  !=  typeof document  &&  document.currentScript  &&  (Q = document.currentScript.src), Q = 0  ! ==   Q.indexOf("blob:") ? Q.substr(0, Q.lastIndexOf("/") + 1) : "", C = function(A) {

try {

    var t = new XMLHttpRequest;
    return t.open("GET", A, !1), t.send(null), t.responseText
} catch (t) {

var e = mt(A);
if (e) return Ft(e);
throw t
}
}, s  &&  (c = function(A) {

try {

    var t = new XMLHttpRequest;
    return t.open("GET", A, !1), t.responseType = "arraybuffer", t.send(null), new Uint8Array(t.response)
} catch (t) {

var e = mt(A);
if (e) return e;
throw t
}
}), f = function(A, t, e) {

var r = new XMLHttpRequest;
r.open("GET", A, !0), r.responseType = "arraybuffer", r.onload = function() {

    if (200  ==  r.status  ||  0  ==  r.status  &&  r.response) t(r.response);
    else {

        var n = mt(A);
        n ? t(n.buffer) : e()
    }
}, r.onerror = e, r.send(null)
}),
n.print  ||  console.log.bind(console);
var E,
h = n.printErr  ||  console.warn.bind(console);
for (i in o) o.hasOwnProperty(i)  &&  (n[i] = o[i]);
o = null,
n.arguments  &&  (g = n.arguments),
n.thisProgram  &&  n.thisProgram,
n.quit  &&  n.quit,
n.wasmBinary  &&  (E = n.wasmBinary),
n.noExitRuntime;
var p,
d = {

    Memory: function(A) {

        this.buffer = new ArrayBuffer(65536 * A.initial)
    },
Module: function(A) {
},
Instance: function(A, t) {

    this.exports = function(A) {

        for (var t, e = new Uint8Array(123), r = 25; r  >=  0; --r) e[48 + r] = 52 + r,
        e[65 + r] = r,
        e[97 + r] = 26 + r;

        function n(A, t, r) {

            for (var n, i, o = 0, a = t, g = r.length, I = t + (3 * g >> 2) - ("="  ==  r[g - 2]) - ("="  ==  r[g - 1]); o < g; o  +=  4) n = e[r.charCodeAt(o + 1)],
            i = e[r.charCodeAt(o + 2)],
            A[a++] = e[r.charCodeAt(o)] << 2 | n >> 4,
            a < I  &&  (A[a++] = n << 4 | i >> 2),
            a < I  &&  (A[a++] = i << 6 | e[r.charCodeAt(o + 3)])
        }
    e[43] = 62,
    e[47] = 63;
    var i = new ArrayBuffer(16),
    o = new Int32Array(i),
    a = (new Float32Array(i), new Float64Array(i));

    function g(A) {

        return o[A]
    }

function I(A, t) {

    o[A] = t
}

function s() {

    return a[0]
}

function u(A) {

    a[0] = A
}
return function(A) {

    var e = A.a,
    r = e.buffer;
    e.grow = function(A) {

        A |= 0;
        var n = 0 | Ie(),
        g = n + A | 0;
        if (n < g  &&  g < 65536) {

            var I = new ArrayBuffer(l(g, 65536));
            new Int8Array(I).set(i),
            i = new Int8Array(I),
            o = new Int16Array(I),
            a = new Int32Array(I),
            C = new Uint8Array(I),
            new Uint16Array(I),
            f = new Uint32Array(I),
            new Float32Array(I),
            c = new Float64Array(I),
            r = I,
            e.buffer = r,
            t = C
        }
    return n
};
var i = new Int8Array(r),
o = new Int16Array(r),
a = new Int32Array(r),
C = new Uint8Array(r),
f = (new Uint16Array(r), new Uint32Array(r)),
c = (new Float32Array(r), new Float64Array(r)),
l = Math.imul,
B = (Math.fround, Math.abs),
Q = (Math.clz32, Math.min),
E = (Math.max, Math.floor),
h = Math.ceil,
p = (Math.trunc, Math.sqrt),
d = A.abort,
y = A.b,
w = A.c,
D = A.d,
v = A.e,
b = A.f,
k = A.g,
N = A.h,
M = A.i,
R = A.j,
F = A.k,
S = A.l,
m = A.m,
G = A.n,
U = A.o,
K = A.p,
x = A.q,
_ = A.r,
Y = A.s,
L = A.t,
J = A.u,
T = A.v,
O = A.w,
H = A.x,
j = 5254848,
P = 0;

function V(A, t) {

    var e,
    r,
    n = 0,
    i = 0,
    o = 0,
    C = 0,
    l = 0,
    y = 0,
    w = 0,
    D = 0,
    v = 0,
    b = 0,
    k = 0,
    N = 0,
    M = 0,
    R = 0,
    F = 0,
    S = 0,
    m = 0,
    G = 0,
    U = 0,
    K = 0,
    x = 0,
    _ = 0,
    Y = 0,
    L = 0,
    J = 0;
    if (j = e = j - 16 | 0, (0 | (D = a[A + 20 >> 2]))  !=  (0 | (C = a[A + 16 >> 2])))
    for (;
    (o = a[(n = D - 12 | 0) >> 2])  &&  (a[D - 8 >> 2] = o, uA(o)), D = n, (0 | n)  !=  (0 | C););
    r = A + 16 | 0,
    c[A + 64 >> 3] = t,
    a[A + 20 >> 2] = C;
    A: {

        t: {

            e: {

                r: if (!(t > -1e-20) | !(t < 1e-20)) {

                    o = n = A,
                    i = (i = c[n >> 3]) > 2 ? 2 / (i * i) : .5,
                    c[o + 96 >> 3] = i,
                    R = B(t),
                    N = .25,
                    (i = c[A + 8 >> 3])  <=  0  ||  i > (N = .25 * R)  ||  (N = i),
                    n = A,
                    S = Y = 3.141592653589793 * R,
                    u(+(R = 1 - N / R)),
                    C = 0 | g(1),
                    o = 0 | g(0),
                    y = C;
                    n: {

                        i: {

                            if ((C &= 2147483647) >>> 0  >=  1072693248) {

                                if (!(C - 1072693248 | o)) break i;
                                i = 0 / (R - R);
                                break n
                            }
                        o: {

                            if (C >>> 0  <=  1071644671) {

                                if (i = 1.5707963267948966, C >>> 0 < 1012924417) break o;
                                i = 6123233995736766e-32 - it(R * R) * R - R + 1.5707963267948966;
                                break n
                            }
                        if ((0 | y) < -1  ||  (0 | y)  <=  -1) {

                            i = 1.5707963267948966 - ((i = p(R = .5 * (R + 1))) + (i * it(R) - 6123233995736766e-32)),
                            i  +=  i;
                            break n
                        }
                    _ = (i = p(R = .5 * (1 - R))) * it(R),
                    N = R,
                    u(+i),
                    o = 0 | g(1),
                    g(0),
                    I(0, 0),
                    I(1, 0 | o),
                    i = _ + (N - (R = +s()) * R) / (i + R) + R,
                    i  +=  i
                }
            break n
        }
    i = (0 | y) > -1 ? 0 : 3.141592653589793
}
R = (i = 3.141592653589793 / i) > Y ? S : i,
c[n + 104 >> 3] = R / 6.283185307179586,
j = o = j - 16 | 0,
u(+(i = N = 6.283185307179586 / R)),
n = 0 | g(1),
g(0);
n: if ((n &= 2147483647) >>> 0  <=  1072243195) {

    if (S = 1, n >>> 0 < 1044816030) break n;
    S = at(i, 0)
} else
if (S = i - i, !(n >>> 0  >=  2146435072)) {

    i: switch (3 & eA(i, o)) {

        case 0:
        S = at(c[o >> 3], c[o + 8 >> 3]);
        break n;
        case 1:
        S = -nt(c[o >> 3], c[o + 8 >> 3], 1);
        break n;
        case 2:
        S = -at(c[o >> 3], c[o + 8 >> 3]);
        break n;
        default:
        break i
    }
S = nt(c[o >> 3], c[o + 8 >> 3], 1)
}
j = o + 16 | 0,
c[A + 88 >> 3] = S,
j = o = j - 16 | 0,
u(+N),
n = 0 | g(1),
g(0);
n: if ((n &= 2147483647) >>> 0  <=  1072243195) {

    if (n >>> 0 < 1045430272) break n;
    N = nt(N, 0, 0)
} else
if (n >>> 0  >=  2146435072) N  -=  N;
else {

    i: switch (3 & eA(N, o)) {

        case 0:
        N = nt(c[o >> 3], c[o + 8 >> 3], 1);
        break n;
        case 1:
        N = at(c[o >> 3], c[o + 8 >> 3]);
        break n;
        case 2:
        N = -nt(c[o >> 3], c[o + 8 >> 3], 1);
        break n;
        default:
        break i
    }
N = -at(c[o >> 3], c[o + 8 >> 3])
}
if (j = o + 16 | 0, c[A + 80 >> 3] = N, t < 0  &&  (c[A + 80 >> 3] = -N), OA(r, a[A + 148 >> 2] - a[A + 144 >> 2] >> 1), n = a[A + 144 >> 2], !((a[A + 148 >> 2] - n | 0) < 1))
for (m = A + 40 | 0, L = A + 28 | 0;;) {

    ((G = a[(J << 2) + n >> 2]) + 4 | 0)  !=  (0 | L)  &&  VA(L, a[G + 4 >> 2], a[G + 8 >> 2]),
    D = a[A + 28 >> 2];
    n: if (F = a[A + 32 >> 2] - D | 0) {

        i: {

            o: {

                a: {

                    g: {

                        if (t  <=  0) {

                            if (a[G + 44 >> 2] | (0 | F) < 48) break n;
                            a[A + 44 >> 2] = a[m >> 2]
                        } else if (n = a[m >> 2], a[A + 44 >> 2] = n, 16  ==  (0 | F)) {

                        I: {

                            s: {

                                u: {

                                    if (1  !=  a[G + 40 >> 2]) {

                                        if (i = +f[D + 8 >> 2] + 4294967296 * +a[D + 12 >> 2] - t, B(i  +=  i < 0 ? -.5 : .5) < 0x8000000000000000 ? (w = ~~i >>> 0, y = B(i)  >=  1 ? i > 0 ? ~~Q(E(2.3283064365386963e-10 * i), 4294967295) >>> 0 : ~~h(2.3283064365386963e-10 * (i - +(~~i >>> 0 >>> 0))) >>> 0 : 0) : (w = 0, y = -2147483648), i = +f[D >> 2] + 4294967296 * +a[D + 4 >> 2] - t, B(i  +=  i < 0 ? -.5 : .5) < 0x8000000000000000 ? (C = ~~i >>> 0, o = B(i)  >=  1 ? i > 0 ? ~~Q(E(2.3283064365386963e-10 * i), 4294967295) >>> 0 : ~~h(2.3283064365386963e-10 * (i - +(~~i >>> 0 >>> 0))) >>> 0 : 0) : (C = 0, o = -2147483648), (l = a[A + 48 >> 2]) >>> 0  <=  n >>> 0) break u;
                                        a[n + 8 >> 2] = w,
                                        a[n + 12 >> 2] = y,
                                        a[n >> 2] = C,
                                        a[n + 4 >> 2] = o,
                                        a[A + 44 >> 2] = n + 16;
                                        break s
                                    }
                                if (_ = 1, !(R  >=  1)) break I;
                                for (N = 0, x = 1, o = 0;;) {

                                    if (i = N * t + (+f[D + 8 >> 2] + 4294967296 * +a[D + 12 >> 2]), B(i  +=  i < 0 ? -.5 : .5) < 0x8000000000000000 ? (l = ~~i >>> 0, w = B(i)  >=  1 ? i > 0 ? ~~Q(E(2.3283064365386963e-10 * i), 4294967295) >>> 0 : ~~h(2.3283064365386963e-10 * (i - +(~~i >>> 0 >>> 0))) >>> 0 : 0) : (l = 0, w = -2147483648), i = _ * t + (+f[D >> 2] + 4294967296 * +a[D + 4 >> 2]), B(i  +=  i < 0 ? -.5 : .5) < 0x8000000000000000 ? (y = ~~i >>> 0, C = B(i)  >=  1 ? i > 0 ? ~~Q(E(2.3283064365386963e-10 * i), 4294967295) >>> 0 : ~~h(2.3283064365386963e-10 * (i - +(~~i >>> 0 >>> 0))) >>> 0 : 0) : (y = 0, C = -2147483648), (v = a[A + 48 >> 2]) >>> 0 > n >>> 0) a[n + 8 >> 2] = l,
                                    a[n + 12 >> 2] = w,
                                    a[n >> 2] = y,
                                    a[n + 4 >> 2] = C,
                                    a[A + 44 >> 2] = n + 16;
                                    else {

                                        if ((k = (b = (M = n - (F = a[m >> 2]) | 0) >> 4) + 1 | 0) >>> 0  >=  268435456) break g;
                                        if (v = (D = v - F | 0) >> 3, n = 0, k = D >> 4 >>> 0 < 134217727 ? v >>> 0 < k >>> 0 ? k : v : 268435455) {

                                            if (k >>> 0  >=  268435456) break t;
                                            n = Mt(k << 4)
                                        }
                                    a[(v = n + (b << 4) | 0) + 8 >> 2] = l,
                                    a[v + 12 >> 2] = w,
                                    a[v >> 2] = y,
                                    a[v + 4 >> 2] = C,
                                    (0 | M)  >=  1  &&  SA(n, F, M),
                                    a[A + 48 >> 2] = n + (k << 4),
                                    a[A + 44 >> 2] = v + 16,
                                    a[A + 40 >> 2] = n,
                                    F  &&  uA(F)
                                }
                            if (n = o, x = o = x + 1 | 0, o = n = o >>> 0 < 1 ? n + 1 | 0 : n, !(+(x >>> 0) + 4294967296 * +(0 | n)  <=  (i = R))) break I;
                            S = N * (Y = c[A + 80 >> 3]),
                            N = N * (i = c[A + 88 >> 3]) + _ * Y,
                            n = a[A + 44 >> 2],
                            D = a[L >> 2],
                            _ = _ * i - S
                        }
                }
            if ((l = (l = l - n | 0) >> 4 >>> 0 < 134217727 ? l ? l >> 3 : 1 : 268435455) >>> 0  >=  268435456) break t;
            v = Mt(l < <=  4),
            a[v + 8 >> 2] = w,
            a[v + 12 >> 2] = y,
            a[v >> 2] = C,
            a[v + 4 >> 2] = o,
            a[A + 48 >> 2] = l + v,
            a[A + 44 >> 2] = v + 16,
            a[A + 40 >> 2] = v,
            n  &&  uA(n)
        }
    n = a[A + 28 >> 2],
    i = +f[n + 8 >> 2] + 4294967296 * +a[n + 12 >> 2] - t,
    B(i  +=  i < 0 ? -.5 : .5) < 0x8000000000000000 ? (w = ~~i >>> 0, y = B(i)  >=  1 ? i > 0 ? ~~Q(E(2.3283064365386963e-10 * i), 4294967295) >>> 0 : ~~h(2.3283064365386963e-10 * (i - +(~~i >>> 0 >>> 0))) >>> 0 : 0) : (w = 0, y = -2147483648),
    i = +f[n >> 2] + 4294967296 * +a[n + 4 >> 2] + t,
    B(i  +=  i < 0 ? -.5 : .5) < 0x8000000000000000 ? (C = ~~i >>> 0, o = B(i)  >=  1 ? i > 0 ? ~~Q(E(2.3283064365386963e-10 * i), 4294967295) >>> 0 : ~~h(2.3283064365386963e-10 * (i - +(~~i >>> 0 >>> 0))) >>> 0 : 0) : (C = 0, o = -2147483648);
    s: if ((n = a[A + 44 >> 2]) >>> 0  >=  (l = a[A + 48 >> 2]) >>> 0) {

        if ((b = (D = (k = n - (M = a[m >> 2]) | 0) >> 4) + 1 | 0) >>> 0 > 268435455) break g;
        if (l = (v = l - M | 0) >> 3, n = 0, b = v >> 4 >>> 0 < 134217727 ? l >>> 0 < b >>> 0 ? b : l : 268435455) {

            if (b >>> 0 > 268435455) break t;
            n = Mt(b << 4)
        }
    if (a[(l = n + (D << 4) | 0) + 8 >> 2] = w, a[l + 12 >> 2] = y, a[l >> 2] = C, a[l + 4 >> 2] = o, (0 | k)  >=  1  &&  SA(n, M, k), a[A + 48 >> 2] = n + (b << 4), a[A + 44 >> 2] = l + 16, a[A + 40 >> 2] = n, !M) break s;
    uA(M)
} else a[n + 8 >> 2] = w,
a[n + 12 >> 2] = y,
a[n >> 2] = C,
a[n + 4 >> 2] = o,
a[A + 44 >> 2] = n + 16;
n = a[A + 28 >> 2],
i = +f[n + 8 >> 2] + 4294967296 * +a[n + 12 >> 2] + t,
B(i  +=  i < 0 ? -.5 : .5) < 0x8000000000000000 ? (w = ~~i >>> 0, y = B(i)  >=  1 ? i > 0 ? ~~Q(E(2.3283064365386963e-10 * i), 4294967295) >>> 0 : ~~h(2.3283064365386963e-10 * (i - +(~~i >>> 0 >>> 0))) >>> 0 : 0) : (w = 0, y = -2147483648),
i = +f[n >> 2] + 4294967296 * +a[n + 4 >> 2] + t,
B(i  +=  i < 0 ? -.5 : .5) < 0x8000000000000000 ? (C = ~~i >>> 0, o = B(i)  >=  1 ? i > 0 ? ~~Q(E(2.3283064365386963e-10 * i), 4294967295) >>> 0 : ~~h(2.3283064365386963e-10 * (i - +(~~i >>> 0 >>> 0))) >>> 0 : 0) : (C = 0, o = -2147483648);
s: if ((n = a[A + 44 >> 2]) >>> 0  >=  (l = a[A + 48 >> 2]) >>> 0) {

    if ((b = (D = (k = n - (M = a[m >> 2]) | 0) >> 4) + 1 | 0) >>> 0 > 268435455) break g;
    if (l = (v = l - M | 0) >> 3, n = 0, b = v >> 4 >>> 0 < 134217727 ? l >>> 0 < b >>> 0 ? b : l : 268435455) {

        if (b >>> 0 > 268435455) break t;
        n = Mt(b << 4)
    }
if (a[(l = n + (D << 4) | 0) + 8 >> 2] = w, a[l + 12 >> 2] = y, a[l >> 2] = C, a[l + 4 >> 2] = o, (0 | k)  >=  1  &&  SA(n, M, k), a[A + 48 >> 2] = n + (b << 4), a[A + 44 >> 2] = l + 16, a[A + 40 >> 2] = n, !M) break s;
uA(M)
} else a[n + 8 >> 2] = w,
a[n + 12 >> 2] = y,
a[n >> 2] = C,
a[n + 4 >> 2] = o,
a[A + 44 >> 2] = n + 16;
if (n = a[A + 28 >> 2], i = +f[n + 8 >> 2] + 4294967296 * +a[n + 12 >> 2] + t, B(i  +=  i < 0 ? -.5 : .5) < 0x8000000000000000 ? (w = ~~i >>> 0, y = B(i)  >=  1 ? i > 0 ? ~~Q(E(2.3283064365386963e-10 * i), 4294967295) >>> 0 : ~~h(2.3283064365386963e-10 * (i - +(~~i >>> 0 >>> 0))) >>> 0 : 0) : (w = 0, y = -2147483648), i = +f[n >> 2] + 4294967296 * +a[n + 4 >> 2] - t, B(i  +=  i < 0 ? -.5 : .5) < 0x8000000000000000 ? (C = ~~i >>> 0, o = B(i)  >=  1 ? i > 0 ? ~~Q(E(2.3283064365386963e-10 * i), 4294967295) >>> 0 : ~~h(2.3283064365386963e-10 * (i - +(~~i >>> 0 >>> 0))) >>> 0 : 0) : (C = 0, o = -2147483648), (n = a[A + 44 >> 2]) >>> 0  >=  (l = a[A + 48 >> 2]) >>> 0) {

    if ((b = (D = (k = n - (M = a[m >> 2]) | 0) >> 4) + 1 | 0) >>> 0 > 268435455) break g;
    if (l = (v = l - M | 0) >> 3, n = 0, b = v >> 4 >>> 0 < 134217727 ? l >>> 0 < b >>> 0 ? b : l : 268435455) {

        if (b >>> 0 > 268435455) break t;
        n = Mt(b << 4)
    }
if (a[(l = n + (D << 4) | 0) + 8 >> 2] = w, a[l + 12 >> 2] = y, a[l >> 2] = C, a[l + 4 >> 2] = o, (0 | k)  >=  1  &&  SA(n, M, k), a[A + 48 >> 2] = n + (b << 4), a[A + 44 >> 2] = l + 16, a[A + 40 >> 2] = n, !M) break I;
uA(M)
} else a[n + 8 >> 2] = w,
a[n + 12 >> 2] = y,
a[n >> 2] = C,
a[n + 4 >> 2] = o,
a[A + 44 >> 2] = n + 16
}
if ((0 | (C = a[A + 20 >> 2]))  ==  a[A + 24 >> 2]) break i;
a[C + 8 >> 2] = 0,
a[C >> 2] = 0,
a[C + 4 >> 2] = 0;
I: {

    if (n = a[A + 44 >> 2] - a[m >> 2] | 0) {

        if ((0 | n)  <=  -1) break I;
        o = Mt(n),
        a[C >> 2] = o,
        a[C + 4 >> 2] = o,
        a[C + 8 >> 2] = o + (n >> 4 << 4),
        n = C,
        y = a[m >> 2],
        (0 | (w = a[A + 44 >> 2] - y | 0))  >=  1  &&  (o = SA(o, y, w) + w | 0),
        a[n + 4 >> 2] = o
    }
a[A + 20 >> 2] = C + 12;
break n
}
break A
}
if (o = a[A + 52 >> 2], a[A + 56 >> 2] = o, !((U = F >> 4) >>> 0  <=  a[A + 60 >> 2] - o >> 4 >>> 0)) {

    if ((0 | F)  <=  -1) break t;
    n = Mt(F),
    a[A + 56 >> 2] = n,
    a[A + 52 >> 2] = n,
    a[A + 60 >> 2] = n + (U << 4),
    o  &&  uA(o)
}
v = U - 1 | 0;
I: {

    s: {

        u: {

            C: {

                if (!(x = (0 | F) < 17))
                for (b = (0 | v) > 1 ? v : 1, n = 0;;) {

                    if (C = a[L >> 2], w = a[(o = l = C + (n << 4) | 0) + 8 >> 2], M = a[o + 12 >> 2], y = a[(D = C + ((n = n + 1 | 0) << 4) | 0) + 8 >> 2], k = a[D + 12 >> 2], (0 | (C = a[D >> 2]))  ==  (0 | (o = a[o >> 2])) & (0 | (D = a[D + 4 >> 2]))  ==  (0 | (l = a[l + 4 >> 2]))  &&  (N = 0, i = 0, (0 | y)  ==  (0 | w) & (0 | k)  ==  (0 | M))  ||  (S = +(C - o >>> 0) + 4294967296 * +(D - ((o >>> 0 > C >>> 0) + l | 0) | 0), N = +((C = y) - (o = w) >>> 0) + 4294967296 * +(k - ((o >>> 0 > C >>> 0) + M | 0) | 0), N  *=  i = 1 / p(S * S + N * N), i = S * -i), (o = a[A + 56 >> 2]) >>> 0 < (C = a[A + 60 >> 2]) >>> 0) c[o + 8 >> 3] = i,
                    c[o >> 3] = N,
                    a[A + 56 >> 2] = o + 16;
                    else {

                        if ((l = (w = (D = o - (k = a[A + 52 >> 2]) | 0) >> 4) + 1 | 0) >>> 0  >=  268435456) break C;
                        if (C = (y = C - k | 0) >> 3, o = 0, y = y >> 4 >>> 0 < 134217727 ? C >>> 0 < l >>> 0 ? l : C : 268435455) {

                            if (y >>> 0  >=  268435456) break t;
                            o = Mt(y << 4)
                        }
                    c[(C = o + (w << 4) | 0) + 8 >> 3] = i,
                    c[C >> 3] = N,
                    (0 | D)  >=  1  &&  SA(o, k, D),
                    a[A + 60 >> 2] = o + (y << 4),
                    a[A + 56 >> 2] = C + 16,
                    a[A + 52 >> 2] = o,
                    k  &&  uA(k)
                }
            if ((0 | n)  ==  (0 | b)) break
        }
    f: if (f[G + 44 >> 2] < 2) {

        if (l = a[L >> 2], y = a[(w = l + (v << 4) | 0) + 8 >> 2], b = a[w + 12 >> 2], C = a[l + 8 >> 2], D = a[l + 12 >> 2], (0 | (o = a[l >> 2]))  ==  (0 | (n = a[w >> 2])) & (0 | (l = a[l + 4 >> 2]))  ==  (0 | (w = a[w + 4 >> 2]))  &&  (N = 0, i = 0, (0 | C)  ==  (0 | y) & (0 | D)  ==  (0 | b))  ||  (S = +(o - n >>> 0) + 4294967296 * +(l - ((n >>> 0 > o >>> 0) + w | 0) | 0), N = +((o = C) - (n = y) >>> 0) + 4294967296 * +(D - ((n >>> 0 > o >>> 0) + b | 0) | 0), N  *=  i = 1 / p(S * S + N * N), i = S * -i), (n = a[A + 56 >> 2]) >>> 0 < (o = a[A + 60 >> 2]) >>> 0) {

            c[n + 8 >> 3] = i,
            c[n >> 3] = N,
            a[A + 56 >> 2] = n + 16;
            break f
        }
    if ((w = (y = (l = n - (D = a[A + 52 >> 2]) | 0) >> 4) + 1 | 0) >>> 0  >=  268435456) break C;
    if (o = (C = o - D | 0) >> 3, n = 0, C = C >> 4 >>> 0 < 134217727 ? o >>> 0 < w >>> 0 ? w : o : 268435455) {

        if (C >>> 0  >=  268435456) break t;
        n = Mt(C << 4)
    }
if (c[(o = n + (y << 4) | 0) + 8 >> 3] = i, c[o >> 3] = N, (0 | l)  >=  1  &&  SA(n, D, l), a[A + 60 >> 2] = n + (C << 4), a[A + 56 >> 2] = o + 16, a[A + 52 >> 2] = n, !D) break f;
uA(D)
} elseif (w = C = ((D = a[A + 52 >> 2]) + (U << 4) | 0) - 32 | 0, n = a[C + 12 >> 2], a[e + 8 >> 2] = a[C + 8 >> 2], a[e + 12 >> 2] = n, n = a[C + 4 >> 2], a[e >> 2] = a[C >> 2], a[e + 4 >> 2] = n, (n = a[A + 56 >> 2]) >>> 0 < (o = a[A + 60 >> 2]) >>> 0) y = a[C >> 2],
C = a[C + 4 >> 2],
o = a[w + 12 >> 2],
a[n + 8 >> 2] = a[w + 8 >> 2],
a[n + 12 >> 2] = o,
a[n >> 2] = y,
a[n + 4 >> 2] = C,
a[A + 56 >> 2] = n + 16;
else {

    if ((w = (y = (l = n - D | 0) >> 4) + 1 | 0) >>> 0  >=  268435456) break C;
    if (o = (C = o - D | 0) >> 3, n = 0, w = C >> 4 >>> 0 < 134217727 ? o >>> 0 < w >>> 0 ? w : o : 268435455) {

        if (w >>> 0  >=  268435456) break t;
        n = Mt(w << 4)
    }
C = y = n + (y << 4) | 0,
o = a[e + 4 >> 2],
a[C >> 2] = a[e >> 2],
a[C + 4 >> 2] = o,
o = a[e + 12 >> 2],
a[C + 8 >> 2] = a[e + 8 >> 2],
a[C + 12 >> 2] = o,
(0 | l)  >=  1  &&  SA(n, D, l),
a[A + 60 >> 2] = n + (w << 4),
a[A + 56 >> 2] = y + 16,
a[A + 52 >> 2] = n,
uA(D)
}
f: {

    c: {

        l: switch (0 | (n = a[G + 44 >> 2])) {

            case 1:
            break c;
            case 0:
            break l;
            default:
            break f
        }
    if (a[e >> 2] = v, (0 | F)  >=  1)
    for (o = (0 | U) > 1 ? U : 1, n = 0; rA(A, n, e, a[G + 40 >> 2]), (0 | o)  !=  (0 | (n = n + 1 | 0)););
    if ((0 | (C = a[A + 20 >> 2]))  ==  a[A + 24 >> 2]) break i;
    if (a[C + 8 >> 2] = 0, a[C >> 2] = 0, a[C + 4 >> 2] = 0, n = a[A + 44 >> 2] - a[m >> 2] | 0) {

        if ((0 | n)  <=  -1) break A;
        o = Mt(n),
        a[C >> 2] = o,
        a[C + 4 >> 2] = o,
        a[C + 8 >> 2] = o + (n >> 4 << 4),
        n = C,
        y = a[m >> 2],
        (0 | (w = a[A + 44 >> 2] - y | 0))  >=  1  &&  (o = SA(o, y, w) + w | 0),
        a[n + 4 >> 2] = o
    }
a[A + 20 >> 2] = C + 12;
break n
}
if (a[e >> 2] = v, (0 | F)  >=  1)
for (o = (0 | U) > 1 ? U : 1, n = 0; rA(A, n, e, a[G + 40 >> 2]), (0 | o)  !=  (0 | (n = n + 1 | 0)););
if ((0 | (C = a[A + 20 >> 2]))  ==  a[A + 24 >> 2]) UA(r, m),
D = a[m >> 2];
else {

    if (a[C + 8 >> 2] = 0, a[C >> 2] = 0, a[C + 4 >> 2] = 0, D = a[m >> 2], n = a[A + 44 >> 2] - D | 0) {

        if ((0 | n)  <=  -1) break A;
        o = Mt(n),
        a[C >> 2] = o,
        a[C + 4 >> 2] = o,
        a[C + 8 >> 2] = o + (n >> 4 << 4),
        n = C,
        D = a[m >> 2],
        (0 | (y = a[A + 44 >> 2] - D | 0))  >=  1  &&  (o = SA(o, D, y) + y | 0),
        a[n + 4 >> 2] = o
    }
a[A + 20 >> 2] = C + 12
}
if (a[A + 44 >> 2] = D, D = a[A + 52 >> 2], S = c[(C = D + (v << 4) | 0) + 8 >> 3], N = c[C >> 3], x) break o;
if (i = c[(o = ((n = U - 2 | 0) << 4) + D | 0) >> 3], c[C + 8 >> 3] = -c[o + 8 >> 3], c[C >> 3] = -i, (0 | F) > 32) break u;
break a
}
if (a[e >> 2] = 0, !(D = (0 | F) < 33)) {

    for (o = (0 | v) > 2 ? v : 2, n = 1; rA(A, n, e, a[G + 40 >> 2]), (0 | o)  !=  (0 | (n = n + 1 | 0)););
    n = a[G + 44 >> 2]
}
f: if (2  !=  (0 | n)) n = U - 2 | 0,
a[e >> 2] = n,
a[A + 72 >> 2] = 0,
a[A + 76 >> 2] = 0,
o = a[A + 52 >> 2] + (v << 4) | 0,
c[o + 8 >> 3] = -c[o + 8 >> 3],
c[o >> 3] = -c[o >> 3],
3  !=  a[G + 44 >> 2] ? QA(A, v, n) : BA(A, v, n);
else {

    if (o = (K = v << 4) + a[A + 52 >> 2] | 0, n = C = K + a[A + 28 >> 2] | 0, i = c[o + 8 >> 3] * t + (+f[n + 8 >> 2] + 4294967296 * +a[n + 12 >> 2]), B(i  +=  i < 0 ? -.5 : .5) < 0x8000000000000000 ? (w = ~~i >>> 0, y = B(i)  >=  1 ? i > 0 ? ~~Q(E(2.3283064365386963e-10 * i), 4294967295) >>> 0 : ~~h(2.3283064365386963e-10 * (i - +(~~i >>> 0 >>> 0))) >>> 0 : 0) : (w = 0, y = -2147483648), i = c[o >> 3] * t + (+f[C >> 2] + 4294967296 * +a[C + 4 >> 2]), B(i  +=  i < 0 ? -.5 : .5) < 0x8000000000000000 ? (C = ~~i >>> 0, o = B(i)  >=  1 ? i > 0 ? ~~Q(E(2.3283064365386963e-10 * i), 4294967295) >>> 0 : ~~h(2.3283064365386963e-10 * (i - +(~~i >>> 0 >>> 0))) >>> 0 : 0) : (C = 0, o = -2147483648), (0 | (n = a[A + 44 >> 2]))  ==  a[A + 48 >> 2]) {

        if ((b = (k = (M = n - (F = a[m >> 2]) | 0) >> 4) + 1 | 0) >>> 0  >=  268435456) break g;
        if (l = M >> 3, b = k >>> 0 < 134217727 ? l >>> 0 < b >>> 0 ? b : l : 268435455, l = 0, b) {

            if (b >>> 0  >=  268435456) break t;
            l = Mt(b << 4)
        }
    a[(n = l + (k << 4) | 0) + 8 >> 2] = w,
    a[n + 12 >> 2] = y,
    a[n >> 2] = C,
    a[n + 4 >> 2] = o,
    n = n + 16 | 0,
    (0 | M)  >=  1  &&  SA(l, F, M),
    a[A + 48 >> 2] = l + (b << 4),
    a[A + 44 >> 2] = n,
    a[A + 40 >> 2] = l,
    F  &&  (uA(F), n = a[A + 44 >> 2])
} else a[n + 8 >> 2] = w,
a[n + 12 >> 2] = y,
a[n >> 2] = C,
a[n + 4 >> 2] = o,
n = n + 16 | 0,
a[A + 44 >> 2] = n;
if (C = K + a[A + 28 >> 2] | 0, i = +f[(o = C) + 8 >> 2] + 4294967296 * +a[o + 12 >> 2], o = K + a[A + 52 >> 2] | 0, i  -=  c[o + 8 >> 3] * t, B(i  +=  i < 0 ? -.5 : .5) < 0x8000000000000000 ? (w = ~~i >>> 0, y = B(i)  >=  1 ? i > 0 ? ~~Q(E(2.3283064365386963e-10 * i), 4294967295) >>> 0 : ~~h(2.3283064365386963e-10 * (i - +(~~i >>> 0 >>> 0))) >>> 0 : 0) : (w = 0, y = -2147483648), i = +f[C >> 2] + 4294967296 * +a[C + 4 >> 2] - c[o >> 3] * t, B(i  +=  i < 0 ? -.5 : .5) < 0x8000000000000000 ? (C = ~~i >>> 0, o = B(i)  >=  1 ? i > 0 ? ~~Q(E(2.3283064365386963e-10 * i), 4294967295) >>> 0 : ~~h(2.3283064365386963e-10 * (i - +(~~i >>> 0 >>> 0))) >>> 0 : 0) : (C = 0, o = -2147483648), a[A + 48 >> 2]  !=  (0 | n)) {

    a[n + 8 >> 2] = w,
    a[n + 12 >> 2] = y,
    a[n >> 2] = C,
    a[n + 4 >> 2] = o,
    a[A + 44 >> 2] = n + 16;
    break f
}
if ((b = (k = (F = n - (K = a[m >> 2]) | 0) >> 4) + 1 | 0) >>> 0  >=  268435456) break g;
if (l = F >> 3, n = 0, M = k >>> 0 < 134217727 ? l >>> 0 < b >>> 0 ? b : l : 268435455) {

    if (M >>> 0  >=  268435456) break t;
    n = Mt(M << 4)
}
if (a[(l = n + (k << 4) | 0) + 8 >> 2] = w, a[l + 12 >> 2] = y, a[l >> 2] = C, a[l + 4 >> 2] = o, (0 | F)  >=  1  &&  SA(n, K, F), a[A + 48 >> 2] = n + (M << 4), a[A + 44 >> 2] = l + 16, a[A + 40 >> 2] = n, !K) break f;
uA(K)
}if (x) break I;
if (y = (o = (0 | v) < 1 ? v : 1) + 1 | 0, n = v, U - o & 1  &&  (o = a[A + 52 >> 2], i = c[(C = o + ((n = U - 2 | 0) << 4) | 0) >> 3], c[(o = o + (v << 4) | 0) + 8 >> 3] = -c[C + 8 >> 3], c[o >> 3] = -i), (0 | y)  !=  (0 | U)) break s;
break I
}
ne(),
d()
}
for (; C = a[A + 52 >> 2], i = c[(y = C + ((o = n - 1 | 0) << 4) | 0) >> 3], c[(C = C + (n << 4) | 0) + 8 >> 3] = -c[y + 8 >> 3], c[C >> 3] = -i, C = (0 | n) > 1, n = o, C;);
break a
}
for (; C = (y = a[A + 52 >> 2]) + (o = n << 4) | 0, o = (w = o - 16 | 0) + y | 0, c[C >> 3] = -c[o >> 3], c[C + 8 >> 3] = -c[o + 8 >> 3], C = a[A + 52 >> 2], i = c[(y = C + ((o = n - 2 | 0) << 4) | 0) >> 3], c[(C = C + w | 0) + 8 >> 3] = -c[y + 8 >> 3], c[C >> 3] = -i, C = (0 | n) > 2, n = o, C;);
}
if (n = a[A + 52 >> 2], c[n >> 3] = -c[n + 16 >> 3], c[n + 8 >> 3] = -c[n + 24 >> 3], a[e >> 2] = v, !D)
for (n = U - 2 | 0; rA(A, n, e, a[G + 40 >> 2]), o = (0 | n) > 1, n = n - 1 | 0, o;);
I: if (2  !=  (0 | (n = a[G + 44 >> 2]))) a[e >> 2] = 1,
a[A + 72 >> 2] = 0,
a[A + 76 >> 2] = 0,
3  !=  (0 | n) ? QA(A, 0, 1) : BA(A, 0, 1);
else {

    if (o = a[A + 28 >> 2], n = a[A + 52 >> 2], i = +f[o + 8 >> 2] + 4294967296 * +a[o + 12 >> 2] - c[n + 8 >> 3] * t, B(i  +=  i < 0 ? -.5 : .5) < 0x8000000000000000 ? (w = ~~i >>> 0, y = B(i)  >=  1 ? i > 0 ? ~~Q(E(2.3283064365386963e-10 * i), 4294967295) >>> 0 : ~~h(2.3283064365386963e-10 * (i - +(~~i >>> 0 >>> 0))) >>> 0 : 0) : (w = 0, y = -2147483648), i = +f[o >> 2] + 4294967296 * +a[o + 4 >> 2] - c[n >> 3] * t, B(i  +=  i < 0 ? -.5 : .5) < 0x8000000000000000 ? (C = ~~i >>> 0, o = B(i)  >=  1 ? i > 0 ? ~~Q(E(2.3283064365386963e-10 * i), 4294967295) >>> 0 : ~~h(2.3283064365386963e-10 * (i - +(~~i >>> 0 >>> 0))) >>> 0 : 0) : (C = 0, o = -2147483648), (0 | (n = a[A + 44 >> 2]))  ==  a[A + 48 >> 2]) {

        if ((v = (D = (b = n - (k = a[m >> 2]) | 0) >> 4) + 1 | 0) >>> 0  >=  268435456) break g;
        if (l = b >> 3, v = D >>> 0 < 134217727 ? l >>> 0 < v >>> 0 ? v : l : 268435455, l = 0, v) {

            if (v >>> 0  >=  268435456) break t;
            l = Mt(v << 4)
        }
    a[(n = l + (D << 4) | 0) + 8 >> 2] = w,
    a[n + 12 >> 2] = y,
    a[n >> 2] = C,
    a[n + 4 >> 2] = o,
    n = n + 16 | 0,
    (0 | b)  >=  1  &&  SA(l, k, b),
    a[A + 48 >> 2] = l + (v << 4),
    a[A + 44 >> 2] = n,
    a[A + 40 >> 2] = l,
    k  &&  (uA(k), n = a[A + 44 >> 2])
} else a[n + 8 >> 2] = w,
a[n + 12 >> 2] = y,
a[n >> 2] = C,
a[n + 4 >> 2] = o,
n = n + 16 | 0,
a[A + 44 >> 2] = n;
if (o = a[A + 52 >> 2], C = a[A + 28 >> 2], i = c[o + 8 >> 3] * t + (+f[C + 8 >> 2] + 4294967296 * +a[C + 12 >> 2]), B(i  +=  i < 0 ? -.5 : .5) < 0x8000000000000000 ? (w = ~~i >>> 0, y = B(i)  >=  1 ? i > 0 ? ~~Q(E(2.3283064365386963e-10 * i), 4294967295) >>> 0 : ~~h(2.3283064365386963e-10 * (i - +(~~i >>> 0 >>> 0))) >>> 0 : 0) : (w = 0, y = -2147483648), i = c[o >> 3] * t + (+f[C >> 2] + 4294967296 * +a[C + 4 >> 2]), B(i  +=  i < 0 ? -.5 : .5) < 0x8000000000000000 ? (C = ~~i >>> 0, o = B(i)  >=  1 ? i > 0 ? ~~Q(E(2.3283064365386963e-10 * i), 4294967295) >>> 0 : ~~h(2.3283064365386963e-10 * (i - +(~~i >>> 0 >>> 0))) >>> 0 : 0) : (C = 0, o = -2147483648), a[A + 48 >> 2]  !=  (0 | n)) {

    a[n + 8 >> 2] = w,
    a[n + 12 >> 2] = y,
    a[n >> 2] = C,
    a[n + 4 >> 2] = o,
    a[A + 44 >> 2] = n + 16;
    break I
}
if ((v = (D = (k = n - (M = a[m >> 2]) | 0) >> 4) + 1 | 0) >>> 0  >=  268435456) break g;
if (l = k >> 3, n = 0, b = D >>> 0 < 134217727 ? l >>> 0 < v >>> 0 ? v : l : 268435455) {

    if (b >>> 0  >=  268435456) break t;
    n = Mt(b << 4)
}
if (a[(l = n + (D << 4) | 0) + 8 >> 2] = w, a[l + 12 >> 2] = y, a[l >> 2] = C, a[l + 4 >> 2] = o, (0 | k)  >=  1  &&  SA(n, M, k), a[A + 48 >> 2] = n + (b << 4), a[A + 44 >> 2] = l + 16, a[A + 40 >> 2] = n, !M) break I;
uA(M)
}if ((0 | (C = a[A + 20 >> 2]))  ==  a[A + 24 >> 2]) break i;
if (a[C + 8 >> 2] = 0, a[C >> 2] = 0, a[C + 4 >> 2] = 0, n = a[A + 44 >> 2] - a[m >> 2] | 0) {

    if ((0 | n)  <=  -1) break A;
    o = Mt(n),
    a[C >> 2] = o,
    a[C + 4 >> 2] = o,
    a[C + 8 >> 2] = o + (n >> 4 << 4),
    n = C,
    y = a[m >> 2],
    (0 | (w = a[A + 44 >> 2] - y | 0))  >=  1  &&  (o = SA(o, y, w) + w | 0),
    a[n + 4 >> 2] = o
}
a[A + 20 >> 2] = C + 12;
break n
}
ne(),
d()
}
D = a[A + 52 >> 2]
}
if (c[D + 8 >> 3] = -S, c[D >> 3] = -N, a[e >> 2] = 0, (0 | F) > 0)
for (; rA(A, v, e, a[G + 40 >> 2]), n = (0 | v) > 0, v = v - 1 | 0, n;);
if ((0 | (C = a[A + 20 >> 2]))  !=  a[A + 24 >> 2]) {

    if (a[C + 8 >> 2] = 0, a[C >> 2] = 0, a[C + 4 >> 2] = 0, n = a[A + 44 >> 2] - a[m >> 2] | 0) {

        if ((0 | n)  <=  -1) break A;
        o = Mt(n),
        a[C >> 2] = o,
        a[C + 4 >> 2] = o,
        a[C + 8 >> 2] = o + (n >> 4 << 4),
        n = C,
        y = a[m >> 2],
        (0 | (w = a[A + 44 >> 2] - y | 0))  >=  1  &&  (o = SA(o, y, w) + w | 0),
        a[n + 4 >> 2] = o
    }
a[A + 20 >> 2] = C + 12;
break n
}
}
UA(r, m)
}
if (J = J + 1 | 0, n = a[A + 144 >> 2], !((0 | J) < a[A + 148 >> 2] - n >> 2)

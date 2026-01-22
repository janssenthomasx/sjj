/**
 * Module: module_s7f_
 * Original ID: s7f+
 */

function(A, t, e) {

    "use strict";

    function g(A, t, e) {

        e = e  ||  2;
        var g,
        i,
        r,
        C,
        n,
        s,
        B,
        E = t  &&  t.length,
        Q = E ? t[0] * e : A.length,
        c = I(A, 0, Q, e, !0),
        h = [];
        if (!c  ||  c.next   == =  c.prev) return h;
        if (E  &&  (c = a(A, t, c, e)), A.length > 80 * e) {

            g = r = A[0],
            i = C = A[1];
            for (var l = e; l < Q; l  +=  e)(n = A[l]) < g  &&  (g = n),
            (s = A[l + 1]) < i  &&  (i = s),
            n > r  &&  (r = n),
            s > C  &&  (C = s);
            B = 0  ! ==   (B = Math.max(r - g, C - i)) ? 32767 / B : 0
        }
    return o(c, h, e, g, i, B, 0),
    h
}

function I(A, t, e, g, I) {

    var i,
    o;
    if (I   == =  R(A, t, e, g) > 0)
    for (i = t; i < e; i  +=  g) o = m(i, A[i], A[i + 1], o);
    else
    for (i = e - g; i  >=  t; i  -=  g) o = m(i, A[i], A[i + 1], o);
    return o  &&  d(o, o.next)  &&  (N(o), o = o.next),
    o
}

function i(A, t) {

    if (!A) return A;
    t  ||  (t = A);
    var e,
    g = A;
    do {

        if (e = !1, g.steiner  ||  !d(g, g.next)  &&  0  ! ==   D(g.prev, g, g.next)) g = g.next;
        else {

            if (N(g), (g = t = g.prev)   == =  g.next) break;
            e = !0
        }
} while (e  ||  g  ! ==   t);
return t
}

function o(A, t, e, g, I, a, B) {

    if (A) {

        !B  &&  a  &&  function(A, t, e, g) {

            var I = A;
            do {

                0   == =  I.z  &&  (I.z = c(I.x, I.y, t, e, g)),
                I.prevZ = I.prev,
                I.nextZ = I.next,
                I = I.next
            } while (I  ! ==   A);
        I.prevZ.nextZ = null,
        I.prevZ = null,
        function(A) {

            var t,
            e,
            g,
            I,
            i,
            o,
            r,
            C,
            n = 1;
            do {

                for (e = A, A = null, i = null, o = 0; e;) {

                    for (o++, g = e, r = 0, t = 0; t < n  &&  (r++, g = g.nextZ); t++);
                    for (C = n; r > 0  ||  C > 0  &&  g;) 0  ! ==   r  &&  (0   == =  C  ||  !g  ||  e.z  <=  g.z) ? (I = e, e = e.nextZ, r--) : (I = g, g = g.nextZ, C--),
                    i ? i.nextZ = I : A = I,
                    I.prevZ = i,
                    i = I;
                    e = g
                }
            i.nextZ = null,
            n  *=  2
        } while (o > 1)
}(I)
}(A, g, I, a);
for (var E, Q, h = A; A.prev  ! ==   A.next;)
if (E = A.prev, Q = A.next, a ? C(A, g, I, a) : r(A)) t.push(E.i / e | 0),
t.push(A.i / e | 0),
t.push(Q.i / e | 0),
N(A),
A = Q.next,
h = Q.next;
else if ((A = Q)   == =  h) {

    B ? 1   == =  B ? o(A = n(i(A), t, e), t, e, g, I, a, 2) : 2   == =  B  &&  s(A, t, e, g, I, a) : o(i(A), t, e, g, I, a, 1);
    break
}
}
}

function r(A) {

    var t = A.prev,
    e = A,
    g = A.next;
    if (D(t, e, g)  >=  0) return !1;
    for (var I = t.x, i = e.x, o = g.x, r = t.y, C = e.y, n = g.y, s = I < i ? I < o ? I : o : i < o ? i : o, a = r < C ? r < n ? r : n : C < n ? C : n, B = I > i ? I > o ? I : o : i > o ? i : o, E = r > C ? r > n ? r : n : C > n ? C : n, Q = g.next; Q  ! ==   t;) {

        if (Q.x  >=  s  &&  Q.x  <=  B  &&  Q.y  >=  a  &&  Q.y  <=  E  &&  l(I, r, i, C, o, n, Q.x, Q.y)  &&  D(Q.prev, Q, Q.next)  >=  0) return !1;
        Q = Q.next
    }
return !0
}

function C(A, t, e, g) {

    var I = A.prev,
    i = A,
    o = A.next;
    if (D(I, i, o)  >=  0) return !1;
    for (var r = I.x, C = i.x, n = o.x, s = I.y, a = i.y, B = o.y, E = r < C ? r < n ? r : n : C < n ? C : n, Q = s < a ? s < B ? s : B : a < B ? a : B, h = r > C ? r > n ? r : n : C > n ? C : n, u = s > a ? s > B ? s : B : a > B ? a : B, d = c(E, Q, t, e, g), f = c(h, u, t, e, g), p = A.prevZ, w = A.nextZ; p  &&  p.z  >=  d  &&  w  &&  w.z  <=  f;) {

        if (p.x  >=  E  &&  p.x  <=  h  &&  p.y  >=  Q  &&  p.y  <=  u  &&  p  ! ==   I  &&  p  ! ==   o  &&  l(r, s, C, a, n, B, p.x, p.y)  &&  D(p.prev, p, p.next)  >=  0) return !1;
        if (p = p.prevZ, w.x  >=  E  &&  w.x  <=  h  &&  w.y  >=  Q  &&  w.y  <=  u  &&  w  ! ==   I  &&  w  ! ==   o  &&  l(r, s, C, a, n, B, w.x, w.y)  &&  D(w.prev, w, w.next)  >=  0) return !1;
        w = w.nextZ
    }
for (; p  &&  p.z  >=  d;) {

    if (p.x  >=  E  &&  p.x  <=  h  &&  p.y  >=  Q  &&  p.y  <=  u  &&  p  ! ==   I  &&  p  ! ==   o  &&  l(r, s, C, a, n, B, p.x, p.y)  &&  D(p.prev, p, p.next)  >=  0) return !1;
    p = p.prevZ
}
for (; w  &&  w.z  <=  f;) {

    if (w.x  >=  E  &&  w.x  <=  h  &&  w.y  >=  Q  &&  w.y  <=  u  &&  w  ! ==   I  &&  w  ! ==   o  &&  l(r, s, C, a, n, B, w.x, w.y)  &&  D(w.prev, w, w.next)  >=  0) return !1;
    w = w.nextZ
}
return !0
}

function n(A, t, e) {

    var g = A;
    do {

        var I = g.prev,
        o = g.next.next;
        !d(I, o)  &&  f(I, g, g.next, o)  &&  M(I, o)  &&  M(o, I)  &&  (t.push(I.i / e | 0), t.push(g.i / e | 0), t.push(o.i / e | 0), N(g), N(g.next), g = A = o),
        g = g.next
    } while (g  ! ==   A);
return i(g)
}

function s(A, t, e, g, I, r) {

    var C = A;
    do {

        for (var n = C.next.next; n  ! ==   C.prev;) {

            if (C.i  ! ==   n.i  &&  u(C, n)) {

                var s = y(C, n);
                return C = i(C, C.next),
                s = i(s, s.next),
                o(C, t, e, g, I, r, 0),
                void o(s, t, e, g, I, r, 0)
            }
        n = n.next
    }
C = C.next
} while (C  ! ==   A)
}

function a(A, t, e, g) {

    var i,
    o,
    r,
    C = [];
    for (i = 0, o = t.length; i < o; i++)(r = I(A, t[i] * g, i < o - 1 ? t[i + 1] * g : A.length, g, !1))   == =  r.next  &&  (r.steiner = !0),
    C.push(h(r));
    for (C.sort(B), i = 0; i < C.length; i++) e = E(C[i], e);
    return e
}

function B(A, t) {

    return A.x - t.x
}

function E(A, t) {

    var e = function(A, t) {

        var e,
        g = t,
        I = A.x,
        i = A.y,
        o = -1 / 0;
        do {

            if (i  <=  g.y  &&  i  >=  g.next.y  &&  g.next.y  ! ==   g.y) {

                var r = g.x + (i - g.y) * (g.next.x - g.x) / (g.next.y - g.y);
                if (r  <=  I  &&  r > o  &&  (o = r, e = g.x < g.next.x ? g : g.next, r   == =  I)) return e
            }
        g = g.next
    } while (g  ! ==   t);
if (!e) return null;
var C,
n = e,
s = e.x,
a = e.y,
B = 1 / 0;
g = e;
do {

    I  >=  g.x  &&  g.x  >=  s  &&  I  ! ==   g.x  &&  l(i < a ? I : o, i, s, a, i < a ? o : I, i, g.x, g.y)  &&  (C = Math.abs(i - g.y) / (I - g.x), M(g, A)  &&  (C < B  ||  C   == =  B  &&  (g.x > e.x  ||  g.x   == =  e.x  &&  Q(e, g)))  &&  (e = g, B = C)),
    g = g.next
} while (g  ! ==   n);
return e
}(A, t);
if (!e) return t;
var g = y(e, A);
return i(g, g.next),
i(e, e.next)
}

function Q(A, t) {

    return D(A.prev, A, t.prev) < 0  &&  D(t.next, A, A.next) < 0
}

function c(A, t, e, g, I) {

    return (A = 1431655765 & ((A = 858993459 & ((A = 252645135 & ((A = 16711935 & ((A = (A - e) * I | 0) | A << 8)) | A << 4)) | A << 2)) | A << 1)) | (t = 1431655765 & ((t = 858993459 & ((t = 252645135 & ((t = 16711935 & ((t = (t - g) * I | 0) | t << 8)) | t << 4)) | t << 2)) | t << 1)) << 1
}

function h(A) {

    var t = A,
    e = A;
    do {

        (t.x < e.x  ||  t.x   == =  e.x  &&  t.y < e.y)  &&  (e = t),
        t = t.next
    } while (t  ! ==   A);
return e
}

function l(A, t, e, g, I, i, o, r) {

    return (I - o) * (t - r)  >=  (A - o) * (i - r)  &&  (A - o) * (g - r)  >=  (e - o) * (t - r)  &&  (e - o) * (i - r)  >=  (I - o) * (g - r)
}

function u(A, t) {

    return A.next.i  ! ==   t.i  &&  A.prev.i  ! ==   t.i  &&  ! function(A, t) {

        var e = A;
        do {

            if (e.i  ! ==   A.i  &&  e.next.i  ! ==   A.i  &&  e.i  ! ==   t.i  &&  e.next.i  ! ==   t.i  &&  f(e, e.next, A, t)) return !0;
            e = e.next
        } while (e  ! ==   A);
    return !1
}(A, t)  &&  (M(A, t)  &&  M(t, A)  &&  function(A, t) {

var e = A,
g = !1,
I = (A.x + t.x) / 2,
i = (A.y + t.y) / 2;
do {

    e.y > i  !=  e.next.y > i  &&  e.next.y  ! ==   e.y  &&  I < (e.next.x - e.x) * (i - e.y) / (e.next.y - e.y) + e.x  &&  (g = !g), e = e.next
} while (e  ! ==   A);
return g
}(A, t)  &&  (D(A.prev, A, t.prev)  ||  D(A, t.prev, t))  ||  d(A, t)  &&  D(A.prev, A, A.next) > 0  &&  D(t.prev, t, t.next) > 0)
}

function D(A, t, e) {

    return (t.y - A.y) * (e.x - t.x) - (t.x - A.x) * (e.y - t.y)
}

function d(A, t) {

    return A.x   == =  t.x  &&  A.y   == =  t.y
}

function f(A, t, e, g) {

    var I = w(D(A, t, e)),
    i = w(D(A, t, g)),
    o = w(D(e, g, A)),
    r = w(D(e, g, t));
    return I  ! ==   i  &&  o  ! ==   r  ||  !(0  ! ==   I  ||  !p(A, e, t))  ||  !(0  ! ==   i  ||  !p(A, g, t))  ||  !(0  ! ==   o  ||  !p(e, A, g))  ||  !(0  ! ==   r  ||  !p(e, t, g))
}

function p(A, t, e) {

    return t.x  <=  Math.max(A.x, e.x)  &&  t.x  >=  Math.min(A.x, e.x)  &&  t.y  <=  Math.max(A.y, e.y)  &&  t.y  >=  Math.min(A.y, e.y)
}

function w(A) {

    return A > 0 ? 1 : A < 0 ? -1 : 0
}

function M(A, t) {

    return D(A.prev, A, A.next) < 0 ? D(A, t, A.next)  >=  0  &&  D(A, A.prev, t)  >=  0 : D(A, t, A.prev) < 0  ||  D(A, A.next, t) < 0
}

function y(A, t) {

    var e = new S(A.i, A.x, A.y),
    g = new S(t.i, t.x, t.y),
    I = A.next,
    i = t.prev;
    return A.next = t,
    t.prev = A,
    e.next = I,
    I.prev = e,
    g.next = e,
    e.prev = g,
    i.next = g,
    g.prev = i,
    g
}

function m(A, t, e, g) {

    var I = new S(A, t, e);
    return g ? (I.next = g.next, I.prev = g, g.next.prev = I, g.next = I) : (I.prev = I, I.next = I),
    I
}

function N(A) {

    A.next.prev = A.prev,
    A.prev.next = A.next,
    A.prevZ  &&  (A.prevZ.nextZ = A.nextZ),
    A.nextZ  &&  (A.nextZ.prevZ = A.prevZ)
}

function S(A, t, e) {

    this.i = A,
    this.x = t,
    this.y = e,
    this.prev = null,
    this.next = null,
    this.z = 0,
    this.prevZ = null,
    this.nextZ = null,
    this.steiner = !1
}

function R(A, t, e, g) {

    for (var I = 0, i = t, o = e - g; i < e; i  +=  g) I  +=  (A[o] - A[i]) * (A[i + 1] + A[o + 1]),
    o = i;
    return I
}
A.exports = g,
A.exports.default = g,
g.deviation = function(A, t, e, g) {

    var I = t  &&  t.length,
    i = I ? t[0] * e : A.length,
    o = Math.abs(R(A, 0, i, e));
    if (I)
    for (var r = 0, C = t.length; r < C; r++) {

        var n = t[r] * e,
        s = r < C - 1 ? t[r + 1] * e : A.length;
        o  -=  Math.abs(R(A, n, s, e))
    }
var a = 0;
for (r = 0; r < g.length; r  +=  3) {

    var B = g[r] * e,
    E = g[r + 1] * e,
    Q = g[r + 2] * e;
    a  +=  Math.abs((A[B] - A[Q]) * (A[E + 1] - A[B + 1]) - (A[B] - A[E]) * (A[Q + 1] - A[B + 1]))
}
return 0   == =  o  &&  0   == =  a ? 0 : Math.abs((a - o) / o)
},
g.flatten = function(A) {

    for (var t = A[0][0].length, e = {

        vertices: [],
        holes: [],
        dimensions: t
    }, g = 0, I = 0; I < A.length; I++) {

    for (var i = 0; i < A[I].length; i++)
    for (var o = 0; o < t; o++) e.vertices.push(A[I][i][o]);
    I > 0  &&  (g  +=  A[I - 1].length, e.holes.push(g))
}
return e
}
}

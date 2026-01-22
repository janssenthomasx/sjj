/**
 * Module: module_cydq
 * Original ID: cydq
 */

function(A, t, e) {

    "use strict";
    var g;

    function I(A, t) {

        return A.b   == =  t.b  &&  A.a   == =  t.a
    }

function i(A, t) {

    return A.b < t.b  ||  A.b   == =  t.b  &&  A.a  <=  t.a
}

function o(A, t, e) {

    var g = t.b - A.b,
    I = e.b - t.b;
    return 0 < g + I ? g < I ? t.a - A.a + g / (g + I) * (A.a - e.a) : t.a - e.a + I / (g + I) * (e.a - A.a) : 0
}

function r(A, t, e) {

    var g = t.b - A.b,
    I = e.b - t.b;
    return 0 < g + I ? (t.a - e.a) * g + (t.a - A.a) * I : 0
}

function C(A, t) {

    return A.a < t.a  ||  A.a   == =  t.a  &&  A.b  <=  t.b
}

function n(A, t, e) {

    var g = t.a - A.a,
    I = e.a - t.a;
    return 0 < g + I ? g < I ? t.b - A.b + g / (g + I) * (A.b - e.b) : t.b - e.b + I / (g + I) * (e.b - A.b) : 0
}

function s(A, t, e) {

    var g = t.a - A.a,
    I = e.a - t.a;
    return 0 < g + I ? (t.b - e.b) * g + (t.b - A.b) * I : 0
}

function a(A) {

    return i(A.b.a, A.a)
}

function B(A) {

    return i(A.a, A.b.a)
}

function E(A, t, e, g) {

    return (A = 0 > A ? 0 : A)  <=  (e = 0 > e ? 0 : e) ? 0   == =  e ? (t + g) / 2 : t + A / (A + e) * (g - t) : g + e / (A + e) * (t - g)
}

function Q(A) {

    var t = D(A.b);
    return f(t, A.c),
    f(t.b, A.c),
    p(t, A.a),
    t
}

function c(A, t) {

    var e = !1,
    g = !1;
    A  ! ==   t  &&  (t.a  ! ==   A.a  &&  (g = !0, M(t.a, A.a)), t.d  ! ==   A.d  &&  (e = !0, y(t.d, A.d)), d(t, A), g  ||  (f(t, A.a), A.a.c = A), e  ||  (p(t, A.d), A.d.a = A))
}

function h(A) {

    var t = A.b,
    e = !1;
    A.d  ! ==   A.b.d  &&  (e = !0, y(A.d, A.b.d)),
    A.c   == =  A ? M(A.a, null) : (A.b.d.a = tA(A), A.a.c = A.c, d(A, tA(A)), e  ||  p(A, A.d)),
    t.c   == =  t ? (M(t.a, null), y(t.d, null)) : (A.d.a = tA(t), t.a.c = t.c, d(t, tA(t))),
    w(A)
}

function l(A) {

    var t = D(A),
    e = t.b;
    return d(t, A.e),
    t.a = A.b.a,
    f(e, t.a),
    t.d = e.d = A.d,
    t = t.b,
    d(A.b, tA(A.b)),
    d(A.b, t),
    A.b.a = t.a,
    t.b.a.c = t.b,
    t.b.d = A.b.d,
    t.f = A.f,
    t.b.f = A.b.f,
    t
}

function u(A, t) {

    var e = !1,
    g = D(A),
    I = g.b;
    return t.d  ! ==   A.d  &&  (e = !0, y(t.d, A.d)),
    d(g, A.e),
    d(I, t),
    g.a = A.b.a,
    I.a = t.a,
    g.d = I.d = A.d,
    A.d.a = I,
    e  ||  p(g, A.d),
    g
}

function D(A) {

    var t = new AA,
    e = new AA,
    g = A.b.h;
    return e.h = g,
    g.b.h = t,
    t.h = A,
    A.b.h = e,
    t.b = e,
    t.c = t,
    t.e = e,
    e.b = t,
    e.c = e,
    e.e = t
}

function d(A, t) {

    var e = A.c,
    g = t.c;
    e.b.e = t,
    g.b.e = A,
    A.c = g,
    t.c = e
}

function f(A, t) {

    var e = t.f,
    g = new gA(t, e);
    e.e = g,
    t.f = g,
    e = g.c = A;
    do {

        e.a = g,
        e = e.c
    } while (e  ! ==   A)
}

function p(A, t) {

    var e = t.d,
    g = new $(t, e);
    e.b = g,
    t.d = g,
    g.a = A,
    g.c = t.c,
    e = A;
    do {

        e.d = g,
        e = e.e
    } while (e  ! ==   A)
}

function w(A) {

    var t = A.h;
    A = A.b.h,
    t.b.h = A,
    A.b.h = t
}

function M(A, t) {

    var e = A.c,
    g = e;
    do {

        g.a = t,
        g = g.c
    } while (g  ! ==   e);
e = A.f,
(g = A.e).f = e,
e.e = g
}

function y(A, t) {

    var e = A.a,
    g = e;
    do {

        g.d = t,
        g = g.e
    } while (g  ! ==   e);
e = A.d,
(g = A.b).d = e,
e.b = g
}

function m(A) {

    var t = 0;
    return Math.abs(A[1]) > Math.abs(A[0])  &&  (t = 1),
    Math.abs(A[2]) > Math.abs(A[t])  &&  (t = 2),
    t
}
var N = 4e150;

function S(A, t) {

    A.f  +=  t.f,
    A.b.f  +=  t.b.f
}

function R(A, t, e) {

    return A = A.a,
    t = t.a,
    e = e.a,
    t.b.a   == =  A ? e.b.a   == =  A ? i(t.a, e.a) ? 0  >=  r(e.b.a, t.a, e.a) : 0  <=  r(t.b.a, e.a, t.a) : 0  >=  r(e.b.a, A, e.a) : e.b.a   == =  A ? 0  <=  r(t.b.a, A, t.a) : (t = o(t.b.a, A, t.a))  >=  (A = o(e.b.a, A, e.a))
}

function G(A) {

    A.a.i = null;
    var t = A.e;
    t.a.c = t.c,
    t.c.a = t.a,
    A.e = null
}

function _(A, t) {

    h(A.a),
    A.c = !1,
    A.a = t,
    t.i = A
}

function Y(A) {

    var t = A.a.a;
    do {

        A = hA(A)
    } while (A.a.a   == =  t);
return A.c  &&  (_(A, t = u(cA(A).a.b, A.a.e)), A = hA(A)),
A
}

function K(A, t, e) {

    var g = new QA;
    return g.a = e,
    g.e = O(A.f, t.e, g),
    e.i = g
}

function F(A, t) {

    switch (A.s) {

        case 100130:
        return 0  !=  (1 & t);
        case 100131:
        return 0  ! ==   t;
        case 100132:
        return 0 < t;
        case 100133:
        return 0 > t;
        case 100134:
        return 2  <=  t  ||  -2  >=  t
    }
return !1
}

function k(A) {

    var t = A.a,
    e = t.d;
    e.c = A.d,
    e.a = t,
    G(A)
}

function v(A, t, e) {

    for (A = t, t = t.a; A  ! ==   e;) {

        A.c = !1;
        var g = cA(A),
        I = g.a;
        if (I.a  ! ==   t.a) {

            if (!g.c) {

                k(A);
                break
            }
        _(g, I = u(t.c.b, I.b))
    }
t.c  ! ==   I  &&  (c(tA(I), I), c(t, I)),
k(A),
t = g.a,
A = g
}
return t
}

function x(A, t, e, g, I, i) {

    var o = !0;
    do {

        K(A, t, e.b),
        e = e.c
    } while (e  ! ==   g);
for (null   == =  I  &&  (I = cA(t).a.b.c);
(e = (g = cA(t)).a.b).a   == =  I.a;) e.c  ! ==   I  &&  (c(tA(e), e), c(tA(I), e)),
g.f = t.f - e.f,
g.d = F(A, g.f),
t.b = !0,
!o  &&  b(A, t)  &&  (S(e, I), G(t), h(I)),
o = !1,
t = g,
I = e;
t.b = !0,
i  &&  T(A, t)
}

function P(A, t, e, g, I) {

    var i = [t.g[0],
        t.g[1],
        t.g[2]];
    t.d = null,
    t.d = A.o  &&  A.o(i, e, g, A.c)  ||  null,
    null   == =  t.d  &&  (I ? A.n  ||  (Z(A, 100156), A.n = !0) : t.d = e[0])
}

function L(A, t, e) {

    var g = [null,
        null,
        null,
        null];
    g[0] = t.a.d,
    g[1] = e.a.d,
    P(A, t.a, g, [.5, .5, 0, 0], !1),
    c(t, e)
}

function U(A, t, e, g, I) {

    var i = Math.abs(t.b - A.b) + Math.abs(t.a - A.a),
    o = Math.abs(e.b - A.b) + Math.abs(e.a - A.a),
    r = I + 1;
    g[I] = .5 * o / (i + o),
    g[r] = .5 * i / (i + o),
    A.g[0]  +=  g[I] * t.g[0] + g[r] * e.g[0],
    A.g[1]  +=  g[I] * t.g[1] + g[r] * e.g[1],
    A.g[2]  +=  g[I] * t.g[2] + g[r] * e.g[2]
}

function b(A, t) {

    var e = cA(t),
    g = t.a,
    o = e.a;
    if (i(g.a, o.a)) {

        if (0 < r(o.b.a, g.a, o.a)) return !1;
        if (I(g.a, o.a)) {

            if (g.a  ! ==   o.a) {

                e = A.e;
                var C = g.a.h;
                if (0  <=  C) {

                    var n = (e = e.b).d,
                    s = e.e,
                    a = e.c,
                    B = a[C];
                    n[B] = n[e.a],
                    a[n[B]] = B,
                    B  <=  --e.a  &&  (1  >=  B  ||  i(s[n[B >> 1]], s[n[B]]) ? BA(e, B) : EA(e, B)),
                    s[C] = null,
                    a[C] = e.b,
                    e.b = C
                } else
            for (e.c[-(C + 1)] = null; 0 < e.a  &&  null   == =  e.c[e.d[e.a - 1]];) --e.a;
            L(A, tA(o), g)
        }
} else l(o.b),
c(g, tA(o)),
t.b = e.b = !0
} else {

if (0 > r(g.b.a, o.a, g.a)) return !1;
hA(t).b = t.b = !0,
l(g.b),
c(tA(o), g)
}
return !0
}

function J(A, t) {

    var e = cA(t),
    g = t.a,
    a = e.a,
    B = g.a,
    Q = a.a,
    h = g.b.a,
    u = a.b.a,
    D = new gA;
    if (r(h, A.a, B), r(u, A.a, Q), B   == =  Q  ||  Math.min(B.a, h.a) > Math.max(Q.a, u.a)) return !1;
    if (i(B, Q)) {

        if (0 < r(u, B, Q)) return !1
    } else if (0 > r(h, Q, B)) return !1;
var d,
f,
p = h,
w = B,
M = u,
y = Q;
if (i(p, w)  ||  (d = p, p = w, w = d), i(M, y)  ||  (d = M, M = y, y = d), i(p, M)  ||  (d = p, p = M, M = d, d = w, w = y, y = d), i(M, w) ? i(w, y) ? (0 > (d = o(p, M, w)) + (f = o(M, w, y))  &&  (d = -d, f = -f), D.b = E(d, M.b, f, w.b)) : (0 > (d = r(p, M, w)) + (f = -r(p, y, w))  &&  (d = -d, f = -f), D.b = E(d, M.b, f, y.b)) : D.b = (M.b + w.b) / 2, C(p, w)  ||  (d = p, p = w, w = d), C(M, y)  ||  (d = M, M = y, y = d), C(p, M)  ||  (d = p, p = M, M = d, d = w, w = y, y = d), C(M, w) ? C(w, y) ? (0 > (d = n(p, M, w)) + (f = n(M, w, y))  &&  (d = -d, f = -f), D.a = E(d, M.a, f, w.a)) : (0 > (d = s(p, M, w)) + (f = -s(p, y, w))  &&  (d = -d, f = -f), D.a = E(d, M.a, f, y.a)) : D.a = (M.a + w.a) / 2, i(D, A.a)  &&  (D.b = A.a.b, D.a = A.a.a), p = i(B, Q) ? B : Q, i(p, D)  &&  (D.b = p.b, D.a = p.a), I(D, B)  ||  I(D, Q)) return b(A, t),
!1;
if (!I(h, A.a)  &&  0  <=  r(h, A.a, D)  ||  !I(u, A.a)  &&  0  >=  r(u, A.a, D)) {

    if (u   == =  A.a) return l(g.b),
    c(a.b, g),
    g = cA(t = Y(t)).a,
    v(A, cA(t), e),
    x(A, t, tA(g), g, g, !0),
    !0;
    if (h   == =  A.a) {

        l(a.b),
        c(g.e, tA(a)),
        Q = (B = e = t).a.b.a;
        do {

            B = hA(B)
        } while (B.a.b.a   == =  Q);
    return B = cA(t = B).a.b.c,
    e.a = tA(a),
    x(A, t, (a = v(A, e, null)).c, g.b.c, B, !0),
    !0
}
return 0  <=  r(h, A.a, D)  &&  (hA(t).b = t.b = !0, l(g.b), g.a.b = A.a.b, g.a.a = A.a.a),
0  >=  r(u, A.a, D)  &&  (t.b = e.b = !0, l(a.b), a.a.b = A.a.b, a.a.a = A.a.a),
!1
}
return l(g.b),
l(a.b),
c(tA(a), g),
g.a.b = D.b,
g.a.a = D.a,
g.a.h = oA(A.e, g.a),
g = g.a,
a = [0,
    0,
    0,
    0],
D = [B.d,
    h.d,
    Q.d,
    u.d],
g.g[0] = g.g[1] = g.g[2] = 0,
U(g, B, h, a, 0),
U(g, Q, u, a, 2),
P(A, g, D, a, !0),
hA(t).b = t.b = e.b = !0,
!1
}

function T(A, t) {

    for (var e = cA(t);;) {

        for (; e.b;) t = e,
        e = cA(e);
        if (!t.b  &&  (e = t, null   == =  (t = hA(t))  ||  !t.b)) break;
        t.b = !1;
        var g,
        I = t.a,
        o = e.a;
        if (g = I.b.a  ! ==   o.b.a) A: {

            var C = cA(g = t),
            n = g.a,
            s = C.a,
            a = void 0;
            if (i(n.b.a, s.b.a)) {

                if (0 > r(n.b.a, s.b.a, n.a)) {

                    g = !1;
                    break A
                }
            hA(g).b = g.b = !0,
            a = l(n),
            c(s.b, a),
            a.d.c = g.d
        } else {

        if (0 < r(s.b.a, n.b.a, s.a)) {

            g = !1;
            break A
        }
    g.b = C.b = !0,
    a = l(s),
    c(n.e, s.b),
    a.b.d.c = g.d
}
g = !0
}
if (g  &&  (e.c ? (G(e), h(o), o = (e = cA(t)).a) : t.c  &&  (G(t), h(I), I = (t = hA(e)).a)), I.a  ! ==   o.a)
if (I.b.a   == =  o.b.a  ||  t.c  ||  e.c  ||  I.b.a  ! ==   A.a  &&  o.b.a  ! ==   A.a) b(A, t);
else if (J(A, t)) break;
I.a   == =  o.a  &&  I.b.a   == =  o.b.a  &&  (S(o, I), G(t), h(I), t = hA(e))
}
}

function j(A, t) {

    A.a = t;
    for (var e = t.c; null   == =  e.i;)
    if ((e = e.c)   == =  t.c) {

        e = A;
        var g = t,
        o = new QA;
        o.a = g.c.b;
        var C = e.f,
        n = C.a;
        do {

            n = n.a
        } while (null  ! ==   n.b  &&  !C.c(C.b, o, n.b));
    var s = cA(C = n.b);
    if (o = C.a, n = s.a, 0   == =  r(o.b.a, g, o.a)) I((o = C.a).a, g)  ||  I(o.b.a, g)  ||  (l(o.b), C.c  &&  (h(o.c), C.c = !1), c(g.c, o), j(e, g));
    else {

        var a = i(n.b.a, o.b.a) ? C : s;
        s = void 0,
        C.d  ||  a.c ? (s = a   == =  C ? u(g.c.b, o.e) : u(n.b.c.b, g.c).b, a.c ? _(a, s) : (o = e, (C = K(e, C, s)).f = hA(C).f + C.a.f, C.d = F(o, C.f)), j(e, g)) : x(e, C, g.c, g.c, null, !0)
    }
return
}
if (C = (o = cA(e = Y(e.i))).a, (o = v(A, o, null)).c   == =  C) {

    o = (C = o).c,
    n = cA(e),
    s = e.a,
    a = n.a;
    var B = !1;
    s.b.a  ! ==   a.b.a  &&  J(A, e),
    I(s.a, A.a)  &&  (c(tA(o), s), o = cA(e = Y(e)).a, v(A, cA(e), n), B = !0),
    I(a.a, A.a)  &&  (c(C, tA(a)), C = v(A, n, null), B = !0),
    B ? x(A, e, C.c, o, o, !0) : (g = i(a.a, s.a) ? tA(a) : s, x(A, e, g = u(C.c.b, g), g.c, g.c, !1), g.b.i.c = !0, T(A, e))
} else x(A, e, o.c, C, C, !0)
}

function q(A, t) {

    var e = new QA,
    g = Q(A.b);
    g.a.b = N,
    g.a.a = t,
    g.b.a.b = -N,
    g.b.a.a = t,
    A.a = g.b.a,
    e.a = g,
    e.f = 0,
    e.d = !1,
    e.c = !1,
    e.h = !0,
    e.b = !1,
    g = O(g = A.f, g.a, e),
    e.e = g
}

function H(A) {

    this.a = new V,
    this.b = A,
    this.c = R
}

function O(A, t, e) {

    do {

        t = t.c
    } while (null  ! ==   t.b  &&  !A.c(A.b, t.b, e));
return A = new V(e, t.a, t),
t.a.c = A,
t.a = A
}

function V(A, t, e) {

    this.b = A  ||  null,
    this.a = t  ||  this,
    this.c = e  ||  this
}

function z() {

    this.d = X,
    this.p = this.b = this.q = null,
    this.j = [0,
        0,
        0],
    this.s = 100130,
    this.n = !1,
    this.o = this.a = this.e = this.f = null,
    this.m = !1,
    this.c = this.r = this.i = this.k = this.l = this.h = null
}
var X = 0;

function W(A, t) {

    if (A.d  ! ==   t)
    for (; A.d  ! ==   t;)
    if (A.d < t) switch (A.d) {

        case X:
        Z(A, 100151),
        A.u(null);
        break;
        case 1:
        Z(A, 100152),
        A.t()
    } else switch (A.d) {

    case 2:
    Z(A, 100154),
    A.v();
    break;
    case 1:
    Z(A, 100153),
    A.w()
}
}

function Z(A, t) {

    A.p  &&  A.p(t, A.c)
}

function $(A, t) {

    this.b = A  ||  this,
    this.d = t  ||  this,
    this.a = null,
    this.c = !1
}

function AA() {

    this.h = this,
    this.i = this.d = this.a = this.e = this.c = this.b = null,
    this.f = 0
}

function tA(A) {

    return A.b.e
}

function eA() {

    this.c = new gA,
    this.a = new $,
    this.b = new AA,
    this.d = new AA,
    this.b.b = this.d,
    this.d.b = this.b
}

function gA(A, t) {

    this.e = A  ||  this,
    this.f = t  ||  this,
    this.d = this.c = null,
    this.g = [0,
        0,
        0],
    this.h = this.a = this.b = 0
}

function IA() {

    this.c = [],
    this.d = null,
    this.a = 0,
    this.e = !1,
    this.b = new CA
}

function iA(A) {

    A.d = [];
    for (var t = 0; t < A.a; t++) A.d[t] = t;
    A.d.sort(function(A) {

        return function(t, e) {

            return i(A[t], A[e]) ? 1 : -1
        }
}(A.c)),
A.e = !0,
function(A) {

    for (var t = A.a; 1  <=  t; --t) BA(A, t);
    A.h = !0
}(A.b)
}

function oA(A, t) {

    if (A.e) {

        var e,
        g = A.b,
        I = ++g.a;
        return 2 * I > g.f  &&  (g.f  *=  2, g.c = nA(g.c, g.f + 1)),
        0   == =  g.b ? e = I : (e = g.b, g.b = g.c[g.b]),
        g.e[e] = t,
        g.c[e] = I,
        g.d[I] = e,
        g.h  &&  EA(g, I),
        e
    }
return g = A.a++,
A.c[g] = t,
-(g + 1)
}

function rA(A) {

    if (0   == =  A.a) return aA(A.b);
    var t = A.c[A.d[A.a - 1]];
    if (0  ! ==   A.b.a  &&  i(sA(A.b), t)) return aA(A.b);
    do {

        --A.a
    } while (0 < A.a  &&  null   == =  A.c[A.d[A.a - 1]]);
return t
}

function CA() {

    this.d = nA([0], 33),
    this.e = [null,
        null],
    this.c = [0,
        0],
    this.a = 0,
    this.f = 32,
    this.b = 0,
    this.h = !1,
    this.d[1] = 1
}

function nA(A, t) {

    for (var e = Array(t), g = 0; g < A.length; g++) e[g] = A[g];
    for (; g < t; g++) e[g] = 0;
    return e
}

function sA(A) {

    return A.e[A.d[1]]
}

function aA(A) {

    var t = A.d,
    e = A.e,
    g = A.c,
    I = t[1],
    i = e[I];
    return 0 < A.a  &&  (t[1] = t[A.a], g[t[1]] = 1, e[I] = null, g[I] = A.b, A.b = I, 0 < --A.a  &&  BA(A, 1)),
    i
}

function BA(A, t) {

    for (var e = A.d, g = A.e, I = A.c, o = t, r = e[o];;) {

        var C = o << 1;
        C < A.a  &&  i(g[e[C + 1]], g[e[C]])  &&  (C  +=  1);
        var n = e[C];
        if (C > A.a  ||  i(g[r], g[n])) {

            e[o] = r,
            I[r] = o;
            break
        }
    e[o] = n,
    I[n] = o,
    o = C
}
}

function EA(A, t) {

    for (var e = A.d, g = A.e, I = A.c, o = t, r = e[o];;) {

        var C = o >> 1,
        n = e[C];
        if (0   == =  C  ||  i(g[n], g[r])) {

            e[o] = r,
            I[r] = o;
            break
        }
    e[o] = n,
    I[n] = o,
    o = C
}
}

function QA() {

    this.e = this.a = null,
    this.f = 0,
    this.c = this.b = this.h = this.d = !1
}

function cA(A) {

    return A.e.c.b
}

function hA(A) {

    return A.e.a.b
}(g = z.prototype).x = function() {

W(this, X)
},
g.B = function(A, t) {

    switch (A) {

        case 100142:
        return;
        case 100140:
        switch (t) {

            case 100130:
            case 100131:
            case 100132:
            case 100133:
            case 100134:
            return void(this.s = t)
        }
    break;
    case 100141:
    return void(this.m = !!t);
    default:
    return void Z(this, 100900)
}
Z(this, 100901)
},
g.y = function(A) {

    switch (A) {

        case 100142:
        return 0;
        case 100140:
        return this.s;
        case 100141:
        return this.m;
        default:
        Z(this, 100900)
    }
return !1
},
g.A = function(A, t, e) {

    this.j[0] = A,
    this.j[1] = t,
    this.j[2] = e
},
g.z = function(A, t) {

    var e = t  ||  null;
    switch (A) {

        case 100100:
        case 100106:
        this.h = e;
        break;
        case 100104:
        case 100110:
        this.l = e;
        break;
        case 100101:
        case 100107:
        this.k = e;
        break;
        case 100102:
        case 100108:
        this.i = e;
        break;
        case 100103:
        case 100109:
        this.p = e;
        break;
        case 100105:
        case 100111:
        this.o = e;
        break;
        case 100112:
        this.r = e;
        break;
        default:
        Z(this, 100900)
    }
},
g.C = function(A, t) {

    var e = !1,
    g = [0,
        0,
        0];
    W(this, 2);
    for (var I = 0; 3 > I; ++I) {

        var i = A[I];
        - 1e150 > i  &&  (i = -1e150, e = !0),
        1e150 < i  &&  (i = 1e150, e = !0),
        g[I] = i
    }
e  &&  Z(this, 100155),
null   == =  (e = this.q) ? c(e = Q(this.b), e.b) : (l(e), e = e.e),
e.a.d = t,
e.a.g[0] = g[0],
e.a.g[1] = g[1],
e.a.g[2] = g[2],
e.f = 1,
e.b.f = -1,
this.q = e
},
g.u = function(A) {

    W(this, X),
    this.d = 1,
    this.b = new eA,
    this.c = A
},
g.t = function() {

    W(this, 1),
    this.d = 2,
    this.q = null
},
g.v = function() {

    W(this, 2),
    this.d = 1
},
g.w = function() {

    W(this, 1),
    this.d = X;
    var A = this.j[0],
    t = this.j[1],
    e = this.j[2],
    g = !1,
    o = [A,
        t,
        e];
    if (0   == =  A  &&  0   == =  t  &&  0   == =  e) {

        t = [-2e150,
            -2e150,
            -2e150];
        var C = [2e150,
            2e150,
            2e150],
        n = (e = [], []);
        for (A = (g = this.b.c).e; A  ! ==   g; A = A.e)
        for (var s = 0; 3 > s; ++s) {

            var E = A.g[s];
            E < C[s]  &&  (C[s] = E, n[s] = A),
            E > t[s]  &&  (t[s] = E, e[s] = A)
        }
    if (A = 0, t[1] - C[1] > t[0] - C[0]  &&  (A = 1), t[2] - C[2] > t[A] - C[A]  &&  (A = 2), C[A]  >=  t[A]) o[0] = 0,
    o[1] = 0,
    o[2] = 1;
    else {

        for (t = 0, C = n[A], e = e[A], n = [0, 0, 0], C = [C.g[0] - e.g[0], C.g[1] - e.g[1], C.g[2] - e.g[2]], s = [0, 0, 0], A = g.e; A  ! ==   g; A = A.e) s[0] = A.g[0] - e.g[0],
        s[1] = A.g[1] - e.g[1],
        s[2] = A.g[2] - e.g[2],
        n[0] = C[1] * s[2] - C[2] * s[1],
        n[1] = C[2] * s[0] - C[0] * s[2],
        n[2] = C[0] * s[1] - C[1] * s[0],
        (E = n[0] * n[0] + n[1] * n[1] + n[2] * n[2]) > t  &&  (t = E, o[0] = n[0], o[1] = n[1], o[2] = n[2]);
        0  >=  t  &&  (o[0] = o[1] = o[2] = 0, o[m(C)] = 1)
    }
g = !0
}
for (n = m(o), A = this.b.c, t = (n + 1) % 3, e = (n + 2) % 3, n = 0 < o[n] ? 1 : -1, o = A.e; o  ! ==   A; o = o.e) o.b = o.g[t],
o.a = n * o.g[e];
if (g) {

    for (o = 0, A = (g = this.b.a).b; A  ! ==   g; A = A.b)
    if (!(0  >=  (t = A.a).f))
    do {

        o  +=  (t.a.b - t.b.a.b) * (t.a.a + t.b.a.a),
        t = t.e
    } while (t  ! ==   A.a);
if (0 > o)
for (g = (o = this.b.c).e; g  ! ==   o; g = g.e) g.a = -g.a
}
for (this.n = !1, A = (o = this.b.b).h; A  ! ==   o; A = g) g = A.h,
t = A.e,
I(A.a, A.b.a)  &&  A.e.e  ! ==   A  &&  (L(this, t, A), h(A), t = (A = t).e),
t.e   == =  A  &&  (t  ! ==   A  &&  (t  ! ==   g  &&  t  ! ==   g.b  ||  (g = g.h), h(t)), A  ! ==   g  &&  A  ! ==   g.b  ||  (g = g.h), h(A));
for (this.e = o = new IA, A = (g = this.b.c).e; A  ! ==   g; A = A.e) A.h = oA(o, A);
for (iA(o), this.f = new H(this), q(this, -N), q(this, N); null  ! ==   (o = rA(this.e));) {

    for (;;) {

        A: if (A = this.e, 0   == =  A.a) g = sA(A.b);
        elseif (g = A.c[A.d[A.a - 1]], 0  ! ==   A.b.a  &&  (A = sA(A.b), i(A, g))) {

            g = A;
            break A
        }
    if (null   == =  g  ||  !I(g, o)) break;
    g = rA(this.e),
    L(this, o.c, g.c)
}
j(this, o)
}
for (this.a = this.f.a.a.b.a.a, o = 0; null  ! ==   (g = this.f.a.a.b);) g.h  ||  ++o,
G(g);
for (this.f = null, (o = this.e).b = null, o.d = null, this.e = o.c = null, A = (o = this.b).a.b; A  ! ==   o.a; A = g) g = A.b,
(A = A.a).e.e   == =  A  &&  (S(A.c, A), h(A));
if (!this.n) {

    if (o = this.b, this.m)
    for (A = o.b.h; A  ! ==   o.b; A = g) g = A.h,
    A.b.d.c  ! ==   A.d.c ? A.f = A.d.c ? 1 : -1 : h(A);
    else
    for (A = o.a.b; A  ! ==   o.a; A = g)
    if (g = A.b, A.c) {

        for (A = A.a; i(A.b.a, A.a); A = A.c.b);
        for (; i(A.a, A.b.a); A = A.e);
        for (t = A.c.b, e = void 0; A.e  ! ==   t;)
        if (i(A.b.a, t.a)) {

            for (; t.e  ! ==   A  &&  (a(t.e)  ||  0  >=  r(t.a, t.b.a, t.e.b.a));) t = (e = u(t.e, t)).b;
            t = t.c.b
        } else {

        for (; t.e  ! ==   A  &&  (B(A.c.b)  ||  0  <=  r(A.b.a, A.a, A.c.b.a));) A = (e = u(A, A.c.b)).b;
        A = A.e
    }
for (; t.e.e  ! ==   A;) t = (e = u(t.e, t)).b
} if (this.h  ||  this.i  ||  this.k  ||  this.l)
if (this.m) {

    for (g = (o = this.b).a.b; g  ! ==   o.a; g = g.b)
    if (g.c) {

        this.h  &&  this.h(2, this.c),
        A = g.a;
        do {

            this.k  &&  this.k(A.a.d, this.c),
            A = A.e
        } while (A  ! ==   g.a);
    this.i  &&  this.i(this.c)
}
} else {

for (o = this.b, g = !!this.l, A = !1, t = -1, e = o.a.d; e  ! ==   o.a; e = e.d)
if (e.c) {

    A  ||  (this.h  &&  this.h(4, this.c), A = !0),
    n = e.a;
    do {

        g  &&  (t  ! ==   (C = n.b.d.c ? 0 : 1)  &&  (t = C, this.l  &&  this.l(!!t, this.c))),
        this.k  &&  this.k(n.a.d, this.c),
        n = n.e
    } while (n  ! ==   e.a)
}
A  &&  this.i  &&  this.i(this.c)
}
if (this.r) {

    for (A = (o = this.b).a.b; A  ! ==   o.a; A = g)
    if (g = A.b, !A.c) {

        e = (t = A.a).e,
        n = void 0;
        do {

            e = (n = e).e,
            n.d = null,
            null   == =  n.b.d  &&  (n.c   == =  n ? M(n.a, null) : (n.a.c = n.c, d(n, tA(n))), (C = n.b).c   == =  C ? M(C.a, null) : (C.a.c = C.c, d(C, tA(C))), w(n))
        } while (n  ! ==   t);
    t = A.d,
    (A = A.b).d = t,
    t.b = A
}
return this.r(this.b),
void(this.c = this.b = null)
}
}
this.b = this.c = null
},
this.libtess = {

    GluTesselator: z,
    windingRule: {

        GLU_TESS_WINDING_ODD: 100130,
        GLU_TESS_WINDING_NONZERO: 100131,
        GLU_TESS_WINDING_POSITIVE: 100132,
        GLU_TESS_WINDING_NEGATIVE: 100133,
        GLU_TESS_WINDING_ABS_GEQ_TWO: 100134
    },
primitiveType: {

    GL_LINE_LOOP: 2,
    GL_TRIANGLES: 4,
    GL_TRIANGLE_STRIP: 5,
    GL_TRIANGLE_FAN: 6
},
errorType: {

    GLU_TESS_MISSING_BEGIN_POLYGON: 100151,
    GLU_TESS_MISSING_END_POLYGON: 100153,
    GLU_TESS_MISSING_BEGIN_CONTOUR: 100152,
    GLU_TESS_MISSING_END_CONTOUR: 100154,
    GLU_TESS_COORD_TOO_LARGE: 100155,
    GLU_TESS_NEED_COMBINE_CALLBACK: 100156
},
gluEnum: {

    GLU_TESS_MESH: 100112,
    GLU_TESS_TOLERANCE: 100142,
    GLU_TESS_WINDING_RULE: 100140,
    GLU_TESS_BOUNDARY_ONLY: 100141,
    GLU_INVALID_ENUM: 100900,
    GLU_INVALID_VALUE: 100901,
    GLU_TESS_BEGIN: 100100,
    GLU_TESS_VERTEX: 100101,
    GLU_TESS_END: 100102,
    GLU_TESS_ERROR: 100103,
    GLU_TESS_EDGE_FLAG: 100104,
    GLU_TESS_COMBINE: 100105,
    GLU_TESS_BEGIN_DATA: 100106,
    GLU_TESS_VERTEX_DATA: 100107,
    GLU_TESS_END_DATA: 100108,
    GLU_TESS_ERROR_DATA: 100109,
    GLU_TESS_EDGE_FLAG_DATA: 100110,
    GLU_TESS_COMBINE_DATA: 100111
}
},
z.prototype.gluDeleteTess = z.prototype.x,
z.prototype.gluTessProperty = z.prototype.B,
z.prototype.gluGetTessProperty = z.prototype.y,
z.prototype.gluTessNormal = z.prototype.A,
z.prototype.gluTessCallback = z.prototype.z,
z.prototype.gluTessVertex = z.prototype.C,
z.prototype.gluTessBeginPolygon = z.prototype.u,
z.prototype.gluTessBeginContour = z.prototype.t,
z.prototype.gluTessEndContour = z.prototype.v,
z.prototype.gluTessEndPolygon = z.prototype.w,
A.exports = this.libtess
}

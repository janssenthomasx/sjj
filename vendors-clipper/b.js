/**
 * Module: B
 * Original ID: 85521
 * Exports: B, A, C
 */

function(A) {

    "use strict";
    var t;

    function e(A, t) {

        return A.b   == =  t.b  &&  A.a   == =  t.a
    }

function r(A, t) {

    return A.b < t.b  ||  A.b   == =  t.b  &&  A.a  <=  t.a
}

function n(A, t, e) {

    var r = t.b - A.b,
    n = e.b - t.b;
    return 0 < r + n ? r < n ? t.a - A.a + r / (r + n) * (A.a - e.a) : t.a - e.a + n / (r + n) * (e.a - A.a) : 0
}

function i(A, t, e) {

    var r = t.b - A.b,
    n = e.b - t.b;
    return 0 < r + n ? (t.a - e.a) * r + (t.a - A.a) * n : 0
}

function o(A, t) {

    return A.a < t.a  ||  A.a   == =  t.a  &&  A.b  <=  t.b
}

function a(A, t, e) {

    var r = t.a - A.a,
    n = e.a - t.a;
    return 0 < r + n ? r < n ? t.b - A.b + r / (r + n) * (A.b - e.b) : t.b - e.b + n / (r + n) * (e.b - A.b) : 0
}

function g(A, t, e) {

    var r = t.a - A.a,
    n = e.a - t.a;
    return 0 < r + n ? (t.b - e.b) * r + (t.b - A.b) * n : 0
}

function I(A) {

    return r(A.b.a, A.a)
}

function s(A) {

    return r(A.a, A.b.a)
}

function u(A, t, e, r) {

    return (A = 0 > A ? 0 : A)  <=  (e = 0 > e ? 0 : e) ? 0   == =  e ? (t + r) / 2 : t + A / (A + e) * (r - t) : r + e / (A + e) * (t - r)
}

function C(A) {

    var t = Q(A.b);
    return h(t, A.c),
    h(t.b, A.c),
    p(t, A.a),
    t
}

function f(A, t) {

    var e = !1,
    r = !1;
    A  ! ==   t  &&  (t.a  ! ==   A.a  &&  (r = !0, y(t.a, A.a)), t.d  ! ==   A.d  &&  (e = !0, w(t.d, A.d)), E(t, A), r  ||  (h(t, A.a), A.a.c = A), e  ||  (p(t, A.d), A.d.a = A))
}

function c(A) {

    var t = A.b,
    e = !1;
    A.d  ! ==   A.b.d  &&  (e = !0, w(A.d, A.b.d)),
    A.c   == =  A ? y(A.a, null) : (A.b.d.a = $(A), A.a.c = A.c, E(A, $(A)), e  ||  p(A, A.d)),
    t.c   == =  t ? (y(t.a, null), w(t.d, null)) : (A.d.a = $(t), t.a.c = t.c, E(t, $(t))),
    d(A)
}

function l(A) {

    var t = Q(A),
    e = t.b;
    return E(t, A.e),
    t.a = A.b.a,
    h(e, t.a),
    t.d = e.d = A.d,
    t = t.b,
    E(A.b, $(A.b)),
    E(A.b, t),
    A.b.a = t.a,
    t.b.a.c = t.b,
    t.b.d = A.b.d,
    t.f = A.f,
    t.b.f = A.b.f,
    t
}

function B(A, t) {

    var e = !1,
    r = Q(A),
    n = r.b;
    return t.d  ! ==   A.d  &&  (e = !0, w(t.d, A.d)),
    E(r, A.e),
    E(n, t),
    r.a = A.b.a,
    n.a = t.a,
    r.d = n.d = A.d,
    A.d.a = n,
    e  ||  p(r, A.d),
    r
}

function Q(A) {

    var t = new q,
    e = new q,
    r = A.b.h;
    return e.h = r,
    r.b.h = t,
    t.h = A,
    A.b.h = e,
    t.b = e,
    t.c = t,
    t.e = e,
    e.b = t,
    e.c = e,
    e.e = t
}

function E(A, t) {

    var e = A.c,
    r = t.c;
    e.b.e = t,
    r.b.e = A,
    A.c = r,
    t.c = e
}

function h(A, t) {

    var e = t.f,
    r = new tA(t, e);
    e.e = r,
    t.f = r,
    e = r.c = A;
    do {

        e.a = r,
        e = e.c
    } while (e  ! ==   A)
}

function p(A, t) {

    var e = t.d,
    r = new X(t, e);
    e.b = r,
    t.d = r,
    r.a = A,
    r.c = t.c,
    e = A;
    do {

        e.d = r,
        e = e.e
    } while (e  ! ==   A)
}

function d(A) {

    var t = A.h;
    A = A.b.h,
    t.b.h = A,
    A.b.h = t
}

function y(A, t) {

    var e = A.c,
    r = e;
    do {

        r.a = t,
        r = r.c
    } while (r  ! ==   e);
e = A.f,
(r = A.e).f = e,
e.e = r
}

function w(A, t) {

    var e = A.a,
    r = e;
    do {

        r.d = t,
        r = r.e
    } while (r  ! ==   e);
e = A.d,
(r = A.b).d = e,
e.b = r
}

function D(A) {

    var t = 0;
    return Math.abs(A[1]) > Math.abs(A[0])  &&  (t = 1),
    Math.abs(A[2]) > Math.abs(A[t])  &&  (t = 2),
    t
}
var v = 4e150;

function b(A, t) {

    A.f  +=  t.f,
    A.b.f  +=  t.b.f
}

function k(A, t, e) {

    return A = A.a,
    t = t.a,
    e = e.a,
    t.b.a   == =  A ? e.b.a   == =  A ? r(t.a, e.a) ? 0  >=  i(e.b.a, t.a, e.a) : 0  <=  i(t.b.a, e.a, t.a) : 0  >=  i(e.b.a, A, e.a) : e.b.a   == =  A ? 0  <=  i(t.b.a, A, t.a) : (t = n(t.b.a, A, t.a))  >=  (A = n(e.b.a, A, e.a))
}

function N(A) {

    A.a.i = null;
    var t = A.e;
    t.a.c = t.c,
    t.c.a = t.a,
    A.e = null
}

function M(A, t) {

    c(A.a),
    A.c = !1,
    A.a = t,
    t.i = A
}

function R(A) {

    var t = A.a.a;
    do {

        A = fA(A)
    } while (A.a.a   == =  t);
return A.c  &&  (M(A, t = B(CA(A).a.b, A.a.e)), A = fA(A)),
A
}

function F(A, t, e) {

    var r = new uA;
    return r.a = e,
    r.e = j(A.f, t.e, r),
    e.i = r
}

function S(A, t) {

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

function m(A) {

    var t = A.a,
    e = t.d;
    e.c = A.d,
    e.a = t,
    N(A)
}

function G(A, t, e) {

    for (A = t, t = t.a; A  ! ==   e;) {

        A.c = !1;
        var r = CA(A),
        n = r.a;
        if (n.a  ! ==   t.a) {

            if (!r.c) {

                m(A);
                break
            }
        M(r, n = B(t.c.b, n.b))
    }
t.c  ! ==   n  &&  (f($(n), n), f(t, n)),
m(A),
t = r.a,
A = r
}
return t
}

function U(A, t, e, r, n, i) {

    var o = !0;
    do {

        F(A, t, e.b),
        e = e.c
    } while (e  ! ==   r);
for (null   == =  n  &&  (n = CA(t).a.b.c);
(e = (r = CA(t)).a.b).a   == =  n.a;) e.c  ! ==   n  &&  (f($(e), e), f($(n), e)),
r.f = t.f - e.f,
r.d = S(A, r.f),
t.b = !0,
!o  &&  Y(A, t)  &&  (b(e, n), N(t), c(n)),
o = !1,
t = r,
n = e;
t.b = !0,
i  &&  J(A, t)
}

function K(A, t, e, r, n) {

    var i = [t.g[0],
        t.g[1],
        t.g[2]];
    t.d = null,
    t.d = A.o  &&  A.o(i, e, r, A.c)  ||  null,
    null   == =  t.d  &&  (n ? A.n  ||  (z(A, 100156), A.n = !0) : t.d = e[0])
}

function x(A, t, e) {

    var r = [null,
        null,
        null,
        null];
    r[0] = t.a.d,
    r[1] = e.a.d,
    K(A, t.a, r, [.5, .5, 0, 0], !1),
    f(t, e)
}

function _(A, t, e, r, n) {

    var i = Math.abs(t.b - A.b) + Math.abs(t.a - A.a),
    o = Math.abs(e.b - A.b) + Math.abs(e.a - A.a),
    a = n + 1;
    r[n] = .5 * o / (i + o),
    r[a] = .5 * i / (i + o),
    A.g[0]  +=  r[n] * t.g[0] + r[a] * e.g[0],
    A.g[1]  +=  r[n] * t.g[1] + r[a] * e.g[1],
    A.g[2]  +=  r[n] * t.g[2] + r[a] * e.g[2]
}

function Y(A, t) {

    var n = CA(t),
    o = t.a,
    a = n.a;
    if (r(o.a, a.a)) {

        if (0 < i(a.b.a, o.a, a.a)) return !1;
        if (e(o.a, a.a)) {

            if (o.a  ! ==   a.a) {

                n = A.e;
                var g = o.a.h;
                if (0  <=  g) {

                    var I = (n = n.b).d,
                    s = n.e,
                    u = n.c,
                    C = u[g];
                    I[C] = I[n.a],
                    u[I[C]] = C,
                    C  <=  --n.a  &&  (1  >=  C  ||  r(s[I[C >> 1]], s[I[C]]) ? IA(n, C) : sA(n, C)),
                    s[g] = null,
                    u[g] = n.b,
                    n.b = g
                } else
            for (n.c[-(g + 1)] = null; 0 < n.a  &&  null   == =  n.c[n.d[n.a - 1]];) --n.a;
            x(A, $(a), o)
        }
} else l(a.b),
f(o, $(a)),
t.b = n.b = !0
} else {

if (0 > i(o.b.a, a.a, o.a)) return !1;
fA(t).b = t.b = !0,
l(o.b),
f($(a), o)
}
return !0
}

function L(A, t) {

    var I = CA(t),
    s = t.a,
    C = I.a,
    c = s.a,
    B = C.a,
    Q = s.b.a,
    E = C.b.a,
    h = new tA;
    if (i(Q, A.a, c), i(E, A.a, B), c   == =  B  ||  Math.min(c.a, Q.a) > Math.max(B.a, E.a)) return !1;
    if (r(c, B)) {

        if (0 < i(E, c, B)) return !1
    } else if (0 > i(Q, B, c)) return !1;
var p,
d,
y = Q,
w = c,
D = E,
v = B;
if (r(y, w)  ||  (p = y, y = w, w = p), r(D, v)  ||  (p = D, D = v, v = p), r(y, D)  ||  (p = y, y = D, D = p, p = w, w = v, v = p), r(D, w) ? r(w, v) ? (0 > (p = n(y, D, w)) + (d = n(D, w, v))  &&  (p = -p, d = -d), h.b = u(p, D.b, d, w.b)) : (0 > (p = i(y, D, w)) + (d = -i(y, v, w))  &&  (p = -p, d = -d), h.b = u(p, D.b, d, v.b)) : h.b = (D.b + w.b) / 2, o(y, w)  ||  (p = y, y = w, w = p), o(D, v)  ||  (p = D, D = v, v = p), o(y, D)  ||  (p = y, y = D, D = p, p = w, w = v, v = p), o(D, w) ? o(w, v) ? (0 > (p = a(y, D, w)) + (d = a(D, w, v))  &&  (p = -p, d = -d), h.a = u(p, D.a, d, w.a)) : (0 > (p = g(y, D, w)) + (d = -g(y, v, w))  &&  (p = -p, d = -d), h.a = u(p, D.a, d, v.a)) : h.a = (D.a + w.a) / 2, r(h, A.a)  &&  (h.b = A.a.b, h.a = A.a.a), y = r(c, B) ? c : B, r(y, h)  &&  (h.b = y.b, h.a = y.a), e(h, c)  ||  e(h, B)) return Y(A, t),
!1;
if (!e(Q, A.a)  &&  0  <=  i(Q, A.a, h)  ||  !e(E, A.a)  &&  0  >=  i(E, A.a, h)) {

    if (E   == =  A.a) return l(s.b),
    f(C.b, s),
    s = CA(t = R(t)).a,
    G(A, CA(t), I),
    U(A, t, $(s), s, s, !0),
    !0;
    if (Q   == =  A.a) {

        l(C.b),
        f(s.e, $(C)),
        B = (c = I = t).a.b.a;
        do {

            c = fA(c)
        } while (c.a.b.a   == =  B);
    return c = CA(t = c).a.b.c,
    I.a = $(C),
    U(A, t, (C = G(A, I, null)).c, s.b.c, c, !0),
    !0
}
return 0  <=  i(Q, A.a, h)  &&  (fA(t).b = t.b = !0, l(s.b), s.a.b = A.a.b, s.a.a = A.a.a),
0  >=  i(E, A.a, h)  &&  (t.b = I.b = !0, l(C.b), C.a.b = A.a.b, C.a.a = A.a.a),
!1
}
return l(s.b),
l(C.b),
f($(C), s),
s.a.b = h.b,
s.a.a = h.a,
s.a.h = rA(A.e, s.a),
s = s.a,
C = [0,
    0,
    0,
    0],
h = [c.d,
    Q.d,
    B.d,
    E.d],
s.g[0] = s.g[1] = s.g[2] = 0,
_(s, c, Q, C, 0),
_(s, B, E, C, 2),
K(A, s, h, C, !0),
fA(t).b = t.b = I.b = !0,
!1
}

function J(A, t) {

    for (var e = CA(t);;) {

        for (; e.b;) t = e,
        e = CA(e);
        if (!t.b  &&  (e = t, null   == =  (t = fA(t))  ||  !t.b)) break;
        t.b = !1;
        var n,
        o = t.a,
        a = e.a;
        if (n = o.b.a  ! ==   a.b.a) A: {

            var g = CA(n = t),
            I = n.a,
            s = g.a,
            u = void 0;
            if (r(I.b.a, s.b.a)) {

                if (0 > i(I.b.a, s.b.a, I.a)) {

                    n = !1;
                    break A
                }
            fA(n).b = n.b = !0,
            u = l(I),
            f(s.b, u),
            u.d.c = n.d
        } else {

        if (0 < i(s.b.a, I.b.a, s.a)) {

            n = !1;
            break A
        }
    n.b = g.b = !0,
    u = l(s),
    f(I.e, s.b),
    u.b.d.c = n.d
}
n = !0
}
if (n  &&  (e.c ? (N(e), c(a), a = (e = CA(t)).a) : t.c  &&  (N(t), c(o), o = (t = fA(e)).a)), o.a  ! ==   a.a)
if (o.b.a   == =  a.b.a  ||  t.c  ||  e.c  ||  o.b.a  ! ==   A.a  &&  a.b.a  ! ==   A.a) Y(A, t);
else if (L(A, t)) break;
o.a   == =  a.a  &&  o.b.a   == =  a.b.a  &&  (b(a, o), N(t), c(o), t = fA(e))
}
}

function T(A, t) {

    A.a = t;
    for (var n = t.c; null   == =  n.i;)
    if ((n = n.c)   == =  t.c) {

        n = A;
        var o = t;
        (I = new uA).a = o.c.b;
        var a = (u = n.f).a;
        do {

            a = a.a
        } while (null  ! ==   a.b  &&  !u.c(u.b, I, a.b));
    var g = CA(u = a.b),
    I = u.a;
    a = g.a;
    if (0   == =  i(I.b.a, o, I.a)) e((I = u.a).a, o)  ||  e(I.b.a, o)  ||  (l(I.b), u.c  &&  (c(I.c), u.c = !1), f(o.c, I), T(n, o));
    else {

        var s = r(a.b.a, I.b.a) ? u : g;
        g = void 0;
        u.d  ||  s.c ? (g = s   == =  u ? B(o.c.b, I.e) : B(a.b.c.b, o.c).b, s.c ? M(s, g) : (I = n, (u = F(n, u, g)).f = fA(u).f + u.a.f, u.d = S(I, u.f)), T(n, o)) : U(n, u, o.c, o.c, null, !0)
    }
return
}
if (u = (I = CA(n = R(n.i))).a, (I = G(A, I, null)).c   == =  u) {

    I = (u = I).c,
    a = CA(n),
    g = n.a,
    s = a.a;
    var u,
    C = !1;
    g.b.a  ! ==   s.b.a  &&  L(A, n),
    e(g.a, A.a)  &&  (f($(I), g), I = CA(n = R(n)).a, G(A, CA(n), a), C = !0),
    e(s.a, A.a)  &&  (f(u, $(s)), u = G(A, a, null), C = !0),
    C ? U(A, n, u.c, I, I, !0) : (o = r(s.a, g.a) ? $(s) : g, U(A, n, o = B(u.c.b, o), o.c, o.c, !1), o.b.i.c = !0, J(A, n))
} else U(A, n, I.c, u, u, !0)
}

function O(A, t) {

    var e = new uA,
    r = C(A.b);
    r.a.b = v,
    r.a.a = t,
    r.b.a.b = -v,
    r.b.a.a = t,
    A.a = r.b.a,
    e.a = r,
    e.f = 0,
    e.d = !1,
    e.c = !1,
    e.h = !0,
    e.b = !1,
    r = j(r = A.f, r.a, e),
    e.e = r
}

function H(A) {

    this.a = new P,
    this.b = A,
    this.c = k
}

function j(A, t, e) {

    do {

        t = t.c
    } while (null  ! ==   t.b  &&  !A.c(A.b, t.b, e));
return A = new P(e, t.a, t),
t.a.c = A,
t.a = A
}

function P(A, t, e) {

    this.b = A  ||  null,
    this.a = t  ||  this,
    this.c = e  ||  this
}

function V() {

    this.d = W,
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
var W = 0;

function Z(A, t) {

    if (A.d  ! ==   t)
    for (; A.d  ! ==   t;)
    if (A.d < t) switch (A.d) {

        case W:
        z(A, 100151),
        A.u(null);
        break;
        case 1:
        z(A, 100152),
        A.t()
    } else switch (A.d) {

    case 2:
    z(A, 100154),
    A.v();
    break;
    case 1:
    z(A, 100153),
    A.w()
}
}

function z(A, t) {

    A.p  &&  A.p(t, A.c)
}

function X(A, t) {

    this.b = A  ||  this,
    this.d = t  ||  this,
    this.a = null,
    this.c = !1
}

function q() {

    this.h = this,
    this.i = this.d = this.a = this.e = this.c = this.b = null,
    this.f = 0
}

function $(A) {

    return A.b.e
}

function AA() {

    this.c = new tA,
    this.a = new X,
    this.b = new q,
    this.d = new q,
    this.b.b = this.d,
    this.d.b = this.b
}

function tA(A, t) {

    this.e = A  ||  this,
    this.f = t  ||  this,
    this.d = this.c = null,
    this.g = [0,
        0,
        0],
    this.h = this.a = this.b = 0
}

function eA() {

    this.c = [],
    this.d = null,
    this.a = 0,
    this.e = !1,
    this.b = new iA
}

function rA(A, t) {

    if (A.e) {

        var e,
        r = A.b,
        n = ++r.a;
        return 2 * n > r.f  &&  (r.f  *=  2, r.c = oA(r.c, r.f + 1)),
        0   == =  r.b ? e = n : (e = r.b, r.b = r.c[r.b]),
        r.e[e] = t,
        r.c[e] = n,
        r.d[n] = e,
        r.h  &&  sA(r, n),
        e
    }
return r = A.a++,
A.c[r] = t,
-(r + 1)
}

function nA(A) {

    if (0   == =  A.a) return gA(A.b);
    var t = A.c[A.d[A.a - 1]];
    if (0  ! ==   A.b.a  &&  r(aA(A.b), t)) return gA(A.b);
    do {

        --A.a
    } while (0 < A.a  &&  null   == =  A.c[A.d[A.a - 1]]);
return t
}

function iA() {

    this.d = oA([0], 33),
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

function oA(A, t) {

    for (var e = Array(t), r = 0; r < A.length; r++) e[r] = A[r];
    for (; r < t; r++) e[r] = 0;
    return e
}

function aA(A) {

    return A.e[A.d[1]]
}

function gA(A) {

    var t = A.d,
    e = A.e,
    r = A.c,
    n = t[1],
    i = e[n];
    return 0 < A.a  &&  (t[1] = t[A.a], r[t[1]] = 1, e[n] = null, r[n] = A.b, A.b = n, 0 < --A.a  &&  IA(A, 1)),
    i
}

function IA(A, t) {

    for (var e = A.d, n = A.e, i = A.c, o = t, a = e[o];;) {

        var g = o << 1;
        g < A.a  &&  r(n[e[g + 1]], n[e[g]])  &&  (g  +=  1);
        var I = e[g];
        if (g > A.a  ||  r(n[a], n[I])) {

            e[o] = a,
            i[a] = o;
            break
        }
    e[o] = I,
    i[I] = o,
    o = g
}
}

function sA(A, t) {

    for (var e = A.d, n = A.e, i = A.c, o = t, a = e[o];;) {

        var g = o >> 1,
        I = e[g];
        if (0   == =  g  ||  r(n[I], n[a])) {

            e[o] = a,
            i[a] = o;
            break
        }
    e[o] = I,
    i[I] = o,
    o = g
}
}

function uA() {

    this.e = this.a = null,
    this.f = 0,
    this.c = this.b = this.h = this.d = !1
}

function CA(A) {

    return A.e.c.b
}

function fA(A) {

    return A.e.a.b
}(t = V.prototype).x = function() {

Z(this, W)
},
t.B = function(A, t) {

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
    return void z(this, 100900)
}
z(this, 100901)
},
t.y = function(A) {

    switch (A) {

        case 100142:
        return 0;
        case 100140:
        return this.s;
        case 100141:
        return this.m;
        default:
        z(this, 100900)
    }
return !1
},
t.A = function(A, t, e) {

    this.j[0] = A,
    this.j[1] = t,
    this.j[2] = e
},
t.z = function(A, t) {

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
        z(this, 100900)
    }
},
t.C = function(A, t) {

    var e = !1,
    r = [0,
        0,
        0];
    Z(this, 2);
    for (var n = 0; 3 > n; ++n) {

        var i = A[n];
        - 1e150 > i  &&  (i = -1e150, e = !0),
        1e150 < i  &&  (i = 1e150, e = !0),
        r[n] = i
    }
e  &&  z(this, 100155),
null   == =  (e = this.q) ? f(e = C(this.b), e.b) : (l(e), e = e.e),
e.a.d = t,
e.a.g[0] = r[0],
e.a.g[1] = r[1],
e.a.g[2] = r[2],
e.f = 1,
e.b.f = -1,
this.q = e
},
t.u = function(A) {

    Z(this, W),
    this.d = 1,
    this.b = new AA,
    this.c = A
},
t.t = function() {

    Z(this, 1),
    this.d = 2,
    this.q = null
},
t.v = function() {

    Z(this, 2),
    this.d = 1
},
t.w = function() {

    Z(this, 1),
    this.d = W;
    var A = !1,
    t = [u = this.j[0],
        n = this.j[1],
        a = this.j[2]];
    if (0   == =  u  &&  0   == =  n  &&  0   == =  a) {

        for (var n = [-2e150, -2e150, -2e150], o = [2e150, 2e150, 2e150], a = [], g = [], u = (A = this.b.c).e; u  ! ==   A; u = u.e)
        for (var C = 0; 3 > C; ++C) {

            var f = u.g[C];
            f < o[C]  &&  (o[C] = f, g[C] = u),
            f > n[C]  &&  (n[C] = f, a[C] = u)
        }
    if (u = 0, n[1] - o[1] > n[0] - o[0]  &&  (u = 1), n[2] - o[2] > n[u] - o[u]  &&  (u = 2), o[u]  >=  n[u]) t[0] = 0,
    t[1] = 0,
    t[2] = 1;
    else {

        for (n = 0, o = g[u], a = a[u], g = [0, 0, 0], o = [o.g[0] - a.g[0], o.g[1] - a.g[1], o.g[2] - a.g[2]], C = [0, 0, 0], u = A.e; u  ! ==   A; u = u.e) C[0] = u.g[0] - a.g[0],
        C[1] = u.g[1] - a.g[1],
        C[2] = u.g[2] - a.g[2],
        g[0] = o[1] * C[2] - o[2] * C[1],
        g[1] = o[2] * C[0] - o[0] * C[2],
        g[2] = o[0] * C[1] - o[1] * C[0],
        (f = g[0] * g[0] + g[1] * g[1] + g[2] * g[2]) > n  &&  (n = f, t[0] = g[0], t[1] = g[1], t[2] = g[2]);
        0  >=  n  &&  (t[0] = t[1] = t[2] = 0, t[D(o)] = 1)
    }
A = !0
}
for (g = D(t), u = this.b.c, n = (g + 1) % 3, a = (g + 2) % 3, g = 0 < t[g] ? 1 : -1, t = u.e; t  ! ==   u; t = t.e) t.b = t.g[n],
t.a = g * t.g[a];
if (A) {

    for (t = 0, u = (A = this.b.a).b; u  ! ==   A; u = u.b)
    if (!(0  >=  (n = u.a).f))
    do {

        t  +=  (n.a.b - n.b.a.b) * (n.a.a + n.b.a.a),
        n = n.e
    } while (n  ! ==   u.a);
if (0 > t)
for (A = (t = this.b.c).e; A  ! ==   t; A = A.e) A.a = -A.a
}
for (this.n = !1, u = (t = this.b.b).h; u  ! ==   t; u = A) A = u.h,
n = u.e,
e(u.a, u.b.a)  &&  u.e.e  ! ==   u  &&  (x(this, n, u), c(u), n = (u = n).e),
n.e   == =  u  &&  (n  ! ==   u  &&  (n  ! ==   A  &&  n  ! ==   A.b  ||  (A = A.h), c(n)), u  ! ==   A  &&  u  ! ==   A.b  ||  (A = A.h), c(u));
for (this.e = t = new eA, u = (A = this.b.c).e; u  ! ==   A; u = u.e) u.h = rA(t, u);
for (function(A) {

    A.d = [];
    for (var t = 0; t < A.a; t++) A.d[t] = t;
    A.d.sort(function(A) {

        return function(t, e) {

            return r(A[t], A[e]) ? 1 : -1
        }
}(A.c)), A.e = !0,
function(A) {

    for (var t = A.a; 1  <=  t; --t) IA(A, t);
    A.h = !0
}(A.b)
}(t), this.f = new H(this), O(this, -v), O(this, v); null  ! ==   (t = nA(this.e));) {

for (;;) {

    A: if (u = this.e, 0   == =  u.a) A = aA(u.b);
    elseif (A = u.c[u.d[u.a - 1]], 0  ! ==   u.b.a  &&  (u = aA(u.b), r(u, A))) {

        A = u;
        break A
    }
if (null   == =  A  ||  !e(A, t)) break;
A = nA(this.e),
x(this, t.c, A.c)
}
T(this, t)
}
for (this.a = this.f.a.a.b.a.a, t = 0; null  ! ==   (A = this.f.a.a.b);) A.h  ||  ++t,
N(A);
for (this.f = null, (t = this.e).b = null, t.d = null, this.e = t.c = null, u = (t = this.b).a.b; u  ! ==   t.a; u = A) A = u.b,
(u = u.a).e.e   == =  u  &&  (b(u.c, u), c(u));
if (!this.n) {

    if (t = this.b, this.m)
    for (u = t.b.h; u  ! ==   t.b; u = A) A = u.h,
    u.b.d.c  ! ==   u.d.c ? u.f = u.d.c ? 1 : -1 : c(u);
    else
    for (u = t.a.b; u  ! ==   t.a; u = A)
    if (A = u.b, u.c) {

        for (u = u.a; r(u.b.a, u.a); u = u.c.b);
        for (; r(u.a, u.b.a); u = u.e);
        for (n = u.c.b, a = void 0; u.e  ! ==   n;)
        if (r(u.b.a, n.a)) {

            for (; n.e  ! ==   u  &&  (I(n.e)  ||  0  >=  i(n.a, n.b.a, n.e.b.a));) n = (a = B(n.e, n)).b;
            n = n.c.b
        } else {

        for (; n.e  ! ==   u  &&  (s(u.c.b)  ||  0  <=  i(u.b.a, u.a, u.c.b.a));) u = (a = B(u, u.c.b)).b;
        u = u.e
    }
for (; n.e.e  ! ==   u;) n = (a = B(n.e, n)).b
} if (this.h  ||  this.i  ||  this.k  ||  this.l)
if (this.m) {

    for (A = (t = this.b).a.b; A  ! ==   t.a; A = A.b)
    if (A.c) {

        this.h  &&  this.h(2, this.c),
        u = A.a;
        do {

            this.k  &&  this.k(u.a.d, this.c),
            u = u.e
        } while (u  ! ==   A.a);
    this.i  &&  this.i(this.c)
}
} else {

for (t = this.b, A = !!this.l, u = !1, n = -1, a = t.a.d; a  ! ==   t.a; a = a.d)
if (a.c) {

    u  ||  (this.h  &&  this.h(4, this.c), u = !0),
    g = a.a;
    do {

        A  &&  (n  ! ==   (o = g.b.d.c ? 0 : 1)  &&  (n = o, this.l  &&  this.l(!!n, this.c))),
        this.k  &&  this.k(g.a.d, this.c),
        g = g.e
    } while (g  ! ==   a.a)
}
u  &&  this.i  &&  this.i(this.c)
}
if (this.r) {

    for (u = (t = this.b).a.b; u  ! ==   t.a; u = A)
    if (A = u.b, !u.c) {

        a = (n = u.a).e,
        g = void 0;
        do {

            a = (g = a).e,
            g.d = null,
            null   == =  g.b.d  &&  (g.c   == =  g ? y(g.a, null) : (g.a.c = g.c, E(g, $(g))), (o = g.b).c   == =  o ? y(o.a, null) : (o.a.c = o.c, E(o, $(o))), d(g))
        } while (g  ! ==   n);
    n = u.d,
    (u = u.b).d = n,
    n.b = u
}
return this.r(this.b),
void(this.c = this.b = null)
}
}
this.b = this.c = null
},
this.libtess = {

    GluTesselator: V,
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
V.prototype.gluDeleteTess = V.prototype.x,
V.prototype.gluTessProperty = V.prototype.B,
V.prototype.gluGetTessProperty = V.prototype.y,
V.prototype.gluTessNormal = V.prototype.A,
V.prototype.gluTessCallback = V.prototype.z,
V.prototype.gluTessVertex = V.prototype.C,
V.prototype.gluTessBeginPolygon = V.prototype.u,
V.prototype.gluTessBeginContour = V.prototype.t,
V.prototype.gluTessEndContour = V.prototype.v,
V.prototype.gluTessEndPolygon = V.prototype.w,
A.exports = this.libtess
}

/**
 * Module: B
 * Original ID: 26743
 * Exports: B, A, C
 */

function (e) {

    "use strict";
    var t;

    function o(e, t) {

        return e.b   == =  t.b  &&  e.a   == =  t.a
    }

function i(e, t) {

    return e.b < t.b  ||  e.b   == =  t.b  &&  e.a  <=  t.a
}

function n(e, t, o) {

    var i = t.b - e.b,
    n = o.b - t.b;
    return 0 < i + n ? i < n ? t.a - e.a + i / (i + n) * (e.a - o.a) : t.a - o.a + n / (i + n) * (o.a - e.a) : 0
}

function r(e, t, o) {

    var i = t.b - e.b,
    n = o.b - t.b;
    return 0 < i + n ? (t.a - o.a) * i + (t.a - e.a) * n : 0
}

function a(e, t) {

    return e.a < t.a  ||  e.a   == =  t.a  &&  e.b  <=  t.b
}

function s(e, t, o) {

    var i = t.a - e.a,
    n = o.a - t.a;
    return 0 < i + n ? i < n ? t.b - e.b + i / (i + n) * (e.b - o.b) : t.b - o.b + n / (i + n) * (o.b - e.b) : 0
}

function l(e, t, o) {

    var i = t.a - e.a,
    n = o.a - t.a;
    return 0 < i + n ? (t.b - o.b) * i + (t.b - e.b) * n : 0
}

function c(e) {

    return i(e.b.a, e.a)
}

function d(e) {

    return i(e.a, e.b.a)
}

function h(e, t, o, i) {

    return (e = 0 > e ? 0 : e)  <=  (o = 0 > o ? 0 : o) ? 0   == =  o ? (t + i) / 2 : t + e / (e + o) * (i - t) : i + o / (e + o) * (t - i)
}

function u(e) {

    var t = y(e.b);
    return C(t, e.c),
    C(t.b, e.c),
    S(t, e.a),
    t
}

function g(e, t) {

    var o = !1,
    i = !1;
    e  ! ==   t  &&  (t.a  ! ==   e.a  &&  (i = !0, E(t.a, e.a)), t.d  ! ==   e.d  &&  (o = !0, M(t.d, e.d)), _(t, e), i  ||  (C(t, e.a), e.a.c = e), o  ||  (S(t, e.d), e.d.a = e))
}

function p(e) {

    var t = e.b,
    o = !1;
    e.d  ! ==   e.b.d  &&  (o = !0, M(e.d, e.b.d)),
    e.c   == =  e ? E(e.a, null) : (e.b.d.a = Q(e), e.a.c = e.c, _(e, Q(e)), o  ||  S(e, e.d)),
    t.c   == =  t ? (E(t.a, null), M(t.d, null)) : (e.d.a = Q(t), t.a.c = t.c, _(t, Q(t))),
    P(e)
}

function f(e) {

    var t = y(e),
    o = t.b;
    return _(t, e.e),
    t.a = e.b.a,
    C(o, t.a),
    t.d = o.d = e.d,
    t = t.b,
    _(e.b, Q(e.b)),
    _(e.b, t),
    e.b.a = t.a,
    t.b.a.c = t.b,
    t.b.d = e.b.d,
    t.f = e.f,
    t.b.f = e.b.f,
    t
}

function m(e, t) {

    var o = !1,
    i = y(e),
    n = i.b;
    return t.d  ! ==   e.d  &&  (o = !0, M(t.d, e.d)),
    _(i, e.e),
    _(n, t),
    i.a = e.b.a,
    n.a = t.a,
    i.d = n.d = e.d,
    e.d.a = n,
    o  ||  S(i, e.d),
    i
}

function y(e) {

    var t = new J,
    o = new J,
    i = e.b.h;
    return o.h = i,
    i.b.h = t,
    t.h = e,
    e.b.h = o,
    t.b = o,
    t.c = t,
    t.e = o,
    o.b = t,
    o.c = o,
    o.e = t
}

function _(e, t) {

    var o = e.c,
    i = t.c;
    o.b.e = t,
    i.b.e = e,
    e.c = i,
    t.c = o
}

function C(e, t) {

    var o = t.f,
    i = new te(t, o);
    o.e = i,
    t.f = i,
    o = i.c = e;
    do {

        o.a = i,
        o = o.c
    } while (o  ! ==   e)
}

function S(e, t) {

    var o = t.d,
    i = new K(t, o);
    o.b = i,
    t.d = i,
    i.a = e,
    i.c = t.c,
    o = e;
    do {

        o.d = i,
        o = o.e
    } while (o  ! ==   e)
}

function P(e) {

    var t = e.h;
    e = e.b.h,
    t.b.h = e,
    e.b.h = t
}

function E(e, t) {

    var o = e.c,
    i = o;
    do {

        i.a = t,
        i = i.c
    } while (i  ! ==   o);
o = e.f,
(i = e.e).f = o,
o.e = i
}

function M(e, t) {

    var o = e.a,
    i = o;
    do {

        i.d = t,
        i = i.e
    } while (i  ! ==   o);
o = e.d,
(i = e.b).d = o,
o.b = i
}

function v(e) {

    var t = 0;
    return Math.abs(e[1]) > Math.abs(e[0])  &&  (t = 1),
    Math.abs(e[2]) > Math.abs(e[t])  &&  (t = 2),
    t
}
var b = 4e150;

function T(e, t) {

    e.f  +=  t.f,
    e.b.f  +=  t.b.f
}

function x(e, t, o) {

    return e = e.a,
    t = t.a,
    o = o.a,
    t.b.a   == =  e ? o.b.a   == =  e ? i(t.a, o.a) ? 0  >=  r(o.b.a, t.a, o.a) : 0  <=  r(t.b.a, o.a, t.a) : 0  >=  r(o.b.a, e, o.a) : o.b.a   == =  e ? 0  <=  r(t.b.a, e, t.a) : (t = n(t.b.a, e, t.a))  >=  (e = n(o.b.a, e, o.a))
}

function I(e) {

    e.a.i = null;
    var t = e.e;
    t.a.c = t.c,
    t.c.a = t.a,
    e.e = null
}

function w(e, t) {

    p(e.a),
    e.c = !1,
    e.a = t,
    t.i = e
}

function D(e) {

    var t = e.a.a;
    do {

        e = ge(e)
    } while (e.a.a   == =  t);
return e.c  &&  (w(e, t = m(ue(e).a.b, e.a.e)), e = ge(e)),
e
}

function H(e, t, o) {

    var i = new he;
    return i.a = o,
    i.e = G(e.f, t.e, i),
    o.i = i
}

function O(e, t) {

    switch (e.s) {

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

function L(e) {

    var t = e.a,
    o = t.d;
    o.c = e.d,
    o.a = t,
    I(e)
}

function F(e, t, o) {

    for (e = t, t = t.a; e  ! ==   o;) {

        e.c = !1;
        var i = ue(e),
        n = i.a;
        if (n.a  ! ==   t.a) {

            if (!i.c) {

                L(e);
                break
            }
        w(i, n = m(t.c.b, n.b))
    }
t.c  ! ==   n  &&  (g(Q(n), n), g(t, n)),
L(e),
t = i.a,
e = i
}
return t
}

function R(e, t, o, i, n, r) {

    var a = !0;
    do {

        H(e, t, o.b),
        o = o.c
    } while (o  ! ==   i);
for (null   == =  n  &&  (n = ue(t).a.b.c);
(o = (i = ue(t)).a.b).a   == =  n.a;) o.c  ! ==   n  &&  (g(Q(o), o), g(Q(n), o)),
i.f = t.f - o.f,
i.d = O(e, i.f),
t.b = !0,
!a  &&  k(e, t)  &&  (T(o, n), I(t), p(n)),
a = !1,
t = i,
n = o;
t.b = !0,
r  &&  j(e, t)
}

function A(e, t, o, i, n) {

    var r = [t.g[0],
        t.g[1],
        t.g[2]];
    t.d = null,
    t.d = e.o  &&  e.o(r, o, i, e.c)  ||  null,
    null   == =  t.d  &&  (n ? e.n  ||  ($(e, 100156), e.n = !0) : t.d = o[0])
}

function B(e, t, o) {

    var i = [null,
        null,
        null,
        null];
    i[0] = t.a.d,
    i[1] = o.a.d,
    A(e, t.a, i, [.5, .5, 0, 0], !1),
    g(t, o)
}

function U(e, t, o, i, n) {

    var r = Math.abs(t.b - e.b) + Math.abs(t.a - e.a),
    a = Math.abs(o.b - e.b) + Math.abs(o.a - e.a),
    s = n + 1;
    i[n] = .5 * a / (r + a),
    i[s] = .5 * r / (r + a),
    e.g[0]  +=  i[n] * t.g[0] + i[s] * o.g[0],
    e.g[1]  +=  i[n] * t.g[1] + i[s] * o.g[1],
    e.g[2]  +=  i[n] * t.g[2] + i[s] * o.g[2]
}

function k(e, t) {

    var n = ue(t),
    a = t.a,
    s = n.a;
    if (i(a.a, s.a)) {

        if (0 < r(s.b.a, a.a, s.a)) return !1;
        if (o(a.a, s.a)) {

            if (a.a  ! ==   s.a) {

                n = e.e;
                var l = a.a.h;
                if (0  <=  l) {

                    var c = (n = n.b).d,
                    d = n.e,
                    h = n.c,
                    u = h[l];
                    c[u] = c[n.a],
                    h[c[u]] = u,
                    u  <=  --n.a  &&  (1  >=  u  ||  i(d[c[u >> 1]], d[c[u]]) ? ce(n, u) : de(n, u)),
                    d[l] = null,
                    h[l] = n.b,
                    n.b = l
                } else
            for (n.c[-(l + 1)] = null; 0 < n.a  &&  null   == =  n.c[n.d[n.a - 1]];) --n.a;
            B(e, Q(s), a)
        }
} else f(s.b),
g(a, Q(s)),
t.b = n.b = !0
} else {

if (0 > r(a.b.a, s.a, a.a)) return !1;
ge(t).b = t.b = !0,
f(a.b),
g(Q(s), a)
}
return !0
}

function W(e, t) {

    var c = ue(t),
    d = t.a,
    u = c.a,
    p = d.a,
    m = u.a,
    y = d.b.a,
    _ = u.b.a,
    C = new te;
    if (r(y, e.a, p), r(_, e.a, m), p   == =  m  ||  Math.min(p.a, y.a) > Math.max(m.a, _.a)) return !1;
    if (i(p, m)) {

        if (0 < r(_, p, m)) return !1
    } else if (0 > r(y, m, p)) return !1;
var S,
P,
E = y,
M = p,
v = _,
b = m;
if (i(E, M)  ||  (S = E, E = M, M = S), i(v, b)  ||  (S = v, v = b, b = S), i(E, v)  ||  (S = E, E = v, v = S, S = M, M = b, b = S), i(v, M) ? i(M, b) ? (0 > (S = n(E, v, M)) + (P = n(v, M, b))  &&  (S = -S, P = -P), C.b = h(S, v.b, P, M.b)) : (0 > (S = r(E, v, M)) + (P = -r(E, b, M))  &&  (S = -S, P = -P), C.b = h(S, v.b, P, b.b)) : C.b = (v.b + M.b) / 2, a(E, M)  ||  (S = E, E = M, M = S), a(v, b)  ||  (S = v, v = b, b = S), a(E, v)  ||  (S = E, E = v, v = S, S = M, M = b, b = S), a(v, M) ? a(M, b) ? (0 > (S = s(E, v, M)) + (P = s(v, M, b))  &&  (S = -S, P = -P), C.a = h(S, v.a, P, M.a)) : (0 > (S = l(E, v, M)) + (P = -l(E, b, M))  &&  (S = -S, P = -P), C.a = h(S, v.a, P, b.a)) : C.a = (v.a + M.a) / 2, i(C, e.a)  &&  (C.b = e.a.b, C.a = e.a.a), E = i(p, m) ? p : m, i(E, C)  &&  (C.b = E.b, C.a = E.a), o(C, p)  ||  o(C, m)) return k(e, t),
!1;
if (!o(y, e.a)  &&  0  <=  r(y, e.a, C)  ||  !o(_, e.a)  &&  0  >=  r(_, e.a, C)) {

    if (_   == =  e.a) return f(d.b),
    g(u.b, d),
    d = ue(t = D(t)).a,
    F(e, ue(t), c),
    R(e, t, Q(d), d, d, !0),
    !0;
    if (y   == =  e.a) {

        f(u.b),
        g(d.e, Q(u)),
        m = (p = c = t).a.b.a;
        do {

            p = ge(p)
        } while (p.a.b.a   == =  m);
    return p = ue(t = p).a.b.c,
    c.a = Q(u),
    R(e, t, (u = F(e, c, null)).c, d.b.c, p, !0),
    !0
}
return 0  <=  r(y, e.a, C)  &&  (ge(t).b = t.b = !0, f(d.b), d.a.b = e.a.b, d.a.a = e.a.a),
0  >=  r(_, e.a, C)  &&  (t.b = c.b = !0, f(u.b), u.a.b = e.a.b, u.a.a = e.a.a),
!1
}
return f(d.b),
f(u.b),
g(Q(u), d),
d.a.b = C.b,
d.a.a = C.a,
d.a.h = ie(e.e, d.a),
d = d.a,
u = [0,
    0,
    0,
    0],
C = [p.d,
    y.d,
    m.d,
    _.d],
d.g[0] = d.g[1] = d.g[2] = 0,
U(d, p, y, u, 0),
U(d, m, _, u, 2),
A(e, d, C, u, !0),
ge(t).b = t.b = c.b = !0,
!1
}

function j(e, t) {

    for (var o = ue(t); ;) {

        for (; o.b;) t = o,
        o = ue(o);
        if (!t.b  &&  (o = t, null   == =  (t = ge(t))  ||  !t.b)) break;
        t.b = !1;
        var n,
        a = t.a,
        s = o.a;
        if (n = a.b.a  ! ==   s.b.a) e: {

            var l = ue(n = t),
            c = n.a,
            d = l.a,
            h = void 0;
            if (i(c.b.a, d.b.a)) {

                if (0 > r(c.b.a, d.b.a, c.a)) {

                    n = !1;
                    break e
                }
            ge(n).b = n.b = !0,
            h = f(c),
            g(d.b, h),
            h.d.c = n.d
        } else {

        if (0 < r(d.b.a, c.b.a, d.a)) {

            n = !1;
            break e
        }
    n.b = l.b = !0,
    h = f(d),
    g(c.e, d.b),
    h.b.d.c = n.d
}
n = !0
}
if (n  &&  (o.c ? (I(o), p(s), s = (o = ue(t)).a) : t.c  &&  (I(t), p(a), a = (t = ge(o)).a)), a.a  ! ==   s.a)
if (a.b.a   == =  s.b.a  ||  t.c  ||  o.c  ||  a.b.a  ! ==   e.a  &&  s.b.a  ! ==   e.a) k(e, t);
else if (W(e, t)) break;
a.a   == =  s.a  &&  a.b.a   == =  s.b.a  &&  (T(s, a), I(t), p(a), t = ge(o))
}
}

function z(e, t) {

    e.a = t;
    for (var n = t.c; null   == =  n.i;)
    if ((n = n.c)   == =  t.c) {

        n = e;
        var a = t;
        (c = new he).a = a.c.b;
        var s = (h = n.f).a;
        do {

            s = s.a
        } while (null  ! ==   s.b  &&  !h.c(h.b, c, s.b));
    var l = ue(h = s.b),
    c = h.a;
    if (s = l.a, 0   == =  r(c.b.a, a, c.a)) o((c = h.a).a, a)  ||  o(c.b.a, a)  ||  (f(c.b), h.c  &&  (p(c.c), h.c = !1), g(a.c, c), z(n, a));
    else {

        var d = i(s.b.a, c.b.a) ? h : l;
        l = void 0,
        h.d  ||  d.c ? (l = d   == =  h ? m(a.c.b, c.e) : m(s.b.c.b, a.c).b, d.c ? w(d, l) : (c = n, (h = H(n, h, l)).f = ge(h).f + h.a.f, h.d = O(c, h.f)), z(n, a)) : R(n, h, a.c, a.c, null, !0)
    }
return
}
if (h = (c = ue(n = D(n.i))).a, (c = F(e, c, null)).c   == =  h) {

    c = (h = c).c,
    s = ue(n),
    l = n.a,
    d = s.a;
    var h,
    u = !1;
    l.b.a  ! ==   d.b.a  &&  W(e, n),
    o(l.a, e.a)  &&  (g(Q(c), l), c = ue(n = D(n)).a, F(e, ue(n), s), u = !0),
    o(d.a, e.a)  &&  (g(h, Q(d)), h = F(e, s, null), u = !0),
    u ? R(e, n, h.c, c, c, !0) : (a = i(d.a, l.a) ? Q(d) : l, R(e, n, a = m(h.c.b, a), a.c, a.c, !1), a.b.i.c = !0, j(e, n))
} else R(e, n, c.c, h, h, !0)
}

function N(e, t) {

    var o = new he,
    i = u(e.b);
    i.a.b = b,
    i.a.a = t,
    i.b.a.b = -b,
    i.b.a.a = t,
    e.a = i.b.a,
    o.a = i,
    o.f = 0,
    o.d = !1,
    o.c = !1,
    o.h = !0,
    o.b = !1,
    i = G(i = e.f, i.a, o),
    o.e = i
}

function V(e) {

    this.a = new Y,
    this.b = e,
    this.c = x
}

function G(e, t, o) {

    do {

        t = t.c
    } while (null  ! ==   t.b  &&  !e.c(e.b, t.b, o));
return e = new Y(o, t.a, t),
t.a.c = e,
t.a = e
}

function Y(e, t, o) {

    this.b = e  ||  null,
    this.a = t  ||  this,
    this.c = o  ||  this
}

function X() {

    this.d = q,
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
var q = 0;

function Z(e, t) {

    if (e.d  ! ==   t)
    for (; e.d  ! ==   t;)
    if (e.d < t) switch (e.d) {

        case q:
        $(e, 100151),
        e.u(null);
        break;
        case 1:
        $(e, 100152),
        e.t()
    } else switch (e.d) {

    case 2:
    $(e, 100154),
    e.v();
    break;
    case 1:
    $(e, 100153),
    e.w()
}
}

function $(e, t) {

    e.p  &&  e.p(t, e.c)
}

function K(e, t) {

    this.b = e  ||  this,
    this.d = t  ||  this,
    this.a = null,
    this.c = !1
}

function J() {

    this.h = this,
    this.i = this.d = this.a = this.e = this.c = this.b = null,
    this.f = 0
}

function Q(e) {

    return e.b.e
}

function ee() {

    this.c = new te,
    this.a = new K,
    this.b = new J,
    this.d = new J,
    this.b.b = this.d,
    this.d.b = this.b
}

function te(e, t) {

    this.e = e  ||  this,
    this.f = t  ||  this,
    this.d = this.c = null,
    this.g = [0,
        0,
        0],
    this.h = this.a = this.b = 0
}

function oe() {

    this.c = [],
    this.d = null,
    this.a = 0,
    this.e = !1,
    this.b = new re
}

function ie(e, t) {

    if (e.e) {

        var o,
        i = e.b,
        n = ++i.a;
        return 2 * n > i.f  &&  (i.f  *=  2, i.c = ae(i.c, i.f + 1)),
        0   == =  i.b ? o = n : (o = i.b, i.b = i.c[i.b]),
        i.e[o] = t,
        i.c[o] = n,
        i.d[n] = o,
        i.h  &&  de(i, n),
        o
    }
return i = e.a++,
e.c[i] = t,
-(i + 1)
}

function ne(e) {

    if (0   == =  e.a) return le(e.b);
    var t = e.c[e.d[e.a - 1]];
    if (0  ! ==   e.b.a  &&  i(se(e.b), t)) return le(e.b);
    do {

        --e.a
    } while (0 < e.a  &&  null   == =  e.c[e.d[e.a - 1]]);
return t
}

function re() {

    this.d = ae([0], 33),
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

function ae(e, t) {

    for (var o = Array(t), i = 0; i < e.length; i++) o[i] = e[i];
    for (; i < t; i++) o[i] = 0;
    return o
}

function se(e) {

    return e.e[e.d[1]]
}

function le(e) {

    var t = e.d,
    o = e.e,
    i = e.c,
    n = t[1],
    r = o[n];
    return 0 < e.a  &&  (t[1] = t[e.a], i[t[1]] = 1, o[n] = null, i[n] = e.b, e.b = n, 0 < --e.a  &&  ce(e, 1)),
    r
}

function ce(e, t) {

    for (var o = e.d, n = e.e, r = e.c, a = t, s = o[a]; ;) {

        var l = a << 1;
        l < e.a  &&  i(n[o[l + 1]], n[o[l]])  &&  (l  +=  1);
        var c = o[l];
        if (l > e.a  ||  i(n[s], n[c])) {

            o[a] = s,
            r[s] = a;
            break
        }
    o[a] = c,
    r[c] = a,
    a = l
}
}

function de(e, t) {

    for (var o = e.d, n = e.e, r = e.c, a = t, s = o[a]; ;) {

        var l = a >> 1,
        c = o[l];
        if (0   == =  l  ||  i(n[c], n[s])) {

            o[a] = s,
            r[s] = a;
            break
        }
    o[a] = c,
    r[c] = a,
    a = l
}
}

function he() {

    this.e = this.a = null,
    this.f = 0,
    this.c = this.b = this.h = this.d = !1
}

function ue(e) {

    return e.e.c.b
}

function ge(e) {

    return e.e.a.b
} (t = X.prototype).x = function () {

Z(this, q)
},
t.B = function (e, t) {

    switch (e) {

        case 100142:
        return;
        case 100140:
        switch (t) {

            case 100130:
            case 100131:
            case 100132:
            case 100133:
            case 100134:
            return void (this.s = t)
        }
    break;
    case 100141:
    return void (this.m = !!t);
    default:
    return void $(this, 100900)
}
$(this, 100901)
},
t.y = function (e) {

    switch (e) {

        case 100142:
        return 0;
        case 100140:
        return this.s;
        case 100141:
        return this.m;
        default:
        $(this, 100900)
    }
return !1
},
t.A = function (e, t, o) {

    this.j[0] = e,
    this.j[1] = t,
    this.j[2] = o
},
t.z = function (e, t) {

    var o = t  ||  null;
    switch (e) {

        case 100100:
        case 100106:
        this.h = o;
        break;
        case 100104:
        case 100110:
        this.l = o;
        break;
        case 100101:
        case 100107:
        this.k = o;
        break;
        case 100102:
        case 100108:
        this.i = o;
        break;
        case 100103:
        case 100109:
        this.p = o;
        break;
        case 100105:
        case 100111:
        this.o = o;
        break;
        case 100112:
        this.r = o;
        break;
        default:
        $(this, 100900)
    }
},
t.C = function (e, t) {

    var o = !1,
    i = [0,
        0,
        0];
    Z(this, 2);
    for (var n = 0; 3 > n; ++n) {

        var r = e[n];
        - 1e150 > r  &&  (r = -1e150, o = !0),
        1e150 < r  &&  (r = 1e150, o = !0),
        i[n] = r
    }
o  &&  $(this, 100155),
null   == =  (o = this.q) ? g(o = u(this.b), o.b) : (f(o), o = o.e),
o.a.d = t,
o.a.g[0] = i[0],
o.a.g[1] = i[1],
o.a.g[2] = i[2],
o.f = 1,
o.b.f = -1,
this.q = o
},
t.u = function (e) {

    Z(this, q),
    this.d = 1,
    this.b = new ee,
    this.c = e
},
t.t = function () {

    Z(this, 1),
    this.d = 2,
    this.q = null
},
t.v = function () {

    Z(this, 2),
    this.d = 1
},
t.w = function () {

    Z(this, 1),
    this.d = q;
    var e = !1,
    t = [h = this.j[0],
        n = this.j[1],
        s = this.j[2]];
    if (0   == =  h  &&  0   == =  n  &&  0   == =  s) {

        for (var n = [-2e150, -2e150, -2e150], a = [2e150, 2e150, 2e150], s = [], l = [], h = (e = this.b.c).e; h  ! ==   e; h = h.e)
        for (var u = 0; 3 > u; ++u) {

            var g = h.g[u];
            g < a[u]  &&  (a[u] = g, l[u] = h),
            g > n[u]  &&  (n[u] = g, s[u] = h)
        }
    if (h = 0, n[1] - a[1] > n[0] - a[0]  &&  (h = 1), n[2] - a[2] > n[h] - a[h]  &&  (h = 2), a[h]  >=  n[h]) t[0] = 0,
    t[1] = 0,
    t[2] = 1;
    else {

        for (n = 0, a = l[h], s = s[h], l = [0, 0, 0], a = [a.g[0] - s.g[0], a.g[1] - s.g[1], a.g[2] - s.g[2]], u = [0, 0, 0], h = e.e; h  ! ==   e; h = h.e) u[0] = h.g[0] - s.g[0],
        u[1] = h.g[1] - s.g[1],
        u[2] = h.g[2] - s.g[2],
        l[0] = a[1] * u[2] - a[2] * u[1],
        l[1] = a[2] * u[0] - a[0] * u[2],
        l[2] = a[0] * u[1] - a[1] * u[0],
        (g = l[0] * l[0] + l[1] * l[1] + l[2] * l[2]) > n  &&  (n = g, t[0] = l[0], t[1] = l[1], t[2] = l[2]);
        0  >=  n  &&  (t[0] = t[1] = t[2] = 0, t[v(a)] = 1)
    }
e = !0
}
for (l = v(t), h = this.b.c, n = (l + 1) % 3, s = (l + 2) % 3, l = 0 < t[l] ? 1 : -1, t = h.e; t  ! ==   h; t = t.e) t.b = t.g[n],
t.a = l * t.g[s];
if (e) {

    for (t = 0, h = (e = this.b.a).b; h  ! ==   e; h = h.b)
    if (!(0  >=  (n = h.a).f))
    do {

        t  +=  (n.a.b - n.b.a.b) * (n.a.a + n.b.a.a),
        n = n.e
    } while (n  ! ==   h.a);
if (0 > t)
for (e = (t = this.b.c).e; e  ! ==   t; e = e.e) e.a = -e.a
}
for (this.n = !1, h = (t = this.b.b).h; h  ! ==   t; h = e) e = h.h,
n = h.e,
o(h.a, h.b.a)  &&  h.e.e  ! ==   h  &&  (B(this, n, h), p(h), n = (h = n).e),
n.e   == =  h  &&  (n  ! ==   h  &&  (n  ! ==   e  &&  n  ! ==   e.b  ||  (e = e.h), p(n)), h  ! ==   e  &&  h  ! ==   e.b  ||  (e = e.h), p(h));
for (this.e = t = new oe, h = (e = this.b.c).e; h  ! ==   e; h = h.e) h.h = ie(t, h);
for (function (e) {

    e.d = [];
    for (var t = 0; t < e.a; t++) e.d[t] = t;
    e.d.sort(function (e) {

        return function (t, o) {

            return i(e[t], e[o]) ? 1 : -1
        }
}(e.c)), e.e = !0,
function (e) {

    for (var t = e.a; 1  <=  t; --t) ce(e, t);
    e.h = !0
}(e.b)
}(t), this.f = new V(this), N(this, -b), N(this, b); null  ! ==   (t = ne(this.e));) {

for (; ;) {

    e: if (h = this.e, 0   == =  h.a) e = se(h.b);
    elseif(e = h.c[h.d[h.a - 1]], 0  ! ==   h.b.a  &&  (h = se(h.b), i(h, e))) {

        e = h;
        break e
    }
if (null   == =  e  ||  !o(e, t)) break;
e = ne(this.e),
B(this, t.c, e.c)
}
z(this, t)
}
for (this.a = this.f.a.a.b.a.a, t = 0; null  ! ==   (e = this.f.a.a.b);) e.h  ||  ++t,
I(e);
for (this.f = null, (t = this.e).b = null, t.d = null, this.e = t.c = null, h = (t = this.b).a.b; h  ! ==   t.a; h = e) e = h.b,
(h = h.a).e.e   == =  h  &&  (T(h.c, h), p(h));
if (!this.n) {

    if (t = this.b, this.m)
    for (h = t.b.h; h  ! ==   t.b; h = e) e = h.h,
    h.b.d.c  ! ==   h.d.c ? h.f = h.d.c ? 1 : -1 : p(h);
    else
    for (h = t.a.b; h  ! ==   t.a; h = e)
    if (e = h.b, h.c) {

        for (h = h.a; i(h.b.a, h.a); h = h.c.b);
        for (; i(h.a, h.b.a); h = h.e);
        for (n = h.c.b, s = void 0; h.e  ! ==   n;)
        if (i(h.b.a, n.a)) {

            for (; n.e  ! ==   h  &&  (c(n.e)  ||  0  >=  r(n.a, n.b.a, n.e.b.a));) n = (s = m(n.e, n)).b;
            n = n.c.b
        } else {

        for (; n.e  ! ==   h  &&  (d(h.c.b)  ||  0  <=  r(h.b.a, h.a, h.c.b.a));) h = (s = m(h, h.c.b)).b;
        h = h.e
    }
for (; n.e.e  ! ==   h;) n = (s = m(n.e, n)).b
} if (this.h  ||  this.i  ||  this.k  ||  this.l)
if (this.m) {

    for (e = (t = this.b).a.b; e  ! ==   t.a; e = e.b)
    if (e.c) {

        this.h  &&  this.h(2, this.c),
        h = e.a;
        do {

            this.k  &&  this.k(h.a.d, this.c),
            h = h.e
        } while (h  ! ==   e.a);
    this.i  &&  this.i(this.c)
}
} else {

for (t = this.b, e = !!this.l, h = !1, n = -1, s = t.a.d; s  ! ==   t.a; s = s.d)
if (s.c) {

    h  ||  (this.h  &&  this.h(4, this.c), h = !0),
    l = s.a;
    do {

        e  &&  n  ! ==   (a = l.b.d.c ? 0 : 1)  &&  (n = a, this.l  &&  this.l(!!n, this.c)),
        this.k  &&  this.k(l.a.d, this.c),
        l = l.e
    } while (l  ! ==   s.a)
}
h  &&  this.i  &&  this.i(this.c)
}
if (this.r) {

    for (h = (t = this.b).a.b; h  ! ==   t.a; h = e)
    if (e = h.b, !h.c) {

        s = (n = h.a).e,
        l = void 0;
        do {

            s = (l = s).e,
            l.d = null,
            null   == =  l.b.d  &&  (l.c   == =  l ? E(l.a, null) : (l.a.c = l.c, _(l, Q(l))), (a = l.b).c   == =  a ? E(a.a, null) : (a.a.c = a.c, _(a, Q(a))), P(l))
        } while (l  ! ==   n);
    n = h.d,
    (h = h.b).d = n,
    n.b = h
}
return this.r(this.b),
void (this.c = this.b = null)
}
}
this.b = this.c = null
},
this.libtess = {

    GluTesselator: X,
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
X.prototype.gluDeleteTess = X.prototype.x,
X.prototype.gluTessProperty = X.prototype.B,
X.prototype.gluGetTessProperty = X.prototype.y,
X.prototype.gluTessNormal = X.prototype.A,
X.prototype.gluTessCallback = X.prototype.z,
X.prototype.gluTessVertex = X.prototype.C,
X.prototype.gluTessBeginPolygon = X.prototype.u,
X.prototype.gluTessBeginContour = X.prototype.t,
X.prototype.gluTessEndContour = X.prototype.v,
X.prototype.gluTessEndPolygon = X.prototype.w,
e.exports = this.libtess
}

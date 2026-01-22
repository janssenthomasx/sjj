/**
 * Module: module_8997
 * Original ID: 8997
 */

t => {

    "use strict";

    function r(t, r, n) {

        n = n  ||  2;
        var o,
        a,
        s,
        u,
        h,
        d,
        p,
        f = r  &&  r.length,
        m = f ? r[0] * n : t.length,
        g = e(t, 0, m, n, !0),
        x = [];
        if (!g  ||  g.next   == =  g.prev) return x;
        if (f  &&  (g = function(t, r, n, i) {

            var o, a, s, u = [];
            for (o = 0, a = r.length; o < a; o++)(s = e(t, r[o] * i, o < a - 1 ? r[o + 1] * i : t.length, i, !1))   == =  s.next  &&  (s.steiner = !0), u.push(v(s));
            for (u.sort(l), o = 0; o < u.length; o++) n = c(u[o], n);
            return n
        }(t, r, g, n)), t.length > 80 * n) {

        o = s = t[0],
        a = u = t[1];
        for (var y = n; y < m; y  +=  n)(h = t[y]) < o  &&  (o = h),
        (d = t[y + 1]) < a  &&  (a = d),
        h > s  &&  (s = h),
        d > u  &&  (u = d);
        p = 0  ! ==   (p = Math.max(s - o, u - a)) ? 32767 / p : 0
    }
return i(g, x, n, o, a, p, 0),
x
}

function e(t, r, e, n, i) {

    var o,
    a;
    if (i   == =  A(t, r, e, n) > 0)
    for (o = r; o < e; o  +=  n) a = E(o, t[o], t[o + 1], a);
    else
    for (o = e - n; o  >=  r; o  -=  n) a = E(o, t[o], t[o + 1], a);
    return a  &&  g(a, a.next)  &&  (T(a), a = a.next),
    a
}

function n(t, r) {

    if (!t) return t;
    r  ||  (r = t);
    var e,
    n = t;
    do {

        if (e = !1, n.steiner  ||  !g(n, n.next)  &&  0  ! ==   m(n.prev, n, n.next)) n = n.next;
        else {

            if (T(n), (n = r = n.prev)   == =  n.next) break;
            e = !0
        }
} while (e  ||  n  ! ==   r);
return r
}

function i(t, r, e, l, c, h, v) {

    if (t) {

        !v  &&  h  &&  function(t, r, e, n) {

            var i = t;
            do {

                0   == =  i.z  &&  (i.z = d(i.x, i.y, r, e, n)),
                i.prevZ = i.prev,
                i.nextZ = i.next,
                i = i.next
            } while (i  ! ==   t);
        i.prevZ.nextZ = null,
        i.prevZ = null,
        function(t) {

            var r,
            e,
            n,
            i,
            o,
            a,
            s,
            u,
            l = 1;
            do {

                for (e = t, t = null, o = null, a = 0; e;) {

                    for (a++, n = e, s = 0, r = 0; r < l  &&  (s++, n = n.nextZ); r++);
                    for (u = l; s > 0  ||  u > 0  &&  n;) 0  ! ==   s  &&  (0   == =  u  ||  !n  ||  e.z  <=  n.z) ? (i = e, e = e.nextZ, s--) : (i = n, n = n.nextZ, u--),
                    o ? o.nextZ = i : t = i,
                    i.prevZ = o,
                    o = i;
                    e = n
                }
            o.nextZ = null,
            l  *=  2
        } while (a > 1)
}(i)
}(t, l, c, h);
for (var p, f, m = t; t.prev  ! ==   t.next;)
if (p = t.prev, f = t.next, h ? a(t, l, c, h) : o(t)) r.push(p.i / e | 0),
r.push(t.i / e | 0),
r.push(f.i / e | 0),
T(t),
t = f.next,
m = f.next;
else if ((t = f)   == =  m) {

    v ? 1   == =  v ? i(t = s(n(t), r, e), r, e, l, c, h, 2) : 2   == =  v  &&  u(t, r, e, l, c, h) : i(n(t), r, e, l, c, h, 1);
    break
}
}
}

function o(t) {

    var r = t.prev,
    e = t,
    n = t.next;
    if (m(r, e, n)  >=  0) return !1;
    for (var i = r.x, o = e.x, a = n.x, s = r.y, u = e.y, l = n.y, c = i < o ? i < a ? i : a : o < a ? o : a, h = s < u ? s < l ? s : l : u < l ? u : l, d = i > o ? i > a ? i : a : o > a ? o : a, v = s > u ? s > l ? s : l : u > l ? u : l, f = n.next; f  ! ==   r;) {

        if (f.x  >=  c  &&  f.x  <=  d  &&  f.y  >=  h  &&  f.y  <=  v  &&  p(i, s, o, u, a, l, f.x, f.y)  &&  m(f.prev, f, f.next)  >=  0) return !1;
        f = f.next
    }
return !0
}

function a(t, r, e, n) {

    var i = t.prev,
    o = t,
    a = t.next;
    if (m(i, o, a)  >=  0) return !1;
    for (var s = i.x, u = o.x, l = a.x, c = i.y, h = o.y, v = a.y, f = s < u ? s < l ? s : l : u < l ? u : l, g = c < h ? c < v ? c : v : h < v ? h : v, x = s > u ? s > l ? s : l : u > l ? u : l, y = c > h ? c > v ? c : v : h > v ? h : v, w = d(f, g, r, e, n), b = d(x, y, r, e, n), _ = t.prevZ, E = t.nextZ; _  &&  _.z  >=  w  &&  E  &&  E.z  <=  b;) {

        if (_.x  >=  f  &&  _.x  <=  x  &&  _.y  >=  g  &&  _.y  <=  y  &&  _  ! ==   i  &&  _  ! ==   a  &&  p(s, c, u, h, l, v, _.x, _.y)  &&  m(_.prev, _, _.next)  >=  0) return !1;
        if (_ = _.prevZ, E.x  >=  f  &&  E.x  <=  x  &&  E.y  >=  g  &&  E.y  <=  y  &&  E  ! ==   i  &&  E  ! ==   a  &&  p(s, c, u, h, l, v, E.x, E.y)  &&  m(E.prev, E, E.next)  >=  0) return !1;
        E = E.nextZ
    }
for (; _  &&  _.z  >=  w;) {

    if (_.x  >=  f  &&  _.x  <=  x  &&  _.y  >=  g  &&  _.y  <=  y  &&  _  ! ==   i  &&  _  ! ==   a  &&  p(s, c, u, h, l, v, _.x, _.y)  &&  m(_.prev, _, _.next)  >=  0) return !1;
    _ = _.prevZ
}
for (; E  &&  E.z  <=  b;) {

    if (E.x  >=  f  &&  E.x  <=  x  &&  E.y  >=  g  &&  E.y  <=  y  &&  E  ! ==   i  &&  E  ! ==   a  &&  p(s, c, u, h, l, v, E.x, E.y)  &&  m(E.prev, E, E.next)  >=  0) return !1;
    E = E.nextZ
}
return !0
}

function s(t, r, e) {

    var i = t;
    do {

        var o = i.prev,
        a = i.next.next;
        !g(o, a)  &&  x(o, i, i.next, a)  &&  b(o, a)  &&  b(a, o)  &&  (r.push(o.i / e | 0), r.push(i.i / e | 0), r.push(a.i / e | 0), T(i), T(i.next), i = t = a),
        i = i.next
    } while (i  ! ==   t);
return n(i)
}

function u(t, r, e, o, a, s) {

    var u = t;
    do {

        for (var l = u.next.next; l  ! ==   u.prev;) {

            if (u.i  ! ==   l.i  &&  f(u, l)) {

                var c = _(u, l);
                return u = n(u, u.next),
                c = n(c, c.next),
                i(u, r, e, o, a, s, 0),
                void i(c, r, e, o, a, s, 0)
            }
        l = l.next
    }
u = u.next
} while (u  ! ==   t)
}

function l(t, r) {

    return t.x - r.x
}

function c(t, r) {

    var e = function(t, r) {

        var e,
        n = r,
        i = t.x,
        o = t.y,
        a = -1 / 0;
        do {

            if (o  <=  n.y  &&  o  >=  n.next.y  &&  n.next.y  ! ==   n.y) {

                var s = n.x + (o - n.y) * (n.next.x - n.x) / (n.next.y - n.y);
                if (s  <=  i  &&  s > a  &&  (a = s, e = n.x < n.next.x ? n : n.next, s   == =  i)) return e
            }
        n = n.next
    } while (n  ! ==   r);
if (!e) return null;
var u,
l = e,
c = e.x,
d = e.y,
v = 1 / 0;
n = e;
do {

    i  >=  n.x  &&  n.x  >=  c  &&  i  ! ==   n.x  &&  p(o < d ? i : a, o, c, d, o < d ? a : i, o, n.x, n.y)  &&  (u = Math.abs(o - n.y) / (i - n.x), b(n, t)  &&  (u < v  ||  u   == =  v  &&  (n.x > e.x  ||  n.x   == =  e.x  &&  h(e, n)))  &&  (e = n, v = u)),
    n = n.next
} while (n  ! ==   l);
return e
}(t, r);
if (!e) return r;
var i = _(e, t);
return n(i, i.next),
n(e, e.next)
}

function h(t, r) {

    return m(t.prev, t, r.prev) < 0  &&  m(r.next, t, t.next) < 0
}

function d(t, r, e, n, i) {

    return (t = 1431655765 & ((t = 858993459 & ((t = 252645135 & ((t = 16711935 & ((t = (t - e) * i | 0) | t << 8)) | t << 4)) | t << 2)) | t << 1)) | (r = 1431655765 & ((r = 858993459 & ((r = 252645135 & ((r = 16711935 & ((r = (r - n) * i | 0) | r << 8)) | r << 4)) | r << 2)) | r << 1)) << 1
}

function v(t) {

    var r = t,
    e = t;
    do {

        (r.x < e.x  ||  r.x   == =  e.x  &&  r.y < e.y)  &&  (e = r),
        r = r.next
    } while (r  ! ==   t);
return e
}

function p(t, r, e, n, i, o, a, s) {

    return (i - a) * (r - s)  >=  (t - a) * (o - s)  &&  (t - a) * (n - s)  >=  (e - a) * (r - s)  &&  (e - a) * (o - s)  >=  (i - a) * (n - s)
}

function f(t, r) {

    return t.next.i  ! ==   r.i  &&  t.prev.i  ! ==   r.i  &&  ! function(t, r) {

        var e = t;
        do {

            if (e.i  ! ==   t.i  &&  e.next.i  ! ==   t.i  &&  e.i  ! ==   r.i  &&  e.next.i  ! ==   r.i  &&  x(e, e.next, t, r)) return !0;
            e = e.next
        } while (e  ! ==   t);
    return !1
}(t, r)  &&  (b(t, r)  &&  b(r, t)  &&  function(t, r) {

var e = t,
n = !1,
i = (t.x + r.x) / 2,
o = (t.y + r.y) / 2;
do {

    e.y > o  !=  e.next.y > o  &&  e.next.y  ! ==   e.y  &&  i < (e.next.x - e.x) * (o - e.y) / (e.next.y - e.y) + e.x  &&  (n = !n), e = e.next
} while (e  ! ==   t);
return n
}(t, r)  &&  (m(t.prev, t, r.prev)  ||  m(t, r.prev, r))  ||  g(t, r)  &&  m(t.prev, t, t.next) > 0  &&  m(r.prev, r, r.next) > 0)
}

function m(t, r, e) {

    return (r.y - t.y) * (e.x - r.x) - (r.x - t.x) * (e.y - r.y)
}

function g(t, r) {

    return t.x   == =  r.x  &&  t.y   == =  r.y
}

function x(t, r, e, n) {

    var i = w(m(t, r, e)),
    o = w(m(t, r, n)),
    a = w(m(e, n, t)),
    s = w(m(e, n, r));
    return i  ! ==   o  &&  a  ! ==   s  ||  !(0  ! ==   i  ||  !y(t, e, r))  ||  !(0  ! ==   o  ||  !y(t, n, r))  ||  !(0  ! ==   a  ||  !y(e, t, n))  ||  !(0  ! ==   s  ||  !y(e, r, n))
}

function y(t, r, e) {

    return r.x  <=  Math.max(t.x, e.x)  &&  r.x  >=  Math.min(t.x, e.x)  &&  r.y  <=  Math.max(t.y, e.y)  &&  r.y  >=  Math.min(t.y, e.y)
}

function w(t) {

    return t > 0 ? 1 : t < 0 ? -1 : 0
}

function b(t, r) {

    return m(t.prev, t, t.next) < 0 ? m(t, r, t.next)  >=  0  &&  m(t, t.prev, r)  >=  0 : m(t, r, t.prev) < 0  ||  m(t, t.next, r) < 0
}

function _(t, r) {

    var e = new S(t.i, t.x, t.y),
    n = new S(r.i, r.x, r.y),
    i = t.next,
    o = r.prev;
    return t.next = r,
    r.prev = t,
    e.next = i,
    i.prev = e,
    n.next = e,
    e.prev = n,
    o.next = n,
    n.prev = o,
    n
}

function E(t, r, e, n) {

    var i = new S(t, r, e);
    return n ? (i.next = n.next, i.prev = n, n.next.prev = i, n.next = i) : (i.prev = i, i.next = i),
    i
}

function T(t) {

    t.next.prev = t.prev,
    t.prev.next = t.next,
    t.prevZ  &&  (t.prevZ.nextZ = t.nextZ),
    t.nextZ  &&  (t.nextZ.prevZ = t.prevZ)
}

function S(t, r, e) {

    this.i = t,
    this.x = r,
    this.y = e,
    this.prev = null,
    this.next = null,
    this.z = 0,
    this.prevZ = null,
    this.nextZ = null,
    this.steiner = !1
}

function A(t, r, e, n) {

    for (var i = 0, o = r, a = e - n; o < e; o  +=  n) i  +=  (t[a] - t[o]) * (t[o + 1] + t[a + 1]),
    a = o;
    return i
}
t.exports = r,
t.exports.default = r,
r.deviation = function(t, r, e, n) {

    var i = r  &&  r.length,
    o = i ? r[0] * e : t.length,
    a = Math.abs(A(t, 0, o, e));
    if (i)
    for (var s = 0, u = r.length; s < u; s++) {

        var l = r[s] * e,
        c = s < u - 1 ? r[s + 1] * e : t.length;
        a  -=  Math.abs(A(t, l, c, e))
    }
var h = 0;
for (s = 0; s < n.length; s  +=  3) {

    var d = n[s] * e,
    v = n[s + 1] * e,
    p = n[s + 2] * e;
    h  +=  Math.abs((t[d] - t[p]) * (t[v + 1] - t[d + 1]) - (t[d] - t[v]) * (t[p + 1] - t[d + 1]))
}
return 0   == =  a  &&  0   == =  h ? 0 : Math.abs((h - a) / a)
},
r.flatten = function(t) {

    for (var r = t[0][0].length, e = {

        vertices: [],
        holes: [],
        dimensions: r
    }, n = 0, i = 0; i < t.length; i++) {

    for (var o = 0; o < t[i].length; o++)
    for (var a = 0; a < r; a++) e.vertices.push(t[i][o][a]);
    i > 0  &&  (n  +=  t[i - 1].length, e.holes.push(n))
}
return e
}
}

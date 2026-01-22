/**
 * Module: X
 * Original ID: 50298
 * Exports: X, Y
 */

(e, t, o) => {

    "use strict";
    o.r(t),
    o.d(t, {

        getPolylines: () => H,
        pathBBox: () => I,
        transformPath: () => w,
        transformSvgPath: () => D
    }),
o(60537),
o(25921),
o(16950),
o(58206),
o(44122),
o(63267),
o(61227),
o(4968);
const i = Object.prototype.toString,
n = "hasOwnProperty",
r = parseFloat,
a = Math,
s = a.PI,
l = a.max,
c = a.min,
d = a.abs,
h = /,
?([achlmqrstvxz]),
?/gi,
u = /([a-z])[\s,
]*((-?\d*\.?\d*(?:e[\-+]?\d+)?[\s]*, ?[\s]*)+)/gi,
g = /(-?\d*\.?\d*(?:e[\-+]?\d+)?)[\x09\x0a\x0b\x0c\x0d\x20\xa0\u1680\u180e\u2000\u2001\u2002\u2003\u2004\u2005\u2006\u2007\u2008\u2009\u200a\u202f\u205f\u3000\u2028\u2029]*,
?[\x09\x0a\x0b\x0c\x0d\x20\xa0\u1680\u180e\u2000\u2001\u2002\u2003\u2004\u2005\u2006\u2007\u2008\u2009\u200a\u202f\u205f\u3000\u2028\u2029]*/gi;

function p(e, t) {

    return "finite"  ==  (t = String.prototype.toLowerCase.call(t)) ? isFinite(e) : !("array"  !=  t  ||  !(e instanceof Array  ||  Array.isArray  &&  Array.isArray(e)))  ||  "null"  ==  t  &&  null   == =  e  ||  t   == =  typeof e  &&  null  ! ==   e  ||  "object"  ==  t  &&  e   == =  Object(e)  ||  i.call(e).slice(8, -1).toLowerCase()  ==  t
}

function f(e) {

    if ("function"  ==  typeof e  ||  Object(e)  ! ==   e) return e;
    const t = new e.constructor;
    for (const o in e) e[n](o)  &&  (t[o] = f(e[o]));
    return t
}

function m() {

    return this.join(", ").replace(h, "$1")
}

function y(e) {

    const t = y.ps = y.ps  ||  {
    };
return t[e] ? t[e].sleep = 100 : t[e] = {

    sleep: 100
},
setTimeout((function () {

    for (const o in t) t[n](o)  &&  o  !=  e  &&  (t[o].sleep--, !t[o].sleep  &&  delete t[o])
})),
t[e]
}

function _(e, t, o, i) {

    return {

        x: e,
        y: t,
        width: o,
        height: i,
        w: o,
        h: i,
        x2: e + o,
        y2: t + i,
        cx: e + .5 * o,
        cy: t + .5 * i
    }
}

function C(e) {

    const t = f(e);
    return t.toString = m.bind(t),
    t
}

function S(e, t, o, i) {

    return null  ==  i  &&  (i = o),
    [
        ["M",
            e,
            t],
        ["m",
            0,
            -i],
        ["a",
            o,
            i,
            0,
            1,
            1,
            0,
            2 * i],
        ["a",
            o,
            i,
            0,
            1,
            1,
            0,
            -2 * i],
        ["z"]
    ]
}

function P(e) {

    const t = y(e);
    if (t.abs) return C(t.abs);
    if (p(e, "array")  &&  p(e  &&  e[0], "array")  ||  (e = function (e) {

        if (!e) return null;
        const t = y(e);
        if (t.arr) return C(t.arr);
        let o = {

            a: 7,
            c: 6,
            o: 2,
            h: 1,
            l: 2,
            m: 2,
            r: 4,
            q: 4,
            s: 4,
            t: 2,
            v: 1,
            u: 3,
            z: 0
        },
    i = [];
    return p(e, "array")  &&  p(e[0], "array")  &&  (i = C(e)), i.length  ||  String(e).replace(u, (function (e, t, n) {

        let r = [],
        a = t.toLowerCase();
        if (n.replace(g, (function (e, t) {

            t  &&  r.push(+t)
        })), "m"  ==  a  &&  r.length > 2  &&  (i.push([t].concat(r.splice(0, 2))), a = "l", t = "m"  ==  t ? "l" : "L"), "o"  ==  a  &&  1  ==  r.length  &&  i.push([t, r[0]]), "r"  ==  a) i.push([t].concat(r));
    else
    for (; r.length  >=  o[a]  &&  (i.push([t].concat(r.splice(0, o[a]))), o[a]););
})), i.toString = m.bind(i), t.arr = C(i), i
}(e)), !e  ||  !e.length) return [
["M",
    0,
    0]
];
let o,
i = [],
n = 0,
r = 0,
a = 0,
s = 0,
l = 0;
"M"  ==  e[0][0]  &&  (n = +e[0][1], r = +e[0][2], a = n, s = r, l++, i[0] = ["M", n, r]);
const c = 3  ==  e.length  &&  "M"  ==  e[0][0]  &&  "R"  ==  e[1][0].toUpperCase()  &&  "Z"  ==  e[2][0].toUpperCase();
for (var d, h, f = l, _ = e.length; f < _; f++) {

    if (i.push(d = []), o = (h = e[f])[0], o  !=  o.toUpperCase()) switch (d[0] = o.toUpperCase(), d[0]) {

        case "A":
        d[1] = h[1],
        d[2] = h[2],
        d[3] = h[3],
        d[4] = h[4],
        d[5] = h[5],
        d[6] = +h[6] + n,
        d[7] = +h[7] + r;
        break;
        case "V":
        d[1] = +h[1] + r;
        break;
        case "H":
        d[1] = +h[1] + n;
        break;
        case "R":
        for (var P = [n, r].concat(h.slice(1)), E = 2, M = P.length; E < M; E++) P[E] = +P[E] + n,
        P[++E] = +P[E] + r;
        i.pop(),
        i = i.concat(x(P, c));
        break;
        case "O":
        i.pop(),
        (P = S(n, r, h[1], h[2])).push(P[0]),
        i = i.concat(P);
        break;
        case "U":
        i.pop(),
        i = i.concat(S(n, r, h[1], h[2], h[3])),
        d = ["U"].concat(i[i.length - 1].slice(-2));
        break;
        case "M":
        a = +h[1] + n,
        s = +h[2] + r;
        default:
        for (E = 1, M = h.length; E < M; E++) d[E] = +h[E] + (E % 2 ? n : r)
    } else if ("R"  ==  o) P = [n,
    r].concat(h.slice(1)),
i.pop(),
i = i.concat(x(P, c)),
d = ["R"].concat(h.slice(-2));
else if ("O"  ==  o) i.pop(),
(P = S(n, r, h[1], h[2])).push(P[0]),
i = i.concat(P);
else if ("U"  ==  o) i.pop(),
i = i.concat(S(n, r, h[1], h[2], h[3])),
d = ["U"].concat(i[i.length - 1].slice(-2));
else
for (let e = 0, t = h.length; e < t; e++) d[e] = h[e];
if (o = o.toUpperCase(), "O"  !=  o) switch (d[0]) {

    case "Z":
    n = +a,
    r = +s;
    break;
    case "H":
    n = d[1];
    break;
    case "V":
    r = d[1];
    break;
    case "M":
    a = d[d.length - 2],
    s = d[d.length - 1];
    default:
    n = d[d.length - 2],
    r = d[d.length - 1]
}
}
return i.toString = m.bind(i),
t.abs = C(i),
i
}

function E(e, t, o, i) {

    return [e,
        t,
        o,
        i,
        o,
        i]
}

function M(e, t, o, i, n, r) {

    const a = 1 / 3,
    s = 2 / 3;
    return [a * e + s * o,
        a * t + s * i,
        a * n + s * o,
        a * r + s * i,
        n,
        r]
}

function v(e, t, o, i, r, l, c, h, u, g) {

    let p,
    f = 120 * s / 180,
    m = s / 180 * (+r  ||  0),
    y = [],
    _ = (C = function (e, t, o) {

        return {

            x: e * a.cos(o) - t * a.sin(o),
            y: e * a.sin(o) + t * a.cos(o)
        }
}, function e() {

const t = Array.prototype.slice.call(arguments, 0),
o = t.join("␀"),
i = e.cache = e.cache  ||  {
},
r = e.count = e.count  ||  [];
return i[n](o) ? (function (e, t) {

    for (let o = 0, i = e.length; o < i; o++)
    if (e[o]   == =  t) return e.push(e.splice(o, 1)[0])
}(r, o), i[o]) : (r.length  >=  1e3  &&  delete i[r.shift()], r.push(o), i[o] = C.apply(void 0, t), i[o])
});
var C;
if (!o  ||  !i) return [e,
    t,
    h,
    u,
    h,
    u];
if (g) T = g[0],
x = g[1],
M = g[2],
b = g[3];
else {

    p = _(e, t, -m),
    e = p.x,
    t = p.y,
    p = _(h, u, -m),
    h = p.x,
    u = p.y,
    a.cos(s / 180 * r),
    a.sin(s / 180 * r);
    const n = (e - h) / 2,
    g = (t - u) / 2;
    let f = n * n / (o * o) + g * g / (i * i);
    f > 1  &&  (f = a.sqrt(f), o  *=  f, i  *=  f);
    var S = o * o,
    P = i * i,
    E = (l  ==  c ? -1 : 1) * a.sqrt(d((S * P - S * g * g - P * n * n) / (S * g * g + P * n * n))),
    M = E * o * g / i + (e + h) / 2,
    b = E * -i * n / o + (t + u) / 2,
    T = a.asin(((t - b) / i).toFixed(9)),
    x = a.asin(((u - b) / i).toFixed(9));
    (T = e < M ? s - T : T) < 0  &&  (T = 2 * s + T),
    (x = h < M ? s - x : x) < 0  &&  (x = 2 * s + x),
    c  &&  T > x  &&  (T  -=  2 * s),
    !c  &&  x > T  &&  (x  -=  2 * s)
}
let I = x - T;
if (d(I) > f) {

    const e = x,
    t = h,
    n = u;
    x = T + f * (c  &&  x > T ? 1 : -1),
    y = v(h = M + o * a.cos(x), u = b + i * a.sin(x), o, i, r, 0, c, t, n, [x, e, M, b])
}
I = x - T;
const w = a.cos(T),
D = a.sin(T),
H = a.cos(x),
O = a.sin(x),
L = a.tan(I / 4),
F = 4 / 3 * o * L,
R = 4 / 3 * i * L,
A = [e,
    t],
B = [e + F * D,
    t - R * w],
U = [h + F * O,
    u - R * H],
k = [h,
    u];
if (B[0] = 2 * A[0] - B[0], B[1] = 2 * A[1] - B[1], g) return [B,
    U,
    k].concat(y);
{

    y = [B,
        U,
        k].concat(y).join().split(", ");
    const e = [];
    for (let t = 0, o = y.length; t < o; t++) e[t] = t % 2 ? _(y[t - 1], y[t], m).y : _(y[t], y[t + 1], m).x;
    return e
}
}

function b(e, t, o, i, n, r, s, h) {

    let u,
    g,
    p,
    f,
    m,
    y,
    _,
    C,
    S = [],
    P = [
        [],
        []
    ];
for (let l = 0; l < 2; ++l)
if (0  ==  l ? (g = 6 * e - 12 * o + 6 * n, u = -3 * e + 9 * o - 9 * n + 3 * s, p = 3 * o - 3 * e) : (g = 6 * t - 12 * i + 6 * r, u = -3 * t + 9 * i - 9 * r + 3 * h, p = 3 * i - 3 * t), d(u) < 1e-12) {

    if (d(g) < 1e-12) continue;
    f = -p / g,
    0 < f  &&  f < 1  &&  S.push(f)
} else _ = g * g - 4 * p * u,
C = a.sqrt(_),
_ < 0  ||  (m = (-g + C) / (2 * u), 0 < m  &&  m < 1  &&  S.push(m), y = (-g - C) / (2 * u), 0 < y  &&  y < 1  &&  S.push(y));
let E,
M = S.length,
v = M;
for (; M--;) f = S[M],
E = 1 - f,
P[0][M] = E * E * E * e + 3 * E * E * f * o + 3 * E * f * f * n + f * f * f * s,
P[1][M] = E * E * E * t + 3 * E * E * f * i + 3 * E * f * f * r + f * f * f * h;
return P[0][v] = e,
P[1][v] = t,
P[0][v + 1] = s,
P[1][v + 1] = h,
P[0].length = P[1].length = v + 2,
{

    min: {

        x: c.apply(0, P[0]),
        y: c.apply(0, P[1])
    },
max: {

    x: l.apply(0, P[0]),
    y: l.apply(0, P[1])
}
}
}

function T(e, t) {

    const o = !t  &&  y(e);
    if (!t  &&  o.curve) return C(o.curve);
    for (var i = P(e), n = t  &&  P(t), a = {

        x: 0,
        y: 0,
        bx: 0,
        by: 0,
        X: 0,
        Y: 0,
        qx: null,
        qy: null
    }, s = {

    x: 0,
    y: 0,
    bx: 0,
    by: 0,
    X: 0,
    Y: 0,
    qx: null,
    qy: null
}, c = function (e, t, o) {

let i, n;
if (!e) return ["C", t.x, t.y, t.x, t.y, t.x, t.y];
switch (!(e[0] in {

    T: 1,
    Q: 1
})  &&  (t.qx = t.qy = null), e[0]) {

case "M":
t.X = e[1], t.Y = e[2];
break;
case "A":
e = ["C"].concat(v.apply(0, [t.x, t.y].concat(e.slice(1))));
break;
case "S":
"C"  ==  o  ||  "S"  ==  o ? (i = 2 * t.x - t.bx, n = 2 * t.y - t.by) : (i = t.x, n = t.y), e = ["C", i, n].concat(e.slice(1));
break;
case "T":
"Q"  ==  o  ||  "T"  ==  o ? (t.qx = 2 * t.x - t.qx, t.qy = 2 * t.y - t.qy) : (t.qx = t.x, t.qy = t.y), e = ["C"].concat(M(t.x, t.y, t.qx, t.qy, e[1], e[2]));
break;
case "Q":
t.qx = e[1], t.qy = e[2], e = ["C"].concat(M(t.x, t.y, e[1], e[2], e[3], e[4]));
break;
case "L":
e = ["C"].concat(E(t.x, t.y, e[1], e[2]));
break;
case "H":
e = ["C"].concat(E(t.x, t.y, e[1], t.y));
break;
case "V":
e = ["C"].concat(E(t.x, t.y, t.x, e[1]));
break;
case "Z":
e = ["C"].concat(E(t.x, t.y, t.X, t.Y))
}
return e
}, d = function (e, t) {

if (e[t].length > 7) {

    e[t].shift();
    const o = e[t];
    for (; o.length;) u[t] = "A", n  &&  (g[t] = "A"), e.splice(t++, 0, ["C"].concat(o.splice(0, 6)));
    e.splice(t, 1), _ = l(i.length, n  &&  n.length  ||  0)
}
}, h = function (e, t, o, r, a) {

e  &&  t  &&  "M"  ==  e[a][0]  &&  "M"  !=  t[a][0]  &&  (t.splice(a, 0, ["M", r.x, r.y]), o.bx = 0, o.by = 0, o.x = e[a][1], o.y = e[a][2], _ = l(i.length, n  &&  n.length  ||  0))
}, u = [], g = [], p = "", f = "", m = 0, _ = l(i.length, n  &&  n.length  ||  0); m < _; m++) {

i[m]  &&  (p = i[m][0]),
"C"  !=  p  &&  (u[m] = p, m  &&  (f = u[m - 1])),
i[m] = c(i[m], a, f),
"A"  !=  u[m]  &&  "C"  ==  p  &&  (u[m] = "C"),
d(i, m),
n  &&  (n[m]  &&  (p = n[m][0]), "C"  !=  p  &&  (g[m] = p, m  &&  (f = g[m - 1])), n[m] = c(n[m], s, f), "A"  !=  g[m]  &&  "C"  ==  p  &&  (g[m] = "C"), d(n, m)),
h(i, n, a, s, m),
h(n, i, s, a, m);
const e = i[m],
t = n  &&  n[m],
o = e.length,
l = n  &&  t.length;
a.x = e[o - 2],
a.y = e[o - 1],
a.bx = r(e[o - 4])  ||  a.x,
a.by = r(e[o - 3])  ||  a.y,
s.bx = n  &&  (r(t[l - 4])  ||  s.x),
s.by = n  &&  (r(t[l - 3])  ||  s.y),
s.x = n  &&  t[l - 2],
s.y = n  &&  t[l - 1]
}
return n  ||  (o.curve = C(i)),
n ? [i,
    n] : i
}

function x(e, t) {

    const o = [];
    for (let i = 0, n = e.length; n - 2 * !t > i; i  +=  2) {

        const r = [{

                x: +e[i - 2],
                y: +e[i - 1]
            },
        {

            x: +e[i],
            y: +e[i + 1]
        },
    {

        x: +e[i + 2],
        y: +e[i + 3]
    },
{

    x: +e[i + 4],
    y: +e[i + 5]
}];
t ? i ? n - 4  ==  i ? r[3] = {

    x: +e[0],
    y: +e[1]
} : n - 2  ==  i  &&  (r[2] = {

x: +e[0],
y: +e[1]
}, r[3] = {

x: +e[2],
y: +e[3]
}) : r[0] = {

x: +e[n - 2],
y: +e[n - 1]
} : n - 4  ==  i ? r[3] = r[2] : i  ||  (r[0] = {

x: +e[i],
y: +e[i + 1]
}),
o.push(["C", (-r[0].x + 6 * r[1].x + r[2].x) / 6, (-r[0].y + 6 * r[1].y + r[2].y) / 6, (r[1].x + 6 * r[2].x - r[3].x) / 6, (r[1].y + 6 * r[2].y - r[3].y) / 6, r[2].x, r[2].y])
}
return o
}

function I(e) {

    const t = y(e);
    if (t.bbox) return f(t.bbox);
    if (!e) return _();
    let o,
    i = 0,
    n = 0,
    r = [],
    a = [];
    for (let t = 0, s = (e = T(e)).length; t < s; t++)
    if (o = e[t], "M"  ==  o[0]) i = o[1],
    n = o[2],
    r.push(i),
    a.push(n);
    else {

        const e = b(i, n, o[1], o[2], o[3], o[4], o[5], o[6]);
        r = r.concat(e.min.x, e.max.x),
        a = a.concat(e.min.y, e.max.y),
        i = o[5],
        n = o[6]
    }
const s = c.apply(0, r),
d = c.apply(0, a),
h = _(s, d, l.apply(0, r) - s, l.apply(0, a) - d);
return t.bbox = f(h),
h
}

function w(e, t) {

    return function (e, t) {

        if (!t  ||  !t.isMatrix3) return e;
        let o,
        i,
        n,
        r,
        a,
        s,
        l;
        e = T(e);
        const c = t.elements;
        for (n = 0, a = e.length; n < a; n++)
        for (l = e[n], r = 1, s = l.length; r < s; r  +=  2) o = l[r],
        i = l[r + 1],
        l[r] = c[0] * o + c[3] * i + c[6],
        l[r + 1] = c[1] * o + c[4] * i + c[7];
        return e
    }(e, t)
}

function D(e, t, o) {

    const i = (new THREE.Matrix3).translate(t.x, t.y),
    n = (new THREE.Matrix3).scale(o.x, o.y);
    return w(e, (new THREE.Matrix3).multiplyMatrices(n, i))
}

function H(e) {

    function t(e, t) {

        return Math.sqrt((e.x - t.x) * (e.x - t.x) + (e.y - t.y) * (e.y - t.y))
    }
const o = [];
let i = [],
n = [0,
    0];
return e.forEach((function (e) {

    switch (e[0]) {

        case "M":
        i.length > 0  &&  (o.push(i), i = []), n = [e[1], e[2]], i.push({

            x: e[1],
            y: e[2]
        });
    break;
    case "C":
    let r;
    const a = function (e, t) {

        const o = [];
        return o.push({

            x: e[0],
            y: e[1]
        }), o.push({

        x: t[1],
        y: t[2]
    }), o.push({

    x: t[3],
    y: t[4]
}), o.push({

x: t[5],
y: t[6]
}), o
}(n, e),
s = 100 * t(a[0], a[3]);
if (s > .01)
if (function (e) {

    const o = 100 * t(e[0], e[3]) * .05;
    return HSCore.Util.Math.isPointInLine(e[0], e[2], e[3], o)  &&  HSCore.Util.Math.isPointInLine(e[2], e[3], e[3], o)
}(a)) i.push(a[3]);
else {

    r = s > 30 ? 30 : s;
    for (let e = 1; e < r; e++) {

        const t = HSCore.Util.Math.findDotsAtSegment(a[0].x, a[0].y, a[1].x, a[1].y, a[2].x, a[2].y, a[3].x, a[3].y, e / r);
        i.push(t)
    }
i.push(a[3])
}
n = [e[5], e[6]]
}
})),
o.push(i),
o
}
}

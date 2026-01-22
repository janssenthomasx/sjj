/**
 * Module: PolygonUtil
 * Original ID: 37627
 * Exports: PolygonUtil
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PolygonUtil = void 0;
const o = 1e-6;
class i {

    static indexOffset(e, t, i) {

        t = Array.isArray(t) ? t.slice() : new Array(e.length).fill(t);
        const r = h(e[0], e[e.length - 1]);
        r  ||  (t[t.length - 1] = 0);
        let s = 0,
        l = 0,
        c = 0;
        for (s = 0; s < e.length; s++) l > 0  &&  h(e[l - 1], e[s])  ||  (t[l] = t[s], e[l++] = e[s]);
        for (; e.length > l;) e.pop(),
        t.pop();
        for (--l; l > 0  &&  h(e[l], e[0]);) e.pop(),
        --l;
        let u = 0;
        for (let o = 0; o < e.length; ++o) Math.abs(u) < Math.abs(t[o])  &&  (u = t[o]);
        for (let o = 0; o < e.length; ++o) t[o]  /=  u;
        const g = u > 0,
        p = u;
        for (l = 0; Math.abs(u) > o;) {

            if (null  !=  i)
            for (c = l, s = 0; s < e.length; s++) {

                if (0  ==  t[s]) continue;
                i.push(new a);
                const o = e[s];
                i[l].polygon.push(new THREE.Vector2(o.x, o.y));
                const n = e[(s + 1) % e.length];
                i[l].polygon.push(new THREE.Vector2(n.x, n.y)),
                i[l].delta = p - u,
                ++l
            }
        if (u  -=  d(e, t, Math.abs(u), r, g), null  !=  i)
        for (l = c, s = 0; s < e.length; s++) {

            if (0  ==  t[s]) continue;
            const o = e[s],
            n = e[(s + 1) % e.length];
            i[l].polygon.push(new THREE.Vector2(n.x, n.y)),
            i[l].polygon.push(new THREE.Vector2(o.x, o.y)),
            ++l
        }
    let f = 0;
    for (let i = 0, a = e.length - 1, s = 1; i < e.length; i++, s++) s  ==  e.length  &&  (s = 0),
    h(e[i], e[(i + 1) % e.length])  ||  r  &&  Math.abs(n(e[i], e[a], e[i], e[s])) < o  ||  !r  &&  0  !=  s  &&  0  !=  i  &&  Math.abs(n(e[i], e[a], e[i], e[s])) < o  ||  (t[f] = t[i], e[f] = e[i], a = f, ++f);
    for (; e.length > f;) e.pop();
    if (r  &&  f < 3  ||  !r  &&  f  <=  1) break
}
r  &&  e.length > 0  &&  e.push(e[0])
}
static getPointIndexPosOnPolygon(e, t) {

    if (t.length < 2) return null;

    function o(e, t) {

        return e.x * t.x + e.y * t.y
    }

function i(e, t) {

    return {

        x: e.x - t.x,
        y: e.y - t.y
    }
}

function n(e, t, n) {

    const r = o(i(e, t), i(n, t)),
    a = o(i(e, n), i(t, n));
    let s = 0,
    l = t;
    return r > 0  &&  a > 0 ? (s = r / (r + a), l = function (e, t, o) {

        return {

            x: t.x * (1 - e) + o.x * e,
            y: t.y * (1 - e) + o.y * e
        }
}(s, t, n)) : r < 0 ? (s = 0, l = t) : a < 0  &&  (s = 1, l = n),
{

    lerp: s,
    closetPoint: l,
    sqrDist: function (e, t) {

        const n = i(e, t);
        return o(n, n)
    }(e, l)
}
}
let r,
a = -1;
for (let o = 0; o < t.length; ++o) {

    const i = o < t.length - 1 ? o + 1 : (o + 1) % t.length,
    s = n(e, t[o], t[i]);
    (!r  ||  r.sqrDist > s.sqrDist)  &&  (r = s, a = o)
}
return r ? {

    indexPos: a + r.lerp,
    closetPoint: r.closetPoint,
    distance: Math.sqrt(r.sqrDist)
} : null
}
static getSubPathBetweenPoints(e, t, o) {

    if (o.length < 2) return null;
    HSCore.Util.Math.isSamePoint(o[0], o[o.length - 1])  &&  (o = o.slice(0, -1));
    const n = i.getPointIndexPosOnPolygon(e, o);
    if (!n) return null;
    const r = i.getPointIndexPosOnPolygon(t, o);
    if (!r) return null;
    const a = n.indexPos;
    let s = r.indexPos;
    s < a  &&  (s  +=  o.length);
    const l = Math.floor(a) + 1,
    c = Math.ceil(s),
    d = [];
    d.push(n.closetPoint);
    for (let e = l; e < c; e++) e   == =  l  &&  HSCore.Util.Math.isSamePoint(o[e % o.length], n.closetPoint, .001)  ||  d.push(o[e % o.length]);
    return d.length > 0  &&  !HSCore.Util.Math.isSamePoint(d[d.length - 1], r.closetPoint, .001)  &&  d.push(r.closetPoint),
    d.map((e => ({

        x: e.x,
        y: e.y
    })))
}
}

function n(e, t, o, i) {

    const n = t.x - e.x,
    r = t.y - e.y,
    a = i.x - o.x,
    s = i.y - o.y;
    return Math.atan2(n * s - a * r, n * a + r * s)
}
t.PolygonUtil = i;
class r {

    constructor(e, t) {

        this.A = e.y - t.y,
        this.B = t.x - e.x,
        this.C = e.x * -this.A - e.y * this.B;
        const o = Math.sqrt(this.A * this.A + this.B * this.B);
        this.A  /=  o,
        this.B  /=  o,
        this.C  /=  o
    }
remake(e, t) {

    this.A = e.y - t.y,
    this.B = t.x - e.x,
    this.C = e.x * -this.A - e.y * this.B;
    const o = Math.sqrt(this.A * this.A + this.B * this.B);
    this.A  /=  o,
    this.B  /=  o,
    this.C  /=  o
}
cross(e) {

    const t = this.A * e.B - e.A * this.B;
    return new THREE.Vector2((this.B * e.C - e.B * this.C) / t, (e.A * this.C - this.A * e.C) / t)
}
crossLineSeg(e, t) {

    let o = this.calc(e),
    i = this.calc(t);
    return o  /=  o - i,
    i = 1 - o,
    new THREE.Vector2(e.x * i + t.x * o, e.y * i + t.y * o)
}
offset(e) {

    this.C  -=  e
}
parallel(e) {

    const t = this.A * e.B - e.A * this.B;
    return Math.abs(t) < o
}
calc(e) {

    return e.x * this.A + e.y * this.B + this.C
}
}
class a {

    constructor() {

        this.polygon = [],
        this.delta = 0
    }
}

function s(e, t, o = 1e-6) {

    return Math.abs(t)  >=  o ? -t / e : Math.abs(t) < o ? 0 : 1 / 0
}

function l(e, t, o, i, n = 1e-6) {

    const r = e.x - t.x,
    a = e.y - t.y,
    l = o.x - i.x,
    c = o.y - i.y,
    d = s(r, l),
    h = s(a, c);
    return d  ==  1 / 0  ||  h  ==  1 / 0 ? 1 / 0 : Math.abs(d - h) < n ? .5 * (d + h) : Math.abs(d) < n  &&  Math.abs(r) < n  &&  Math.abs(l) < n ? h : Math.abs(h) < n  &&  Math.abs(a) < n  &&  Math.abs(c) < n ? d : 1 / 0
}

function c(e, t, o, i, a) {

    const s = n(t, o, t, e),
    l = s > 0 ? s : -s;
    if (Math.abs(l - Math.PI) > .001) {

        const n = new r(e, t),
        s = new r(t, o);
        n.offset(i),
        s.offset(a);
        const l = n.cross(s);
        return l.x  -=  t.x,
        l.y  -=  t.y,
        l
    }
return new THREE.Vector2(o.x - t.x, o.y - t.y).normalize().multiplyScalar(1 / Math.sin(.5 * s)).rotateAround(new THREE.Vector2(0, 0), .5 * s).multiplyScalar(Math.abs(i) > Math.abs(a) ? i : a)
}

function d(e, t, i, n, r) {

    let a = 1 / 0;
    const s = r ? 1 : -1,
    d = e.length;
    for (let o = 0; o < d; o++) {

        let i = (o + 1) % d;
        const r = (o + 2) % d,
        h = (o + 3) % d;
        let u = {

            x: 0,
            y: 0
        },
    g = {

        x: 0,
        y: 0
    },
p = e[o],
f = e[i],
m = e[r],
y = t[o],
_ = t[i];
u = n  ||  0  !=  i ? n  ||  i  !=  d - 1 ? c(p, f, m, y, _) : c(p, f, {

    x: 2 * f.x - p.x,
    y: 2 * f.y - p.y
}, y, y) : c({

x: 2 * f.x - m.x,
y: 2 * f.y - m.y
}, f, m, _, _),
p = f,
f = m,
m = e[h],
y = t[i],
_ = t[r];
const C = i;
i = r,
g = n  ||  0  !=  i ? n  ||  i  !=  d - 1 ? c(p, f, m, y, _) : c(p, f, {

    x: 2 * f.x - p.x,
    y: 2 * f.y - p.y
}, y, y) : c({

x: 2 * f.x - m.x,
y: 2 * f.y - m.y
}, f, m, _, _);
const S = l(u, g, e[C], e[r]) * s;
S < 0  ||  (a = Math.min(a, S))
} (a > i  ||  HSCore.Util.Math.isZero(a, o))  &&  (a = i),
a  *=  s;
const h = new THREE.Vector2(e[1].x, e[1].y),
u = new THREE.Vector2(e[d - 1].x, e[d - 1].y),
g = new THREE.Vector2(e[0].x, e[0].y);
for (let o = 1; o < d; o++) {

    const i = t[o - 1],
    r = t[o];
    let s = e[(o + 1) % d];
    n  ||  o  !=  d - 1  ||  (s = {

        x: e[o].x + (e[o].x - g.x),
        y: e[o].y + e[o].y - g.y
    });
const l = c(g, e[o], s, i, r);
g.x = e[o].x,
g.y = e[o].y,
e[o].x  +=  l.x * a,
e[o].y  +=  l.y * a
}
const p = t[d - 1],
f = t[0];
if (n) {

    const t = c(u, e[0], h, p, f);
    e[0].x  +=  t.x * a,
    e[0].y  +=  t.y * a
} else {

const t = c({

    x: e[0].x - (h.x - e[0].x),
    y: e[0].y - (h.y - e[0].y)
}, e[0], h, p, f);
e[0].x  +=  t.x * a,
e[0].y  +=  t.y * a
}
return a
}

function h(e, t, o = 1e-6) {

    return Math.abs(e.x - t.x) < o  &&  Math.abs(e.y - t.y) < o
}
}

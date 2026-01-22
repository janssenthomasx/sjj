/**
 * Module: BoundaryUtil
 * Original ID: 50271
 * Exports: BoundaryUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.BoundaryUtil = void 0;
const i = o(76178),
n = {

    getPolygonOffsetPoints: (e, t, o) => HSCore.Paint.MixPaint.getPolygonOffsetPoints(e, t, o),
    createShapeWithoutCornerTile: (e, t, o, i) => {

        const r = [...e,
            e[0]],
        a = [...t,
            t[0]],
        s = [],
        l = o.length   == =  r.length - 1;
        for (let e = 0; e < r.length - 1; e++) {

            const t = [a[e],
                a[e + 1],
                r[e + 1],
                r[e]];
            let c;
            const d = {

                flag: !1,
                rotate: void 0,
                pavingPt: void 0
            };
        e < o.length ? (c = o[e], l  &&  (d.flag = !0, d.rotate = n.getShapeAppendRotate(c), d.pavingPt = n.getPavingPointRelativePos(c, t[1], t[0])), c.points = t) : c = HSCore.Model.BoundaryBlock.create(t, []),
        c.setMaterial(i.clone()),
        n.setBoundaryShapePavingPoint(c, t[1], t[0], d),
        s.push(c)
    }
return {

    wallPolygons: s,
    wallCorners: []
}
},
createShapeWithCornerTile1: (e, t, o, r, a, s, l) => {

    const c = [],
    d = [],
    h = [],
    u = [];
    for (let o = 0; o < e.length; o++) c.push(new THREE.Vector2(e[o].x, e[o].y)),
    d.push(new THREE.Vector2(t[o].x, t[o].y));
    (0, i.offsetPathSplit)(c, d, h, u);
    const g = c.length;
    let p = (0, i.checkForConvex)(c[g - 1], c[0], c[1]);
    const f = [];
    for (let e = 0; e < g; e++) f.push(!0);
    const m = new THREE.Vector2(0, 0),
    y = new THREE.Vector2(0, 0);
    for (let e = 0; e < g; ++e) {

        const t = (e + 2) % g,
        o = (0, i.checkForConvex)(c[e], c[(e + 1) % g], c[t]),
        n = (0, i.checkForConvex)(c[(e + 1) % g], c[t], c[(t + 1) % g]);
        m.subVectors(o ? h[e].end : u[e].end, o ? h[e].start : u[e].start),
        y.subVectors(n ? h[t].start : u[t].start, o ? h[e].start : u[e].start);
        const r = m.x * y.y - m.y * y.x;
        m.subVectors(o ? u[e].end : h[e].end, o ? u[e].start : h[e].start),
        y.subVectors(n ? u[t].start : h[t].start, o ? u[e].start : h[e].start),
        r < 0  !=  m.x * y.y - m.y * y.x < 0  &&  (f[(e + 1) % g] = !1, f[t] = !1)
    }
const C = [],
S = [],
P = [...e],
E = [...t],
M = [...o],
v = r.length   == =  P.length,
b = a.length   == =  f.filter((e => e)).length;
p = (0, i.checkForConvex)(c[g - 1], c[0], c[1]);
for (let e = 0, t = P.length; e < t; e++) {

    let o,
    g,
    m,
    y;
    const T = (e - 1 + t) % t,
    x = (e + 1) % t;
    let I,
    w;
    const D = p;
    p = (0, i.checkForConvex)(c[e], c[x], c[(x + 1) % t]);
    let H = D ? u[T].end : h[T].end;
    const O = D ? u[e].start : h[e].start,
    L = P[e],
    F = P[x],
    R = E[e],
    A = E[x],
    B = M[e];
    if (f[e]) {

        I = {

            x: D ? d[e].x : H.x,
            y: D ? d[e].y : H.y
        },
    w = {

        x: D ? H.x : c[e].x,
        y: D ? H.y : c[e].y
    };
const t = [{

        x: d[e].x,
        y: d[e].y
    },
{

    x: O.x,
    y: O.y
},
{

    x: c[e].x,
    y: c[e].y
},
{

    x: H.x,
    y: H.y
}],
i = _.cloneDeep(t.slice(0));
if (i.push(i[0]), HSCore.Util.Math.isClockwise(i)) {

    const e = _.cloneDeep(t[1]);
    t[1] = _.cloneDeep(t[3]),
    t[3] = e
}
let r,
s,
h;
h = S.length,
h < a.length ? (r = a[h], b  &&  (s = r.pavingOption.rotation), r.points = t) : r = HSCore.Model.BoundaryBlock.create(t, []),
r.setMaterial(l.clone()),
n.setCornerShapePavingPoint(r, t[0], B.isyang),
void 0  ! ==   s  &&  r.setPavingOptionArgs({

    rotation: s
}),
S.push(r),
o = I,
g = w
} else o = R,
g = L;
H = p ? u[x].start : h[x].start,
f[x] ? (m = {

    x: p ? H.x : c[x].x,
    y: p ? H.y : c[x].y
}, y = {

x: p ? d[x].x : H.x,
y: p ? d[x].y : H.y
}) : (m = F, y = A);
const U = [g,
    m,
    y,
    o];
let k;
const W = {

    flag: !1,
    rotate: void 0,
    pavingPt: void 0
};
e < r.length ? (k = r[e], v  &&  (W.flag = !0, W.rotate = n.getShapeAppendRotate(k), W.pavingPt = n.getPavingPointRelativePos(k, U[1], U[0])), k.points = U) : k = HSCore.Model.BoundaryBlock.create(U, []),
k.setMaterial(s.clone()),
n.setBoundaryShapePavingPoint(k, U[1], U[0], W),
C.push(k)
}
return {

    wallPolygons: C,
    wallCorners: S
}
},
createShapeWithCornerTile2: (e, t, o, r, a) => {

    const s = [],
    l = [],
    c = [],
    d = [];
    for (let o = 0; o < e.length; o++) s.push(new THREE.Vector2(e[o].x, e[o].y)),
    l.push(new THREE.Vector2(t[o].x, t[o].y));
    (0, i.offsetPathSplit)(s, l, c, d);
    const h = s.length;
    let u = (0, i.checkForConvex)(s[h - 1], s[0], s[1]);
    const g = [];
    for (let e = 0; e < h; e++) {

        const t = (e + 2) % h,
        o = (e + 1) % h,
        n = u,
        r = (e - 1 + h) % h;
        u = (0, i.checkForConvex)(s[e], s[(e + 1) % h], s[t]),
        g[e] = n ? c[r].end.distanceTo(d[r].end) < s[e].distanceTo(s[o]) : c[r].end.distanceTo(d[r].end) < l[e].distanceTo(l[o])
    }
u = (0, i.checkForConvex)(s[h - 1], s[0], s[1]);
const p = [],
f = r.length   == =  h;
for (let e = 0; e < h; e++) {

    const t = (e - 1 + h) % h,
    o = (e + 1) % h,
    m = [{

            x: 0,
            y: 0
        },
    {

        x: 0,
        y: 0
    },
{

    x: 0,
    y: 0
},
{

    x: 0,
    y: 0
}],
y = u;
u = (0, i.checkForConvex)(s[e], s[o], s[(o + 1) % h]),
g[e] ? (m[0].x = y ? l[e].x : c[t].end.x, m[0].y = y ? l[e].y : c[t].end.y, m[1].x = y ? d[t].end.x : s[e].x, m[1].y = y ? d[t].end.y : s[e].y) : (m[0].x = l[e].x, m[0].y = l[e].y, m[1].x = s[e].x, m[1].y = s[e].y),
g[o] ? (m[2].x = u ? s[o].x : c[e].end.x, m[2].y = u ? s[o].y : c[e].end.y, m[3].x = u ? d[e].end.x : l[o].x, m[3].y = u ? d[e].end.y : l[o].y) : (m[3].x = l[o].x, m[3].y = l[o].y, m[2].x = s[o].x, m[2].y = s[o].y);
const _ = [m[1],
    m[2],
    m[3],
    m[0]];
if (_.every((e => !!e))) {

    let t;
    const o = {

        flag: !1,
        rotate: void 0,
        pavingPt: void 0
    };
e < r.length ? (t = r[e], f  &&  (o.flag = !0, o.rotate = n.getShapeAppendRotate(t), o.pavingPt = n.getPavingPointRelativePos(t, _[1], _[0])), t.points = _) : t = HSCore.Model.BoundaryBlock.create(_, []),
t.setMaterial(a.clone()),
n.setBoundaryShapePavingPoint(t, _[1], _[0], o),
p.push(t)
}
}
return {

    wallPolygons: p,
    wallCorners: []
}
},
setBoundaryShapePavingPoint: (e, t, o, i) => {

    const r = HSCore.Util.Math.getAngleHorizontaleCCW(t, o),
    a = THREE.Math.degToRad(r  ||  0);
    let s = r,
    l = {

        x: .5,
        y: 1
    };
const {

    flag: c = !1,
    rotate: d = 0,
    pavingPt: h
} = i  ||  {
};
c  &&  (s = n.resetRotationAngle(r + d), l = h  ||  l);
const u = new THREE.Vector2(t.x, t.y),
g = e.points.map((e => new THREE.Vector2(e.x, e.y).rotateAround(u, -a))),
p = e.bounding(),
f = HSCore.Util.Collision.getPolygonBound(g),
m = new THREE.Vector2(f.length * l.x + f.minx, f.width * l.y + f.miny);
m.rotateAround(u, a),
e.setPavingOptionArgs({

    rotation: s,
    point: {

        x: m.x - p.x,
        y: m.y - p.y
    }
})
},
setCornerShapePavingPoint: (e, t, o) => {

    const i = HSCore.Util.Collision.getPolygonBound(e.points),
    n = new THREE.Vector2(i.minx, i.miny),
    r = new THREE.Vector2(i.minx, i.maxy),
    a = new THREE.Vector2(i.maxx, i.miny),
    s = new THREE.Vector2(i.maxx, i.maxy),
    l = ([t, i]) => {

        e.setPavingOptionArgs({

            rotation: o ? t : i
        })
};
HSCore.Util.Math.isSamePoint(t, n) ? l([90, 270]) : HSCore.Util.Math.isSamePoint(t, r) ? l([0, 180]) : HSCore.Util.Math.isSamePoint(t, a) ? l([180, 0]) : HSCore.Util.Math.isSamePoint(t, s)  &&  l([270, 90])
},
resetRotationAngle: (e, t = 180) => {

    const o = 2 * t;
    let i = e % o;
    return e > t ? i = e - o : e < -t  &&  (i = e + o),
    i
},
getShapeAppendRotate: e => {

    if (e.points.length < 2) return 0;
    const t = HSCore.Util.Math.getAngleHorizontaleCCW(e.points[1], e.points[0]);
    return e.pavingOption.rotation - t
},
getOutwardBound: e => {

    if (!(e instanceof HSCore.Model.BoundaryBlock)) return [];
    const t = e.getInnerBoundaryPoints(),
    o = t.length;
    if (o < 2) return [];
    const i = e.parent;
    if (!i) return [];
    const n = i.parent;
    if (!n) return [];
    const r = n.boundaries.indexOf(i);
    if (r < 0) return [];
    const a = (e, t, o, i) => {

        if (!HSCore.Util.Math.isSegmentsOverlapped(e, t, o, i)) return [];
        const n = [e,
            t,
            o,
            i];
        return n.sort(((o, i) => HSCore.Util.Math.nearlyEquals(e.x, t.x) ? o.y - i.y : o.x - i.x)),
        n.slice(1, 3)
    },
s = n.getInnerBoundaryPointsIndex(r),
l = [];
for (let e = 0; e < o; ++e) {

    const i = t[e],
    n = t[(e + 1) % o];
    for (let e = 0; e < s.length; ++e) {

        const t = a(i, n, s[e], s[(e + 1) % s.length]);
        2   == =  t.length  &&  l.push(t)
    }
}
return l
},
getPavingPointRelativePos: (e, t, o) => {

    const i = (e, t, o) => {

        const i = new THREE.Vector2(e.x, e.y),
        n = new THREE.Vector2(t.x, t.y),
        r = o ? THREE.Math.degToRad(o) : 0;
        return i.rotateAround(n, r)
    },
n = e.bounding(),
r = HSCore.Util.Math.getAngleHorizontaleCCW(t, o),
a = {

    x: t.x,
    y: t.y
},
s = e.points.map((e => i(e, a, -r))),
l = {

    x: e.pavingOption.point.x + n.x,
    y: e.pavingOption.point.y + n.y
},
c = HSCore.Util.Collision.getPolygonBound(s),
d = i(l, a, -r);
return {

    x: (d.x - c.minx) / c.length,
    y: (d.y - c.miny) / c.width
}
}
};
t.BoundaryUtil = n
}

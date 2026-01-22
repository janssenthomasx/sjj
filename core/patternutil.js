/**
 * Module: PatternUtil
 * Original ID: 20327
 * Exports: PatternUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PatternUtil = void 0;
const i = o(59145),
n = o(1081),
r = o(41861);
class a {

    static _getBlockOutline(e, t, o) {

        const i = e.slice();
        HSCore.Util.Math.isSamePoint(i[0], i[i.length - 1])  ||  i.push(i[0]);
        const {

            offsetOutline: n,
            brickPatternOption: r,
            originalPathObjCenter: a,
            anchorPoint: s,
            pavementRotationInDegree: l
        } = o,
    c = HSCore.Util.Math.getMassProperties(n),
    d = HSCore.Util.Math.getBounds(i),
    h = {

        x: c[1],
        y: c[2]
    };
h.x  -=  d[0],
h.y  -=  d[1];
const u = {
};
r  &&  Object.assign(u, r);
const g = {

    path: i,
    holes: t,
    isUnbroken: !1,
    brickPatternOption: u,
    anchorPointIndex: new THREE.Vector2(s.vIndex, s.uIndex),
    anchorPointOffset: s.offsetPoint,
    blockRotation: o.blockRotation,
    absoluteMass: new THREE.Vector2(c[1], c[2]),
    pavingOption: {
    }
};
return g.key = g.anchorPointIndex,
g.pavingOption.point = h,
g.pavingOption.defaultOffsetX = -a.x,
g.pavingOption.defaultOffsetY = -a.y,
g.pavingOption.rotation = l,
g
}
static getAnchorPoints(e, t, o) {

    const a = new THREE.Vector2(o.point.x, o.point.y),
    {

        anchorPoints: s
    } = e,
l = o.rotation;
if (!s.anchorPoint1  ||  !s.anchorPoint2) return r.Logger.console.assert(!1, `Pattern ${
    e.id
}: undefined anchor points!`),
[];
const c = s.anchorPoint1.x - s.basePoint1.x,
d = s.anchorPoint1.y - s.basePoint1.y,
h = new THREE.Vector2(c, d),
u = h.length(),
g = s.anchorPoint2.x - s.basePoint2.x,
p = s.anchorPoint2.y - s.basePoint2.y,
f = new THREE.Vector2(g, p),
m = f.length();
let y = h,
_ = f;
const C = Math.min(u, m);
HSCore.Util.Math.nearlyEquals(m, C)  &&  (y = f, _ = h);
const S = y.clone().rotateAround(new THREE.Vector2, -_.angle()),
P = Math.abs(S.y),
E = 2 * Math.max(u, m),
M = [],
v = n.DiscretePolygon2d.getBound(t),
b = i.BoundingBox2D.getPolygon(v),
T = HSCore.Util.Collision.OffsetPolygon([b.outer], E),
x = 1  ==  t.length ? HSCore.Util.Collision.OffsetPolygon([t[0].outer], -E) : [],
I = T[0],
w = x[0];
let D = 0;
I  &&  I.forEach((e => {

    const t = HSCore.Util.Math.getDistance(e, a);
    t > D  &&  (D = t)
}));
const H = Math.ceil(D / P) + 1,
O = HSCore.Util.Math.toRadians(l),
L = f.clone().rotateAround(new THREE.Vector2, O),
F = h.clone().rotateAround(new THREE.Vector2, O);
for (let e = -H; e  <=  H; e++) {

    const t = L.clone().multiplyScalar(e).add(a);
    for (let o = -H; o  <=  H; o++) {

        const i = F.clone().multiplyScalar(o),
        n = t.clone().add(i);
        if (HSCore.Util.Math.isPointInPolygonFast(n, I)) {

            const t = {

                offsetPoint: n,
                vIndex: e,
                uIndex: o,
                isInside: !1
            };
        M.push(t)
    }
}
}
if (w  &&  1  ==  x.length) {

    const e = [];
    for (let o = 0, i = t.length; o < i; ++o) {

        const i = t[o].holes;
        for (let t = 0, o = i.length; t < o; ++t) {

            const o = HSCore.Util.Collision.OffsetPolygon([i[t]], E);
            for (let t = 0, i = o.length; t < i; ++t) e.push(o[t])
        }
}
for (let t = 0, o = M.length; t < o; ++t) {

    const o = M[t];
    if (HSCore.Util.Math.isPointInPolygonFast(o.offsetPoint, w)) {

        o.isInside = !0;
        for (let t = 0, i = e.length; t < i; ++t)
        if (HSCore.Util.Math.isPointInPolygonFast(o.offsetPoint, e[t])) {

            o.isInside = !1;
            break
        }
}
}
}
return M
}
static createPolygons(e, t, o) {

    const i = a.getAnchorPoints(e, t, o),
    n = o.rotation,
    r = HSCore.Util.Math.toRadians(n),
    s = {

        operation: HSCore.Util.Collision.ClipType.inter,
        closed: !0
    },
l = e.pathsByProduct;
return l.forEach((a => {

    const {

        brickPatternOption: l
    } = a;
let c = a.outline[0].map((e => new THREE.Vector2(e.x, e.y)));
const d = c.map((e => e.clone().rotateAround(new THREE.Vector2, r))),
h = HSCore.Util.Math.getMassProperties(c),
u = e.seam.seamWidth  ||  0;
if (a.rotation) {

    const e = {

        x: h[1],
        y: h[2]
    },
t = a.rotation / 180 * Math.PI;
c = c.map((o => o.rotateAround(e, -t)))
}
const g = HSCore.Util.Math.getBounds(c),
p = g[0],
f = g[1],
m = new THREE.Vector2(h[1] - p - u / 2, h[2] - f - u / 2),
y = a.rotation + o.rotation,
_ = [];
t.forEach((e => {

    const t = [e.outer];
    t.xPushCollection(e.holes);
    const o = HSCore.Util.BrepBound.createFromPoints(e.outer),
    r = HSCore.Util.Math.AreaOfPolygon(d);
    i.forEach((e => {

        const i = e.offsetPoint,
        a = d.map((e => ({

            x: e.x + i.x,
            y: e.y + i.y
        }))),
    c = {

        offsetOutline: a,
        brickPatternOption: l,
        originalPathObjCenter: m,
        anchorPoint: e,
        blockRotation: y,
        pavementRotationInDegree: n
    };
HSCore.Util.BrepBound.createFromPoints(a).intersects(o)  &&  (e.isInside ? [{

        outer: a,
        holes: []
    }] : HSCore.Util.Collision.ClipPolygon2([a], t, s)).forEach((e => {

const t = e.outer,
o = e.holes,
i = HSCore.Util.Math.AreaOfPolygon(t);
if (i > 1e-6) {

    const e = this._getBlockOutline(t, o, c);
    e.isUnbroken = !1, o  &&  0   == =  o.length  &&  Math.abs(r - i) < 1e-5  &&  (e.isUnbroken = !0), _.push(e)
}
}))
}))
})), a.subPolygons = _
})),
l
}
}
t.PatternUtil = a
}

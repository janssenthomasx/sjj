/**
 * Module: Util
 * Original ID: 85409
 * Exports: Util
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Util = void 0;
const i = o(23005),
n = o(46088),
r = o(59145),
a = o(23448),
s = o(15150);
t.Util = {

    getOuterArea: e => e.outerLoop ? GeLib.PolygonUtils.getArea(e.outerLoop.getDiscretePoints()) : 0,
    intersection(e, o, i = HSConstants.Constants.SKETCH2D_LENGTH_TOL) {

        const n = e.curveInfos,
        s = o.curveInfos,
        l = e.clipFaces,
        c = o.clipFaces,
        {

            splitedCurves: d,
            otherSplitedCurves: h
        } = a.CurveInfoUtil.splitCurveInfos(n, s),
    u = a.CurveInfoUtil.clearDuplicateCurves(d.concat(h)),
    g = this.getCurveLoopFinder(u, i).getCCWLoops();
    let p = [];
    const f = [];
    for (const e of g) {

        const o = t.Util.getLoopClipFace(e),
        i = (0, r.getPointInPolygonWithHoles)(o.outer, o.holes);
        if (i  &&  t.Util.isPointInSideClipFaces(i, l)  &&  t.Util.isPointInSideClipFaces(i, c)) {

            const t = [e].concat(Array.from(e.children));
            for (const e of t) {

                const t = e.boundEdgeIds.map((e => u[e]));
                p = p.concat(t)
            }
        f.push(o)
    }
}
for (const e of d) t.Util.isPointInSideClipFaces(e.middle, c)  &&  p.push(e);
return p = Array.from(new Set(p)),
{

    curveInfos: p,
    clipFaces: f
}
},
getCurveLoopFinder(e, t = HSConstants.Constants.SKETCH2D_LENGTH_TOL) {

    const o = [],
    i = [],
    n = [];

    function r(e) {

        for (const o of n)
        if (o   == =  e  ||  HSCore.Util.Math.isSamePoint(o, e, t)) return o;
        return e.id = n.length,
        n.push(e),
        e
    }
for (let t = 0; t < e.length; t++) {

    const n = e[t],
    s = n.threeCurve,
    l = a.ThreeUtil.discreetPoints(s),
    c = t;
    if (n.type   == =  HSConstants.ModelClass.Circle2d) {

        const e = {

            edgeID: c,
            partner: void 0,
            reversed: !1,
            discretePts: l
        },
    t = {

        edgeID: c,
        partner: void 0,
        reversed: !0,
        discretePts: l.slice().reverse()
    };
e.partner = t,
t.partner = e,
i.push({

    halfEdge1: e,
    halfEdge2: t,
    curveInfo: n
})
} else {

const e = r(n.from),
t = r(n.to);
if (e   == =  t) continue;
const i = l.slice();
i.length > 1  &&  (i.splice(0, 1), i.splice(-1, 1));
const a = HSCore.Util.Math.Vec2.difference(i.length > 0 ? i[0] : n.to, n.from),
s = HSCore.Util.Math.Vec2.difference(n.to, i.length > 0 ? i[i.length - 1] : n.from);
a.normalize(),
s.normalize();
const d = {

    from: e,
    to: t,
    edgeID: c,
    directionF: a,
    directionT: s,
    reversed: !1,
    partner: void 0,
    discretePts: i
},
h = {

    from: t,
    to: e,
    edgeID: c,
    directionF: s.clone().negate(),
    directionT: a.clone().negate(),
    reversed: !0,
    partner: void 0,
    discretePts: i.slice().reverse()
};
d.partner = h,
h.partner = d,
o.push({

    halfEdge1: d,
    halfEdge2: h,
    curveInfo: n
})
}
}
return new HSCore.Util.Loop.LoopFinder(o, i)
},
getChildCurves(e) {

    const t = new Set;
    return e.traverse((e => {

        e instanceof n.Curve2d  &&  t.add(e)
    })),
Array.from(t)
},
getChildPoint2d(e) {

    const t = new Set;
    return e.traverse((e => {

        e instanceof i.Point2d  &&  t.add(e)
    })),
Array.from(t)
},
getWireDiscretePoints(e) {

    let t = [];
    for (const o of e.curves) {

        const i = e.isReversedCurve(o),
        n = a.Curve2dUtil.getCurveDiscretePoints(o, i);
        t = t.concat(n.slice(1))
    }
return t
},
getDiscretePolygonWithHole(e) {

    const o = {

        outer: void 0,
        holes: void 0
    };
if (e.outerLoop  &&  (o.outer = t.Util.getWireDiscretePoints(e.outerLoop)), e.innerLoops  &&  (o.holes = e.innerLoops.map(t.Util.getWireDiscretePoints)), o.outer  &&  o.holes) return o
},
getFaceInfoMap(e) {

    const o = new Map;
    for (const i of e.faces) {

        const e = t.Util.getDiscretePolygonWithHole(i);
        e  &&  o.set(i, e)
    }
return o
},
getCurveLoops(e) {

    const t = [],
    o = [];
    for (const i of e) {

        const e = i.id;
        if (i instanceof HSCore.Model.Circle2d) {

            const t = {

                segments: Math.floor(20 * i.length)
            },
        n = a.Curve2dUtil.getCurveDiscretePoints(i, void 0, t),
        r = {

            edgeID: e,
            partner: void 0,
            reversed: !1,
            discretePts: n
        },
    s = {

        edgeID: e,
        partner: void 0,
        reversed: !0,
        discretePts: n.slice().reverse()
    };
r.partner = s,
s.partner = r,
o.push({

    halfEdge1: r,
    halfEdge2: s,
    curve: i
})
} else {

const o = i.start,
n = i.end,
r = {

    segments: Math.floor(20 * i.length)
},
s = a.Curve2dUtil.getCurveDiscretePoints(i, void 0, r),
l = s ? s.slice() : [];
l.length > 1  &&  (l.splice(0, 1), l.splice(-1, 1));
const c = HSCore.Util.Math.Vec2.difference(l.length > 0 ? l[0] : n, o),
d = HSCore.Util.Math.Vec2.difference(n, l.length > 0 ? l[l.length - 1] : o);
c.normalize(),
d.normalize();
const h = i.direction,
u = {

    from: o,
    to: n,
    edgeID: e,
    directionF: c,
    directionT: d,
    direction: h,
    reversed: !1,
    partner: void 0,
    discretePts: l
},
g = {

    from: n,
    to: o,
    edgeID: e,
    directionF: d.clone().negate(),
    directionT: c.clone().negate(),
    direction: h.clone().negate(),
    reversed: !0,
    partner: void 0,
    discretePts: l.slice().reverse()
};
u.partner = g,
g.partner = u,
t.push({

    halfEdge1: u,
    halfEdge2: g,
    curve: i
})
}
}
return new HSCore.Util.Loop.LoopFinder(t, o)
},
isLoopMatchWire(e, t) {

    const o = e.boundEdgeIds,
    i = t.curves.map((e => e.id));
    return HSCore.Util.Object.isSameArray(o, i, !1)
},
mapLoopWire(e, o) {

    const i = new Map,
    n = new Set(e),
    r = new Set(o);
    for (const e of r)
    for (const o of n)
    if (t.Util.isLoopMatchWire(e, o)) {

        i.set(e, o),
        n.delete(o);
        break
    }
return i
},
getLoopClipFace: e => ({

    outer: e.loopDiscretePoints,
    holes: Array.from(e.children).map((e => e.loopDiscretePoints))
}),
getClipFaceOverlapArea: (e, t) => HSCore.Util.Collision.overlapArea(e, t),
isPointInSideClipFaces: (e, t, o = !1, i = HSConstants.Constants.SKETCH2D_LENGTH_TOL) => o ? t.some((t => HSCore.Util.Math.isPointInPolygonWithHoles(e, t.outer, t.holes, !0, i))) : t.some((t => HSCore.Util.Math.isPointInPolygonWithHolesFast(e, t.outer, t.holes))),
getClonedDumpData(e) {

    const t = new Map,
    o = new Map,
    i = e.dump(void 0, !0, {

        materialsData: o,
        productsMap: t
    }),
n = new Map,
r = {

    data: {
    },
materialsData: o,
states: {
},
constraints: {
},
entities: {
},
materials: new Map,
productsMap: t,
idGenerator: s.EntityUtil.createIDGeneratorForClone(n, HSCore.Util.IDGeneratorType.Entity),
options: {

    ignorePattern: !0
}
};
return i.forEach((e => {

    r.data[e.id] = e
})),
{

    dumps: i,
    context: r
}
}
}
}

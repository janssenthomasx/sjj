/**
 * Module: ExtraordinarySketch2d
 * Original ID: 33082
 * Exports: ExtraordinarySketch2d
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ExtraordinarySketch2d = void 0;
const i = o(55256),
n = o(62266),
r = o(90279);
t.ExtraordinarySketch2d = class {

    static cloneSketchData(e) {

        const t = e.background.regions.map((e => ({

            outer: e.outer.map((e => e.clone())),
            holes: e.holes.map((e => e.map((e => e.clone()))))
        }))),
    o = new HSCore.Model.ExtraordinaryBackground(t),
    i = e.guidelines.map((e => HSCore.Model.ExtraordinaryGuideline.create(e.curve.clone(), e.fromAnchor, e.endAnchor, e.type, e.id + ""))),
    n = this.getAllEdgesFromFaces(e.faces),
    r = new Map;
    for (const e of n) {

        if (e.curve instanceof HSCore.Model.ExtraordinaryLine2d  ||  e.curve instanceof HSCore.Model.ExtraordinaryCircleArc2d) {

            if (!r.get(e.curve.from)) {

                const t = HSCore.Model.ExtraordinaryPoint2d.create(e.curve.from, e.curve.from.type, e.curve.from.id + "");
                r.set(e.curve.from, t)
            }
        if (!r.get(e.curve.to)) {

            const t = HSCore.Model.ExtraordinaryPoint2d.create(e.curve.to, e.curve.to.type, e.curve.to.id + "");
            r.set(e.curve.to, t)
        }
}
if ((e.curve instanceof HSCore.Model.ExtraordinaryCircle2d  ||  e.curve instanceof HSCore.Model.ExtraordinaryCircleArc2d)  &&  !r.get(e.curve.center)) {

    const t = HSCore.Model.ExtraordinaryPoint2d.create(e.curve.center, e.curve.center.type, e.curve.center.id + "");
    r.set(e.curve.center, t)
}
}
const a = new Map,
s = new Map,
l = new Map;
for (const e of n) {

    let t;
    if (e.curve instanceof HSCore.Model.ExtraordinaryLine2d) {

        const o = r.get(e.curve.from),
        i = r.get(e.curve.to);
        t = HSCore.Model.ExtraordinaryLine2d.create(o, i)
    } else if (e.curve instanceof HSCore.Model.ExtraordinaryCircle2d) {

    const o = r.get(e.curve.center);
    t = HSCore.Model.ExtraordinaryCircle2d.create(o, e.curve.radius, e.curve.isCCW)
} else if (e.curve instanceof HSCore.Model.ExtraordinaryCircleArc2d) {

const o = r.get(e.curve.from),
i = r.get(e.curve.to),
n = r.get(e.curve.center);
t = HSCore.Model.ExtraordinaryCircleArc2d.create(o, i, n, e.curve.isCCW)
}
const o = new HSCore.Model.ExtraordinaryEdge(t, e.id + "", e.topos);
l.set(e.curve, t),
a.set(e, o),
s.set(e.coedges[0], o.coedges[0]),
s.set(e.coedges[1], o.coedges[1])
}
const c = [],
d = (e, t) => {

    const o = e.coedges.map((e => s.get(e)));
    return new HSCore.Model.ExtraordinaryWire(o, t)
};
return e.faces.forEach((e => {

    const t = new HSCore.Model.ExtraordinaryFace2d(e.id + "");
    t.topos = e.topos;
    const o = d(e.outerLoop, t),
    i = e.innerLoops.map((e => d(e, t)));
    t.setOuterLoop(o), t.setInnerLoops(i), c.push(t)
})),
{

    background: o,
    guidelines: i,
    faces: c
}
}
static getSketchFacesByEdge(e, t) {

    const o = [];
    return t.faces.forEach((t => {

        t.outerLoop.coedges.some((t => t.edge   == =  e)) ? o.push({

            face: t,
            wire: t.outerLoop,
            isOuter: !0
        }) : t.innerLoops.forEach((i => {

        i.coedges.some((t => t.edge   == =  e))  &&  o.push({

            face: t,
            wire: i,
            isOuter: !1
        })
}))
})),
o
}
static getReferencePoints(e) {

    const t = [],
    o = new Set,
    i = new Set;
    return e.faces.forEach((e => {

        [e.outerLoop, ...e.innerLoops].forEach((e => {

            e.coedges.forEach((e => {

                i.add(e.edge)
            }))
    }))
})),
Array.from(i).forEach((e => {

    if (e.curve instanceof n.ExtraordinaryLine2d) {

        o.has(e.curve.from)  ||  (t.push({

            x: e.curve.from.x,
            y: e.curve.from.y,
            type: r.Sketch2dUtil.pointTypes.endPoint
        }), o.add(e.curve.from)), o.has(e.curve.to)  ||  (t.push({

        x: e.curve.to.x,
        y: e.curve.to.y,
        type: r.Sketch2dUtil.pointTypes.endPoint
    }), o.add(e.curve.to));
const i = e.curve.toMathCurve().getMidPt();
t.push({

    x: i.x,
    y: i.y,
    type: r.Sketch2dUtil.pointTypes.lineMidPoint
})
} else if (e.curve instanceof n.ExtraordinaryCircleArc2d) {

o.has(e.curve.from)  ||  (t.push({

    x: e.curve.from.x,
    y: e.curve.from.y,
    type: r.Sketch2dUtil.pointTypes.endPoint
}), o.add(e.curve.from)), o.has(e.curve.to)  ||  (t.push({

x: e.curve.to.x,
y: e.curve.to.y,
type: r.Sketch2dUtil.pointTypes.endPoint
}), o.add(e.curve.to));
const i = e.curve.toMathCurve().getMidPt();
t.push({

    x: i.x,
    y: i.y,
    type: r.Sketch2dUtil.pointTypes.arcMidPoint
})
} else if (e.curve instanceof n.ExtraordinaryCircle2d) {

t.push({

    x: e.curve.center.x,
    y: e.curve.center.y,
    type: r.Sketch2dUtil.pointTypes.centerPoint
});
const o = e.curve.center,
i = e.curve.radius,
n = {

    x: o.x - i,
    y: o.y,
    type: r.Sketch2dUtil.pointTypes.leftPoint
},
a = {

    x: o.x + i,
    y: o.y,
    type: r.Sketch2dUtil.pointTypes.rightPoint
},
s = {

    x: o.x,
    y: o.y + i,
    type: r.Sketch2dUtil.pointTypes.topPoint
},
l = {

    x: o.x,
    y: o.y - i,
    type: r.Sketch2dUtil.pointTypes.bottomPoint
};
t.push(n), t.push(a), t.push(s), t.push(l)
}
})),
e.faces.forEach((e => {

    const o = e.outerLoop.toMathLoop().getCentroidPoint();
    t.push({

        x: o.x,
        y: o.y,
        type: r.Sketch2dUtil.pointTypes.centerPoint
    })
})),
t
}
static getPointsDimenionsInSidePolygon(e, t, o) {

    const n = new i.Line2d({

        x: e.x - 10,
        y: e.y
    }, {

    x: e.x + 10,
    y: e.y
}),
r = new i.Line2d({

    x: e.x,
    y: e.x - 10
}, {

x: e.x,
y: e.y + 10
}),
a = n.getParamAt(e),
s = r.getParamAt(e),
l = [],
c = [],
d = [],
h = [];
for (const e of [t, ...o])
for (const t of e) {

    let e = i.MathAlg.CalculateIntersect.curve2ds(n, t),
    o = e ? e.length : 0;
    for (let t = 0; t < o; t++) {

        const o = e[t].param1;
        o - a > 0  &&  l.push(o),
        o - a < 0  &&  c.push(o)
    }
e = i.MathAlg.CalculateIntersect.curve2ds(r, t),
o = e ? e.length : 0;
for (let t = 0; t < o; t++) {

    const o = e[t].param1;
    o - s > 0  &&  d.push(o),
    o - s < 0  &&  h.push(o)
}
}
const u = (e, t) => e - t;
let g,
p,
f,
m;
return l.sort(u),
c.sort(u),
d.sort(u),
h.sort(u),
c.length > 0  &&  (g = n.getPtAt(c[c.length - 1])),
l.length > 0  &&  (p = n.getPtAt(l[0])),
h.length > 0  &&  (m = r.getPtAt(h[h.length - 1])),
d.length > 0  &&  (f = r.getPtAt(d[0])),
{

    left: g,
    right: p,
    top: f,
    bottom: m
}
}
static getAllCurvesFromSketchData(e) {

    return this.getAllEdgesFromSketchData(e).map((e => e.curve.toMathCurve()))
}
static getAllEdgesFromFaces(e, t = !1) {

    const o = new Set;
    return e.forEach((e => {

        (t ? [e.outerLoop] : [e.outerLoop, ...e.innerLoops]).forEach((e => {

            e.coedges.forEach((e => {

                o.add(e.edge)
            }))
    }))
})),
Array.from(o)
}
static getAllEdgesFromSketchData(e) {

    return this.getAllEdgesFromFaces(e.faces)
}
static getAllEdgesByPoints(e, t) {

    const o = new Set;
    return e.faces.forEach((e => {

        [e.outerLoop, ...e.innerLoops].forEach((e => e.coedges.forEach((e => {

            t.some((t => e.edge.curve.toMathCurve().containsPoint(t, i.Tolerance.LENGTH_EPS)))  &&  o.add(e.edge)
        }))))
})),
Array.from(o)
}
static getConnectedEdgesByExPoint(e, t) {

    const o = new Set;
    return e.faces.forEach((e => {

        [e.outerLoop, ...e.innerLoops].forEach((e => e.coedges.forEach((e => {

            (e.edge.curve instanceof HSCore.Model.ExtraordinaryCircleArc2d  ||  e.edge.curve instanceof HSCore.Model.ExtraordinaryLine2d)  &&  (e.edge.curve.from  ! ==   t  &&  e.edge.curve.to  ! ==   t  ||  o.add(e.edge))
        }))))
})),
Array.from(o)
}
static getAllPointsFromFaces(e, t = !1) {

    const o = new Set;
    return e.forEach((e => {

        (t ? [e.outerLoop] : [e.outerLoop, ...e.innerLoops]).forEach((e => {

            e.coedges.forEach((e => {

                o.add(e.edge)
            }))
    }))
})),
this.getAllPointsFromEdges(Array.from(o))
}
static getAllPointsFromEdges(e) {

    const t = new Set;
    return e.forEach((e => {

        (e.curve instanceof n.ExtraordinaryCircleArc2d  ||  e.curve instanceof n.ExtraordinaryLine2d)  &&  (t.add(e.curve.from), t.add(e.curve.to))
    })),
Array.from(t)
}
static getAllPointsFromSketchData(e) {

    return this.getAllPointsFromFaces(e.faces)
}
static getCircleArcCenterBySagitta(e, t, o, n) {

    const r = new i.Line2d(e, t),
    a = Math.pow(r.getLength() / 2, 2) / (2 * o) + o / 2,
    s = new i.Vector2(n).normalized();
    return r.getMidPt().add(s.multiply(o - a))
}
static cloneExLine2dEdge(e) {

    const t = e.curve;
    if (t instanceof n.ExtraordinaryLine2d) {

        const o = n.ExtraordinaryPoint2d.create(t.from, t.from.type, t.from.id + ""),
        i = n.ExtraordinaryPoint2d.create(t.to, t.to.type, t.to.id + ""),
        r = n.ExtraordinaryLine2d.create(o, i);
        return new n.ExtraordinaryEdge(r, e.id + "", e.topos)
    }
}
static changeBackgroundByEdges(e, t, o) {

    const r = o => {

        const n = new Map;
        o = o.filter((e => e.getLength() > i.Tolerance.LENGTH_EPS)),
        e.filter((e => e.isBackground)).forEach((e => {

            var r, a;
            const s = t.find((t => t.id   == =  e.id)),
            l = e.curve.toMathCurve(),
            c = o.findIndex((e => (e instanceof i.Line2d  ||  e instanceof i.Arc2d)  &&  e.containsPoint(l.getStartPt())  &&  e.containsPoint(l.getEndPt())));
            if (-1  ! ==   c) {

                const e = [],
                t = o[c],
                d = s ? s.curve.toMathCurve() : t,
                h = new i.Vector2(l.getStartPt(), l.getEndPt()),
                u = new i.Vector2(t.getStartPt(), t.getEndPt());
                let g;
                h.isSameDirection(u)  ||  (l.reverse(), d.reverse()), t.getStartPt().equals(l.getStartPt())  ||  (g = t.getEndPt().equals(l.getStartPt()) ? t : t.clone().setRange(t.getStartParam(), t.getParamAt(l.getStartPt())), e.push(g));
                const p = l;
                let f;
                n.set(l, d), e.push(p), t.getEndPt().equals(l.getEndPt())  ||  (f = t.getStartPt().equals(l.getEndPt()) ? t : t.clone().setRange(t.getParamAt(p.getEndPt()), t.getEndParam()), e.push(f)), l.getLength() < i.Tolerance.LENGTH_EPS  &&  (g  &&  (null   == =  (r = n.get(g))  ||  void 0   == =  r ? void 0 : r.containsPoint(d.getEndPt()))  ||  f  &&  (null   == =  (a = n.get(f))  ||  void 0   == =  a ? void 0 : a.containsPoint(d.getStartPt())))  &&  d.reverse(), o.splice(c, 1, ...e)
            }
    }));
for (let e = 0; e < o.length; e++) {

    const t = n.get(o[e]);
    t  &&  (o[e] = t)
}
return o
},
a = e => {

    const t = new i.Loop(e);
    return t.isAnticlockwise() ? e : t.reverse().getAllCurves()
};
return new n.ExtraordinaryBackground(o.regions.map((e => (e => ({

    outer: a(r(e.outer)),
    holes: e.holes.map((e => r(e)))
}))(e))))
}
}
}

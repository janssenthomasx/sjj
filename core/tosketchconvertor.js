/**
 * Module: ToSketchConvertor
 * Original ID: 97508
 * Exports: ToSketchConvertor
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ToSketchConvertor = void 0;
const i = o(23005),
n = o(43297),
r = o(96415),
a = o(34927),
s = o(16728),
l = o(482),
c = o(89497),
d = o(99876),
h = o(20198),
u = o(55256),
g = o(41861);
class p {

    constructor() {

        this._tolerance = h.BuildingTolerance,
        this._points = [],
        this._lines = [],
        this._circles = [],
        this._arcs = []
    }
static fromMixPaveToSketch(e, t, o = !1) {

    const i = new p,
    n = new Map,
    r = i.toFaces(e.regions);
    r.forEach(((t, o) => n.set(t.id, h.ServiceManager.getMixPaveService().getRegionId(e.regions[o])))),
    t.removeAllFaces(o),
    t.addChild(r, o),
    t.idMap = n;
    const a = i.fromRegionsToBackground(e.regions, t.background.clone());
    t.createBuilder().updateFlagByBackground(a),
    t.background = a
}
static fromPathToBackground(e) {

    const t = new p,
    o = new c.Background,
    i = new d.Polygon2d;
    return o.regions.push(i),
    t._fromCurvesToPolyCurve(e.outer, i.outer),
    e.holes  &&  e.holes.forEach((e => {

        const o = new d.PolyCurve2d;
        t._fromCurvesToPolyCurve(e, o), i.holes.push(o)
    })),
o
}
static mergeBackgroundWithOtherMixPaves(e, t, o) {

    const i = e.regions;
    t.forEach((e => {

        i.push(...e.regions)
    })),
(new p).fromRegionsToBackground(i, o)
}
fromRegionsToBackground(e, t) {

    let o = e.map((e => e.path));
    if (o.length > 1) {

        const e = new u.Tolerance(this._tolerance);
        o = h.ServiceManager.getClipperService().clip(o, [], h.ClipMode.Union, e)
    }
t.regions.length = 0;
for (let e = 0, i = o.length; e < i; ++e) {

    const i = new d.Polygon2d;
    t.regions.push(i);
    const n = o[e];
    this._fromCurvesToPolyCurve(n.outer, i.outer),
    n.holes  &&  n.holes.forEach((e => {

        const t = new d.PolyCurve2d;
        this._fromCurvesToPolyCurve(e, t), i.holes.push(t)
    }))
}
return t
}
_fromCurvesToPolyCurve(e, t) {

    const o = t.curves;
    for (let t = 0, i = e.length; t < i; ++t) {

        const i = e[t];
        if (i.getType()   == =  u.EN_GEO_ELEMENT_TYPE.EN_LINE_2D) {

            const e = new d.LineSegment2d(i.getStartPt(), i.getEndPt());
            o.push(e)
        } else if (i.getType()   == =  u.EN_GEO_ELEMENT_TYPE.EN_ARC_2D) {

        const e = i,
        t = e.getStartPt(),
        n = e.getEndPt(),
        r = e.getCenter(),
        a = e.getRadius();
        if (t.equals(n, this._tolerance)) {

            const e = new d.Circle2d(r, a);
            o.push(e)
        } else {

        const i = !e.isCCW(),
        s = d.Arc2d.create({

            start: t,
            end: n,
            center: r,
            radius: a,
            clockwise: i
        });
    o.push(s)
}
}
}
}
toFaces(e) {

    const t = [];
    for (let o = 0, i = e.length; o < i; ++o) t.push(this.toFace(e[o]));
    return t
}
toFace(e) {

    const t = e.path,
    o = this.toWire(t.outer),
    i = [];
    if (t.holes  &&  t.holes.length)
    for (let e = 0, o = t.holes.length; e < o; ++e) {

        const o = this.toWire(t.holes[e]);
        i.push(o)
    }
const n = new l.Face2d;
return n.init(o, i),
n
}
toWire(e) {

    const t = [];
    for (let o = 0, i = e.length; o < i; ++o) {

        const i = e[o],
        n = i.getType();
        if (n   == =  u.EN_GEO_ELEMENT_TYPE.EN_LINE_2D) {

            const e = this.toLine2d(i);
            t.push(e)
        } else if (n   == =  u.EN_GEO_ELEMENT_TYPE.EN_ARC_2D) {

        const e = this.toArc2d(i);
        t.push(e)
    } else g.Logger.console.warn(`unknow HSMath.Curve2d type ${
    n
}`)
}
return s.Wire.create(t)
}
toArc2d(e) {

    const t = e.getStartPt(),
    o = e.getEndPt();
    if (t.equals(o, this._tolerance)) return this.toCircle2d(e);
    const i = this.toPoint2d(t),
    n = this.toPoint2d(o),
    r = e.getCenter(),
    s = e.getRadius(),
    l = !e.isCCW();
    let c = this._arcs.find((e => u.MathUtil.isNearlyEqual(e.radius, s, this._tolerance)  &&  r.equals(e.center, this._tolerance)  &&  (e.start   == =  i  &&  e.end   == =  n  &&  e.clockwise   == =  l  ||  e.start   == =  n  &&  e.end   == =  i  &&  e.clockwise  ! ==   l)));
    return c  ||  (c = a.CircleArc2d.create(i, n, r.clone(), s, l), this._arcs.push(c)),
    c
}
toCircle2d(e) {

    const t = e.getCenter(),
    o = e.getRadius();
    let i = this._circles.find((e => t.equals(e.center, this._tolerance)  &&  u.MathUtil.isNearlyEqual(e.radius, o, this._tolerance)));
    return i  ||  (i = r.Circle2d.create(t.clone(), o), this._circles.push(i)),
    i
}
toLine2d(e) {

    const t = this.toPoint2d(e.getStartPt()),
    o = this.toPoint2d(e.getEndPt());
    let i = this._lines.find((e => e.start   == =  t  &&  e.end   == =  o  ||  e.end   == =  t  &&  e.start   == =  o));
    return i  ||  (i = n.Line2d.create(t, o), this._lines.push(i)),
    i
}
toPoint2d(e) {

    let t = this._points.find((t => e.equals(t, this._tolerance)));
    return t  ||  (t = i.Point2d.create(e.x, e.y), this._points.push(t)),
    t
}
}
t.ToSketchConvertor = p
}

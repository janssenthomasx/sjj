/**
 * Module: ConvexURegionFeature
 * Original ID: 481446
 * Exports: ExpandRegionFeature, ConvexSquareRegionFeature, ConvexLeftHalfURegionFeature, ConvexRightHalfURegionFeature, ConvexURegionFeature
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ExpandRegionFeature = t.ConvexSquareRegionFeature = t.ConvexLeftHalfURegionFeature = t.ConvexRightHalfURegionFeature = t.ConvexURegionFeature = void 0;
const o = n(888439),
r = n(815362),
a = n(635589),
i = n(841436),
s = n(866594);
class c extends i.Feature {

    constructor(e, t, n) {

        super(e, t, n),
        this.type = o.ShapeType.ConvexURegion,
        this.color = "#32ff10",
        this.cutOperation = "different",
        this.a = t.curves[0],
        this.b = t.curves[1],
        this.c = t.curves[2],
        this.prevConnectCurve = t.curves[3],
        this.nextConnectCurve = t.curves[4],
        this.selfPolygon.outerLoop.isClosed()  ||  this._makeLoopClosed()
    }
static matcher(e, t) {

    const n = e.curves;
    if (n.length  <=  this.pattern.length) return [];
    const o = [];
    for (let e = 0; e < n.length; e++) {

        const t = n[e],
        r = n[(e + 1) % n.length];
        o[e] = t.getMidTangent().angleTo(r.getMidTangent())
    }
const r = .5 * Math.PI;
for (let a = 0; a < o.length; a++) {

    let i = 0;
    const s = this.pattern.length;
    for (let e = 0; e < s; e++) {

        const t = o[(a + e) % o.length],
        n = this.pattern[e];
        if (!("L"   == =  n  &&  t < Math.PI  &&  Math.abs(t - .5 * Math.PI) < r  ||  "R"   == =  n  &&  t > Math.PI  &&  Math.abs(t - 1.5 * Math.PI) < r  ||  "LR"   == =  n  &&  (Math.abs(t - .5 * Math.PI)  <=  r  ||  Math.abs(t - 1.5 * Math.PI)  <=  r))) break;
        i++
    }
if (i  ! ==   this.pattern.length) continue;
const c = [];
for (let e = 0; e < this.pattern.length - 1; e++) c.push(n[(a + 1 + e) % n.length]);
if (this.postCheck(e, c, t)) return c.push(n[a % n.length]),
c.push(n[(a + this.pattern.length) % n.length]),
c
}
return []
}
static postCheck(e, t, n) {

    return (() => {

        const e = new r.Box2(t.map((e => e.getStartPt())));
        return n.hintBoxes.some((t => s.RegionUtil.boxContainsBox(e, t.box)))
    })()
}
_makeLoopClosed() {

    const e = [this.a,
        this.b,
        this.c],
    t = [new r.Loop((0, o.makeCurvesClosed)(e)).getAllCurves()],
    n = new r.Box2([this.prevConnectCurve.getStartPt(), this.prevConnectCurve.getEndPt(), this.nextConnectCurve.getStartPt(), this.nextConnectCurve.getEndPt()]),
    i = this.floorContext.hintBoxes.reduce(((e, t) => e.union(t.marginedBox)), this.floorContext.hintBoxes[0].marginedBox),
    s = i.getCornerPts().map((e => ({

        point: e,
        distance: n.getSquareDistanceTo(e)
    }))).sort(((e, t) => e.distance - t.distance))[0].point;
n.expandByPoint(s);
const c = [r.Loop.createByRectangle(n.min, n.max).getAllCurves()],
l = a.HSCore.Util.TgWall.PTInstance().different(t, c);
this.selfPolygon.outerLoop = new r.Loop(l[0] ? .[0])
}
}
t.ConvexURegionFeature = c,
c.pattern = ["R",
    "L",
    "L",
    "R"];
class l extends c {

    constructor() {

        super(...arguments),
        this.color = "#75c300"
    }
}
t.ConvexRightHalfURegionFeature = l,
l.type = o.ShapeType.ConvexRightHalfURegion,
l.pattern = ["R",
    "L",
    "L",
    "L"];
class d extends c {

    constructor() {

        super(...arguments),
        this.color = "#253d00"
    }
}
t.ConvexLeftHalfURegionFeature = d,
d.type = o.ShapeType.ConvexLeftHalfURegion,
d.pattern = ["L",
    "L",
    "L",
    "L",
    "R"];
class u extends c {

    constructor() {

        super(...arguments),
        this.color = "#75c300"
    }
}

function h(e, t, n, o = .001) {

    const r = [],
    a = [];
    return n.forEach((e => {

        s.RegionUtil.isCurveConnectedToCurves(e, t, o) ? r.push(e) : a.push(e)
    })),
r.length ? r.sort(((t, n) => e.getSquareDistanceTo(t.getMidPt()) - e.getSquareDistanceTo(n.getMidPt()))) : r.push(null),
[...r,
    ...a]
}
t.ConvexSquareRegionFeature = u,
u.type = o.ShapeType.ConvexSquareRegion,
u.pattern = ["L",
    "L",
    "L",
    "L"];
class f extends i.Feature {

    constructor(e, t, n) {

        super(e, t, n),
        this.type = o.ShapeType.ExpandRegion,
        this.color = "#10fff7",
        this.cutOperation = "different",
        this.selfPolygon.outerLoop.isClosed()  ||  this._makeLoopClosed()
    }
static matcher(e, t) {

    const n = e.curves.map((e => e.clone())),
    a = t.hintBoxes[0].box.clone(),
    i = t.hintBoxes.reduce(((e, t) => e.union(t.box)), a);
    n.sort(((e, t) => i.getSquareDistanceTo(e.getMidPt()) - i.getSquareDistanceTo(t.getMidPt())));
    let [c,
        ...l] = n;
    const d = [c];
    let u = s.RegionUtil.loopContainsBox(new r.Loop((0, o.makeCurvesClosed)(s.RegionUtil.sortCurvesByConnection(d))), i, .99);
    for (; c  &&  !u  &&  !(d.length > n.length - 1);)[c,
        ...l] = h(i, d, l),
    c  &&  d.push(c),
    u = s.RegionUtil.loopContainsBox(new r.Loop((0, o.makeCurvesClosed)(s.RegionUtil.sortCurvesByConnection(d))), i, .99);
    const f = new r.Loop((0, o.makeCurvesClosed)(s.RegionUtil.sortCurvesByConnection(d)));
    return this.postCheck(e, d, t)  &&  f.getAllCurves().length ? d : []
}
static postCheck(e, t, n) {

    return (() => {

        const e = s.RegionUtil.curvesToBox(t);
        return n.hintBoxes.some((t => s.RegionUtil.boxContainsBox(e, t.box, .85)))
    })()
}
_makeLoopClosed() {

    this.selfPolygon.curves = s.RegionUtil.sortCurvesByConnection(this.selfPolygon.curves);
    const e = new r.Loop((0, o.makeCurvesClosed)(this.selfPolygon.curves)).getAllCurves(),
    t = this.floorContext.hintBoxes[0].marginedBox.clone(),
    n = this.floorContext.hintBoxes.reduce(((e, t) => e.union(t.marginedBox)), t),
    a = [...n.getCornerPts()],
    i = new Set,
    c = new r.Line2d(this.fromPolygon.outerLoop.getCentroidPoint(), n.getCenter()).extend(100),
    l = s.RegionUtil.getSameTendPts(c, a),
    d = [];
    for (const t of l) {

        const [n,
            o,
            r] = s.RegionUtil.getNearestCurveAndProjectionPt(e, t);
        i.add(n),
        d.push(o)
    }
const u = e.filter((e => r.MathAlg.PositionJudge.curveToCurve(c, e)   == =  r.MathAlg.CurveCuvePositonType.INTERSECT_IN  &&  !i.has(e)  &&  s.RegionUtil.isCurveConnectedToCurves(e, Array.from(i))));
s.RegionUtil.getCurvesJoints([...u, ...Array.from(i)]).forEach((e => d.push(e))),
a.filter((e => !l.includes(e))).forEach((e => d.push(e))),
u.forEach((e => s.RegionUtil.mergeCurveIntoPtSet(d, e)));
const h = s.RegionUtil.convexHull(d),
f = new r.Loop(h);
f.isAnticlockwise()  ||  f.reverse(),
this.selfPolygon.outerLoop = f
}
}
t.ExpandRegionFeature = f
}

/**
 * Module: ConvexUShapeFeature
 * Original ID: 25701
 * Exports: ConvexDoorHallFeature, ConvexBalconyFeature, ConvexLeftHalfUShapeFeature, ConvexRightHalfUShapeFeature, ConvexUShapeFeature
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ConvexDoorHallFeature = t.ConvexBalconyFeature = t.ConvexLeftHalfUShapeFeature = t.ConvexRightHalfUShapeFeature = t.ConvexUShapeFeature = void 0;
const o = n(888439),
r = n(815362),
a = n(635589),
i = n(841436),
s = n(49694);
class c extends i.Feature {

    constructor(e, t, n) {

        super(e, t, n),
        this.type = o.ShapeType.ConvexU,
        this.color = "#c33300",
        this.cutOperation = "different",
        this.a = t.curves[0],
        this.b = t.curves[1],
        this.c = t.curves[2],
        this.prevConnectCurve = t.curves[3],
        this.nextConnectCurve = t.curves[4],
        this.selfPolygon.outerLoop.isClosed()  ||  this._makeLoopClosed()
    }
_makeLoopClosed() {

    const e = [this.a,
        this.b,
        this.c],
    t = [new r.Loop((0, o.makeCurvesClosed)(e)).getAllCurves()],
    n = new r.Box2([this.prevConnectCurve.getStartPt(), this.prevConnectCurve.getEndPt(), this.nextConnectCurve.getStartPt(), this.nextConnectCurve.getEndPt()]),
    i = [r.Loop.createByRectangle(n.min, n.max).getAllCurves()],
    s = a.HSCore.Util.TgWall.PTInstance().different(t, i);
    this.selfPolygon.outerLoop = new r.Loop(s[0] ? .[0])
}
}
t.ConvexUShapeFeature = c,
c.pattern = ["R",
    "L",
    "L",
    "R"];
class l extends c {

    constructor() {

        super(...arguments),
        this.color = "#005bc3"
    }
}
t.ConvexRightHalfUShapeFeature = l,
l.type = o.ShapeType.ConvexRightHalfU,
l.pattern = ["R",
    "L",
    "L",
    "L"];
class d extends c {

    constructor() {

        super(...arguments),
        this.color = "#4b9dff"
    }
}
t.ConvexLeftHalfUShapeFeature = d,
d.type = o.ShapeType.ConvexLeftHalfU,
d.pattern = ["L",
    "L",
    "L",
    "R"];
t.ConvexBalconyFeature = class extends c {

    constructor() {

        super(...arguments),
        this.color = "#ffdb4b"
    }
static postCheck(e, t, n) {

    const o = [r.MathAlg.CurveCuvePositonType.OVERLAP,
        r.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP],
    a = n.openings.hostInfos.filter((e => "window"   == =  e.openingType  &&  void 0  ! ==   e.openingFloorOverlapCurve  &&  t.some((t => o.includes(r.MathAlg.PositionJudge.curveCurveOverlap(t, e.openingFloorOverlapCurve)))))),
    i = a.map((e => e.openingFloorOverlapCurve)).reduce(((e, t) => e + t.getLength()), 0),
    s = t.reduce(((e, t) => e + t.getLength()), 0);
    return !!super.postCheck(e, t, n)  &&  (i / s > .5  ||  a.length  >=  3)
}
};
class u extends s.ConvexHallwayShapeFeature {

    constructor(e, t, n) {

        super(e, t, n),
        this.color = "#352f18",
        this.cutOperation = "raw-different"
    }
static postCheck(e, t, n) {

    const o = [r.MathAlg.CurveCuvePositonType.OVERLAP,
        r.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP],
    a = n.openings.hostInfos.filter((e => "door"   == =  e.openingType  &&  void 0  ! ==   e.openingFloorOverlapCurve  &&  t.some((t => o.includes(r.MathAlg.PositionJudge.curveCurveOverlap(t, e.openingFloorOverlapCurve)))))),
    i = a.map((e => e.openingFloorOverlapCurve)).reduce(((e, t) => e + t.getLength()), 0),
    s = t.reduce(((e, t) => e + t.getLength()), 0);
    return !!super.postCheck(e, t, n)  &&  (i / s > .5  ||  a.length  >=  2)
}
}
t.ConvexDoorHallFeature = u
}

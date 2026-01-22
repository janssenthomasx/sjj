/**
 * Module: PassagewayPlaner
 * Original ID: 614271
 * Exports: PassagewayPlaner
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PassagewayPlaner = void 0;
const o = n(815362),
r = n(214604);
t.PassagewayPlaner = class {

    constructor(e) {

        this.curvesIntersectTypes = [o.MathAlg.CurveCuvePositonType.INTERSECT_IN,
            o.MathAlg.CurveCuvePositonType.INTERSECT_ON],
        this.loopsIntersectTypes = [o.MathAlg.LoopLoopPositonType.INTERSECT,
            o.MathAlg.LoopLoopPositonType.EQUAL,
            o.MathAlg.LoopLoopPositonType.IN,
            o.MathAlg.LoopLoopPositonType.CONTAIN],
        this.extractor = new r.OpeningsExtractor(e, "none"),
        this.floorOuterCurves = e.worldRawPath2d.outer;
        const t = Array.from(this.extractor.doors);
        this.openings = [...t],
        this.hostInfos = this.extractor.getDoorHostInfos()
    }
getOpeningPassageWay(e) {

    const {

        openingFloorOverlapCurve: t
    } = e;
let n,
r;
return t  &&  t instanceof o.Line2d ? ({

    line: r,
    loop: n
} = this.getPassageWayLoop(e)) : (n = void 0, r = void 0),
{

    ...e,
    opening: this.openings.find((t => t.id   == =  e.openingId)),
    loop: n,
    line: r
}
}
getPassageWayLoop(e) {

    const t = e.openingFloorOverlapCurve,
    n = this.floorOuterCurves,
    r = t.getRightNormal(),
    a = t.getMidPt(),
    i = a.clone().translate(r.multiplied(.1)),
    s = new o.Line2d(i, r, [0, 1e3]),
    c = n.find((e => this.curvesIntersectTypes.includes(o.MathAlg.PositionJudge.curveToCurve(e, s))));
    if (c) {

        const t = this.isAsSlidingDoor(e) ? .8 : a.distanceTo(c.getProjectedPtBy(a));
        return this.getLoopLine(e, t)
    }
return {

    loop: void 0,
    line: void 0
}
}
getLoopLine(e, t) {

    const n = e.extendedOpeningFloorOverlapCurve ? ? e.openingFloorOverlapCurve,
    r = n.getRightNormal(),
    a = n.clone().translate(r.multiplied(t));
    return {

        loop: new o.Loop([n.getEndPt(), n.getStartPt(), a.getStartPt(), a.getEndPt()]),
        line: new o.Line2d(n.getMidPt(), a.getMidPt())
    }
}
isAsSlidingDoor(e) {

    return e.contentType.includes("sliding")  ||  e.openingFloorOverlapCurve.getLength() > 1.5
}
isCrossPassageways(e, t) {

    let n,
    r = 0;
    for (const n of e.loop.getAllCurves())
    for (const e of t.loop.getAllCurves()) this.curvesIntersectTypes.includes(o.MathAlg.PositionJudge.curveToCurve(n, e))  &&  r++;
    return n = this.curvesIntersectTypes.includes(o.MathAlg.PositionJudge.curveToCurve(e.line, t.line)),
    n  ||  r  >=  4
}
getIntersectPtDistance(e, t) {

    if (e.line  &&  t.line) {

        const n = o.MathAlg.CalculateIntersect.curve2ds(e.line, t.line);
        return n[0] ? .point.distanceTo(e.line.getStartPt())
    }
return -1
}
cutoffPassagewayByPassageway(e, t) {

    let n = [];
    for (const r of t.loop.getAllCurves()) n.push(...o.MathAlg.CalculateIntersect.curve2ds(e.line, r));
    const r = n.sort(((t, n) => n.point.distanceTo(e.line.getStartPt()) - t.point.distanceTo(e.line.getStartPt())))[0] ? .point,
    a = {

        ...e
    };
if (r  &&  e.openingFloorOverlapCurve) {

    const {

        loop: t,
        line: n
    } = this.getLoopLine(e, r.distanceTo(e.line.getStartPt()));
a.loop = t,
a.line = n
}
return a
}
getPassageways() {

    return this.hostInfos.map((e => this.getOpeningPassageWay(e)))
}
getMergedPassageways() {

    let e = this.getPassageways();
    return e = this.cutOffPassageways(e),
    e
}
expandPassagewayByIncisions(e, t) {

    const n = t.filter((t => this.curvesIntersectTypes.includes(o.MathAlg.PositionJudge.curveToCurve(e.line, t))  &&  e.line.isPerpendicularTo(t))).sort(((t, n) => t.getMidPt().distanceTo(e.line.getStartPt()) - n.getMidPt().distanceTo(e.line.getStartPt())))[0],
    r = e.openingFloorOverlapCurve.clone();
    if (n  &&  r.isLine2d()) {

        const t = r.getProjectedPtBy(n.getStartPt()),
        o = r.getProjectedPtBy(n.getEndPt());
        r.extend(Math.min(t.distanceTo(r.getStartPt()), o.distanceTo(r.getStartPt())), !1),
        r.extend(Math.min(t.distanceTo(r.getEndPt()), o.distanceTo(r.getEndPt())), !0),
        e.extendedOpeningFloorOverlapCurve = r;
        const {

            line: a,
            loop: i
        } = this.getLoopLine(e, e.line.getLength());
    e.line = a,
    e.loop = i
}
}
cutOffPassageways(e) {

    const t = [];
    for (const n of e) {

        let o = n;
        if (!this.isAsSlidingDoor(n)) {

            const t = e.filter((e => e  ! ==   n  &&  !this.isAsSlidingDoor(e)  &&  this.isCrossPassageways(n, e))).sort(((e, t) => this.getIntersectPtDistance(n, t) - this.getIntersectPtDistance(n, e)))[0];
            t  &&  (o = this.cutoffPassagewayByPassageway(n, t))
        }
    t.push(o)
}
return t
}
getExpandMergePassageways(e) {

    let t = this.getPassageways();
    for (const n of t) this.expandPassagewayByIncisions(n, e);
    return t = this.cutOffPassageways(t),
    t
}
getPassagewayIntersectWithIncisions(e) {

    return this.getExpandMergePassageways(e).filter((e => !this.isAsSlidingDoor(e)))
}
getPassagewaySvgMasks(e) {

    const t = [];
    for (const n of e) t.push({

        loop: n.loop,
        style: {

            fill: "#477502"
        }
});
return t
}
}
}

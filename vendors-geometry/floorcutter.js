/**
 * Module: Floorcutter
 * Original ID: 190287
 * Exports: RegionDivider, Floorcutter
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RegionDivider = t.Floorcutter = void 0;
const o = n(815362),
r = n(888439),
a = n(25701),
i = n(114857),
s = n(330328),
c = n(49694),
l = n(214604),
d = n(577714),
u = n(159534),
h = [i.ConcaveUShapeFeature,
    a.ConvexUShapeFeature,
    a.ConvexRightHalfUShapeFeature,
    a.ConvexLeftHalfUShapeFeature,
    s.ConvexLShapeFeature,
    c.ConvexHallwayShapeFeature,
    a.ConvexBalconyFeature,
    a.ConvexDoorHallFeature];
class f {

    constructor(e, t, n = [], a = h) {

        this.featureLists = [],
        this.currentStepExtractedFeatures = [];
        const i = new r.Polygon(e);
        this.targetPolygon = i,
        this.currentPolygon = i,
        this.forbiddenAreaLoops = n.map((e => new o.Loop(e.getCornerPts()).scale(.99, e.getCenter()))),
        this.floorContext = {

            openings: t,
            hintBoxes: [],
            minBoxDimension: 1 / 0
        },
    this.extractors = a.map((e => new d.FeatureExtractor(e, this.floorContext)))
}
get isMeetTerminateCondition() {

    return this.targetPolygon.curves.length < 5  ||  0  ==  this.currentStepExtractedFeatures.length  ||  this.currentPolygon.curves.length < 5
}
execute() {

    let e = 0;
    const t = .5 * this.targetPolygon.area;
    do {

        let n = [];
        for (const e of this.extractors) {

            const o = e.extractFrom(this.currentPolygon);
            for (const e of o)
            if (this._isFeatureIntersectForbiddenArea(e)) this.forbiddenAreaLoops.push(e.selfPolygon.outerLoop);
            else {

                if (!(e.toPolygon.area > t)) break;
                this.currentPolygon = e.toPolygon,
                n.push(e)
            }
    }
this.featureLists.push(n),
this.currentStepExtractedFeatures = n,
e++
} while (!this.isMeetTerminateCondition  &&  e < 100);
const n = this._getValidFeatureHostInfos(this.featureLists.flat()),
o = [];
if (!n.length) return o;
for (let e = 0; e < n.length; e++) {

    const t = this._filterOutNonAdjacentFeature(n.slice(0, e + 1)),
    r = t.at(-1).feature;
    o.push({

        floorOuterLoop: r.toPolygon.outerLoop,
        featureHostInfos: this._getFeatureHostInfos(t)
    })
}
return o
}
_filterOutNonAdjacentFeature(e) {

    if (e.length < 2) return e;
    const t = e.at(-1).feature,
    n = t.toPolygon.outerLoop,
    a = e.filter((({

        feature: e
    }) => o.MathAlg.PositionJudge.loopToLoop(e.selfPolygon.outerLoop, n, void 0, !0)   == =  o.MathAlg.LoopLoopPositonType.INTERSECT)),
i = [],
s = t.toPolygon.curves;
for (let e of a) {

    const t = e.openingFloorOverlapCurve,
    n = s.find((e => r.CURVE_CURVE_OVERLAP_RESULTS.includes(o.MathAlg.PositionJudge.curveCurveOverlap(e, t))));
    e = n  &&  (!n.containsProjectedPt(t.getStartPt())  ||  !n.containsProjectedPt(t.getEndPt())) ? this._updateFeatureHostInfo(e, s) : e,
    e  &&  i.push(e)
}
return i
}
_updateFeatureHostInfo(e, t) {

    const n = this._getFeatureHostInfo(e.feature, t);
    return n ? (e.posParam = n.posParam, e) : null
}
_getFeatureHostInfos(e) {

    return {

        bottomProfileGeomCollectionWKT: "",
        centerPtsGeomCollectionWKT: "",
        centerPtsMultiPointWKT: "",
        hostCurveIndexStr: "",
        count: e.length,
        normalizedType: "centroid",
        openingType: "feature",
        hostInfos: e
    }
}
_getValidFeatureHostInfos(e) {

    const t = [];
    if (e.length < 1) return t;
    for (const n of e) {

        const e = this._getFeatureHostInfo(n, n.toPolygon.outerLoop.getAllCurves());
        e  &&  t.push(e)
    }
return l.OpeningsExtractor.sortOpeningHostInfos(t)
}
_getFeatureHostInfo(e, t, n = .5) {

    let o = null;
    const r = e.getOverlapCurveWith(t);
    if (r ? .overlapCurve  &&  r ? .overlapCurve.getLength() > n) {

        const e = (0, u.findLineGroupInCurves)(r.floorCurve, t);
        if (e) {

            const {

                overlapCurve: t
            } = r,
        n = e.line,
        a = n.getRange(),
        i = a.getLength(),
        s = a.min,
        c = (a.clamp(n.getParamAt(t.getStartPt())) - s) / i,
        l = (a.clamp(n.getParamAt(t.getEndPt())) - s) / i,
        d = Math.min(c, l),
        u = Math.max(c, l),
        h = (d + u) / 2;
        o = {

            group: e.group,
            hostCurveIndex: e.index,
            openingIndex: -1,
            posParam: {

                startParam: d,
                endParam: u,
                centerParam: h
            },
        type: r.feature.type,
        feature: r.feature,
        openingFloorOverlapCurve: t,
        contentType: "feature",
        categoryId: "feature-category",
        hostCurveLength: n.getLength(),
        linkRoomType: "none",
        zBottom: 0,
        zTop: 2.8,
        openingType: "feature"
    }
}
}
return o
}
_isFeatureIntersectForbiddenArea(e) {

    return this.forbiddenAreaLoops.some((t => o.MathAlg.PositionJudge.loopToLoop(t, e.selfPolygon.outerLoop, o.Tolerance.LENGTH_EPS, !0)  !=  o.MathAlg.LoopLoopPositonType.OUT))
}
}
t.Floorcutter = f;
t.RegionDivider = class extends f {

    execute() {

        let e = 0;
        this.targetPolygon.area;
        do {

            let t = [];
            for (const e of this.extractors) {

                const n = e.extractFrom(this.currentPolygon);
                for (const e of n) this._isFeatureIntersectForbiddenArea(e) ? this.forbiddenAreaLoops.push(e.selfPolygon.outerLoop) : (this.currentPolygon = e.toPolygon, t.push(e))
            }
        this.featureLists.push(t),
        this.currentStepExtractedFeatures = t,
        e++
    } while (!this.isMeetTerminateCondition  &&  e < 100);
const t = this._getValidFeatureHostInfos(this.featureLists.flat()),
n = [];
if (!t.length) return n;
for (let e = 0; e < t.length; e++) {

    const o = this._filterOutNonAdjacentFeature(t.slice(0, e + 1)),
    r = o.at(-1).feature;
    n.push({

        floorOuterLoop: r.toPolygon.outerLoop,
        featureHostInfos: this._getFeatureHostInfos(o)
    })
}
return n
}
_isFeatureIntersectForbiddenArea(e) {

    return !1
}
}
}

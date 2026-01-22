/**
 * Module: RegionCutter
 * Original ID: 235051
 * Exports: RegionCutter
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RegionCutter = void 0;
const o = n(815362),
r = n(888439),
a = n(577714),
i = n(159534),
s = [n(481446).ExpandRegionFeature];
o.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP,
o.MathAlg.CurveCuvePositonType.OVERLAP;
t.RegionCutter = class {

    constructor(e, t, n, o = s) {

        this.featureLists = [],
        this.currentStepExtractedFeatures = [];
        const i = new r.Polygon(e);
        this.targetPolygon = i,
        this.currentPolygon = i,
        this.forbiddenAreaLoops = [],
        this.shouldContainHintBoxes = n,
        this.floorContext = {

            openings: t,
            hintBoxes: n,
            minBoxDimension: n.reduce(((e, t) => Math.min(e, t.marginedBox.getSize().x, t.marginedBox.getSize().y)), Number.MAX_VALUE)
        },
    this.extractors = o.map((e => new a.FeatureExtractor(e, this.floorContext)))
}
get isMeetTerminateCondition() {

    return 0  ==  this.currentStepExtractedFeatures.length  ||  this.targetPolygon.curves.length < 5  ||  this.currentPolygon.curves.length < 5
}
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
_filterOutNonAdjacentFeature(e) {

    if (e.length < 2) return e;
    const t = e.at(-1).feature.toPolygon.outerLoop;
    return e.filter((({

        feature: e
    }) => o.MathAlg.PositionJudge.loopToLoop(e.selfPolygon.outerLoop, t, void 0, !0)   == =  o.MathAlg.LoopLoopPositonType.INTERSECT))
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

        const e = n.getOverlapCurveWith(n.toPolygon.outerLoop.getAllCurves());
        if (e ? .featureCurve  &&  e ? .featureCurve.getLength() > .5) {

            const o = (0, i.findLineGroupInCurves)(e.floorCurve, n.toPolygon.outerLoop.getAllCurves());
            if (o) {

                const {

                    featureCurve: n
                } = e,
            r = o.line,
            a = r.getRange().getLength(),
            i = r.getRange().min,
            s = (r.getParamAt(n.getStartPt()) - i) / a,
            c = (r.getParamAt(n.getEndPt()) - i) / a,
            l = Math.min(s, c),
            d = Math.max(s, c),
            u = (l + d) / 2,
            h = {

                group: o.group,
                hostCurveIndex: o.index,
                openingIndex: -1,
                posParam: {

                    startParam: l,
                    endParam: d,
                    centerParam: u
                },
            feature: e.feature,
            openingFloorOverlapCurve: e.featureCurve,
            contentType: "feature",
            categoryId: "feature-category",
            hostCurveLength: r.getLength(),
            linkRoomType: "none",
            zBottom: 0,
            zTop: 2.8,
            openingType: "feature"
        };
    t.push(h)
}
}
}
return t
}
_isFeatureIntersectForbiddenArea(e) {

    return this.forbiddenAreaLoops.some((t => o.MathAlg.PositionJudge.loopToLoop(t, e.selfPolygon.outerLoop, o.Tolerance.LENGTH_EPS, !0)  !=  o.MathAlg.LoopLoopPositonType.OUT))
}
}
}

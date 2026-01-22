/**
 * Module: RoomExtractor
 * Original ID: 200158
 * Exports: RoomExtractor
 */

function(e, t, n) {

    "use strict";
    var o = this  &&  this.__importDefault  ||  function(e) {

        return e  &&  e.__esModule ? e : {

            default: e
        }
};
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.RoomExtractor = void 0;
const r = n(635589),
a = n(525137),
i = n(722495),
s = n(333068),
c = n(214604),
l = n(815362),
d = n(190287),
u = n(224267),
h = n(235051),
f = n(866594),
g = n(565639),
p = o(n(177384)),
y = n(159534),
m = n(614271);
class b extends i.Extractor {

    constructor(e, t, n = "centroid") {

        super(e, n),
        this.groupExtractInfos = [],
        this.remainFloorOuterCurves = [],
        this.options = t,
        this.contentsExtractor = new a.ContentsExtractor(e, n)
    }
updateGroupExtractInfos(e) {

    return this.groupExtractInfos = e,
    this
}
_getGroupInfosByContentInfos(e) {

    const t = u.GroupUtil.covertContentsToFakeContents(e.contents);
    return u.GroupUtil.covertGroupExtractInfos(this.groupExtractInfos, t)
}
extractGroupInfos() {

    const e = new a.ContentsExtractor(this.floor, this.normalizeType),
    t = u.GroupUtil.covertContentsToFakeContents(e.contents);
    return u.GroupUtil.getGroupExtractInfos(this.groupExtractInfos, t)
}
extractRoomMany() {

    const e = this.floor.worldRawPath2d,
    t = this.contentsExtractor.extract(),
    n = this.contentsExtractor.getContent3dBoxes().map((e => new l.Box2(e.getCornerPts())));
    let o = t.contents.map((e => ({

        id: e.id,
        seekId: e.seekId,
        categoryIds: e.categoryIds,
        contentType: e.contentType,
        centerWKT: s.WKTUtils.pointToWKT(e.position),
        box2WKT: s.WKTUtils.box2ToWKT(e.box2),
        zRotationInDegree: (e.rotation.z % 360 + 360) % 360
    }))),
r = new c.OpeningsExtractor(this.floor, this.normalizeType).extract(),
i = this._getGroupInfosByContentInfos(this.contentsExtractor);
const u = new d.Floorcutter(e.outer, r, n).execute(),
h = {

    outer: e.outer.map((e => e.clone().translate(this.translate2D))).map((e => e instanceof l.Line2d ? e : new l.Line2d(e.getStartPt(), e.getEndPt()))),
    holes: e.holes.map((e => e.map((e => e.clone().translate(this.translate2D))).map((e => e instanceof l.Line2d ? e : new l.Line2d(e.getStartPt(), e.getEndPt())))))
},
f = [{

        numOfOuterCurves: h.outer.length,
        contentsConcaveHullPolygonWKT: s.WKTUtils.polygonToWKT({

            outer: t.contentsConcaveHull.hullLines,
            holes: []
        }),
    floorPolygonWKT: s.WKTUtils.polygonToWKT(h),
    contentBoxesMultiPolygonWKT: s.WKTUtils.boxesToMultiPolygonWKT(t.content2dBoxes),
    openings: r,
    contents: o,
    groups: i,
    cutPolygons: [],
    regionPolygons: [],
    worldRawPath2dDump: this._dumpPolygon({

        outer: e.outer.map((e => e.clone())).map((e => e instanceof l.Line2d ? e : new l.Line2d(e.getStartPt(), e.getEndPt()))),
        holes: e.holes.map((e => e.map((e => e.clone())).map((e => e instanceof l.Line2d ? e : new l.Line2d(e.getStartPt(), e.getEndPt())))))
    }),
hasDIY: this._isRoomHasDIY(e.outer),
hasPM: this.contentsExtractor.hasParametricModel(),
glazedFacadeIndex: this.getGlazedFacadeIndex(this.floor),
translateWKT: s.WKTUtils.pointToWKT(this.translate2D)
}];
for (const e of u) {

    const {

        floorOuterLoop: t,
        featureHostInfos: n
    } = e,
d = t.copyAllCurves().map((e => e instanceof l.Line2d ? e : new l.Line2d(e.getStartPt(), e.getEndPt())));
r = new c.OpeningsExtractor(this.floor, this.normalizeType, d).extract(),
n.hostInfos.forEach((e => {

    delete e.feature
})),
r.hostInfos.push(...n.hostInfos);
const u = new a.ContentsExtractor(this.floor, this.normalizeType, d),
h = u.extract();
o = h.contents.map((e => ({

    id: e.id,
    seekId: e.seekId,
    categoryIds: e.categoryIds,
    contentType: e.contentType,
    style: e.style,
    centerWKT: s.WKTUtils.pointToWKT(e.position),
    box2WKT: s.WKTUtils.box2ToWKT(e.box2),
    zRotationInDegree: (e.rotation.z % 360 + 360) % 360
}))),
i = this._getGroupInfosByContentInfos(u);
const g = this._getTranslate2D(t),
p = d.map((e => e.clone().translate(g)));
f.push({

    numOfOuterCurves: d.length,
    contentsConcaveHullPolygonWKT: s.WKTUtils.polygonToWKT({

        outer: h.contentsConcaveHull.hullLines,
        holes: []
    }),
floorPolygonWKT: s.WKTUtils.polygonToWKT({

    outer: p,
    holes: []
}),
contentBoxesMultiPolygonWKT: s.WKTUtils.boxesToMultiPolygonWKT(h.content2dBoxes),
openings: r,
cutPolygons: [],
regionPolygons: [],
worldRawPath2dDump: this._dumpPolygon({

    outer: d,
    holes: []
}),
hasDIY: this._isRoomHasDIY(d),
hasPM: this.contentsExtractor.hasParametricModel(),
glazedFacadeIndex: this.getGlazedFacadeIndex(this.floor),
translateWKT: s.WKTUtils.pointToWKT(g)
})
}
return f
}
extractRoomBySkeleton() {

    const e = this.floor.worldRawPath2d,
    t = new c.OpeningsExtractor(this.floor, "none").extract(),
    n = new d.Floorcutter(e.outer, t, [], []),
    o = n.execute(),
    r = o.at(-1) ? .featureHostInfos ? .hostInfos ? ? [],
    i = n.featureLists.flat().at(-1) ? .toPolygon.outerLoop,
    u = i ? i.getAllCurves() : e.outer,
    h = new g.FloorSkeleton(u);
    if (!h.isValid()) return p.default.error("骨架计算时，轮廓不合法"),
    [];
    const f = h.execute()[0];
    if (!f) return [];
    const m = f.path,
    b = f.path.outer,
    v = f.curveInfos,
    T = this.extractPolygonCuts(e, t, []),
    _ = (this.getMergeableFeatures(v, T.featureHostInfos, t.hostInfos.filter((({

        openingType: e
    }) => "door"   == =  e))), v.filter((e => "face"   == =  e.type)).map((e => e.curve))),
C = new c.OpeningsExtractor(this.floor, this.normalizeType, _, b).extract(),
E = h.getFeatureHostInfos(b, v).filter((e => "mergedIncision"  ! ==   e.type)),
x = [...r,
    ...E];
C.hostInfos = [...C.hostInfos.filter((e => "feature"  ! ==   e.openingType)),
    ...x];
const S = this._getTranslate2D(new l.Loop(b)),
I = b.map((e => e.clone().translate(S)));
let P = [];
P = [...(0, y.getPolygonCutsMasks)(n.featureLists.flat()),
    ...(0, y.getSkeletonPolygonMasks)([new l.Loop(b)]),
    ...(0, y.getFeatureFloorCurveMasks)(x),
    ...(0, y.getMergedFeatureFloorCurveMasks)(E.filter((({

        type: e
    }) => "mergedIncision"   == =  e))),
...(0, y.getDoorFloorCurveMasks)(C.hostInfos.filter((({

    openingType: e
}) => "door"   == =  e)), b),
...(0, y.getWindowFloorCurveMasks)(C.hostInfos.filter((({

    openingType: e
}) => "window"   == =  e)), b)],
(0, y.dispatchHSAppUpdateFloorMaskSVGs)(this.floor, P);
const w = new a.ContentsExtractor(this.floor, this.normalizeType, b),
R = w.extract();
let M = R.contents.map((e => ({

    id: e.id,
    seekId: e.seekId,
    categoryIds: e.categoryIds,
    contentType: e.contentType,
    centerWKT: s.WKTUtils.pointToWKT(e.position),
    box2WKT: s.WKTUtils.box2ToWKT(e.box2),
    zRotationInDegree: (e.rotation.z % 360 + 360) % 360
}))),
L = this._getGroupInfosByContentInfos(w);
return [{

        numOfOuterCurves: I.length,
        contentsConcaveHullPolygonWKT: s.WKTUtils.polygonToWKT({

            outer: R.contentsConcaveHull.hullLines,
            holes: []
        }),
    floorPolygonWKT: s.WKTUtils.polygonToWKT({

        outer: I,
        holes: []
    }),
contentBoxesMultiPolygonWKT: s.WKTUtils.boxesToMultiPolygonWKT(R.content2dBoxes),
openings: C,
contents: M,
groups: L,
cutPolygons: P,
regionPolygons: [],
worldRawPath2dDump: this._dumpPolygon({

    outer: b.map((e => e.clone())).map((e => e instanceof l.Line2d ? e : new l.Line2d(e.getStartPt(), e.getEndPt()))),
    holes: m.holes.map((e => e.map((e => e.clone())).map((e => e instanceof l.Line2d ? e : new l.Line2d(e.getStartPt(), e.getEndPt())))))
}),
hasDIY: this._isRoomHasDIY(b),
hasPM: w.hasParametricModel(),
glazedFacadeIndex: this.getGlazedFacadeIndex(this.floor),
translateWKT: s.WKTUtils.pointToWKT(S)
}]
}
extractRoomByDivideSpace() {

    const e = this.floor.worldRawPath2d,
    t = this.contentsExtractor.extract(),
    n = this.options ? .contentsConcaveHullPolygonWKT ? s.WKTUtils.polygonToWKT({

        outer: t.contentsConcaveHull.hullLines,
        holes: []
    }) : "",
o = this.options ? .contentBoxesMultiPolygonWKT ? s.WKTUtils.boxesToMultiPolygonWKT(t.content2dBoxes) : "",
r = {

    outer: e.outer.map((e => e.clone().translate(this.translate2D))),
    holes: e.holes.map((e => e.map((e => e.clone().translate(this.translate2D)))))
};
let a = this.options ? .floorPolygonWKT ? s.WKTUtils.polygonToWKT(r) : "";
this.openingsExtractor = new c.OpeningsExtractor(this.floor, this.normalizeType);
let i = this.openingsExtractor.extract();
const d = t.contents.map((e => ({

    id: e.id,
    seekId: e.seekId,
    categoryIds: e.categoryIds,
    contentType: e.contentType,
    centerWKT: s.WKTUtils.pointToWKT(e.position),
    box2WKT: s.WKTUtils.box2ToWKT(e.box2),
    zRotationInDegree: (e.rotation.z % 360 + 360) % 360
}))),
{

    polygonCuts: u,
    features: h
} = this.extractPolygonCuts(e, i, this.contentsExtractor.getContent3dBoxes().map((e => new l.Box2(e.getCornerPts())))),
f = new g.FloorSkeleton(e.outer),
p = f.execute()[0];
let b = p.path.outer;
const v = p.curveInfos,
T = v.filter((e => "incision"   == =  e.type  &&  e.curve.isLine2d())).map((e => e.curve)),
_ = new m.PassagewayPlaner(this.floor),
C = _.getExpandMergePassageways(T),
E = _.getPassagewaySvgMasks(C),
x = f.getFeatureHostInfos(b, v).filter((e => "mergedIncision"  ! ==   e.type)),
S = [...E,
    ...(0, y.getSkeletonPolygonMasks)([new l.Loop(b)]),
    ...(0, y.getFeatureFloorCurveMasks)(x)];
if (h.length) {

    const e = h.at(-1);
    this.remainFloorOuterCurves = e.toPolygon.curves,
    this.openingsExtractor = new c.OpeningsExtractor(this.floor, this.normalizeType, this.remainFloorOuterCurves),
    i = this.openingsExtractor.extract(),
    this.translate2D = this._getTranslate2D(e.toPolygon.outerLoop);
    const t = this.remainFloorOuterCurves.map((e => e.clone().translate(this.translate2D)));
    a = s.WKTUtils.polygonToWKT({

        outer: t,
        holes: []
    })
} else this.remainFloorOuterCurves = r.outer;
return [{

        numOfOuterCurves: r.outer.length,
        contentsConcaveHullPolygonWKT: n,
        floorPolygonWKT: a,
        contentBoxesMultiPolygonWKT: o,
        openings: i,
        contents: d,
        cutPolygons: S,
        regionPolygons: [],
        worldRawPath2dDump: {

            outer: [],
            holes: []
        },
    hasDIY: this._isRoomHasDIY(e.outer),
    hasPM: this.contentsExtractor.hasParametricModel(),
    glazedFacadeIndex: this.getGlazedFacadeIndex(this.floor),
    translateWKT: s.WKTUtils.pointToWKT(this.translate2D)
}]
}
extractRoomByMultiSkeleton() {

    const e = this.floor.worldRawPath2d,
    t = new c.OpeningsExtractor(this.floor, "none").extract(),
    n = new m.PassagewayPlaner(this.floor),
    o = new d.Floorcutter(e.outer, t, [], []),
    r = o.execute(),
    i = r.at(-1) ? .featureHostInfos ? .hostInfos ? ? [],
    u = o.featureLists.flat().at(-1) ? .toPolygon.outerLoop;
    let h = u ? u.getAllCurves() : e.outer,
    f = [],
    b = [];
    for (let r = 0; r < 2; r++) {

        const r = new g.FloorSkeleton(h);
        if (!r.isValid()) return p.default.error("骨架计算时，轮廓不合法"),
        [];
        const d = r.execute()[0];
        if (!d) return [];
        const u = d.path;
        let m = d.path.outer;
        const v = d.curveInfos,
        T = this.extractPolygonCuts(e, t, []),
        _ = (this.getMergeableFeatures(v, T.featureHostInfos, t.hostInfos.filter((({

            openingType: e
        }) => "door"   == =  e))), v.filter((e => "face"   == =  e.type)).map((e => e.curve))),
    C = new c.OpeningsExtractor(this.floor, this.normalizeType, _, m).extract(),
    E = r.getFeatureHostInfos(m, v).filter((e => "mergedIncision"  ! ==   e.type)),
    x = v.filter((e => "incision"   == =  e.type  &&  e.curve.isLine2d())).map((e => e.curve)),
    S = (n.getExpandMergePassageways(x), new l.Loop(m)),
    I = n.getPassagewayIntersectWithIncisions(x),
    P = r.cutSkeleton(S, I.map((e => e.loop)));
    let w;
    if (!P.length) {

        w = P;
        break
    }
w = new g.FloorSkeleton(P).execute()[0].path.outer;
const R = [...i,
    ...E];
C.hostInfos = [...C.hostInfos.filter((e => "feature"  ! ==   e.openingType)),
    ...R];
const M = this._getTranslate2D(new l.Loop(w)),
L = w.map((e => e.clone().translate(M)));
r.shouldStopCut(w)  ||  (f = [...f, ...(0, y.getPolygonCutsMasks)(o.featureLists.flat()), ...(0, y.getSkeletonPolygonMasks)([new l.Loop(w)]), ...(0, y.getFeatureFloorCurveMasks)(R), ...(0, y.getMergedFeatureFloorCurveMasks)(E.filter((({

        type: e
    }) => "mergedIncision"   == =  e))), ...(0, y.getDoorFloorCurveMasks)(C.hostInfos.filter((({

    openingType: e
}) => "door"   == =  e)), w), ...(0, y.getWindowFloorCurveMasks)(C.hostInfos.filter((({

openingType: e
}) => "window"   == =  e)), w)]),
h = r.cutSkeleton(new l.Loop(h), [new l.Loop(w)]);
const D = new a.ContentsExtractor(this.floor, this.normalizeType, w),
O = D.extract();
let A = O.contents.map((e => ({

    id: e.id,
    seekId: e.seekId,
    categoryIds: e.categoryIds,
    contentType: e.contentType,
    centerWKT: s.WKTUtils.pointToWKT(e.position),
    box2WKT: s.WKTUtils.box2ToWKT(e.box2),
    zRotationInDegree: (e.rotation.z % 360 + 360) % 360
}))),
B = this._getGroupInfosByContentInfos(D);
b.push({

    numOfOuterCurves: L.length,
    contentsConcaveHullPolygonWKT: s.WKTUtils.polygonToWKT({

        outer: O.contentsConcaveHull.hullLines,
        holes: []
    }),
floorPolygonWKT: s.WKTUtils.polygonToWKT({

    outer: L,
    holes: []
}),
contentBoxesMultiPolygonWKT: s.WKTUtils.boxesToMultiPolygonWKT(O.content2dBoxes),
openings: C,
contents: A,
groups: B,
cutPolygons: f,
regionPolygons: [],
worldRawPath2dDump: this._dumpPolygon({

    outer: w.map((e => e.clone())).map((e => e instanceof l.Line2d ? e : new l.Line2d(e.getStartPt(), e.getEndPt()))),
    holes: u.holes.map((e => e.map((e => e.clone())).map((e => e instanceof l.Line2d ? e : new l.Line2d(e.getStartPt(), e.getEndPt())))))
}),
hasDIY: this._isRoomHasDIY(w),
hasPM: D.hasParametricModel(),
glazedFacadeIndex: this.getGlazedFacadeIndex(this.floor),
translateWKT: s.WKTUtils.pointToWKT(M)
})
}
return (0, y.dispatchHSAppUpdateFloorMaskSVGs)(this.floor, f),
b
}
extractRoom() {

    const e = this.floor.worldRawPath2d,
    t = this.contentsExtractor.extract(),
    n = this.options ? .contentsConcaveHullPolygonWKT ? s.WKTUtils.polygonToWKT({

        outer: t.contentsConcaveHull.hullLines,
        holes: []
    }) : "",
o = this.options ? .contentBoxesMultiPolygonWKT ? s.WKTUtils.boxesToMultiPolygonWKT(t.content2dBoxes) : "",
r = {

    outer: e.outer.map((e => e.clone().translate(this.translate2D))),
    holes: e.holes.map((e => e.map((e => e.clone().translate(this.translate2D)))))
};
let a = this.options ? .floorPolygonWKT ? s.WKTUtils.polygonToWKT(r) : "";
this.openingsExtractor = new c.OpeningsExtractor(this.floor, this.normalizeType);
let i = this.openingsExtractor.extract();
const d = t.contents.map((e => ({

    id: e.id,
    seekId: e.seekId,
    categoryIds: e.categoryIds,
    contentType: e.contentType,
    centerWKT: s.WKTUtils.pointToWKT(e.position),
    box2WKT: s.WKTUtils.box2ToWKT(e.box2),
    zRotationInDegree: (e.rotation.z % 360 + 360) % 360
}))),
{

    polygonCuts: u,
    features: h
} = this.extractPolygonCuts(e, i, this.contentsExtractor.getContent3dBoxes().map((e => new l.Box2(e.getCornerPts()))));
if (h.length) {

    const e = h.at(-1);
    this.remainFloorOuterCurves = e.toPolygon.curves,
    this.openingsExtractor = new c.OpeningsExtractor(this.floor, this.normalizeType, this.remainFloorOuterCurves),
    i = this.openingsExtractor.extract(),
    this.translate2D = this._getTranslate2D(e.toPolygon.outerLoop);
    const t = this.remainFloorOuterCurves.map((e => e.clone().translate(this.translate2D)));
    a = s.WKTUtils.polygonToWKT({

        outer: t,
        holes: []
    })
} else this.remainFloorOuterCurves = r.outer;
return [{

        numOfOuterCurves: r.outer.length,
        contentsConcaveHullPolygonWKT: n,
        floorPolygonWKT: a,
        contentBoxesMultiPolygonWKT: o,
        openings: i,
        contents: d,
        cutPolygons: u,
        regionPolygons: [],
        worldRawPath2dDump: {

            outer: [],
            holes: []
        },
    hasDIY: this._isRoomHasDIY(e.outer),
    hasPM: this.contentsExtractor.hasParametricModel(),
    glazedFacadeIndex: this.getGlazedFacadeIndex(this.floor),
    translateWKT: s.WKTUtils.pointToWKT(this.translate2D)
}]
}
extractPolygonCuts(e, t, n) {

    const o = new d.RegionDivider(e.outer, t, n),
    r = o.execute(),
    a = o.featureLists.flat();
    return {

        polygonCuts: a.map((e => ({

            loop: e.selfPolygon.outerLoop,
            style: {

                fill: e.color
            }
    }))),
features: a,
featureHostInfos: r.reduce(((e, t) => [...e, ...t.featureHostInfos.hostInfos]), [])
}
}
extractRegionPolygons(e, t, n) {

    let o = [];
    const r = n.filter((t => f.RegionUtil.isBoxInterCurves(t.box, e.outer))),
    a = Math.max(.5, 0) / 2;
    r.forEach((e => {

        e.marginedBox = e.box.clone(), f.RegionUtil.expandBox(e.marginedBox, a)
    }));
const i = new h.RegionCutter(e.outer, t, r);
i.execute();
const s = i.featureLists;
for (const e of s)
for (const t of e) {

    const {

        fromPolygon: e,
        selfPolygon: n,
        toPolygon: r
    } = t;
o.push({

    loop: n.outerLoop,
    style: {

        fill: t.color,
        opacity: 1,
        "fill-opacity": .3,
        "stroke-dasharray": 10,
        "stroke-width": 5,
        stroke: "red"
    }
})
}
return {

    polygonCuts: o
}
}
getFloorSVGPath() {

    return ""
}
getContentBoxesSVGPath() {

    return ""
}
getContentBoxHullSVGPath() {

    return ""
}
_dumpPolygon(e) {

    return {

        outer: e.outer.map((e => e.dump())),
        holes: e.holes.map((e => e.map((e => e.dump()))))
    }
}
_isRoomHasDIY(e) {

    let t = !1;
    const n = new l.Loop(e);
    return this.floorPlan.forEachDIY2((e => {

        if (t) return;
        const o = e.getBottomProjection().unioned.map((e => new l.Loop(e[0])));
        t = o.some((e => l.MathAlg.PositionJudge.loopToLoop(e, n)  ! ==   l.MathAlg.LoopLoopPositonType.OUT))
    })),
t
}
_mergeFeatureHostInfoGroup(e, t) {

    const n = [...e ? .hostInfos ? ? [],
        ...t ? .hostInfos ? ? []];
    return {

        bottomProfileGeomCollectionWKT: "",
        centerPtsGeomCollectionWKT: "",
        centerPtsMultiPointWKT: "",
        hostCurveIndexStr: "",
        count: n.length,
        normalizedType: "centroid",
        openingType: "feature",
        hostInfos: n
    }
}
getMergeableFeatures(e, t, n) {

    const o = [],
    r = e.filter((e => "incision"   == =  e.type));
    if (r.length < 1) return o;
    const a = [l.MathAlg.CurveCuvePositonType.OVERLAP,
        l.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP];
    for (const {

        feature: e,
        openingFloorOverlapCurve: i
    } of t) {

    const s = r.find((e => a.includes(l.MathAlg.PositionJudge.curveCurveOverlap(e.curve, i)))),
    c = !!s,
    d = !n.filter((e => void 0  ! ==   e.openingFloorOverlapCurve)).some((t => e.selfPolygon.outerLoop.getAllCurves().some((e => a.includes(l.MathAlg.PositionJudge.curveCurveOverlap(e, t.openingFloorOverlapCurve)))))),
    u = !t.filter((t => t.feature  !=  e  &&  void 0  ! ==   t.openingFloorOverlapCurve)).some((t => e.selfPolygon.outerLoop.getAllCurves().some((e => a.includes(l.MathAlg.PositionJudge.curveCurveOverlap(e, t.openingFloorOverlapCurve))))));
    c  &&  d  &&  u  &&  (o.push(e), s.type = g.EnFaceCurveType.MergedIncision)
}
return o
}
mergeOuterWithFeatures(e, t) {

    let n = [e],
    o = t.map((e => e.selfPolygon.outerLoop.getAllCurves()));
    const a = r.HSCore.Util.TgWall.PTInstance().union(n, o);
    return a[0] ? .[0] ? ? n[0]
}
getGlazedFacadeIndex(e) {

    const t = e.worldRawPath2d.outer,
    n = new Set,
    o = new Set;
    e.structureFaces.forEach((e => {

        e.openings.forEach((e => {

            r.HSCore.Util.Content.isDoorOpening(e) ? n.add(e) : e instanceof r.HSCore.Model.Window  &&  o.add(e)
        })), e.parametricOpenings.forEach((e => {

        r.HSCore.Util.Content.isDoorOpening(e) ? n.add(e) : o.add(e)
    }))
}));
for (const o of n)
if (o.linkFaces.some((e => e.roomInfo ? .floors.map((e => e.roomType)).includes(r.HSCore.Model.RoomTypeEnum.Balcony)))) {

    const n = o.linkFaces.find((t => t.roomInfo.floors.includes(e))) ? .faceInfo.curve;
    if (n) return (0, y.findLineGroupInCurves)(n.reversed(), t).index
}
const a = ["2bc73bd5-2f0a-467c-a8ec-4ff285b3a000",
    "396574c7-c69d-4fe6-bdd7-69a7bf1d46d6"],
i = new Map;
for (const n of o) {

    const o = n.linkFaces.find((t => t.roomInfo ? .floors.includes(e))) ? .faceInfo.curve;
    if (o) {

        const e = (0, y.findLineGroupInCurves)(o.reversed(), t).index,
        r = i.get(e) ? ? [];
        r.push(n),
        i.set(e, r)
    }
}
for (const o of n) {

    if (!o.metadata.categories.some((e => a.includes(e)))) continue;
    const n = o.linkFaces.find((t => t.roomInfo ? .floors.includes(e))) ? .faceInfo.curve;
    if (n) {

        const e = (0, y.findLineGroupInCurves)(n.reversed(), t).index,
        r = i.get(e) ? ? [];
        r.push(o),
        i.set(e, r)
    }
}
let s = 0,
c = 0;
for (const [e, t] of i.entries()) {

    const n = t.reduce(((e, t) => e + t.XSize), 0);
    n > c  &&  (c = n, s = e)
}
return s
}
}
t.RoomExtractor = b
}

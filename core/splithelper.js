/**
 * Module: SplitHelper
 * Original ID: 12139
 * Exports: SplitHelper
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SplitHelper = void 0;
const i = o(55256),
n = o(21156),
r = o(93932),
a = o(85492),
s = o(20198),
l = o(98790),
c = o(94828),
d = o(59256),
h = o(82657),
u = o(41861);
t.SplitHelper = class {

    constructor(e) {

        this._layer = e
    }
get _slabBuilder() {

    return this._layer.slabBuilder
}
get _roomBuilder() {

    return this._layer.roomBuilder
}
splitWholeRegionsByMigrate(e, t) {

    const o = e.getMaster();
    if (!o) return;
    const s = this._canSplitByMigrate(e, t);
    if (!s) return;
    const {

        roomRegion: h,
        splitCurves: u
    } = s,
g = h.clone();
this.addRoomRegionCurves(g, u, n.RoomSplitCurveType.Deprecated),
this._slabBuilder.roomRegionList = this._slabBuilder.roomRegionList.filter((e => e.id  ! ==   g.id)).concat(g);
const p = e.rawPath,
f = [p.outer].concat(p.holes),
m = i.TrimmedSurface.createByBoundary3d(e.surfaceObj.surface, f, e.surfaceObj.sameDirWithSurface),
y = g.splitCurves.map((e => {

    const {

        curve: t
    } = e, o = new i.Vector3(t.getStartPt().x, t.getStartPt().y, 0), n = new i.Vector3(t.getEndPt().x, t.getEndPt().y, 0);
return new i.Line3d(o, n)
})),
_ = a.TgWallUtil.splitBrepFace(m, y),
C = [];
_.forEach(((t, i) => {

    var n;
    if (0   == =  i) {

        const {

            outerPath: o,
            innerPaths: i,
            surface: n,
            sameDirWithSurface: a
        } = r.TgUtil.getFaceBaseInfo(t);
    l.FaceUtil.updateFace(e, o, i, n, a, void 0, !0), HSCore.Util.Paints.updateFaceMixpaint(e), C.push(e.id)
} else {

const i = a.TgWallUtil.createModelFaceFromBrepFace(t, void 0, void 0, "floor");
i.material = null   == =  (n = e.material)  ||  void 0   == =  n ? void 0 : n.clone(), i.material.mixpaint.faceEntity = i, d.TgSlabUtil.addSlabFace(this._layer, o, c.SlabFaceType.top, i, void 0, g.id), HSCore.Util.Paints.updateFaceMixpaint(i), C.push(i.id)
}
}))
}
splitRegion(e, t) {

    const o = this._canSplit(e, t);
    if (!o) return !1;
    const {

        roomRegion: i,
        splitCurves: r
    } = o,
a = i.clone();
return this.addRoomRegionCurves(a, r, n.RoomSplitCurveType.Space),
this._slabBuilder.roomRegionList = this._slabBuilder.roomRegionList.filter((e => e.id  ! ==   a.id)).concat(a),
this._roomBuilder.build({

    spaceOptions: {

        slabData: {

            fitType: h.SpaceSlabFitType.No
        },
    splitData: {

        addCurves: r
    }
}
}),
!0
}
deleteRegion(e) {

    const t = this._slabBuilder.roomRegionList.find((t => this._getSpaceInfos(t.id).some((t => t.floors.includes(e)))));
    if (!t) return !1;
    const o = this._getSpaceInfos(t.id),
    n = o.find((t => t.floors.includes(e)));
    let s;
    const l = o.reduce(((t, o) => (o.floors.forEach((o => o  ! ==   e  &&  t.push(o))), t)), []);
    if (e.worldRawPath2d.outer.some((e => {

        const t = l.find((t => t.worldRawPath2d.outer.some((t => [i.MathAlg.CurveCuvePositonType.OVERLAP, i.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP].includes(i.MathAlg.PositionJudge.curveCurveOverlap(t, e, .01, .01))))));
        return t  &&  (s = o.find((e => e  ! ==   n  &&  e.floors.includes(t)))), void 0  ! ==   s
    })), !s) return !1;
const c = a.TgWallUtil.mergeFace1([i.TrimmedSurface.createByBoundary2d(i.Plane.XOY(), [n.path.outer].concat(n.path.holes), !0), i.TrimmedSurface.createByBoundary2d(i.Plane.XOY(), [s.path.outer].concat(s.path.holes), !0)]);
if (1  ! ==   c.length) return !1;
const d = t.clone(),
u = r.TgUtil.getFaceBaseInfo(c[0]),
g = new i.Loop(r.TgUtil.convert3dPolygonTo2dPolygon({

    outer: u.outerPath,
    holes: []
}, u.sameDirWithSurface).outer),
p = d.splitCurves.filter((e => {

    const t = e.curve.getStartPt(),
    o = e.curve.getEndPt(),
    n = e.curve.getMidPt();
    return i.MathAlg.PositionJudge.ptToLoop(t, g).type  ! ==   i.MathAlg.PtLoopPositonType.OUT  &&  i.MathAlg.PositionJudge.ptToLoop(o, g).type  ! ==   i.MathAlg.PtLoopPositonType.OUT  &&  i.MathAlg.PositionJudge.ptToLoop(n, g).type   == =  i.MathAlg.PtLoopPositonType.IN
}));
this.removeRoomRegionCurves(d, p),
this._slabBuilder.roomRegionList = this._slabBuilder.roomRegionList.filter((e => e.id  ! ==   d.id)).concat([d]);
const f = new Set;
return n.beamFaces.forEach((e => f.add(e.id))),
n.slabFaces.forEach((e => f.add(e.id))),
n.ceilings.forEach((e => f.add(e.id))),
n.floors.forEach((e => f.add(e.id))),
n.structureFaces.forEach((e => {

    var t;
    const o = null   == =  (t = e.faceInfo)  ||  void 0   == =  t ? void 0 : t.curve;
    void 0  ! ==   o  &&  p.find((e => i.MathAlg.PositionJudge.curveToCurve(o, e.curve)   == =  i.MathAlg.CurveCuvePositonType.INTERSECT_ON))  &&  f.add(e.id)
})),
this._roomBuilder.build({

    spaceOptions: {

        slabData: {

            fitType: h.SpaceSlabFitType.No
        },
    splitData: {

        ignoreMatchFaceId: f
    }
}
}),
!0
}
isDeprecatedSpaceByRoom() {

    return this.hasSplitCurves(n.RoomSplitCurveType.Deprecated)
}
isDeprecatedSpaceBySlab() {

    return !this.hasSplitCurves(n.RoomSplitCurveType.Slab)  &&  this.isSlabLessThanRoomRegion()
}
getBeamBottomFaceSplitCurves(e) {

    return this._getHorizontalFaceSplitCurves(e)
}
getBeamSideFaceSplitCurves(e) {

    return this._getVerticalFaceSplitCurves(e)
}
_getVerticalFaceSplitCurves(e, t) {

    const o = [],
    n = this._slabBuilder.roomRegions.reduce(((e, t) => t.splitCurves.map((e => e.curve)).concat(e)), []);
    if (!n.length) return o;
    const r = a.TgWallUtil.getVerticalFaceCurve(e.getLoops()[0], e.getSurface(), e.getSameDirWithSurface());
    return r ? (n.forEach((e => {

        r.isLine2d()  &&  (e instanceof i.Line2d  &&  !e.isParallelTo(r)  ||  e instanceof i.Arc2d)  &&  i.MathAlg.CalculateIntersect.curve2ds(r, e).forEach((e => {

            const n = e.point;
            (null  ==  r ? void 0 : r.getStartPt().equals(n))  ||  (null  ==  r ? void 0 : r.getEndPt().equals(n))  ||  o.push(new i.Line3d(new i.Vector3(n.x, n.y, t  ||  0), new i.Vector3(n.x, n.y, this._layer.height)))
        }))
})), o) : o
}
_getHorizontalFaceSplitCurves(e, t) {

    const o = [];
    let i,
    n = 0;
    return (t ? [t] : this._slabBuilder.roomRegions).forEach((t => {

        const a = t.roomSplitCurves;
        if (a.length) {

            if (!i) {

                const t = e.getLoops();
                i = r.TgUtil.convert3dPolygonTo2dPolygon({

                    outer: t[0],
                    holes: t.slice(1)
                }, !e.getSameDirWithSurface()), n = e.getSurface().getOrigin().z
        }
    i  &&  r.TgUtil.isPathPathOverlap(i, t.path)  &&  a.forEach((e => {

        const t = this._getExtendCurve(e, i);
        o.push(this._getCurve3dByCurve2d(t, n))
    }))
}
})),
o
}
getSlabBottomFaceSplitCurves(e, t) {

    return this._getHorizontalFaceSplitCurves(e, t)
}
_getExtendCurve(e, t) {

    const {

        startData: o,
        endData: n,
        curve: r
    } = e,
a = r.getStartPt(),
s = r.getEndPt(),
l = [t.outer].concat(t.holes).flat(),
c = void 0  ! ==   o  &&  !l.some((e => e.containsPoint(a))),
d = void 0  ! ==   n  &&  !l.some((e => e.containsPoint(s)));
let h;
if (c  &&  d ? h = r.clone().extendDouble(100) : c ? h = r.reversed().extend(100) : d  &&  (h = r.clone().extend(100)), h) {

    const e = l.map((e => new i.Loop([e])));
    return i.MathAlg.BoolOperate2d.polylineIntersect(new i.PolyCurve([h]), e, !1).map((e => e.getAllCurves())).flat().find((e => i.MathAlg.PositionJudge.curveCurveOverlap(e, r)   == =  i.MathAlg.CurveCuvePositonType.OVERLAP))  ||  h
}
return r
}
getSlabTopFaceSplitCurves(e) {

    const t = null  ==  e ? void 0 : e.splitCurves;
    return (null  ==  t ? void 0 : t.length) ? t.map((e => this._getCurve3dByCurve2d(e.curve, 0))) : []
}
getSlabSideFaceSplitCurves(e, t) {

    return this._getVerticalFaceSplitCurves(e, -t)
}
_getCurve3dByCurve2d(e, t) {

    return i.Plane.XOY(t).getCurve3d(e)
}
getStructureFaceSplitCurves(e) {

    const t = [],
    o = 100 * this._layer.height;
    return this._slabBuilder.roomRegionList.forEach((n => {

        n.roomSplitCurves.forEach((n => {

            [n.startData, n.endData].forEach(((r, a) => {

                if ((null  ==  r ? void 0 : r.topoName.sourceId)   == =  e) {

                    const e = 0   == =  a ? n.curve.getStartPt() : n.curve.getEndPt();
                    t.push(new i.Line3d(new i.Vector3(e.x, e.y, 0), new i.Vector3(e.x, e.y, o)))
                }
        }))
}))
})),
t
}
matchMaterial(e, t) {

    const o = [],
    i = e.map((e => r.TgUtil.getFaceBaseInfo(e))),
    n = new Set;
    return t.forEach(((t, s) => {

        const l = 0   == =  s ? void 0 : `${
            s
        }`,
    c = r.TgUtil.getFaceBaseInfo(t),
    d = i.findIndex((e => a.TgWallUtil.brepFaceBrepFace(e, c).length > 0));
    d  >=  0 ? (n.has(d) ? o.push({

        brepFace: t,
        extraKey: l,
        material: e[d].material,
        oldFaceInfo: r.TgUtil.getOldFaceInfo(e[d])
    }) : o.push({

    brepFace: t,
    extraKey: l,
    face: e[d],
    oldFaceInfo: r.TgUtil.getOldFaceInfo(e[d])
}), n.add(d)) : o.push({

brepFace: t,
extraKey: l
})
})),
o
}
sortVerticalTrimmedSurface(e, t) {

    if (t.length  <=  1) return;
    const o = a.TgWallUtil.getVerticalFaceCurve(e.getLoops()[0], e.getSurface(), e.getSameDirWithSurface());
    if (!o) return void u.Logger.console.error("错误的投影线");
    const i = new Map;
    t.forEach((e => i.set(e, a.TgWallUtil.getVerticalFaceCurve(e.getLoops()[0], e.getSurface(), e.getSameDirWithSurface()))));
    let n = t.findIndex((e => !i.get(e)));
    for (; - 1  ! ==   n;) t.splice(n, 1),
    n = t.findIndex((e => !i.get(e)));
    t.sort(((e, t) => o.getParamAt(i.get(e).getStartPt()) - o.getParamAt(i.get(t).getStartPt())))
}
refreshDeprecatedRoomSplitCurvesBySlab() {

    const e = new Map;
    this._slabBuilder.roomRegions.forEach((t => {

        if (t.splitCurves.length) {

            let o = e.get(t);
            o  ||  (o = t.clone(), e.set(t, o)), this.autoFitSplitCurves(o)
        }
})),
e.size  &&  (this._slabBuilder.roomRegionList = this._slabBuilder.roomRegions.filter((t => !e.has(t))).concat(Array.from(e.values())))
}
refreshRoomSplitCurvesBySlab(e) {

    const t = new Map;
    this._slabBuilder.roomRegions.forEach((e => {

        if (e.splitCurves.length) {

            let o = t.get(e);
            o  ||  (o = e.clone(), t.set(e, o));
            const i = o.splitCurves.filter((e => e.type   == =  n.RoomSplitCurveType.Slab));
            this.removeRoomRegionCurves(o, i), this.autoFitSplitCurves(o)
        }
}));
const o = e.map((e => new i.Polygon([e.outer].concat(e.holes).map((e => new i.Loop(e))))));
this.getAddedCurvesBySlab(e).forEach(((e, i) => {

    const r = this._slabBuilder.roomRegions.find((e => e.id   == =  i));
    let a = t.get(r);
    a  ||  (a = r.clone(), t.set(r, a)), this.addRoomRegionCurves(a, e, n.RoomSplitCurveType.Slab), this.removeRoomRegionCurvesBySlab(a, o)
})),
t.size  &&  (this._slabBuilder.roomRegionList = this._slabBuilder.roomRegions.filter((e => !t.has(e))).concat(Array.from(t.values())))
}
_checkCurveValid(e, t) {

    const o = i.TrimmedSurface.createByBoundary2d(i.Plane.XOY(), [e.outer].concat(e.holes), !0),
    n = t.map((e => {

        const t = new i.Vector3(e.getStartPt().x, e.getStartPt().y, 0),
        o = new i.Vector3(e.getEndPt().x, e.getEndPt().y, 0);
        return new i.Line3d(t, o)
    }));
return a.TgWallUtil.splitBrepFace(o, n).length  >=  2
}
_getRefreshSplitCurvesByAddCurves(e, t) {

    const o = [],
    n = e.splitCurves;
    if (!n.length) return o;
    const r = t.reduce(((e, t) => (e.push(t.getStartPt(), t.getEndPt()), e)), []);
    for (let e = 0; e < n.length; e++) {

        const {

            curve: t,
            startData: a,
            endData: s,
            type: l
        } = n[e],
    c = r.find((e => !e.equals(t.getStartPt())  &&  !e.equals(t.getEndPt())  &&  t.containsPoint(e)));
    c ? o.push({

        curve: new i.Line2d(t.getStartPt(), c.clone()),
        startData: a,
        type: l
    }, {

    curve: new i.Line2d(c.clone(), t.getEndPt()),
    endData: s,
    type: l
}) : o.push(n[e])
}
return o
}
calculateSplitData(e, t) {

    const o = [];
    return [e.coEdgePath.outer].concat(e.coEdgePath.holes).forEach((e => e.forEach((e => o.push({

        curve: e.curve,
        topoName: e.topoName
    }))))),
t.reduce(((e, t) => {

    const {

        curve: r,
        type: a
    } = t;
if (!(r instanceof i.Line2d  ||  r instanceof i.Arc2d  &&  r.isEqualAB()  &&  !r.isClosed())) return e;
const s = r.getStartPt(),
l = r.getEndPt();
let c, d;
const h = o.find((e => e.curve.containsPoint(s)));
if (h) {

    const {

        topoName: e,
        curve: t
    } = h;
c = {

    topoName: e.clone(),
    percent: (t.getParamAt(s) - t.getStartParam()) / t.getRange().getLength()
}
}
const u = o.find((e => e.curve.containsPoint(l)));
if (u) {

    const {

        topoName: e,
        curve: t
    } = u;
d = {

    topoName: e.clone(),
    percent: (t.getParamAt(l) - t.getStartParam()) / t.getRange().getLength()
}
}
return e.push({

    curve: r.clone(),
    startData: c,
    endData: d,
    type: void 0  ! ==   a ? a : n.RoomSplitCurveType.Space
}), e
}), [])
}
canDelete(e) {

    if (this._layer   == =  this._layer.doc.scene.outdoorLayer) return !0;
    const t = this._slabBuilder.roomRegions.find((t => this._getSpaceInfos(t.id).some((t => t.floors.includes(e)))));
    return this._getSpaceInfos(t.id).reduce(((e, t) => e + t.floors.length), 0) > 1
}
isSlabLessThanRoomRegion() {

    if (!this._slabBuilder.roomRegions.length) return !1;
    const e = this._slabBuilder.roomRegions.map((e => e.path)),
    t = Object.values(this._layer.floorSlabs).map((e => d.TgSlabUtil.getSlabRawPath(e)));
    return s.ServiceManager.getClipperService().clip(e, t, s.ClipMode.Diff).length > 0
}
hasSplitCurves(e) {

    return this._slabBuilder.roomRegions.some((t => t.splitCurves.some((t => t.type   == =  e))))
}
reset(e) {

    this._slabBuilder.roomRegionList = this._slabBuilder.roomRegionList.map((e => e.clone({

        splitCurves: []
    }))),
this._roomBuilder.build({

    spaceOptions: {

        slabData: {

            reset: e
        }
}
})
}
_canSplitByMigrate(e, t) {

    if (!t.length) return;
    const o = e.worldRawPath2d,
    i = this._slabBuilder.roomRegionList.find((e => r.TgUtil.isPathPathOverlap(e.path, o)));
    if (!i) return;
    const n = a.TgWallUtil.getInsideCurves(o, t);
    return n.length  &&  this._checkCurveValid(o, n) ? {

        roomRegion: i,
        splitCurves: n
    } : void 0
}
_canSplit(e, t) {

    if (!t.length) return;
    const o = this._slabBuilder.roomRegionList.find((t => this._getSpaceInfos(t.id).some((t => t.floors.includes(e)))));
    if (!o) return;
    const i = this._getSpaceInfos(o.id).find((t => t.floors.includes(e)));
    if (!i) return;
    const n = a.TgWallUtil.getInsideCurves(i.path, t);
    return n.length  &&  this._checkCurveValid(i.path, n) ? {

        roomRegion: o,
        splitCurves: n
    } : void 0
}
_getSpaceInfos(e) {

    return this._layer.layerInfo.getSpaceInfosByRoomRegion(e)
}
mergeRoomRegionCurves(e) {

    var t,
    o;
    const n = [];
    let r = e.slice();
    for (; r.length;) {

        const e = r.shift(),
        s = e.curve.getStartPt(),
        l = e.curve.getEndPt(),
        c = r.filter((t => {

            if (e.type  ! ==   t.type) return !1;
            if (t.curve instanceof i.Line2d  &&  e.curve instanceof i.Line2d  &&  !t.curve.isColinearWith(e.curve)) return !1;
            if (t.curve instanceof i.Arc2d  &&  e.curve instanceof i.Arc2d  &&  !(t.curve.getCenter().equals(e.curve.getCenter())  &&  Math.abs(t.curve.getRadius() - e.curve.getRadius()) < 1e-6)) return !1;
            const o = t.curve.getStartPt(),
            a = t.curve.getEndPt();
            return !(!s.equals(o)  &&  !s.equals(a)  ||  n.concat(r).find((e => e  ! ==   t  &&  (s.equals(e.curve.getStartPt())  ||  s.equals(e.curve.getEndPt())))))  ||  !(!l.equals(o)  &&  !l.equals(a)  ||  n.concat(r).find((e => e  ! ==   t  &&  (l.equals(e.curve.getStartPt())  ||  l.equals(e.curve.getEndPt())))))
        }));
    if (c.length) {

        const i = [e].concat(c),
        s = a.TgWallUtil.mergeCurve(i.map((e => e.curve)));
        if (1   == =  s.length) {

            n.push({

                curve: s[0],
                startData: null   == =  (t = i.find((e => void 0  ! ==   e.startData)))  ||  void 0   == =  t ? void 0 : t.startData,
                endData: null   == =  (o = i.find((e => void 0  ! ==   e.endData)))  ||  void 0   == =  o ? void 0 : o.endData,
                type: e.type
            }),
        r = r.filter((e => !c.includes(e)));
        continue
    }
}
n.push(e)
}
return n
}
removeRoomRegionCurves(e, t) {

    if (!e.splitCurves.length  ||  !t.length) return;
    const o = e.splitCurves.filter((e => !t.includes(e))),
    i = this.mergeRoomRegionCurves(o);
    e.splitCurves = i
}
addRoomRegionCurves(e, t, o) {

    if (!t.length) return;
    const i = this._getRefreshSplitCurvesByAddCurves(e, t),
    n = this.calculateSplitData(e, t.map((e => ({

        curve: e,
        type: o
    }))));
e.splitCurves = i.concat(n)
}
_keepByCoEdgeTopoName(e) {

    const t = [];
    if (e.coEdgePath.outer.forEach((e => t.push({

        id: e.topoName.id,
        curve: e.curve
    }))), e.coEdgePath.holes.forEach((e => e.forEach((e => t.push({

    id: e.topoName.id,
    curve: e.curve
}))))), !e.splitCurves.every((e => !(e.startData  &&  !t.find((t => t.id   == =  e.startData.topoName.id))  ||  e.endData  &&  !t.find((t => t.id   == =  e.endData.topoName.id)))))) return !1;
const o = [e.path.outer].concat(e.path.holes).map((e => new i.Loop(e))),
n = new i.Polygon(o);
return !e.splitCurves.find((e => !e.startData  &&  i.MathAlg.PositionJudge.ptToPolygon(e.curve.getStartPt(), n)   == =  i.MathAlg.PtLoopPositonType.OUT  ||  !e.endData  &&  i.MathAlg.PositionJudge.ptToPolygon(e.curve.getEndPt(), n)   == =  i.MathAlg.PtLoopPositonType.OUT))
}
autoFitSplitCurves(e) {

    if (!e.splitCurves.length) return;
    if (!this._keepByCoEdgeTopoName(e)) return void (e.splitCurves = []);
    const t = [];
    e.coEdgePath.outer.forEach((e => t.push({

        id: e.topoName.id,
        curve: e.curve
    }))),
e.coEdgePath.holes.forEach((e => e.forEach((e => t.push({

    id: e.topoName.id,
    curve: e.curve
})))));
const o = e.splitCurves.map((e => {

    let o = e.curve.getStartPt();
    if (e.startData) {

        const i = t.find((t => t.id   == =  e.startData.topoName.id)).curve;
        o = i.getPtAt(i.getRange().getLength() * e.startData.percent + i.getStartParam())
    }
let n = e.curve.getEndPt();
if (e.endData) {

    const o = t.find((t => t.id   == =  e.endData.topoName.id)).curve;
    n = o.getPtAt(o.getRange().getLength() * e.endData.percent + o.getStartParam())
}
return {

    curve: new i.Line2d(o, n),
    startData: e.startData,
    endData: e.endData,
    type: e.type
}
}));
this._keepByRoomRegionPath(e, o) ? e.splitCurves = o : e.splitCurves = []
}
_keepByRoomRegionPath(e, t) {

    const o = [new i.Polygon([e.path.outer].concat(e.path.holes).map((e => new i.Loop(e))))];
    return !t.some((e => {

        const {

            curve: t
        } = e;
    return i.MathAlg.BoolOperate2d.polylineDifference(new i.PolyCurve([t]), o, !0).length
}))
}
removeRoomRegionCurvesBySlab(e, t) {

    const o = e.splitCurves.filter((e => e.type  ! ==   n.RoomSplitCurveType.Slab  &&  !i.MathAlg.BoolOperate2d.polylineIntersect(new i.PolyCurve([e.curve]), t, !1).length));
    this.removeRoomRegionCurves(e, o)
}
getAddedCurvesBySlab(e) {

    const t = [],
    o = new Set;
    this._slabBuilder.roomRegions.forEach((e => {

        [e.path.outer].concat(e.path.holes).forEach((o => o.forEach((o => {

            t.push({

                curve: o,
                lregion: e.id
            })
    })))), e.splitCurves.forEach((e => {

    e.type  ! ==   n.RoomSplitCurveType.Slab  &&  t.push({

        curve: e.curve,
        id: "other"
    })
})), o.add(e.id)
})),
e.forEach((e => {

    [e.outer].concat(e.holes).forEach((e => e.forEach((e => {

        t.push({

            curve: e,
            id: "slab"
        })
}))))
}));
const i = new Map,
{

    list: r
} = a.TgWallUtil.PTInstance().exbool(t, 1e-6, {

clean: 1,
scaleFix: 0
});
r.forEach((e => {

    const t = (e.oldId  ||  []).map((e => `${
        e
    }`)).filter((e => o.has(e)));
if (!t.length) return;
const n = [];
[e.outer].concat(e.holes).forEach((e => e.forEach((e => {

    var t;
    1   == =  (null   == =  (t = e.oldId)  ||  void 0   == =  t ? void 0 : t.length)  &&  "slab"   == =  e.oldId[0]  &&  n.push(e)
})))), n.length  &&  t.forEach((e => {

i.has(e)  ||  i.set(e, []);
const t = i.get(e);
n.forEach((e => {

    t.find((t => t.id   == =  e.id))  ||  t.push(e)
}))
}))
}));
const s = new Map;
return i.forEach(((e, t) => s.set(t, e.map((e => e.edge.curve))))),
s
}
}
}

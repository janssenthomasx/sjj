/**
 * Module: TgLayerInfo
 * Original ID: 93363
 * Exports: TgLayerInfo
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.TgLayerInfo = void 0;
const i = o(14269),
n = o(82625),
r = o(47264),
a = o(94828),
s = o(41464),
l = o(44681),
c = o(40239),
d = o(98956),
h = o(93600),
u = o(73858),
g = o(83936),
p = o(15975),
f = o(55256),
m = o(85492),
y = o(93932),
_ = o(80300),
C = o(8711),
S = o(41861);
var P;
! function (e) {

    e[e.No = 0] = "No",
    e[e.Yes = 1] = "Yes",
    e[e.Perfect = 2] = "Perfect"
}(P  ||  (P = {
})),
t.TgLayerInfo = class {

    constructor(e) {

        this._wallInfoMap = new Map,
        this._structureFaceInfoMap = new Map,
        this._beamFaceInfoMap = new Map,
        this._slabFaceInfoMap = new Map,
        this._slabInfoMap = new Map,
        this._rawRoomInfos = [],
        this._structureFaceRoomInfosMap = new Map,
        this._floorRoomInfosMap = new Map,
        this._ceilingRoomInfosMap = new Map,
        this._wallRoomInfosMap = new Map,
        this._roomInfoMap = new Map,
        this._spaceInfoMap = new Map,
        this.layer = e,
        this._rawRoomInfos = this.layer.slabBuilder.roomInfos,
        this.init()
    }
init() {

    S.Logger.console.time("TgLayerInfo.init");
    const e = log.logger("HSCore.Geometry.TgLayerInfo"),
    t = new Map;
    this.layer.forEachFloor((e => t.set(e, e.worldRawPath2d))),
    this.layer.forEachCeiling((e => t.set(e, e.worldRawPath2d))),
    this._rawRoomInfos.forEach((e => {

        const o = new c.TgRoomInfo(e, this.layer, t);
        this._roomInfoMap.set(e, o)
    })),
this.layer.forEachFloorSlab((e => {

    const t = this._getRawSlabInfo(e);
    if (!t) return;
    const o = new d.TgSlabInfo(e, t);
    this._slabInfoMap.set(e.id, o)
})),
this.layer.forEachWall((e => {

    const t = new h.TgWallInfo(e);
    this._wallInfoMap.set(e.id, t);
    const o = this._getWallRoomInfos(e);
    this._wallRoomInfosMap.set(e.id, o)
})),
this.layer.forEachStructureFace((t => {

    const o = this._getStructureFaceRoomInfos(t);
    this._structureFaceRoomInfosMap.set(t.id, o);
    const i = this._getRawFaceInfo(t);
    if (!i) return void e.error(`no faceInfo found for Face ${
        t.id
    }`);
const n = this._getStructureFaceRoomInfos(t)[0]  ||  this._getStructureFaceSlabInfo(t),
r = new l.StructureFaceInfo(t, i, n);
this._structureFaceInfoMap.set(t.id, r)
})),
this.layer.forEachBeamFace(((e, t) => {

    const o = new p.BeamFaceInfo(e, t);
    this._beamFaceInfoMap.set(e.id, o)
}));
for (const e of this.layer.slabFaces) {

    const t = new g.SlabFaceInfo(e, !1);
    this._slabFaceInfoMap.set(e.id, t)
}
for (const e of this.layer.slabAuxFaces) {

    const t = new g.SlabFaceInfo(e, !0);
    this._slabFaceInfoMap.set(e.id, t)
}
this.layer.forEachFloor((e => {

    const t = this._getFloorRoomInfos(e);
    this._floorRoomInfosMap.set(e.id, t)
})),
this.layer.forEachCeiling((e => {

    const t = this._getCeilingRoomInfos(e);
    this._ceilingRoomInfosMap.set(e.id, t)
})),
this._spaceInfoMap = this._getSpaceInfoMap(),
S.Logger.console.timeEnd("TgLayerInfo.init")
}
_getStructureFaceRoomInfos(e) {

    return this.roomInfos.filter((t => t.faces.includes(e)))
}
_getFloorRoomInfos(e) {

    return this.roomInfos.filter((t => t.floors.includes(e)))
}
_getCeilingRoomInfos(e) {

    return this.roomInfos.filter((t => t.ceilings.includes(e)))
}
_getWallRoomInfos(e) {

    return this.roomInfos.filter((t => t.structures.includes(e)))
}
_getRawFaceInfo(e) {

    const t = e.getUniqueParent();
    return t ? t.roomBuilder.getFaceInfo(e.id) : void 0
}
_getRawSlabInfo(e) {

    const t = e.getUniqueParent();
    return t ? t.slabBuilder.getSlabInfo(e) : void 0
}
_getStructureFaceSlabInfo(e) {

    return Array.from(this._slabInfoMap.values()).find((t => t.faces.includes(e)))
}
getSpaceInfos() {

    const e = [];
    return this._spaceInfoMap.forEach((t => t.forEach((t => e.push(t))))),
    e
}
getSpaceInfosByRoomRegion(e) {

    return this._spaceInfoMap.get(e)  ||  []
}
getWallInfo(e) {

    return this._wallInfoMap.get(e.id)
}
getStructureFaceInfo(e) {

    return this._structureFaceInfoMap.get(e.id)
}
getBeamFaceInfo(e) {

    return this._beamFaceInfoMap.get(e.id)
}
getSlabInfo(e) {

    return this._slabInfoMap.get(e.id)
}
getSlabFaceInfo(e) {

    return this._slabFaceInfoMap.get(e.id)
}
getFloorRoomInfos(e) {

    return this._floorRoomInfosMap.get(e.id)  ||  []
}
getCeilingRoomInfos(e) {

    return this._ceilingRoomInfosMap.get(e.id)  ||  []
}
getStructureFaceRoomInfos(e) {

    return this._structureFaceRoomInfosMap.get(e.id)  ||  []
}
getBeamFaceRoomInfos(e) {

    return this.roomInfos.filter((t => t.beamFaces.includes(e)))
}
getWallRoomInfos(e) {

    return this._wallRoomInfosMap.get(e.id)  ||  []
}
get roomInfos() {

    return Array.from(this._roomInfoMap.values())
}
get slabInfos() {

    return Array.from(this._slabInfoMap.values())
}
getIsolatedWalls() {

    const e = Object.values(this.layer.walls);
    let t = this.roomInfos.map((e => e.structures)).flat();
    return t = [...new Set(t)],
    e.filter((e => !t.includes(e)))
}
getFaceRoomInfos(e) {

    const t = e.getMaster();
    return e instanceof r.Floor ? this.getFloorRoomInfos(e) : e instanceof i.Ceiling ? this.getCeilingRoomInfos(e) : t instanceof s.Wall  ||  t instanceof u.NCustomizedStructure ? this.getStructureFaceRoomInfos(e) : t instanceof HSCore.Model.NCustomizedBeam ? this.getBeamFaceRoomInfos(e) : []
}
_getSpaceInfoMap() {

    const e = new Map,
    t = new Set;
    this.layer.slabBuilder.faceMap.forEach(((e, o) => {

        const a = this.layer.doc.getEntityById(o);
        e.isAux  ||  a instanceof r.Floor  ||  a instanceof i.Ceiling  ||  !(a instanceof n.Face)  ||  t.add(a)
    }));
const o = Object.values(this.layer.beams),
s = f.Plane.XOY();
return this._roomInfoMap.forEach(((i, n) => {

    const r = this._getSpacePaths(n.region).map((e => {

        const t = new C.SpaceInfo(this.layer);
        return t.path = e, t
    })),
l = new Set(i.faces),
c = new Set(i.beamFaces),
d = new Set(i.floors),
h = new Set(i.ceilings);
r.forEach((e => {

    const n = e.path,
    r = [n.outer].concat(n.holes).map((e => new f.Loop(e)));
    new Set(l).forEach((t => {

        var o;
        const i = this._isCurveOverlapPath(r, null   == =  (o = this._structureFaceInfoMap.get(t.id))  ||  void 0   == =  o ? void 0 : o.curve);
        i  &&  (e.structureFaces.push(t), i   == =  P.Perfect  &&  l.delete(t))
    })), new Set(d).forEach((t => {

    y.TgUtil.isPathPathOverlap(t.worldRawPath2d, n)  &&  (e.floors.push(t), d.delete(t))
})), h.forEach((t => {

y.TgUtil.isPathPathOverlap(t.worldRawPath2d, n)  &&  e.ceilings.push(t)
})), c.forEach((t => {

const o = this.layer.beamBuilder.faceMap.get(t.id);
if (o.originKey.includes(_.BeamFaceType.top)  ||  o.originKey.includes(_.BeamFaceType.bottom)) y.TgUtil.isPathPathOverlap(t.worldRawPath2d, n)  &&  e.beamFaces.push(t);
else {

    const o = m.TgWallUtil.getVerticalFaceCurve(t.rawPath.outer, t.surfaceObj.surface, t.surfaceObj.sameDirWithSurface);
    this._isCurveInPath(r, o)  &&  e.beamFaces.push(t)
}
})), t.forEach((t => {

const o = this.layer.slabBuilder.faceMap.get(t.id);
if (o.type   == =  a.SlabFaceType.bottom  ||  o.type   == =  a.SlabFaceType.top) y.TgUtil.isPathPathOverlap(t.worldRawPath2d, n)  &&  e.slabFaces.push(t);
else {

    const o = m.TgWallUtil.getVerticalFaceCurve(t.rawPath.outer, t.surfaceObj.surface, t.surfaceObj.sameDirWithSurface);
    this._isCurveInPath(r, o)  &&  e.slabFaces.push(t)
}
})), i.structures.forEach((t => {

(y.TgUtil.isPathPathOverlap(n, {

    outer: t.path,
    holes: []
})  ||  t.path.some((e => this._isCurveOverlapPath(r, e))))  &&  e.structures.push(t)
})), o.forEach((t => {

const o = t.outlinePath.map((e => s.getCurve2d(e)));
(y.TgUtil.isPathPathOverlap(n, {

    outer: o,
    holes: []
})  ||  o.some((e => this._isCurveOverlapPath(r, e))))  &&  e.beams.push(t)
}))
})), e.set(n.region.id, r)
})),
e
}
_isCurveInPath(e, t) {

    return t  &&  f.MathAlg.BoolOperate2d.polylineIntersect(new f.PolyCurve([t]), e, !0).length ? P.Yes : P.No
}
_isCurveOverlapPath(e, t) {

    if (!t) return P.No;
    for (let o = 0; o < e.length; o++) {

        const i = e[o].getAllCurves();
        for (let e = 0; e < i.length; e++) {

            const o = f.MathAlg.PositionJudge.curveCurveOverlap(t, i[e]);
            if (o   == =  f.MathAlg.CurveCuvePositonType.OVERLAP) return P.Yes;
            if (o   == =  f.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP) return P.Perfect
        }
}
return P.No
}
_getSpacePaths(e) {

    if (!e.splitCurves.length) return [e.path];
    const t = [];
    [e.path.outer].concat(e.path.holes).forEach((e => e.forEach((e => {

        t.push({

            lregion: "bg",
            curve: e
        })
})))),
e.splitCurves.forEach((e => t.push({

    curve: e.curve
})));
const o = [],
{

    list: i
} = m.TgWallUtil.PTInstance().exbool(t, 1e-6, {

clean: 1,
scaleFix: 0
});
return i.forEach((e => {

    var t;
    if (null   == =  (t = e.oldId)  ||  void 0   == =  t ? void 0 : t.includes("bg")) {

        const t = {

            outer: e.outer.map((e => e.isRev ? e.edge.curve.reversed() : e.edge.curve.clone())),
            holes: e.holes.map((e => e.map((e => e.isRev ? e.edge.curve.reversed() : e.edge.curve.clone()))))
        };
    o.push(t)
}
})),
o
}
}
}

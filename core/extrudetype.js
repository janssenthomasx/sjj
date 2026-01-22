/**
 * Module: ExtrudeType
 * Original ID: 82657
 * Exports: RoomBuilder, RoomBuilder_IO, SpaceSlabFitType, ExtrudeType
 */

function (e, t, o) {

    "use strict";
    var i = this  &&  this.__decorate  ||  function (e, t, o, i) {

        var n,
        r = arguments.length,
        a = r < 3 ? t : null   == =  i ? i = Object.getOwnPropertyDescriptor(t, o) : i;
        if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) a = Reflect.decorate(e, t, o, i);
        else
        for (var s = e.length - 1; s  >=  0; s--)(n = e[s])  &&  (a = (r < 3 ? n(a) : r > 3 ? n(t, o, a) : n(t, o))  ||  a);
        return r > 3  &&  a  &&  Object.defineProperty(t, o, a),
        a
    };
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.RoomBuilder = t.RoomBuilder_IO = t.SpaceSlabFitType = t.ExtrudeType = void 0;
const n = o(55256),
r = o(4061),
a = o(85492),
s = o(41464),
l = o(30948),
c = o(82625),
d = o(88992),
h = o(63715),
u = o(74386),
g = o(24567),
p = o(73858),
f = o(97842),
m = o(98790),
y = o(93932),
_ = o(42612),
C = o(62372),
S = o(68123),
P = o(12139),
E = o(59256),
M = o(81936),
v = o(62786),
b = o(41861),
T = o(55483);
var x,
I;
! function (e) {

    e.Right = "right",
    e.Front = "front",
    e.Back = "back",
    e.Left = "left",
    e.Bottom = "bottom",
    e.Top = "top",
    e.Circle = "circle"
}(x = t.ExtrudeType  ||  (t.ExtrudeType = {
})),
(I = t.SpaceSlabFitType  ||  (t.SpaceSlabFitType = {
}))[I.No = 1] = "No",
I[I.Deprecated = 2] = "Deprecated",
I[I.Yes = 3] = "Yes";
const w = {

    [x.Right]: 1,
    [x.Back]: 2,
    [x.Left]: 3,
    [x.Front]: 4,
    [x.Circle]: 5
};
class D extends g.Entity_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0],
    a = [];
    return e.faceMap.forEach(((e, t) => a.push({

        fId: t,
        record: e.dump()
    }))),
a.length  &&  (r.fM = a),
t  &&  t(n, e),
n
}
load(e, t, o) {

    super.load(e, t, o);
    const {

        fM: i
    } = t,
n = {
};
if (i) {

    const e = new Map;
    i.forEach((t => {

        e.set(t.fId, (0, S.loadRecordFace)(t.record))
    })),
n.faceMap = e
}
g.Entity_IO.setEntityFields(e, n)
}
postLoad(e, t) {

    super.postLoad(e, t),
    e.refreshExbool()
}
}
t.RoomBuilder_IO = D;
class H extends _.HSQueryBase {

    constructor(e) {

        super(),
        this._map = new Map;
        for (let t = e.length - 1; t  >=  0; t--) {

            const o = e[t],
            {

                topoFaces: i
            } = o;
        for (let e = i.length - 1; e  >=  0; e--) {

            const t = i[e],
            n = t.topoKey,
            r = this._map.get(n);
            r ? (r.topoFaces.push(t), r.regions.add(o)) : this._map.set(n, {

                topoFaces: [t],
                regions: new Set([o])
            }),
        this.innerBuffer.push(t)
    }
}
this.finish = !0
}
getTopoFacesByTopoKey(e) {

    const t = this._map.get(e);
    return t ? t.topoFaces.slice() : void 0
}
allTopoKeys() {

    return this._map.keys()
}
getRegionsByTopoKey(e) {

    const t = this._map.get(e);
    return t ? Array.from(t.regions) : void 0
}
traverseTheRest(e, t) {

}
}
class O extends g.Entity {

    constructor(e = "", t) {

        super(e),
        this._layer = t,
        this._coEdgeList = [],
        this._regionList = [],
        this._wallCoEdgeMap = new Map,
        this.faceMap = new Map,
        this.ptRegions = [],
        this._separator = "_",
        this._wallPtRegions = [],
        this.mirrorBuilding = !1
    }
get topoFaces() {

    const e = [];
    for (let t = this._regionList.length - 1; t  >=  0; t--) {

        const {

            topoFaces: o
        } = this._regionList[t];
    for (let t = o.length - 1; t  >=  0; t--) e.push(o[t])
}
return e
}
onFieldChanged(e, t, o) {

    switch (e) {

        case "_regionList":
        this._topoFacesQueryCache = void 0;
        break;
        case "faceMap":
        this._faceObjs = void 0
    }
}
get topoFacesQuery() {

    return this._topoFacesQueryCache = this._topoFacesQueryCache  ||  new H(this._regionList)
}
get fp() {

    return HSCore.Doc.getDocManager().activeDocument
}
isRoot() {

    return !0
}
getIO() {

    return D.instance()
}
get faceObjs() {

    if (!this._faceObjs) {

        this._faceObjs = [];
        const e = [];
        this.faceMap.forEach(((t, o) => {

            this._layer.children[o] ? this._faceObjs.push({

                id: o,
                obj: {

                    topoKey: t.originKey,
                    isAux: t.isAux,
                    linkWallInfos: t.linkStructureInfos,
                    masterStructureId: t.masterId
                }
        }) : e.push([o, t])
})),
e.length  &&  log.error(`[faceMap] roomBuilder-${
    this._id
} faceObjs unmatchedRecords: ${
JSON.stringify(e)
}`, "faceMap")
}
return this._faceObjs
}
getWallRegion(e) {

    return this._regionList.find((t => t.id   == =  e))
}
getLinkedWallRegions(e) {

    const t = this.wallPtRegions.find((t => `${
        t.id
    }`   == =  e.id));
return t ? t.link.reduce(((e, t) => {

    const o = this._layer.roomBuilder.getWallRegion(`${
        t.id
    }`);
return o  &&  e.push(o), e
}), []) : []
}
getFaceTypeByWall(e, t) {

    const o = this.faceMap.get(e);
    if (o) {

        const e = o.linkStructureInfos.find((e => e.id   == =  t));
        if (e) return e.type
    }
}
_getFacesByWall(e) {

    const t = [];
    return this.faceMap.forEach(((e, o) => {

        e.masterId;
        const i = this.doc.getEntityById(o);
        i  &&  t.push(i)
    })),
t
}
getCoEdgeInfo(e) {

    const t = this._coEdgeList.find((t => t.id   == =  e));
    if (!t) return;
    const o = this.topoFacesQuery.filter((t => {

        var o;
        return (null   == =  (o = t.coEdge)  ||  void 0   == =  o ? void 0 : o.id)   == =  e
    }));
if (!o) return;
const i = this.getWallRegionByCoEdgeId(t.id),
n = new Set;
return o.forEach((e => this.getFaceByTopoKey(e.topoKey).forEach((e => n.add(e.id))))),
{

    coEdge: t,
    region: i,
    topoFaces: o,
    faceIds: Array.from(n)
}
}
getWallInfo(e) {

    const t = [];
    return this.faceObjs.forEach((o => {

        var i;
        const n = null   == =  (i = o.obj.linkWallInfos)  ||  void 0   == =  i ? void 0 : i.find((t => t.id   == =  e));
        if (n) {

            const e = o.id,
            i = this._getFaceInfoByFaceObj(this.faceMap.get(o.id), e);
            i  &&  t.push(i)
        }
})),
{

    structureFaceInfos: t,
    regions: this._regionList.filter((t => t.linkWallIds.includes(e)))
}
}
getWallLinkWalls(e) {

    var t,
    o;
    const i = new Set;
    return null   == =  (t = this._layer.walls[e].wallInfo)  ||  void 0   == =  t  ||  t.regions.forEach((e => {

        e.linkWallIds.forEach((e => i.add(e)))
    })),
null   == =  (o = this._wallCoEdgeMap.get(e))  ||  void 0   == =  o  ||  o.forEach((e => {

    const t = this.getCoEdgeInfo(e.coEdgeId),
    o = t  &&  this.getBrotherCoEdge(t.coEdge);
    [null  ==  t ? void 0 : t.coEdge, o].forEach((e => {

        var t;
        e  &&  (null   == =  (t = this.getLinkWallIdsByCoEdgeId(e.id))  ||  void 0   == =  t  ||  t.forEach((e => i.add(e))))
    }))
})),
i.delete(e),
[...i]
}
getFaceInfo(e) {

    const t = this.faceMap.get(e);
    if (t) return this._getFaceInfoByFaceObj(t, e)
}
_getFaceInfoByFaceObj(e, t) {

    var o,
    i,
    n;
    const {

        originKey: r,
        isAux: a
    } = e,
l = this.getTopoFacesByTopoKey(r);
if (l.length) {

    const e = new Set;
    null   == =  (o = this.topoFacesQuery.getRegionsByTopoKey(r))  ||  void 0   == =  o  ||  o.forEach((t => {

        t.linkWallIds.forEach((t => e.add(t)))
    }));
const t = Array.from(e),
{

    topoName: {

        sourceId: i,
        type: n
    }
} = l[0],
s = [];
return [x.Top,
    x.Bottom].includes(n)  ||  l.sort(((e, t) => e.topoName.index - t.topoName.index)).forEach((e => s.push(e.coEdge.curve))),
{

    structureId: i,
    type: n,
    curves: s,
    isAux: !!a,
    topoFaces: l,
    topoKey: r,
    linkStructureIds: t,
    curve: this._getCurve2dFromTopoFaces(l)
}
}
if ([s.WallFaceType.top, s.WallFaceType.bottom].includes(null   == =  (i = e.linkStructureInfos[0])  ||  void 0   == =  i ? void 0 : i.type)) return {

    structureId: e.masterId,
    type: null   == =  (n = e.linkStructureInfos[0])  ||  void 0   == =  n ? void 0 : n.type,
    curves: [],
    curve: void 0,
    isAux: !!a,
    topoFaces: [],
    linkStructureIds: e.linkStructureInfos.map((e => e.id)),
    topoKey: r
}
}
clear() {

    this._coEdgeList = [],
    this._regionList = [],
    this._wallCoEdgeMap.clear()
}
getTopoFaceByBrepFace(e) {

    for (let t = 0; t < this._regionList.length; t++) {

        const o = this._regionList[t].getTopoFaceByBrepFace(e);
        if (o) return o
    }
}
getFaceByTopoKey(e) {

    const t = [];
    return this.faceMap.forEach(((o, i) => {

        if (o.originKey   == =  e) {

            const e = this.doc.getEntityById(i);
            e  &&  t.push(e)
        }
})),
t
}
getFaceByFinalKey(e) {

    for (const [t, o] of this.faceMap)
    if (o.finalKey   == =  e) return this.doc.getEntityById(t)
}
getTopoFacesByTopoKey(e) {

    return this.topoFacesQuery.getTopoFacesByTopoKey(e)  ||  []
}
refreshExbool() {

    const e = Object.values(this._layer.walls),
    t = Object.values(this._layer.structures).filter((e => e.structureMode   == =  p.StructureMode.wallpart)),
    o = this._getPtInEdges(e, t);
    b.Logger.console.time("ptInEdgesFix"),
    b.Logger.console.timeEnd("ptInEdgesFix"),
    b.Logger.console.time("exbool");
    const {

        root: i,
        list: n
    } = a.TgWallUtil.PTInstance().exbool(o, 1e-6, {

    clean: 1,
    scaleFix: 0
});
b.Logger.console.timeEnd("exbool"),
a.TgWallUtil.isValidRegions(n)  ||  b.Logger.console.error("exbool result is wrong!"),
this.ptRegions = n;
const s = r.RegionUtil.getCoEdgeOrderByOriginal(i, o);
this._wallPtRegions = a.TgWallUtil.getWall2DOutputRegions(this.ptRegions);
const {

    coEdgeList: l,
    regionList: c,
    wallCoEdgeMap: d
} = this._getExboolData(this._wallPtRegions, s, o);
this._coEdgeList = l,
this._regionList = c,
this._wallCoEdgeMap = d,
this._extrudeBody()
}
refreshWallFace() {

    let {

        changeFaceIds: e,
        existFaceIds: t,
        updatedFaceMap: o
    } = this._refreshWallFace();
return o = this._removeUnneedFace(t, o),
this.faceMap = o,
e
}
_getFaceIdTopoNameIdsMap(...e) {

    const t = new Set,
    o = new Map;
    return e.forEach((e => {

        const i = this._layer.roomBuilder.getFaceInfo(e);
        i  &&  i.topoFaces.forEach((e => e.coEdge  &&  t.add(e.coEdge.topoName.id))), o.set(e, [...t]), t.clear()
    })),
o
}
_getCoEdgeNameBeforeToAfterMap(e, t) {

    const o = new Map;
    return e.forEach(((e, i) => {

        e.forEach((e => {

            var n;
            const r = null  ! ==   (n = t.get(i))  &&  void 0  ! ==   n ? n : [];
            o.has(e) ? r.forEach((t => o.get(e).add(t))) : o.set(e, new Set(r))
        }))
})),
o
}
build(e) {

    b.Logger.console.time("RoomBuilder.build"),
    e  &&  (this.ctx = {

        skipMatchOldSlab: e.skipMatchOldSlab,
        skipUpdateHole: e.skipUpdateHole,
        spaceOptions: e.spaceOptions,
        cutWallOption: e.cutWallOption,
        slabOption: e.slabOption
    }),
HSCore.Util.Layer.dirtyLayerInfo(this._layer);
const t = this._getFaceIdTopoNameIdsMap(...this.faceMap.keys());
this.refreshExbool(),
this._layer.slabBuilder.build();
const o = this.refreshWallFace();
E.TgSlabUtil.tmp(this._layer);
const i = HSCore.Util.Layer.getNextLayer(this._layer);
if (i  &&  E.TgSlabUtil.tmp(i), this._layer.beamBuilder.build(), e  &&  e.postRoomBuild  &&  e.postRoomBuild(), e  &&  e.preHoleBuild  &&  e.preHoleBuild(), !this.mirrorBuilding  &&  !(null  ==  e ? void 0 : e.skipUpdateHole)) {

    const e = this._getFaceIdTopoNameIdsMap(...o),
    i = this._getCoEdgeNameBeforeToAfterMap(t, e);
    this._layer.holeBuilder.updateWallHole(Array.from(o), i)
}
this.cleanFreeFaces(),
this._updateWallsFaceState(),
this._layer.slabBuilder.dirty(),
super.dirty(),
this.ctx = void 0,
b.Logger.console.timeEnd("RoomBuilder.build")
}
dirty() {

    super.dirty(),
    HSCore.Util.Layer.dirtyLayerInfo(this._layer)
}
_removeUnneedFace(e, t) {

    const o = [];
    for (const i of t.keys()) e.has(i)  ||  o.push(i);
    return o.length  &&  o.forEach((e => {

        this._layer.removeChild(e), t.delete(e)
    })),
t
}
_getPtInEdges(e, t) {

    const o = [];
    return e.forEach((e => e.crossPath.forEach((t => o.push({

        curve: t.clone(),
        lregion: e.id,
        id: `${
            e.id
        }${
        this._separator
    }${
    t.userData.tag
}${
this._separator
}${
t.userData.index
}`
}))))),
t.forEach((e => e.path.forEach((t => o.push({

    curve: t.clone(),
    lregion: e.id,
    id: `${
        e.id
    }${
    this._separator
}${
t.userData.curveid
}${
this._separator
}${
t.userData.index
}`
}))))),
o
}
_getExboolData(e, t, o) {

    const {

        coEdgeList: i,
        regionList: n
    } = this._collectCoEdgeAndRegion(e, o),
r = this._collectWallCoEdge(t);
return this._sortWallEdgeMap(r),
this._updateCoEdgeIndex(t, i),
this._sortCoEdgeList(i),
this._updateRegionLinkInfoIndex(n),
{

    coEdgeList: i,
    regionList: n,
    wallCoEdgeMap: r
}
}
_getRelativeRoofs() {

    return Object.values(this._layer.children).filter((e => "NCustomizedParametricRoof"   == =  e.getClassName())).filter((e => {

        const t = e;
        return !!t.parameters.roomLoop  &&  t.getBottomFaces().some((e => {

            if (e.getSurface().isPlane()) {

                const t = e.getCenterNorm(),
                o = n.Vector3.Z().reverse();
                if (!t.isSameDirection(o)) return !0
            }
        return !1
    }))
})).map((e => {

const t = e;
return {

    roof: t,
    roofOuter: T.RoofUtil.getOuterLoop(t),
    outerLoops: t.getBottomFaces().map((e => ({

        face: e,
        faceOuter: e.getCoedge3ds().map((e => {

            const t = e.getEdge();
            if (t) {

                const o = n.MathAlg.CalculateProject.curve3dToPlane(t.getCurve(), n.Plane.XOY());
                if (o) return e.getSameDirWithEdge()  ||  o.reverse(), o
            }
    })).filter((e => !!e))
})))
}
}))
}
_extrudeBody() {

    const e = this._getRelativeRoofs();
    this._regionList.forEach((t => t.extrudeBody(void 0, void 0, e.length > 0 ? {

        roofs: e,
        height: this._layer.height,
        fp: this.fp
    } : void 0))),
this._updateTopoFaceAux(),
this._updateTopoFaceGroupIndex(),
this._topoFacesQueryCache = void 0,
this._updateTopoFaceGroupFace()
}
_updateTopoFaceGroupFace() {

    const e = this.topoFacesQuery;
    for (const t of e.allTopoKeys()) {

        const o = e.getTopoFacesByTopoKey(t);
        if (o) {

            const e = a.TgWallUtil.getMergeBrepFace(o.map((e => e.brepFace)))[0];
            o.forEach((t => {

                t.groupBrepFace = e
            }))
    }
}
}
_createOrUpdateModelFace(e, t, o, i, n, r) {

    var s,
    l,
    c;
    const {

        outerPath: d,
        innerPaths: h,
        surface: u,
        sameDirWithSurface: g
    } = e,
p = !!(null   == =  (l = null   == =  (s = this.ctx)  ||  void 0   == =  s ? void 0 : s.spaceOptions)  ||  void 0   == =  l ? void 0 : l.splitData),
f = !!(null   == =  (c = this.ctx)  ||  void 0   == =  c ? void 0 : c.cutWallOption);
let y = !0;
if (i) {

    const {

        wirePath: e,
        surfaceObj: t
    } = i,
o = {

    s: t.surface,
    o: e.outer,
    i: e.holes,
    d: t.sameDirWithSurface
};
a.TgWallUtil.isSameBrepFace(o, {

    s: u,
    o: d,
    i: h,
    d: g
}) ? y = !1 : m.FaceUtil.updateFace(i, d, h, u, g)
} else {

const e = t.isAux ? HSConstants.Constants.DEFAULT_WALL_AUXFACE_MATERIAL : HSConstants.Constants.DEFAULT_WALL_INNER_MATERIAL;
i = a.TgWallUtil.createModelFaceFromPolygon({

    outer: d,
    holes: h
}, u, g, e),
this._layer.addChild(i)
}
const _ = this.doc.getEntityById(t.masterId);
_ instanceof HSCore.Model.NCustomizedCircleColumn  &&  (i.discreteCount = _.getFaceDiscreteCount(i)),
o.faceMap.set(i.id, t),
y ? (p  ||  f ? (n  &&  r  &&  r.material  &&  (r.material.mixpaint  &&  (r.material.mixpaint.faceEntity = i), i.material = r.material), M.SplitSpaceMixpaintUtil.updateFaceMixpaint(i, r)) : (n  &&  a.TgWallUtil.cloneMaterial(i, n), v.PaintsUtil.updateFaceMixpaint(i)), t.isAux  ||  o.changeFaceIds.add(i.id)) : t.isAux  ||  o.oldFaceInfos.delete(i),
o.existFaceIds.add(i.id)
}
_getMasterIdBySourceId(e) {

    if (e) {

        const t = e.split("-");
        if (t.length > 1) return t[0]
    }
return e
}
_refreshWallFace() {

    var e,
    t,
    o,
    i,
    n,
    r,
    l,
    d,
    h,
    u,
    g;
    let p,
    f;
    const _ = [];
    this.faceMap.forEach(((e, t) => {

        if (!e.isAux) {

            const e = this.fp.getEntityById(t);
            Object.keys(e.contents).length > 0  &&  _.push(e)
        }
}));
const C = new Map;
for (const e of _) C.set(e, y.TgUtil.getFaceBaseInfo(e));
const E = new Set,
M = new Set,
v = this.topoFacesQuery,
b = new Map(this.faceMap),
T = new P.SplitHelper(this._layer);
if (null   == =  (e = this.ctx)  ||  void 0   == =  e ? void 0 : e.cutWallOption) {

    const e = this.ctx.cutWallOption.wallId;
    p = this._getFacesByWall(e),
    f = p.map((e => y.TgUtil.getFaceBaseInfo(e)))
}
for (const e of v.allTopoKeys()) {

    const c = v.getTopoFacesByTopoKey(e);
    if (!c) continue;
    const {

        isAux: m,
        topoName: _
    } = c[0],
P = this.getLinkWallIdsByTopoFaces(c).map((e => ({

    id: e,
    type: this.getFaceTypeByWallId(c, e)
}))),
x = c[0].groupBrepFace;
if (!x) continue;
const I = m ? [] : T.getStructureFaceSplitCurves(e),
w = a.TgWallUtil.splitBrepFace(x, I);
if (!w.length) continue;
const D = new S.StructureRecordFace({

    masterId: this._getMasterIdBySourceId(c[0].topoName.sourceId),
    originKey: e,
    isAux: m
});
D.linkStructureInfos = P.map((e => ({

    id: e.id,
    type: e.type
})));
const H = [s.WallFaceType.left,
    s.WallFaceType.right,
    s.WallFaceType.front,
    s.WallFaceType.back].includes(_.type);
if (1   == =  w.length) {

    let r,
    s;
    if (null   == =  (t = this.ctx)  ||  void 0   == =  t ? void 0 : t.cutWallOption) {

        const e = y.TgUtil.getFaceBaseInfo(w[0]),
        t = f.findIndex((t => a.TgWallUtil.brepFaceBrepFace(t, e).length > 0));
        t  >=  0  &&  (s = y.TgUtil.getOldFaceInfo(p[t]), r = s.material)
    }
const l = this.getFaceByTopoKey(e);
if (l.length  >=  2  &&  (null   == =  (n = null   == =  (i = null   == =  (o = this.ctx)  ||  void 0   == =  o ? void 0 : o.spaceOptions)  ||  void 0   == =  i ? void 0 : i.splitData)  ||  void 0   == =  n ? void 0 : n.ignoreMatchFaceId))
for (const e of l) this.ctx.spaceOptions.splitData.ignoreMatchFaceId.has(e.id)  ||  this._createOrUpdateModelFace(y.TgUtil.getFaceBaseInfo(w[0]), D, {

    faceMap: b,
    existFaceIds: M,
    changeFaceIds: E,
    oldFaceInfos: C
}, e, r, s);
else this._createOrUpdateModelFace(y.TgUtil.getFaceBaseInfo(w[0]), D, {

    faceMap: b,
    existFaceIds: M,
    changeFaceIds: E,
    oldFaceInfos: C
}, this.getFaceByFinalKey(D.finalKey), r, s)
} else {

let t,
o = this.getFaceByTopoKey(e);
(null   == =  (h = null   == =  (d = null   == =  (l = null   == =  (r = this.ctx)  ||  void 0   == =  r ? void 0 : r.spaceOptions)  ||  void 0   == =  l ? void 0 : l.splitData)  ||  void 0   == =  d ? void 0 : d.ignoreMatchFaceId)  ||  void 0   == =  h ? void 0 : h.size)  &&  (o = o.filter((e => {

    var t, o, i, n;
    return !(null   == =  (n = null   == =  (i = null   == =  (o = null   == =  (t = this.ctx)  ||  void 0   == =  t ? void 0 : t.spaceOptions)  ||  void 0   == =  o ? void 0 : o.splitData)  ||  void 0   == =  i ? void 0 : i.ignoreMatchFaceId)  ||  void 0   == =  n ? void 0 : n.has(e.id))
}))),
H ? (T.sortVerticalTrimmedSurface(x, w), t = (null   == =  (g = null   == =  (u = this.ctx)  ||  void 0   == =  u ? void 0 : u.spaceOptions)  ||  void 0   == =  g ? void 0 : g.splitData) ? T.matchMaterial(o, w) : w.map(((e, t) => {

    const o = 0   == =  t ? void 0 : `${
        t
    }`;
return {

    brepFace: e,
    extraKey: o,
    face: this.getFaceByFinalKey((0, S.getRecordFaceFinalKey)(D.originKey, o))
}
}))) : t = T.matchMaterial(o, w),
t.forEach((e => {

    const {

        brepFace: t,
        extraKey: o,
        face: i,
        material: n,
        oldFaceInfo: r
    } = e, a = D.clone();
a.extraKey = o, this._createOrUpdateModelFace(y.TgUtil.getFaceBaseInfo(t), a, {

    faceMap: b,
    existFaceIds: M,
    changeFaceIds: E,
    oldFaceInfos: C
}, i, n, r)
}))
}
}
const x = new Map;
E.forEach((e => {

    const t = this.fp.getEntityById(e);
    t instanceof c.Face  &&  x.set(t, y.TgUtil.getFaceBaseInfo(t))
}));
const I = m.FaceUtil.mapOldFace2NewFaces(C, x);
return m.FaceUtil.reassignContent(I),
{

    changeFaceIds: E,
    existFaceIds: M,
    updatedFaceMap: b
}
}
getFaceTypeByWallId(e, t) {

    const o = e.find((e => e.linkWallIds.includes(t)));
    if (o.coEdge) {

        const e = this._wallCoEdgeMap.get(t);
        for (let t = 0; t < e.length; t++)
        if (e[t].coEdgeId   == =  o.coEdge.id) return e[t].type
    }
return o.topoName.type
}
getLinkWallIdsByTopoFaces(e) {

    const t = new Set;
    return e.forEach((e => e.linkWallIds.forEach((e => t.add(e))))),
    Array.from(t)
}
_getCoEdgeCount(e) {

    const t = new Set,
    o = new Map;
    return e.forEach((e => [e.outer].concat(e.holes).forEach((e => e.forEach((e => {

        var i;
        const n = `${
            e.id
        }`;
    t.has(n)  ||  (t.add(n), null   == =  (i = e.oldId)  ||  void 0   == =  i  ||  i.forEach((e => o.set(`${
        e
    }`, (o.get(`${
    e
}`)  ||  0) + 1))))
})))))),
o
}
_updateTopoFaceGroupIndex() {

    const e = new Map;
    this.topoFaces.forEach((t => {

        const {

            topoName: {

                sourceId: o,
                type: i,
                sourceIndex: n
            }
    } = t, r = `${
    o
}${
this._separator
}${
i
}${
this._separator
}${
n
}`;
e.has(r)  ||  e.set(r, []), e.get(r).push(t)
}));
const t = e => {

    let t,
    o = 0;
    e.forEach((e => {

        void 0  ! ==   t  &&  e.topoName.index - t > 1  &&  o++, e.groupIndex = o, t = e.topoName.index
    }))
};
e.forEach((e => {

    e.sort(((e, t) => e.topoName.index - t.topoName.index));
    const o = e.filter((e => e.isAux)),
    i = e.filter((e => !e.isAux));
    t(o), t(i)
}))
}
_updateTopoFaceAux() {

    const e = new Map;
    this._regionList.forEach((t => {

        t.coEdgePath.outer.forEach(((o, i) => {

            var n;
            if (null   == =  (n = t.shellWrapper.sideFaces[0])  ||  void 0   == =  n ? void 0 : n[i]) {

                let n = e.get(o.edgeId);
                n ? n.push([t, i]) : (n = [
                    [t, i]
                ], e.set(o.edgeId, n))
        }
}))
})),
e.forEach((e => {

    if (2   == =  e.length) {

        const [t, o] = e, i = n.MathUtil.isNearlyEqual(t[0].targetWall.height3d, o[0].targetWall.height3d), r = t[0].getTopoFaceByBrepFace(t[0].shellWrapper.sideFaces[0][t[1]]), a = o[0].getTopoFaceByBrepFace(o[0].shellWrapper.sideFaces[0][o[1]]);
        if (r.isAux = a.isAux = i, !i) {

            const e = t[0].coEdgePath.outer[t[1]].curve,
            i = Math.min(t[0].targetWall.height3d, o[0].targetWall.height3d),
            s = n.MathUtil.isNearlyBigger(t[0].targetWall.height3d, o[0].targetWall.height3d) ? t[0] : o[0],
            l = n.MathUtil.isNearlyBigger(t[0].targetWall.height3d, o[0].targetWall.height3d) ? r : a,
            c = [t[0], o[0]].find((e => e  ! ==   s));
            [r, a].find((e => e  ! ==   l)).isAux = !0;
            const d = y.TgUtil.convert2dCurveTo3dCurve(e, i);
            !s.shellWrapper.inValid  &&  s.splitFaceByCurve(l, d, c.linkWallIds)
        }
}
}))
}
_updateRegionLinkInfoIndex(e) {

    const t = new Map;
    e.forEach((e => e.linkWallIds.forEach((o => {

        t.has(o)  ||  t.set(o, []), t.get(o).push(e)
    })))),
t.forEach(((e, t) => {

    this._sortRegionsByWallId(e, t), e.forEach(((e, o) => {

        e.linkInfo.find((e => e.wallId   == =  t)).index = o
    }))
}))
}
_updateCoEdgeIndex(e, t) {

    e.forEach(((e, o) => {

        const [i] = `${
            o.id
        }`.split(this._separator);
    e.forEach(((e, o) => e.coedges.forEach((e => {

        const n = t.find((t => t.id   == =  (0, l.getCoEdgeId)(e)));
        n  &&  n.topoName.sourceId   == =  i  &&  (n.topoName.index = o)
    }))))
}))
}
_collectWallCoEdge(e) {

    const t = new Map;
    return e.forEach(((e, o) => {

        const [i, n] = `${
            o.id
        }`.split(this._separator);
    t.has(i)  ||  t.set(i, []), e.forEach((e => {

        const o = e.coedges.find((e => {

            var t;
            return null   == =  (t = e.region.oldId)  ||  void 0   == =  t ? void 0 : t.includes(i)
        }));
    o  &&  t.get(i).push({

        coEdgeId: (0, l.getCoEdgeId)(o),
        type: n
    })
}))
})),
t
}
_getPtCoEdgeTargetOldId(e, t) {

    var o;
    return this._getBrotherPtCoEdge(e)  &&  (null   == =  (o = e.oldId)  ||  void 0   == =  o ? void 0 : o.map((e => `${
        e
    }`)).find((t => {

    const [o] = t.split(this._separator);
    return `${
        e.region.oldId
    }`.includes(o)
})))  ||  this._getTargetCoEdgeOldId(e.oldId, t)
}
_isCurveSameDirection(e, t) {

    return e instanceof n.Arc2d  &&  t instanceof n.Arc2d  &&  e.isCCW()   == =  t.isCCW()  ||  !!(e instanceof n.Line2d  &&  t instanceof n.Line2d  &&  e.getDirection().equals(t.getDirection()))
}
_collectCoEdgeAndRegion(e, t) {

    const o = [],
    i = [],
    n = this._getCoEdgeCount(e);
    return e.forEach((e => {

        const {

            outer: r,
            holes: a,
            oldId: s
        } = e, c = [r].concat(a).map((e => e.map((e => {

        const i = this._getPtCoEdgeTargetOldId(e, n),
        [r, a, s] = i.split(this._separator),
        c = t.find((e => e.id   == =  i)),
        h = e.isRev ? e.edge.curve.reversed() : e.edge.curve.clone(),
        u = this._isCurveSameDirection(c.curve, h),
        g = new l.CoEdge({

            topoName: new d.TopoName(r, a, void 0, parseInt(s), u),
            edgeId: `${
                e.id
            }`,
        isRev: e.isRev,
        curve: h
    });
return o.push(g), g
})))), u = {

outer: c[0],
holes: c.slice(1)
}, g = h.WallRegion.create(`${
e.id
}`, u, s.map((e => `${
e
}`)));
i.push(g)
})),
{

    coEdgeList: o,
    regionList: i
}
}
_sortRegionsByWallId(e, t) {

    const o = this.fp.getEntityById(t);
    if (!o) return;
    const i = o.curve,
    r = new Map;
    e.forEach((e => {

        const t = new n.Polygon(new n.Loop(e.coEdgePath.outer.map((e => e.curve)))).getCentroidPoint(),
        o = i.getProjectedPtBy(t);
        r.set(e, i.getParamAt(o))
    })),
e.sort(((e, t) => r.get(e) - r.get(t)))
}
_sortCoEdgeList(e) {

    e.sort(((e, t) => {

        const {

            topoName: o
        } = e, {

        topoName: i
    } = t;
return o.sourceId  ! ==   i.sourceId ? Number(o.sourceId) - Number(i.sourceId) : o.type  ! ==   i.type ? w[o.type] - w[i.type] : o.index - i.index
}))
}
_sortWallEdgeMap(e) {

    e.forEach((e => e.sort(((e, t) => w[e.type] - w[t.type]))))
}
_getTargetCoEdgeOldId(e, t) {

    return e.reduce(((e, o) => {

        const i = t.get(o);
        return i > e.value  &&  (e.item = o, e.value = i), e
    }), {

    item: e[0],
    value: t.get(e[0])
}).item
}
getWallFaceCurve2d(e) {

    const t = this.faceMap.get(e.id);
    if (t  &&  t.isStructure()) {

        const e = this.getTopoFacesByTopoKey(t.originKey);
        if (!e.length) return;
        if (![x.Top, x.Bottom].includes(e[0].topoName.type)) {

            const t = e.map((e => e.coEdge));
            return this._getMergeCurve(t)
        }
}
}
_getCurve2dFromTopoFaces(e) {

    const t = e[0].topoName.type;
    if (t  ! ==   x.Top  &&  t  ! ==   x.Bottom) {

        const t = e.map((e => e.coEdge));
        return this._getMergeCurve(t)
    }
}
_getMergeCurve(e) {

    const t = e.slice();
    return t.sort(((e, t) => e.topoName.index - t.topoName.index)),
    a.TgWallUtil.getMergeCurveByGroupCoEdges(t.map((e => e.curve)))
}
getLinkWallIdsByCoEdgeId(e) {

    const t = this.getWallRegionByCoEdgeId(e);
    return t  &&  t.linkWallIds
}
getWallRegionByCoEdgeId(e) {

    return this._regionList.find((t => t.allCoEdgeIds.some((t => t   == =  e))))
}
getBrotherCoEdge(e) {

    return this._coEdgeList.find((t => t.edgeId   == =  e.edgeId  &&  t.isRev  ! ==   e.isRev))
}
getBrotherTopoFaces(e) {

    if (!e.coEdge) return [];
    const t = this.getBrotherCoEdge(e.coEdge);
    if (!t) return [];
    const o = this.getCoEdgeInfo(t.id);
    return (null  ==  o ? void 0 : o.topoFaces)  ||  []
}
_getBrotherPtCoEdge(e) {

    for (const t of this._wallPtRegions)
    for (const o of [t.outer].concat(t.holes))
    for (const t of o)
    if (t.edge   == =  e.edge  &&  t.isRev  ! ==   e.isRev) return t
}
getRegionIdByCoEdgeTopoNameId(e, t) {

    for (let t = 0, o = this._regionList.length; t < o; t++) {

        const o = this._regionList[t];
        if (o.topoFaces.filter((t => {

            var o;
            return t instanceof u.WallTopoFace  &&  (null   == =  (o = t.coEdge)  ||  void 0   == =  o ? void 0 : o.topoName.id)   == =  e
        })).length) return o.id
}
}
getLinkTopoNames(e) {

    const t = new Map,
    o = new Map,
    i = new Map,
    n = [];
    e.forEach(((e, t) => {

        var r;
        e.outers.forEach(((e, i) => e.forEach(((e, r) => {

            const a = `curve:${
                t
            }_${
            i
        }_${
        r
    }`;
o.set(a, e), n.push({

    curve: e,
    id: a,
    lregion: t
})
})))), null   == =  (r = e.wallIds)  ||  void 0   == =  r  ||  r.forEach((e => {

const t = this._regionList.reduce(((t, o) => (o.linkWallIds.includes(e)  &&  (o.coEdgePath.outer.forEach((e => t.add(e.topoName.id))), o.coEdgePath.holes.forEach((e => e.forEach((e => t.add(e.topoName.id)))))), t)), new Set);
i.set(e, t)
}))
})),
this._coEdgeList.forEach((e => n.push({

    curve: e.curve,
    id: e.topoName.id
})));
const {

    list: r
} = a.TgWallUtil.PTInstance().exbool(n, 1e-6, {

clean: 1,
scaleFix: 0
});
return r.forEach((n => {

    var r;
    return null   == =  (r = n.oldId)  ||  void 0   == =  r ? void 0 : r.forEach((r => {

        const a = `${
            r
        }`;
    if (e.has(a)) {

        t.has(a)  ||  t.set(a, new Set);
        const r = t.get(a);
        let s;
        e.get(a).wallIds  &&  (s = new Set, e.get(a).wallIds.forEach((e => {

            var t;
            null   == =  (t = i.get(e))  ||  void 0   == =  t  ||  t.forEach((e => s.add(e)))
        })));
    const l = [];
    n.outer.forEach((e => l.push(e))), n.holes.forEach((e => e.forEach((e => l.push(e))))), l.forEach((e => {

        const t = (e.oldId  ||  []).map((e => `${
            e
        }`)),
    i = t.find((e => o.has(e)));
    t.forEach((e => {

        if (e  ! ==   i)
        if (i) {

            const t = this._coEdgeList.find((t => t.topoName.id   == =  e));
            t  &&  this._isCurveSameDirection(t.curve, o.get(i))  &&  r.add(e)
        } else r.add(e)
}))
}))
}
}))
})),
t
}
_getMaxId(e, t, o) {

    let i = 0;
    const n = this._wallCoEdgeMap.get(e);
    if (n) {

        const e = n.filter((e => e.type   == =  t)).map((e => e.coEdgeId));
        e.length  &&  this.topoFaces.filter((t => t.isAux   == =  o  &&  t.coEdge  &&  e.includes(t.coEdge.id))).forEach((e => {

            e.groupIndex > i  &&  (i = e.groupIndex)
        }))
}
return i
}
mirror(e) {

    this.mirrorFaceMap()
}
mirrorFaceMap() {

    const e = new Map,
    t = new Map;
    for (const [, o] of this.faceMap) {

        const i = o.originKey.split("_"),
        n = i[0] + "_" + i[1] + "_";
        if (e.has(n)) continue;
        const r = this._getMaxId(i[0], i[1], !1),
        a = this._getMaxId(i[0], i[1], !0);
        e.set(n, r),
        t.set(n, a)
    }
const o = new Map,
i = [];
this._layer.slabBuilder.roomRegionList.forEach((e => {

    const t = e.clone();
    i.push(t)
}));
const n = this._getSplitCurvePts(i);
for (const [i, r] of this.faceMap) {

    const a = r.originKey.split("_"),
    s = a[0] + "_" + a[1] + "_",
    l = this._layer.children[r.masterId];
    l instanceof HSCore.Model.Wall  &&  "right"   == =  a[1] ? a[1] = "left" : l instanceof HSCore.Model.Wall  &&  "left"   == =  a[1] ? a[1] = "right" : l instanceof HSCore.Model.NCustomizedStructure  &&  "back"   == =  a[1] ? a[1] = "front" : l instanceof HSCore.Model.NCustomizedStructure  &&  "front"   == =  a[1]  &&  (a[1] = "back"),
    a[2] = "true"   == =  a[4] ? (t.get(s) - parseInt(a[2])).toString() : (e.get(s) - parseInt(a[2])).toString();
    let c = a[0];
    for (let e = 1; e < a.length; e++) c  +=  "_",
    c  +=  a[e];
    const d = r.clone(),
    h = n.get(d.originKey);
    h  &&  (h.forEach((e => {

        const t = e.topoName.clone();
        t.sourceId = c, t.index = this._layer.slabBuilder.getMaxIndexByTopoKey(d.originKey) - t.index, e.topoName = t, e.percent = 1 - e.percent
    })), n.delete(d.originKey)),
d.originKey = c,
o.set(i, d)
}
this.faceMap = o,
this._layer.slabBuilder.roomRegionList = i
}
_getSplitCurvePts(e) {

    const t = new Map;
    return e.forEach((e => {

        e.splitCurves.forEach((e => {

            e.startData  &&  (t.has(e.startData.topoName.sourceId) ? t.get(e.startData.topoName.sourceId).push(e.startData) : t.set(e.startData.topoName.sourceId, [e.startData])), e.endData  &&  (t.has(e.endData.topoName.sourceId) ? t.get(e.endData.topoName.sourceId).push(e.endData) : t.set(e.endData.topoName.sourceId, [e.endData]))
        }))
})),
t
}
get coEdgeList() {

    return this._coEdgeList
}
get wallRegions() {

    return this._regionList
}
get wallPtRegions() {

    return this._wallPtRegions
}
static logError(e, t, o, i) {

    C.BuilderUtil.logError("HSCore.RoomBuilder", e, t, o, i)
}
cleanFreeFaces() {

    C.BuilderUtil.cleanFreeFaces(this._layer, this)
}
_updateWallsFaceState() {

    0  ! ==   Object.values(this._layer.walls).filter((e => e.isFlagOn(HSCore.Model.EntityFlagEnum.hidden))).length  &&  a.TgWallUtil.updateWallsFaceState(this._layer)
}
}
i([(0, f.EntityField)()], O.prototype, "_coEdgeList", void 0),
i([(0, f.EntityField)()], O.prototype, "_regionList", void 0),
i([(0, f.EntityField)()], O.prototype, "_wallCoEdgeMap", void 0),
i([(0, f.EntityField)({

        binaryEqual: () => !1,
        postSet(e, t) {

            C.BuilderUtil.validateFaceMap(this._layer, t, "roomBuilder", this._id)
        }
})], O.prototype, "faceMap", void 0),
i([(0, f.EntityField)()], O.prototype, "ptRegions", void 0),
i([(0, f.EntityField)()], O.prototype, "_wallPtRegions", void 0),
i([(0, f.EntityField)()], O.prototype, "mirrorBuilding", void 0),
t.RoomBuilder = O
}

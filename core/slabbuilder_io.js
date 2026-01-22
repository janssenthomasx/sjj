/**
 * Module: SlabBuilder_IO
 * Original ID: 32176
 * Exports: SlabBuilder, SlabBuilder_IO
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
t.SlabBuilder = t.SlabBuilder_IO = void 0;
const n = o(24567),
r = o(97842),
a = o(82657),
s = o(82625),
l = o(94828),
c = o(55256),
d = o(81711),
h = o(85492),
u = o(20198),
g = o(93932),
p = o(21156),
f = o(91579),
m = o(30948),
y = o(88992),
_ = o(82400),
C = o(59256),
S = o(41464),
P = o(62372),
E = o(68123),
M = o(12139),
v = o(41861);
class b extends n.Entity_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0],
    a = [];
    e.faceMap.forEach(((e, t) => a.push({

        fId: t,
        record: e.dump()
    }))),
a.length  &&  (r.fM = a);
const s = [];
return e.roomRegionList.forEach((e => {

    const t = e.dump();
    t  &&  s.push(t)
})),
s.length  &&  (r.rDs = s),
t  &&  t(n, e),
n
}
load(e, t, o) {

    super.load(e, t, o);
    const {

        fM: i,
        rDs: r
    } = t,
a = {
};
if (i) {

    const e = new Map;
    i.forEach((t => {

        e.set(t.fId, (0, E.loadRecordFace)(t.record))
    })),
a.faceMap = e
}
const s = e;
if (r) {

    const e = r.map((e => ({

        topoIds: e.topoIds,
        data: p.RoomRegion.loadData(e)
    })));
s._roomRegionDataList.push(...e)
}
n.Entity_IO.setEntityFields(s, a)
}
postLoad(e, t) {

    super.postLoad(e, t),
    e.refreshExbool(),
    e.updateRoomRegion(),
    e.updateSlabFaceToStructFaces(),
    Object.values(e.layer.slabAuxFaces).forEach((e => {

        e.material  &&  e.material.mixpaint  &&  (e.material.mixpaint = void 0)
    }))
}
}
t.SlabBuilder_IO = b;
class T extends n.Entity {

    constructor(e = "", t) {

        super(e),
        this._layer = t,
        this.faceMap = new Map,
        this.roomRegionList = [],
        this._slabRegionList = [],
        this._roomPtRegions = [],
        this._slabFaceToStructFaces = new Map,
        this._structFaceToSlabFace = new Map,
        this.slabChangedFacesMap = new Map,
        this._roomRegionDataList = []
    }
build() {

    v.Logger.console.time("SlabBuilder.build"),
    this.clearCache();
    const {

        oldLayerSlabInfo: e,
        oldRoomRegions: t,
        slabFitType: o,
        ceilingSlabRegionsForInter: i
    } = this.prepareSlabOldInfos();
this.refreshExbool(),
C.TgSlabUtil.updateLayersSlabAfterStructureChanged(this._layer, e, t, o, i);
const n = Object.values(HSCore.Doc.getDocManager().activeDocument.scene.outdoorLayer.faces);
if (this._layer   == =  this.doc.scene.rootLayer  &&  n.length > 0) {

    const e = n.filter((e => e instanceof HSCore.Model.Floor)).map((e => e.worldRawPath2d));
    HSCore.Util.Slab.updateOutdoorLayerSlabsByCurves(e, !1)
}
this.cleanFreeFaces(),
v.Logger.console.timeEnd("SlabBuilder.build")
}
buildCeilingFromSketch2d(e) {

    this.clearCache(),
    C.TgSlabUtil.updateCeilingSlabsAfterSketch2dChanged(this._layer, e),
    this.cleanFreeFaces()
}
buildFloorFromSketch2d(e) {

    this.clearCache();
    const {

        oldRoomRegions: t,
        slabFitType: o
    } = this.prepareSlabOldInfos();
C.TgSlabUtil.updateFloorSlabsAfterSketch2dChanged(this._layer, e, t, o),
this.cleanFreeFaces()
}
get roomRegionDataList() {

    return this._roomRegionDataList
}
addOutdoorFace(e, t, o, i) {

    this._layer.addChild(e);
    const n = new Map(this.faceMap),
    r = new E.SlabRecordFace({

        masterId: t.id,
        isAux: i
    });
r.type = t.type,
n.set(e.id, r),
this.faceMap = n
}
removeOutdoorFace(e) {

    const t = new Map(this.faceMap);
    t.delete(e),
    this.faceMap = t,
    this._layer.removeChild(e)
}
updateOutdoorFace(e, t, o, i) {

    if (!this._layer.getFaceQuery().some((t => t.id   == =  e))) return;
    const n = new Map(this.faceMap),
    r = new E.SlabRecordFace({

        masterId: t.id,
        isAux: i
    });
r.type = t.type,
n.set(e, r),
this.faceMap = n
}
prepareSlabOldInfos() {

    var e,
    t,
    o,
    i,
    n,
    r,
    s,
    l,
    c,
    d,
    h,
    u,
    g,
    p,
    f;
    let m,
    y,
    _;
    if (!(null   == =  (e = this._layer.roomBuilder.ctx)  ||  void 0   == =  e ? void 0 : e.skipMatchOldSlab)  &&  (m = C.TgSlabUtil.getLayerSlabRegionsInfo(this._layer), (null   == =  (i = null   == =  (o = null   == =  (t = this._layer.roomBuilder.ctx)  ||  void 0   == =  t ? void 0 : t.spaceOptions)  ||  void 0   == =  o ? void 0 : o.slabData)  ||  void 0   == =  i ? void 0 : i.reset)  &&  (m.floorSlabData = void 0), y = this.roomRegionList, _ = null   == =  (s = null   == =  (r = null   == =  (n = this._layer.roomBuilder.ctx)  ||  void 0   == =  n ? void 0 : n.spaceOptions)  ||  void 0   == =  r ? void 0 : r.slabData)  ||  void 0   == =  s ? void 0 : s.fitType, void 0   == =  _)) {

        const e = new M.SplitHelper(this._layer);
        _ = e.isDeprecatedSpaceByRoom()  ||  e.isDeprecatedSpaceBySlab() ? a.SpaceSlabFitType.Deprecated : a.SpaceSlabFitType.Yes
    }
return (null   == =  (c = null   == =  (l = this._layer.roomBuilder.ctx)  ||  void 0   == =  l ? void 0 : l.slabOption)  ||  void 0   == =  c ? void 0 : c.cleanBuildUp)  &&  (null   == =  (d = null  ==  m ? void 0 : m.ceilingSlabData)  ||  void 0   == =  d ? void 0 : d.autoRegions)  &&  (m.ceilingSlabData.regions = [], m.ceilingSlabData.autoRegions = []),
(null   == =  (u = null   == =  (h = this._layer.roomBuilder.ctx)  ||  void 0   == =  h ? void 0 : h.slabOption)  ||  void 0   == =  u ? void 0 : u.cleanBuildDown)  &&  (null   == =  (g = null  ==  m ? void 0 : m.floorSlabData)  ||  void 0   == =  g ? void 0 : g.autoRegions)  &&  (m.floorSlabData.regions = [], m.floorSlabData.autoRegions = []),
{

    oldLayerSlabInfo: m,
    oldRoomRegions: y,
    slabFitType: _,
    ceilingSlabRegionsForInter: null   == =  (f = null   == =  (p = this._layer.roomBuilder.ctx)  ||  void 0   == =  p ? void 0 : p.slabOption)  ||  void 0   == =  f ? void 0 : f.ceilingSlabRegionsForInter
}
}
clearCache() {

    this._interiorWallRegions = void 0,
    this._outWallRegions = void 0,
    this._roomInfos = void 0,
    this._slabInfos = void 0
}
dirty() {

    this.clearCache(),
    super.dirty(),
    HSCore.Util.Layer.dirtyLayerInfo(this._layer)
}
refreshExbool() {

    const e = this._layer.roomBuilder.ptRegions;
    this._roomPtRegions = h.TgWallUtil.getRoom2DOutputRegions(e);
    const t = this._createRoomRegions(this._roomPtRegions);
    if (this.roomRegionList = t, this._globalPtRegion = h.TgWallUtil.getGlobal2DOutputRegion(e), this._globalPtRegion) {

        const e = this._createSlabRegions(this._globalPtRegion);
        this._slabRegionList = e
    }
}
updateRoomRegion() {

    if (!this.roomRegionDataList.length) return;
    const e = this.roomRegionDataList.slice();
    this.roomRegionList.length  ! ==   e.length  &&  v.Logger.console.log(`exbool重算的房间数量${
        this.roomRegionList.length
    } 和 存储的房间数量${
    e.length
} 不相等`),
this.roomRegionList.forEach((t => {

    const o = this._getMatchBestOldIndex(t.allCoEdgeTopoNameIds, e.map((e => e.topoIds)));
    if (o  >=  0) {

        const i = e.splice(o, 1)[0];
        t.setData(i.data)
    }
}))
}
_getMatchBestOldIndex(e, t) {

    let o = t.map(((t, o) => ({

        index: o,
        count: t.filter((t => e.includes(t))).length
    })));
return o.length  &&  (o = o.filter((e => e.count > 0)), o.length) ? (o.sort(((e, t) => t.count - e.count)), o[0].count  ! ==   e.length  &&  v.Logger.console.log(`roomRegion匹配的边长度不一致, 存储边长度${
    o[0].count
}, 重算长度${
e.length
}`), o[0].index) : -1
}
clear() {

    this.faceMap.clear(),
    this.roomRegionList = [],
    this._slabRegionList = [],
    this._roomInfos = void 0,
    this._slabInfos = void 0,
    this._roomPtRegions = [],
    this._globalPtRegion = void 0,
    this._interiorWallRegions = void 0,
    this._outWallRegions = void 0
}
onFieldChanged(e, t, o) {

    "faceMap"   == =  e  &&  (this._faceObjs = void 0)
}
get faceObjs() {

    if (!this._faceObjs) {

        this._faceObjs = [];
        const e = [];
        this.faceMap.forEach(((t, o) => {

            this._layer.children[o] ? this._faceObjs.push({

                id: o,
                obj: {

                    topoKey: "",
                    isAux: t.isAux,
                    linkSlabInfo: {

                        id: t.masterId,
                        type: t.type
                    }
            }
    }) : e.push([o, t])
})),
e.length  &&  log.error(`[faceMap] slabBuilder-${
    this._id
} faceObjs unmatchedRecords: ${
JSON.stringify(e)
}`, "faceMap")
}
return this._faceObjs
}
isRoot() {

    return !0
}
getIO() {

    return b.instance()
}
_getSlabInfos() {

    const e = e => [...Object.values(this._layer.walls).filter((t => g.TgUtil.clip([e], [{

                outer: t.crossPath
            }], u.ClipMode.Inter).length > 0)),
    ...Object.values(this._layer.structures).filter((t => !!t.profile  &&  g.TgUtil.clip([e], [{

            outer: t.profile
        }], u.ClipMode.Inter).length > 0))],
t = [];
for (const o of this._slabRegionList) {

    const i = o.coEdgePath.outer,
    n = this._getStructureFaceInfoForSlab(i);
    let r = n.map((e => this.doc.getEntityById(e.structureId)));
    r = [...new Set(r)];
    const a = [];
    n.forEach((e => this._layer.roomBuilder.getFaceByTopoKey(e.topoKey).forEach((e => a.push(e)))));
    const s = o.path,
    l = {

        structureFaceInfos: n,
        region: o,
        path: s,
        geometry: h.TgWallUtil.getPathGeometry(s),
        structures: r,
        faces: a,
        topoFaces: o.topoFaces,
        structuresInSlab: e(s)
    };
t.push(l)
}
return t
}
_getRoomInfos() {

    const e = [];
    for (const t of this.roomRegionList) {

        const o = [t.coEdgePath.outer].concat(t.coEdgePath.holes).map((e => this._getStructureFaceInfoForSlab(e))),
        i = o[0],
        n = o.slice(1),
        r = t.path,
        a = h.TgWallUtil.getPathGeometry(r);
        let s = o.map((e => e.map((e => this.doc.getEntityById(e.structureId))))).flat();
        s = [...new Set(s)];
        const l = [];
        o.forEach((e => e.forEach((e => {

            this._layer.roomBuilder.getFaceByTopoKey(e.topoKey).forEach((e => l.push(e)))
        }))));
    const c = {

        structureFaceInfos: {

            outer: i,
            holes: n
        },
    region: t,
    structures: s,
    faces: l,
    path: r,
    geometry: a,
    topoFaces: t.topoFaces
};
e.push(c)
}
return e
}
get roomInfos() {

    return void 0   == =  this._roomInfos  &&  (this._roomInfos = this._getRoomInfos()),
    this._roomInfos
}
get slabInfos() {

    return void 0   == =  this._slabInfos  &&  (this._slabInfos = this._getSlabInfos()),
    this._slabInfos
}
_getStructureFaceInfoForSlab(e) {

    const t = this._layer.roomBuilder,
    o = new Map;
    for (const i of e) {

        const e = t.getCoEdgeInfo(i.id);
        if (!e) {

            const e = "exbool: slab profile does not match wall profile",
            t = `Failed to get coedge info for coedge ${
                i.id
            }`;
        T.logError(t, t, e, "");
        continue
    }
const n = t.getFaceInfo(e.faceIds[0]);
n  &&  o.set(e.faceIds[0], n)
}
return Array.from(o.values())
}
_getSlabOrRoomPathInfo(e) {

    const t = this._layer.roomBuilder,
    o = new Set,
    i = t.topoFacesQuery,
    n = [e.outer].concat(e.holes).map((e => {

        const n = [],
        r = new Map,
        a = [];
        e.forEach(((e, n) => {

            var s;
            let l, c;
            const h = t.coEdgeList.find((t => t.edgeId   == =  `${
                e.id
            }`));
        if (h) {

            const e = i.find((e => {

                var t;
                return e.coEdge   == =  h  ||  (null   == =  (t = e.coEdge)  ||  void 0   == =  t ? void 0 : t.id)   == =  h.id
            }));
        c = e ? e.topoKey : `tmpCoEdge_${
            d.BrepUtil.generateShortUUID()
        }`, l = {

        edgeId: h.edgeId,
        isRev: h.isRev,
        curve: h.curve.reversed(),
        index: h.topoName.index,
        groupIndex: 0,
        pathIndex: n,
        originTopoKey: c
    };
const t = null   == =  (s = null  ==  e ? void 0 : e.topoName)  ||  void 0   == =  s ? void 0 : s.sourceId;
t  &&  o.add(t)
} else c = `tmpCoEdge_${
d.BrepUtil.generateShortUUID()
}`, l = {

edgeId: `${
    e.id
}`,
isRev: e.isRev,
curve: e.isRev ? e.edge.curve.reversed() : e.edge.curve.clone(),
index: 0,
groupIndex: 0,
pathIndex: n,
originTopoKey: c
};
r.has(c)  ||  r.set(c, []), r.get(c).push(l), a.push(l)
})), r.forEach((t => {

t.sort(((e, t) => t.index - e.index));
let o, i = 0;
t.forEach((t => {

    if (void 0  ! ==   o) {

        let n = !1;
        n = t.pathIndex - o > 0 ? t.pathIndex - o > 1 : t.pathIndex + e.length - o > 1, n  &&  i++
    }
t.groupIndex = i, o = t.pathIndex
}))
}));
const s = new Map;
for (const e of a) {

    const t = e.originTopoKey + "_" + e.groupIndex;
    s.has(t)  ||  s.set(t, []), s.get(t).push(e)
}
return s.forEach((e => {

    e.sort(((e, t) => t.index - e.index));
    const t = h.TgWallUtil.getMergeCurveByGroupCoEdges(e.map((e => e.curve)));
    t ? n.push(new m.CoEdge({

        topoName: new y.TopoName(e[0].originTopoKey, void 0, e[0].groupIndex),
        edgeId: e[0].edgeId,
        isRev: e[0].isRev,
        curve: t
    })) : v.Logger.console.error("roomRegion curve 合并异常")
})), n
}));
return {

    coEdgePath: {

        outer: n[0],
        holes: n.slice(1)
    },
linkWallIds: Array.from(o)
}
}
_createRoomRegions(e) {

    const t = [];
    for (const o of e) {

        const {

            coEdgePath: e,
            linkWallIds: i
        } = this._getSlabOrRoomPathInfo(o),
    n = p.RoomRegion.create(`${
        o.id
    }`, e, this._layer, i);
n.extrudeBody(),
t.push(n)
}
return t.forEach(((e, t) => {

    e.topoFaces.forEach((e => {

        e.topoName.index = t
    }))
})),
t
}
_createSlabRegions(e) {

    const t = [];
    for (const o of e.holes) {

        const i = {

            outer: o,
            holes: []
        },
    {

        coEdgePath: n,
        linkWallIds: r
    } = this._getSlabOrRoomPathInfo(i);
if (n.outer.reverse(), n.outer.forEach((e => e.curve.reverse())), n.holes.forEach((e => e.reverse())), n.holes.forEach((e => e.forEach((e => e.curve.reverse())))), r.some((e => this.roomRegionList.some((t => t.linkWallIds.includes(e)))))) {

    const o = f.SlabRegion.create(`${
        e.id
    }`, n, this._layer, r.map((e => `${
    e
}`)));
o.extrudeBody(),
t.push(o)
}
}
return t
}
removeSlabFaces(e) {

    const t = e[0] instanceof s.Face ? e.map((e => e.id)) : e,
    o = new Map(this.faceMap);
    t.forEach((e => {

        const t = this._layer.children[e];
        t  &&  Object.values(t.contents).forEach((e => e.assignTo(null))), o.delete(e), this._layer.removeChild(e)
    })),
this.faceMap = o;
const i = [],
n = [];
this.roomRegionList.forEach((e => {

    const o = e.faceIds.filter((e => !t.includes(e)));
    if (o.length  ! ==   e.faceIds.length) {

        const t = e.clone();
        t.faceIds = o, i.push(e), n.push(t)
    }
})),
n.length  &&  (this.roomRegionList = this.roomRegionList.filter((e => !i.includes(e))).concat(n))
}
addSlabFaceToRoomRegion(e, t) {

    if (void 0   == =  t) return;
    const o = new Map;
    e.forEach((e => {

        const i = this.roomRegionList.find((e => e.id   == =  t));
        if (!i.faceIds.includes(e)) {

            if (!o.has(i)) {

                const e = i.clone();
                o.set(i, e)
            }
        o.get(i).faceIds.push(e)
    }
})),
o.size  &&  (this.roomRegionList = this.roomRegionList.filter((e => !o.has(e))).concat(Array.from(o.values())))
}
addSlabFacesByRecord(e, t) {

    const o = new Map(this.faceMap),
    i = [];
    e.forEach((e => {

        const {

            face: t,
            record: n
        } = e;
    o.set(t.id, n), this._layer.addChild(t), i.push(t.id)
})),
this.faceMap = o,
this.addSlabFaceToRoomRegion(i, t)
}
addSlabFaces(e, t, o, i) {

    const n = [];
    for (const [i, r] of Object.entries(t)) Object.entries(r).forEach((([t, r]) => {

        const a = new E.SlabRecordFace({

            masterId: e.id,
            isAux: o
        });
    a.type = i, n.push({

        face: r,
        record: a
    })
}));
this.addSlabFacesByRecord(n, i)
}
_getRoomSharedWallRegions() {

    return this._layer.roomBuilder.wallPtRegions.filter((e => e.link.filter((e => this._roomPtRegions.includes(e))).length > 1))
}
_getRoomSharedWalls() {

    const e = [];
    return this._getRoomSharedWallRegions().forEach((t => {

        var o;
        return null   == =  (o = t.oldId)  ||  void 0   == =  o ? void 0 : o.forEach((t => {

            const o = this.doc.getEntityById(t);
            o  &&  e.push(o)
        }))
})),
e
}
isWallShared(e) {

    return this._getRoomSharedWalls().includes(e)
}
_getRegionPaths(e) {

    return e.reduce(((e, t) => {

        const o = g.TgUtil.simplifyPath(t.path);
        if (o.length > 0) e.push(...o);
        else {

            const e = "exbool: region profile is invalid",
            o = "The path of slab/room region is invalid",
            i = {

                outer: c.Log.toString(t.path.outer),
                holes: c.Log.toString(t.path.holes.flat())
            };
        T.logError(o, o, e, i)
    }
return e
}), [])
}
getSlabPaths() {

    return this._getRegionPaths(this._slabRegionList)
}
getRoomPaths() {

    return this._getRegionPaths(this.roomRegionList)
}
getSlabInfo(e) {

    return this.slabInfos.find((t => g.TgUtil.clip([t.path], [{

            outer: e.baseProfile.getLoopCurves2d()
        }], u.ClipMode.Inter).length > 0))
}
getGlobalPaths() {

    if (!this._globalPtRegion) return [];
    const e = [];
    for (const t of this._globalPtRegion.holes) {

        const o = {

            outer: t,
            holes: []
        },
    {

        coEdgePath: i
    } = this._getSlabOrRoomPathInfo(o);
i.outer.reverse(),
i.outer.forEach((e => e.curve.reverse())),
i.holes.forEach((e => e.reverse())),
i.holes.forEach((e => e.forEach((e => e.curve.reverse()))));
const n = i.outer.map((e => e.curve)),
r = i.holes.map((e => e.map((e => e.curve))));
e.push({

    outer: n,
    holes: r
})
}
return e
}
getFloorRoomInfo(e) {

    return this.roomInfos.find((t => g.TgUtil.clip([e.worldRawPath2d], [t.path], u.ClipMode.Inter).length > 0))
}
getOuterWallInfo(e) {

    let t,
    o = !1;
    for (const i of Object.values(this._layer.floorSlabs)) {

        const n = this.getSlabInfo(i);
        if (!n) continue;
        const r = [S.WallFaceType.left,
            S.WallFaceType.right],
        a = n.structureFaceInfos.filter((t => t.structureId   == =  e.id  &&  r.includes(t.type)));
        if (0   == =  a.length) continue;
        const s = a.sort(((e, t) => {

            const [o, i] = [e, t].map((e => {

                var t;
                return null   == =  (t = e.curve)  ||  void 0   == =  t ? void 0 : t.getLength()
            }));
        if (void 0   == =  o  ||  void 0   == =  i) throw new Error("get face curve failed!");
        return i - o
    }))[0];
t = s.type,
o = !s.curve.getEndPt().subtracted(s.curve.getStartPt()).normalize().isSameDirection(e.direction);
break
}
return {

    outerWallSide: t,
    reversed: o
}
}
isInteriorWall(e) {

    return this.interiorWallRegions.some((t => t.linkWallIds  &&  t.linkWallIds.includes(e.id)))
}
_getOutWallRegions() {

    const e = this._layer.roomBuilder.wallPtRegions,
    t = e.filter((e => this._globalPtRegion  &&  e.link.includes(this._globalPtRegion)));
    for (const o of e) t.includes(o)  ||  o.oldId  &&  o.oldId.length > 1  &&  o.link.some((e => {

        var o;
        return t.includes(e)  &&  1   == =  (null   == =  (o = e.oldId)  ||  void 0   == =  o ? void 0 : o.length)
    }))  &&  t.push(o);
const o = new Map;
this.layer.roomBuilder.wallRegions.forEach((e => o.set(e.id, e)));
const i = [];
for (const e of t) {

    const t = o.get(`${
        e.id
    }`);
t  &&  i.push(t)
}
return i
}
get interiorWallRegions() {

    return void 0   == =  this._interiorWallRegions  &&  (this._interiorWallRegions = this.layer.roomBuilder.wallRegions.filter((e => !this.outWallRegions.includes(e)))),
    this._interiorWallRegions
}
get outWallRegions() {

    return void 0   == =  this._outWallRegions  &&  (this._outWallRegions = this._getOutWallRegions()),
    this._outWallRegions
}
get roomRegions() {

    return this.roomRegionList
}
getSlabFaceLinkedStructFaces(e) {

    return this._slabFaceToStructFaces.get(e)  ||  []
}
getStructFaceLinkedSlabFace(e) {

    return this._structFaceToSlabFace.get(e)
}
mirror(e) {

    const t = [];
    this.roomRegionList.forEach((o => {

        const i = o.clone();
        i.mirror(e), t.push(i)
    })),
this.roomRegionList = t;
const o = [];
this._slabRegionList.forEach((t => {

    const i = t.clone();
    i.mirror(e), o.push(i)
})),
this._slabRegionList = o
}
translate(e) {

    const t = [];
    this.roomRegionList.forEach((o => {

        const i = o.clone();
        i.translate(e), t.push(i)
    })),
this.roomRegionList = t
}
updateSlabFaceToStructFaces(e = new Map) {

    if (!_.LayerUtil.getUnderLayer(this._layer)) return;
    let t = this._layer.structureFaces,
    o = this._layer.slabFaces;
    0   == =  e.size  &&  (t = t.concat(this._layer.structureAuxFaces), o = o.concat(this._layer.slabAuxFaces)),
    t = t.filter((e => ![S.WallFaceType.top, S.WallFaceType.bottom].includes(HSCore.Util.Face.getFaceType(e)))),
    o = o.filter((e => HSCore.Util.Face.getFaceType(e)   == =  l.SlabFaceType.side));
    const i = new Map(e),
    n = new Map;
    for (const e of o) {

        const o = g.TgUtil.computeSlabFaceLinkedStructFaces(e, t);
        i.set(e, o)
    }
for (const [e, t] of i)
for (const o of t) n.set(o, e);
this._slabFaceToStructFaces = i,
this._structFaceToSlabFace = n
}
cleanFreeFaces() {

    P.BuilderUtil.cleanFreeFaces(this._layer, this)
}
static logError(e, t, o, i) {

    P.BuilderUtil.logError("HSCore.SlabBuilder", e, t, o, i)
}
get layer() {

    return this._layer
}
getMaxIndexByTopoKey(e) {

    let t,
    o = 0;
    for (const i of this.roomRegions) {

        const n = [i.coEdgePath.outer].concat(i.coEdgePath.holes).flat();
        if (t) return o;
        for (const r of n) r.topoName.sourceId   == =  e  &&  (t = i, r.topoName.index > o  &&  (o = r.topoName.index))
    }
return o
}
getGlobalPathInfos(e = !0) {

    if (!this._globalPtRegion) return [];
    const t = [],
    o = [];
    e  &&  this.layer.forEachFloor((e => {

        var t;
        e.roomInfos ? e.roomInfos.forEach((e => {

            e.structures.forEach((e => {

                o.includes(e.id)  ||  o.push(e.id)
            }))
    })) : e.roomInfo  &&  (null   == =  (t = e.roomInfo.boudWalls)  ||  void 0   == =  t  ||  t.forEach((e => {

    o.includes(e)  ||  o.push(e)
})))
}));
for (const i of this._globalPtRegion.holes) {

    const n = {

        outer: i,
        holes: []
    },
{

    coEdgePath: r,
    linkWallIds: a
} = this._getSlabOrRoomPathInfo(n);
if (e  &&  a.some((e => {

    const t = this.doc.getEntityById(e);
    if (t) {

        const e = t;
        return e.roomInfos ? e.roomInfos.length > 0 : o.includes(e.id)
    }
return !1
}))  ||  !e) {

r.outer.reverse(),
r.outer.forEach((e => e.curve.reverse())),
r.holes.forEach((e => e.reverse())),
r.holes.forEach((e => e.forEach((e => e.curve.reverse()))));
const e = r.outer.map((e => e.curve)),
o = r.holes.map((e => e.map((e => e.curve))));
t.push({

    path: {

        outer: e,
        holes: o
    },
linkWallIds: a
})
}
}
return t
}
}
i([(0, r.EntityField)({

        postSet(e, t) {

            P.BuilderUtil.validateFaceMap(this._layer, t, "slabBuilder", this._id)
        }
})], T.prototype, "faceMap", void 0),
i([(0, r.EntityField)()], T.prototype, "roomRegionList", void 0),
i([(0, r.EntityField)()], T.prototype, "_slabRegionList", void 0),
i([(0, r.EntityField)()], T.prototype, "_roomPtRegions", void 0),
i([(0, r.EntityField)()], T.prototype, "_globalPtRegion", void 0),
i([(0, r.EntityField)()], T.prototype, "_slabFaceToStructFaces", void 0),
i([(0, r.EntityField)()], T.prototype, "_structFaceToSlabFace", void 0),
t.SlabBuilder = T
}

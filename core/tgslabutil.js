/**
 * Module: TgSlabUtil
 * Original ID: 59256
 * Exports: TgSlabUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.TgSlabUtil = void 0;
const i = o(20198),
n = o(81711),
r = o(55256),
a = o(93932),
s = o(82625),
l = o(30817),
c = o(82657),
d = o(12139),
h = o(11502),
u = o(94828),
g = o(41464),
p = o(62786),
f = o(98790),
m = o(82400),
y = o(81936),
_ = o(9690),
C = o(85492),
S = o(47264),
P = o(14269);
class E {

    static updateLayersSlabAfterStructureChanged(e, t, o, i = c.SpaceSlabFitType.Yes, n = void 0) {

        let {

            floorSlabAutoRegions: r,
            ceilingSlabAutoRegions: a
        } = E.getLayerSlabAutoRegions(e);
    n  &&  (a = E.getLayerCeilingSlabAutoRegionsByIntersectCeilingRegion(e, n));
    const s = HSCore.Util.Layer.getUnderLayer(e),
    l = HSCore.Util.Layer.getNextLayer(e);
    let h,
    u;
    if (h = (null  ==  t ? void 0 : t.floorSlabData) ? E._getSlabRegionsAfterStructureChanged(null  ==  t ? void 0 : t.floorSlabData.regions, null  ==  t ? void 0 : t.floorSlabData.autoRegions, r) : r, u = (null  ==  t ? void 0 : t.ceilingSlabData) ? E._getSlabRegionsAfterStructureChanged(null  ==  t ? void 0 : t.ceilingSlabData.regions, null  ==  t ? void 0 : t.ceilingSlabData.autoRegions, a) : a, null  ==  o ? void 0 : o.length) {

        E.matchRoomRegionSplitCurves(e, o);
        const t = new d.SplitHelper(e);
        i   == =  c.SpaceSlabFitType.Deprecated ? t.refreshDeprecatedRoomSplitCurvesBySlab() : i   == =  c.SpaceSlabFitType.Yes  &&  t.refreshRoomSplitCurvesBySlab(h)
    }
E._updateLayerFloorSlabs(e, h, s),
l  &&  E._updateLayerFloorSlabs(l, u, e)
}
static updateFloorSlabsAfterSketch2dChanged(e, t, o, i = c.SpaceSlabFitType.Yes) {

    const n = HSCore.Util.Layer.getUnderLayer(e);
    if (null  ==  o ? void 0 : o.length) {

        E.matchRoomRegionSplitCurves(e, o);
        const n = new d.SplitHelper(e);
        i   == =  c.SpaceSlabFitType.Deprecated ? n.refreshDeprecatedRoomSplitCurvesBySlab() : i   == =  c.SpaceSlabFitType.Yes  &&  n.refreshRoomSplitCurvesBySlab(t)
    }
E._updateLayerFloorSlabs(e, t, n)
}
static updateCeilingSlabsAfterSketch2dChanged(e, t) {

    const o = HSCore.Util.Layer.getNextLayer(e);
    o  &&  E._updateLayerFloorSlabs(o, t, e)
}
static updateCeilingAfterBeamChanged(e) {

    const t = HSCore.Util.Layer.getNextLayer(e);
    if (!t) return;
    const o = Object.values(t.floorSlabs),
    i = E.getLayerFloorSlabPaths(t),
    n = E.getLayerBottomRoomPaths(t, i),
    r = new Map;
    for (const e of o) {

        const {

            changedFaces: o
        } = E._createOrUpdateSlabTopBottomFaces(t, e, HSCore.Model.SlabFaceType.bottom, n);
    r.set(e, o)
}
e.roomBuilder.mirrorBuilding  ||  E._udpateSlabHole(t, r),
E._dirtyLayerInfo(e)
}
static updateLayerSlabFaces(e, t = c.SpaceSlabFitType.Yes) {

    e.roomBuilder.build({

        spaceOptions: {

            slabData: {

                fitType: t
            }
    }
})
}
static _udpateSlabHole(e, t) {

    for (const [o, i] of t) i.length  &&  e.holeBuilder.updateSlabHole(i.map((e => e.id)), o)
}
static _createOrUpdateSlabSideFaces(e, t) {

    const o = [];
    m.LayerUtil.getUnderLayer(e)  &&  m.LayerUtil.getNextLayer(e)  &&  E.getSlabRealPaths(e, t).map((o => E.addSketchHolesToPolygon(o, e).map((e => E.getShellWrapper(e, -t.thickness, 0))).map((e => e.sideFaces)))).flat(3).forEach((i => {

        const n = r.TrimmedSurface.createByBoundary3d(i.getSurface(), i.getWires().map((e => e.toPath())), i.getSameDirWithSurface()),
        a = new d.SplitHelper(e).getSlabSideFaceSplitCurves(n, t.thickness);
        a.length  &&  new d.SplitHelper(e).getSlabSideFaceSplitCurves(n, t.thickness), C.TgWallUtil.splitBrepFace(n, a).forEach((e => {

            o.push({

                brepFace: e
            })
    }))
}));
const i = HSCore.Model.SlabFaceType.side;
return E._setSlabFacesByBrepFaces(e, t, i, o)
}
static getLayerFloorSlabPaths(e) {

    return e ? Object.values(e.floorSlabs).map((e => E.getSlabRawPath(e))) : []
}
static getSlabRealPaths(e, t) {

    const o = E.getStructuresInSlab(t, e).map((e => e instanceof g.Wall ? e.crossPath : e.profile  ||  [])),
    i = t.baseProfile.getLoopCurves2d();
    return C.TgWallUtil.PTInstance().union([i], o).map((e => ({

        outer: e[0],
        holes: e.slice(1)
    })))
}
static addSketchHolesToPolygon(e, t) {

    var o;
    if (!(null   == =  (o = t.slabSketch2dHoles)  ||  void 0   == =  o ? void 0 : o.length)) return [e];
    const i = t.slabBuilder.getRoomPaths().map((e => [e.outer, ...e.holes])),
    n = t.slabSketch2dHoles.map((e => e.loop.getAllCurves()));
    let r = [
        [e.outer,
            ...e.holes]
    ],
a = [e];
if (n.length) {

    const e = C.TgWallUtil.PTInstance().union(n),
    t = [];
    e.forEach((e => {

        i.forEach((o => {

            t.push(...C.TgWallUtil.PTInstance().intersect(e, o))
        }))
})),
t.forEach((e => {

    r = r.reduce(((t, o) => (t.push(...C.TgWallUtil.PTInstance().different(o, e)), t)), [])
})),
a = r.map((e => ({

    outer: e[0],
    holes: e.slice(1)
})))
}
return a
}
static getSlabRealPath(e, t) {

    return E.getSlabRealPaths(e, t)[0]  ||  E.getSlabRawPath(t)
}
static getSlabRawPath(e) {

    return {

        outer: e.baseProfile.getLoopCurves2d(),
        holes: []
    }
}
static getLayerFloorSlabRawPaths(e) {

    return e ? e.slabBuilder.getSlabPaths() : []
}
static getLayerTopRoomPaths(e) {

    return e ? e.slabBuilder.roomRegions.map((e => ({

        path: e.path,
        id: e.id,
        autoLoop: !0
    }))) : []
}
static getLayerBottomRoomPaths(e, t) {

    function o(e, t, o, i) {

        const n = E.getShellWrapper(e, t, o);
        return n.shell.userData ? n.shell.userData.entity = i : n.shell.userData = {

            entity: i
        },
    n.faces.forEach((e => {

        e.userData ? e.userData.entity = i : e.userData = {

            entity: i
        }
})),
n
}
const n = HSCore.Util.Layer.getUnderLayer(e);
if (!n) return [];
const s = [],
l = [];
Object.values(n.beams).forEach((e => {

    const t = e.calcProfile(!0);
    t  &&  (l.push({

        path: t[0],
        beam: e
    }), s.push(t[0]))
}));
const c = [];
Object.values(n.structures).forEach((e => {

    if (!e.isWallPart()) return;
    const t = e.profile;
    t  &&  (c.push({

        path: t,
        stru: e
    }), r.MathUtil.isNearlyBiggerOrEqual(e.height3d, n.height)  &&  s.push(t))
}));
const d = [];
Object.values(n.walls).forEach((e => {

    d.push({

        path: e.crossPath,
        wall: e
    }), r.MathUtil.isNearlyBiggerOrEqual(e.height3d, n.height)  &&  s.push(e.crossPath)
}));
const h = t.map((e => e.outer));
if (l.length) {

    const i = [];
    l.forEach(((e, t) => {

        e.path.forEach(((e, o) => {

            i.push({

                curve: e,
                lregion: `beam_${
                    t
                }`,
            id: `beam_${
                o
            }`
    })
}))
})),
d.forEach(((e, t) => {

    e.path.forEach(((e, o) => {

        i.push({

            curve: e,
            lregion: `wall_${
                t
            }`,
        id: `wall_${
            o
        }`
})
}))
})),
c.forEach(((e, t) => {

    e.path.forEach(((e, o) => {

        i.push({

            curve: e,
            lregion: `stru_${
                t
            }`,
        id: `stru_${
            o
        }`
})
}))
}));
const r = C.TgWallUtil.PTInstance().exbool(i, .001),
a = HSCore.Util.Layer.getAltitude(e) - HSCore.Util.Layer.getAltitude(n),
s = 0,
h = n.height,
u = [],
g = [],
p = [],
f = new Set;
r.list.forEach((({

    oldId: e
}) => {

!e  ||  e.length  <=  1  ||  !e.some((e => e.startsWith("beam")))  ||  e.forEach((e => {

    if (f.has(e)) return;
    f.add(e);
    const [t, i] = e.split("_"), n = parseInt(i);
    switch (t) {

        case "wall":
        default:
        break;
        case "stru":
        const {

            path: e,
            stru: t
        } = c[n];
    u.push(o({

        outer: e,
        holes: []
    }, s, s + t.ZSize, t))
}
}))
})),
t.forEach((t => {

    p.push(o(t, a - e.slabThickness, a, e))
})),
l.forEach((e => {

    const {

        beam: t,
        path: i
    } = e;
g.push(o({

    outer: i,
    holes: []
}, s + h - t.ZSize, s + h, t))
}))
}
const u = C.TgWallUtil.PTInstance().different(h, s),
g = n.slabBuilder.getRoomPaths();
return u.map((e => {

    const t = {

        path: {

            outer: e[0],
            holes: e.slice(1)
        },
    autoLoop: !1
};
return a.TgUtil.clip([t.path], g, i.ClipMode.Inter).length > 0  &&  (t.autoLoop = !0), t
}))
}
static getShellWrapper(e, t, o) {

    return C.TgWallUtil.getShellWrapper(r.Plane.XOY(), e, t, o)
}
static getLayerSlabAutoRegions(e) {

    const t = HSCore.Util.Layer.getUnderLayer(e),
    o = HSCore.Util.Layer.getNextLayer(e),
    n = E.getLayerFloorSlabRawPaths(e),
    r = E.getLayerFloorSlabRawPaths(t),
    s = E.getLayerFloorSlabRawPaths(o),
    l = a.TgUtil.clip(n, r, i.ClipMode.Union),
    c = a.TgUtil.clip(n, s, i.ClipMode.Union);
    return {

        floorSlabAutoRegions: a.TgUtil.convertIpathsToIPolygons(l),
        ceilingSlabAutoRegions: a.TgUtil.convertIpathsToIPolygons(c)
    }
}
static getLayerCeilingSlabAutoRegionsByIntersectCeilingRegion(e, t) {

    const o = E.getLayerFloorSlabRawPaths(e),
    n = a.TgUtil.clip(o, t, i.ClipMode.Inter);
    return a.TgUtil.convertIpathsToIPolygons(n)
}
static getLayerSlabRegionsInfo(e) {

    const {

        floorSlabAutoRegions: t,
        ceilingSlabAutoRegions: o
    } = E.getLayerSlabAutoRegions(e),
i = HSCore.Util.Layer.getNextLayer(e),
n = E.getLayerFloorSlabPaths(e),
r = E.getLayerFloorSlabPaths(i);
return {

    floorSlabData: {

        regions: a.TgUtil.convertIpathsToIPolygons(n),
        autoRegions: t
    },
ceilingSlabData: {

    regions: a.TgUtil.convertIpathsToIPolygons(r),
    autoRegions: o
}
}
}
static getSlabMaxPath(e, t = !0, o = e.getBaseLayer()) {

    let n = E.getSlabRawPath(e);
    if (t) {

        const {

            floorSlabAutoRegions: e
        } = E.getLayerSlabAutoRegions(o),
    t = e.find((e => a.TgUtil.isPathPathOverlap(n, e)))  ||  n;
    n = a.TgUtil.clip([n], [t], i.ClipMode.Union)[0]  ||  n
}
return n
}
static getOutdoorSlabPaths(e) {

    const t = Object.values(e.topFaces).filter((e => e instanceof S.Floor)).map((e => new r.Polygon([new r.Loop(e.worldRawPath2d.outer), ...e.worldRawPath2d.holes.map((e => new r.Loop(e)))])));
    return r.MathAlg.BoolOperate2d.polygonExUnion(t).map((e => ({

        outer: e.loops[0].getAllCurves(),
        holes: e.loops.slice(1).map((e => e.getAllCurves()))
    })))
}
static getSlabShell(e, t = !0, o = e.getBaseLayer()) {

    const i = E.getSlabMaxPath(e, t, o);
    return E.getShellWrapper({

        outer: i.outer,
        holes: i.holes  ||  []
    }, -e.thickness, 0)
}
static getOutdoorSlabShells(e) {

    return E.getOutdoorSlabPaths(e).map((t => E.getShellWrapper(t, -e.thickness, HSConstants.Constants.OUTDOOR_TOP_FACE_Z)))
}
static getEditedSlabShells(e, t = e.getBaseLayer()) {

    return e.path  &&  t ? t   == =  t.doc.scene.outdoorLayer ? E.getOutdoorSlabShells(e) : E.getSlabRealPaths(t, e).map((o => E.addSketchHolesToPolygon(o, t).map((t => E.getShellWrapper(t, -e.thickness, 0))))).flat() : (log.warning(`TgSlabUtil.getRealSlabShell: slab.path is undefined: Slab-${
        e.id
    }`, "HSCore.Verify.Error"), [])
}
static matchRoomRegionSplitCurves(e, t = []) {

    const o = t.filter((e => e.splitCurves.length));
    if (!o.length) return;
    const i = new Map;
    e.slabBuilder.roomRegions.forEach((e => {

        const t = o.find((t => a.TgUtil.isPathPathOverlap(e.path, t.path)));
        t  &&  (o.xRemove(t), i.set(e, e.clone({

            splitCurves: t.cloneSplitCurves()
        })))
})),
i.size  &&  (e.slabBuilder.roomRegionList = e.slabBuilder.roomRegionList.filter((e => !i.has(e))).concat(Array.from(i.values())))
}
static _getSlabRegionsAfterStructureChanged(e, t, o) {

    const n = a.TgUtil.clip(t, o, i.ClipMode.Diff),
    s = a.TgUtil.clip(o, t, i.ClipMode.Diff);
    let l = a.TgUtil.convertIpathsToIPolygons(e);
    if (s.length > 0) {

        const e = a.TgUtil.clip(l, s, i.ClipMode.Union, new r.Tolerance(2e-5, 1e-4));
        l = a.TgUtil.convertIpathsToIPolygons(e)
    }
if (e  &&  e.length > 0  &&  n  &&  n.length > 0) {

    const e = a.TgUtil.clip(l, n, i.ClipMode.Diff);
    l = a.TgUtil.convertIpathsToIPolygons(e)
}
if (l  &&  l.length > 1) {

    const e = a.TgUtil.clip(l, [], i.ClipMode.Union);
    l = a.TgUtil.convertIpathsToIPolygons(e)
}
return l
}
static _updateLayerFloorSlabs(e, t, o) {

    const i = E.getLayerTopRoomPaths(e),
    n = E.getLayerBottomRoomPaths(e, t),
    r = Object.values(e.floorSlabs),
    s = new Map;
    t.forEach((e => {

        const t = ((e, t) => t.find((t => a.TgUtil.isPathPathOverlap(e, E.getSlabRawPath(t)))))(e, r);
        t  &&  r.xRemove(t), s.set(e, t)
    }));
const l = [],
c = [];
for (const [t, o] of s) {

    let r,
    a = [];
    if (o) {

        const {

            changedFaces: s
        } = E._updateSlabAndFaces(e, o, t, i, n);
    a = s,
    r = o,
    this._calcRemoveFloorsAndCeilingsForSlabChanged(t, o, l, c)
} else {

const {

    slab: o,
    changedFaces: l
} = E._createSlabAndFaces(e, t, i, n);
s.set(t, o),
a = l,
r = o
}
e.slabBuilder.slabChangedFacesMap.set(r, a)
}
e.slabBuilder.removeSlabFaces(l),
r.forEach((t => {

    if (e.slabBuilder.removeSlabFaces(t.faceList.concat(t.auxFaceList)), o) {

        const e = [...Object.values(t.faces[u.SlabFaceType.bottom]), ...Object.values(t.auxFaces[u.SlabFaceType.bottom])];
        o.slabBuilder.removeSlabFaces(e)
    }
}));
const d = Array.from(s.values());
e.setFloorSlabs(d),
o  &&  (o.slabBuilder.removeSlabFaces(c), o.setCeilingSlabs(d))
}
static tmp(e) {

    var t;
    const o = E.updateLayerSlabAuxFaces(e);
    e.roomBuilder.mirrorBuilding  ||  (null   == =  (t = e.roomBuilder.ctx)  ||  void 0   == =  t ? void 0 : t.skipUpdateHole)  ||  E._udpateSlabHole(e, e.slabBuilder.slabChangedFacesMap),
    e.slabBuilder.updateSlabFaceToStructFaces(o),
    E._dirtyLayerInfo(e),
    e.slabBuilder.slabChangedFacesMap = new Map
}
static _updateSlabAndFaces(e, t, o, i, n) {

    E.updateSlabProfile(t, o.outer);
    const {

        changedFaces: r
    } = E._createOrUpdateSlabTopBottomFaces(e, t, HSCore.Model.SlabFaceType.top, i, o),
{

    changedFaces: a
} = E._createOrUpdateSlabTopBottomFaces(e, t, HSCore.Model.SlabFaceType.bottom, n, o),
{

    changedFaces: s
} = E._createOrUpdateSlabSideFaces(e, t);
return {

    changedFaces: [...r,
        ...a,
        ...s]
}
}
static updateSlabProfile(e, t, o = !0) {

    const i = t.map((e => r.Plane.XOY().getCurve3d(e)));
    e.baseProfile = _.TgLoopUtil.createOrUpdateLoopByCurves(e.baseProfile, i, o)
}
static _createSlabProfile(e) {

    const t = e.map((e => r.Plane.XOY().getCurve3d(e)));
    return h.Loop.createFromCurves(t)
}
static _createOrUpdateSlabTopBottomFaces(e, t, o, i, n = E.getSlabRawPath(t)) {

    if (0   == =  i.length) return {

        currentFaces: [],
        changedFaces: []
    };
let a = e;
if (o   == =  u.SlabFaceType.bottom) {

    const t = m.LayerUtil.getUnderLayer(e);
    if (!t) throw new Error("Cant create bottom face without underlayer!");
    a = t
}
const s = E._getSplitFaceRegions(a, n, o, i);
s.sort(((e, t) => {

    const o = new r.Box2,
    i = new r.Box2;
    return e.path.outer.forEach((e => o.union(e.getBoundingBox()))), t.path.outer.forEach((e => i.union(e.getBoundingBox()))), r.MathUtil.isNearlyEqual(o.min.x, i.min.x) ? o.min.y - i.min.y : o.min.x - i.min.x
}));
const l = t.getBaseLayer()  ||  e,
c = s.map((e => {

    const i = E.addSketchHolesToPolygon(e.path, l).map((e => E.getShellWrapper(e, -t.thickness, 0))),
    n = [];
    return i.forEach((t => {

        const i = o   == =  u.SlabFaceType.top ? t.topFace : t.bottomFace;
        n.push({

            brepFace: i,
            autoLoop: e.autoLoop,
            id: e.id
        })
})), n
})).flat();
return E._setSlabFacesByBrepFaces(a, t, o, c)
}
static _setSlabFacesByBrepFaces(e, t, o, i, n = !1, s) {

    var l,
    c;
    const d = [],
    h = [],
    g = !!(null   == =  (c = null   == =  (l = e.roomBuilder.ctx)  ||  void 0   == =  l ? void 0 : l.spaceOptions)  ||  void 0   == =  c ? void 0 : c.splitData),
    p = Object.values(t.getFaces(o, n));
    o  ! ==   u.SlabFaceType.side  &&  p.sort(((e, t) => {

        const o = new r.Box2,
        i = new r.Box2;
        return e.worldRawPath2d.outer.forEach((e => o.union(e.getBoundingBox()))), t.worldRawPath2d.outer.forEach((e => i.union(e.getBoundingBox()))), r.MathUtil.isNearlyEqual(o.min.x, i.min.x) ? o.min.y - i.min.y : o.min.x - i.min.x
    }));
const m = new Map,
y = g ? new Map : void 0,
_ = new Map;
for (const e of p) {

    const t = a.TgUtil.getFaceBaseInfo(e);
    m.set(e, t),
    g  &&  (null  ==  y  ||  y.set(e, a.TgUtil.getOldFaceInfo(e))),
    Object.keys(e.contents).length > 0  &&  _.set(e, t)
}
const C = new Set;
for (const r of i) {

    const {

        currentFace: i,
        isFaceChanged: a
    } = E._createOrUpdateSlabFace(e, t, C, r, o, m, p, n, y);
s  &&  r.linkedStructFaces  &&  s.set(i, r.linkedStructFaces),
d.push(i),
a  &&  h.push(i)
}
if (C.forEach((e => m.delete(e))), !n) {

    const e = new Map;
    for (const t of h) e.set(t, a.TgUtil.getFaceBaseInfo(t));
    const t = f.FaceUtil.mapOldFace2NewFaces(_, e);
    f.FaceUtil.reassignContent(t)
}
for (const o of m.keys()) E.removeSlabFace(e, t, o);
return {

    currentFaces: d,
    changedFaces: h
}
}
static _createOrUpdateSlabFace(e, t, o, i, c, d, g, m, _) {

    var S,
    P,
    M,
    v,
    b,
    T,
    x,
    I,
    w,
    D;
    let H = !1,
    O = !1;
    const L = !!(null   == =  (P = null   == =  (S = e.roomBuilder.ctx)  ||  void 0   == =  S ? void 0 : S.spaceOptions)  ||  void 0   == =  P ? void 0 : P.splitData),
    {

        autoLoop: F,
        id: R
    } = i;
let A = i.brepFace;
c   == =  u.SlabFaceType.bottom  &&  A instanceof n.Face  &&  (A = r.TrimmedSurface.createByBoundary3d(A.getSurface(), A.getWires().map((e => e.toPath())), A.getSameDirWithSurface()).translate(r.Vector3.Z(e.height + t.thickness)));
const B = a.TgUtil.getFaceBaseInfo(A);
let U,
k,
W,
j;
if ((null   == =  (T = null   == =  (b = null   == =  (v = null   == =  (M = e.roomBuilder.ctx)  ||  void 0   == =  M ? void 0 : M.spaceOptions)  ||  void 0   == =  v ? void 0 : v.splitData)  ||  void 0   == =  b ? void 0 : b.ignoreMatchFaceId)  ||  void 0   == =  T ? void 0 : T.size) ? (W = new Map, d.forEach(((t, o) => {

    var i, n, r, a;
    (null   == =  (a = null   == =  (r = null   == =  (n = null   == =  (i = e.roomBuilder.ctx)  ||  void 0   == =  i ? void 0 : i.spaceOptions)  ||  void 0   == =  n ? void 0 : n.splitData)  ||  void 0   == =  r ? void 0 : r.ignoreMatchFaceId)  ||  void 0   == =  a ? void 0 : a.has(o.id))  ||  W.set(o, t)
}))) : W = d, m  &&  g[0]) j = g[0],
g.xRemove(j);
else {

    const t = f.FaceUtil.getMatchFaces(B, W).filter((e => R  ||  !(e instanceof HSCore.Model.Floor)));
    j = (null   == =  (I = null   == =  (x = e.roomBuilder.ctx)  ||  void 0   == =  x ? void 0 : x.spaceOptions)  ||  void 0   == =  I ? void 0 : I.splitData) ? t[0] : t.find((e => !o.has(e)))
}
const {

    outerPath: z,
    innerPaths: N,
    surface: V,
    sameDirWithSurface: G
} = B,
Y = c   == =  u.SlabFaceType.bottom ? !G : G;
if (j  &&  !o.has(j)  &&  E._isValidMatch(j, F)) {

    U = j,
    o.add(U);
    const t = U.wirePath;
    C.TgWallUtil.isSameBrepFace({

        s: U.surfaceObj.surface,
        o: t.outer,
        i: t.holes,
        d: U.surfaceObj.sameDirWithSurface
    }, {

    s: V,
    o: z,
    i: N,
    d: Y
})  ||  (f.FaceUtil.updateFace(U, z, N, V, Y), m  ||  (O = !0)),
e.slabBuilder.addSlabFaceToRoomRegion([U.id], R)
} else {

const o = h.Loop.createFromCurves(z),
i = N.map((e => h.Loop.createFromCurves(e))),
n = m ? HSConstants.Constants.DEFAULT_CUSTOMIZEDMODEL_MATERIAL : HSConstants.Constants.DEFAULT_WALL_WHITE_PAINT;
if (c   == =  u.SlabFaceType.top) {

    const e = F ? HSConstants.Constants.DEFAULT_FLOOR_MATERIAL : n;
    U = (F ? HSCore.Model.Floor : HSCore.Model.Face).create(i, o, e, l.SurfaceObj.create(z, V, Y))
} else if (c   == =  u.SlabFaceType.bottom) {

const e = F ? HSConstants.Constants.DEFAULT_CEILING_MATERIAL : n;
U = (F ? HSCore.Model.Ceiling : HSCore.Model.Face).create(i, o, e, l.SurfaceObj.create(z, V, Y))
} else U = s.Face.create(i, o, n, l.SurfaceObj.create(z, V, Y));
j  &&  L  &&  (k = null   == =  (D = null   == =  (w = null  ==  _ ? void 0 : _.get(j))  ||  void 0   == =  w ? void 0 : w.material)  ||  void 0   == =  D ? void 0 : D.clone()),
m  ||  (O = !0),
E.addSlabFace(e, t, c, U, m, R)
}
return O  &&  (L ? (k  &&  (k.mixpaint  &&  (k.mixpaint.faceEntity = U), U.material = k), y.SplitSpaceMixpaintUtil.updateFaceMixpaint(U, j  &&  (null  ==  _ ? void 0 : _.get(j)))) : (k  &&  C.TgWallUtil.cloneMaterial(U, k), p.PaintsUtil.updateFaceMixpaint(U)), H = !0),
{

    currentFace: U,
    isFaceChanged: H
}
}
static _calcRemoveFloorsAndCeilingsForSlabChanged(e, t, o, i) {

    const n = new r.Loop(e.outer);
    t.faceList.forEach((e => {

        if (e instanceof S.Floor) {

            const t = new r.Loop(e.worldRawPath2d.outer);
            r.MathAlg.LoopLoopPositonType.OUT   == =  r.MathAlg.PositionJudge.loopToLoop(t, n)  &&  o.push(e)
        } else if (e instanceof P.Ceiling) {

        const t = new r.Loop(e.worldRawPath2d.outer);
        r.MathAlg.LoopLoopPositonType.OUT   == =  r.MathAlg.PositionJudge.loopToLoop(t, n)  &&  i.push(e)
    }
}))
}
static _isValidMatch(e, t) {

    return !t  ||  e instanceof HSCore.Model.Ceiling  ||  e instanceof HSCore.Model.Floor
}
static _getSplitFaceRegions(e, t, o, n) {

    const s = [];
    if (n.forEach((n => {

        const l = n.id,
        c = e.slabBuilder.roomRegions.find((e => e.id   == =  l)),
        h = E._createHorizontalTrimedSurface(e, n.path, o);
        let g = [];
        o   == =  u.SlabFaceType.bottom ? g = new d.SplitHelper(e).getSlabBottomFaceSplitCurves(h, c) : o   == =  u.SlabFaceType.top  &&  (g = new d.SplitHelper(e).getSlabTopFaceSplitCurves(c)), C.TgWallUtil.splitBrepFace(h, g).forEach((c => {

            const d = o   == =  u.SlabFaceType.bottom ? !c.getSameDirWithSurface() : c.getSameDirWithSurface(),
            h = a.TgUtil.convert3dPolygonTo2dPolygon({

                outer: c.getLoops()[0],
                holes: c.getLoops().slice(1)
            }, d);
        a.TgUtil.clip([t], [h], i.ClipMode.Inter).forEach((t => {

            var i, a, c, d;
            if (o   == =  u.SlabFaceType.top  &&  (null   == =  (d = null   == =  (c = null   == =  (a = null   == =  (i = e.roomBuilder.ctx)  ||  void 0   == =  i ? void 0 : i.spaceOptions)  ||  void 0   == =  a ? void 0 : a.splitData)  ||  void 0   == =  c ? void 0 : c.addCurves)  ||  void 0   == =  d ? void 0 : d.length)) {

                const o = t.outer.findIndex((t => {

                    var o, i, n;
                    return null   == =  (n = null   == =  (i = null   == =  (o = e.roomBuilder.ctx)  ||  void 0   == =  o ? void 0 : o.spaceOptions)  ||  void 0   == =  i ? void 0 : i.splitData)  ||  void 0   == =  n ? void 0 : n.addCurves.some((e => [r.MathAlg.CurveCuvePositonType.OVERLAP, r.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP].includes(r.MathAlg.PositionJudge.curveCurveOverlap(e, t))))
                }));
            o  >=  0  &&  t.outer.splice(0, o).forEach((e => t.outer.push(e)))
        }
    s.push({

        path: {

            outer: t.outer,
            holes: t.holes  ||  []
        },
    autoLoop: n.autoLoop,
    id: l
})
}))
}))
})), o   == =  u.SlabFaceType.top) {

const o = E.getLayerFloorSlabRawPaths(e),
n = a.TgUtil.clip([t], o, i.ClipMode.Diff);
a.TgUtil.convertIpathsToIPolygons(n).forEach((e => {

    s.push({

        path: e
    })
}))
}
return s
}
static _createHorizontalTrimedSurface(e, t, o) {

    const i = o   == =  u.SlabFaceType.top ? 0 : e.height,
    n = r.Plane.XOY(i),
    s = a.TgUtil.convert2dPolygonTo3dPolygon(t, i, !0),
    l = o  ! ==   u.SlabFaceType.bottom;
    return r.TrimmedSurface.createByBoundary3d(n, [s.outer].concat(s.holes), l)
}
static updateLayerSlabAuxFaces(e) {

    const t = new Map;
    return Object.values(e.floorSlabs).forEach((o => {

        E._createOrUpdateSlabAuxFaces(e, o, t)
    })),
t
}
static _createOrUpdateSlabAuxFaces(e, t, o) {

    const i = [];
    if (m.LayerUtil.getUnderLayer(e)) {

        const o = E.getLayerTopRoomPaths(e),
        s = o.map((e => e.path.outer)),
        l = E.getSlabRawPath(t),
        c = E.addSketchHolesToPolygon(l, e).map((t => E._getFaceRegions(e, t, o, u.SlabFaceType.top))).flat(),
        d = c.map((e => E.getShellWrapper(e.path, -t.thickness, 0)));
        for (let e = 0; e < d.length; e++) {

            const t = c[e].path.outer;
            d[e].sideFaces[0].forEach(((e, o) => {

                const n = t[o].getMidPt();
                s.some((e => e.some((e => e.containsPoint(n)))))  &&  i.push({

                    brepFace: e
                })
        }))
}
const h = E.getStructuresInSlab(t, e),
g = new Set;
h.forEach((e => {

    e.auxFaceList.forEach((e => g.add(e)))
})),
g.forEach((e => {

    const o = a.TgUtil.getFaceHorizonPlaneIntersect(e, 0)[0];
    if (!o) return;
    const s = o.getStartPt(),
    l = o.getEndPt(),
    c = [o.clone().translate({

            x: 0,
            y: 0,
            z: -t.thickness
        }), new r.Line3d(r.Vector3.XY(l, -t.thickness), r.Vector3.XY(l, 0)), o.reversed(), new r.Line3d(r.Vector3.XY(s, 0), r.Vector3.XY(s, -t.thickness))],
d = n.Face.createByBoundary3d(e.surfaceObj.surface, [c], e.surfaceObj.sameDirWithSurface);
i.push({

    brepFace: d,
    linkedStructFaces: [e]
})
}))
}
const s = HSCore.Model.SlabFaceType.side;
return E._setSlabFacesByBrepFaces(e, t, s, i, !0, o)
}
static _createSlabAndFaces(e, t, o, i) {

    const n = E._createSlabProfile(t.outer),
    r = HSCore.Model.Slab.create(n, 0, e.slabThickness),
    {

        changedFaces: a
    } = E._createOrUpdateSlabTopBottomFaces(e, r, HSCore.Model.SlabFaceType.top, o, t),
{

    changedFaces: s
} = E._createOrUpdateSlabTopBottomFaces(e, r, HSCore.Model.SlabFaceType.bottom, i, t),
{

    changedFaces: l
} = E._createOrUpdateSlabSideFaces(e, r);
return {

    slab: r,
    changedFaces: [...a,
        ...s,
        ...l]
}
}
static _getFaceRegions(e, t, o, n) {

    const s = [];
    if (o.forEach((e => {

        const o = e.id,
        n = a.TgUtil.clip([t], [e.path], i.ClipMode.Inter);
        a.TgUtil.convertIpathsToIPolygons(n).forEach((t => {

            s.push({

                path: t,
                autoLoop: e.autoLoop,
                id: o
            })
    }))
})), n   == =  u.SlabFaceType.top) {

const o = E.getLayerFloorSlabRawPaths(e),
n = a.TgUtil.clip([t], o, i.ClipMode.Diff);
a.TgUtil.convertIpathsToIPolygons(n).forEach((e => {

    s.push({

        path: e
    })
}))
}
return s.filter((e => r.MathUtil.isNearlyBigger(r.MathAlg.LoopArea.areaOfLoop(e.path.outer), .1)))
}
static addSlabFace(e, t, o, i, n, r) {

    e.slabBuilder.addSlabFaces(t, {

        [o]: {

            [i.id]: i
        }
}, n, r)
}
static removeSlabFace(e, t, o) {

    e.slabBuilder.removeSlabFaces([o])
}
static getStructuresInSlab(e, t) {

    const o = t.slabBuilder.getSlabInfo(e);
    return o ? o.structuresInSlab : []
}
static _dirtyLayerInfo(e) {

    HSCore.Util.Layer.dirtyLayerInfo(e);
    const t = HSCore.Util.Layer.getUnderLayer(e);
    t  &&  HSCore.Util.Layer.dirtyLayerInfo(t)
}
static updateCeilingLayerSlabs(e, t) {

    const o = E.getLayerFloorSlabRawPaths(t);
    E._updateLayerFloorSlabs(e, o, t)
}
}
t.TgSlabUtil = E
}

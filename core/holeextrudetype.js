/**
 * Module: HoleExtrudeType
 * Original ID: 56066
 * Exports: HoleBuilder, HoleBuilder_IO, HoleExtrudeType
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
t.HoleBuilder = t.HoleBuilder_IO = t.HoleExtrudeType = void 0;
const n = o(81711),
r = o(81711),
a = o(55256),
s = o(93932),
l = o(98790),
c = o(97842),
d = o(85492),
h = o(7325),
u = o(24567),
g = o(82625),
p = o(86866),
f = o(94828),
m = o(76163),
y = o(90687),
_ = o(30817),
C = o(12239),
S = o(74386),
P = o(88992),
E = o(59256),
M = o(4061),
v = o(68123),
b = o(62372),
T = o(41464),
x = o(62266),
I = o(64144),
w = o(77181),
D = o(41861);
var H;
! function (e) {

    e.Bottom = "bottom",
    e.Top = "top",
    e.Side = "side"
}(H = t.HoleExtrudeType  ||  (t.HoleExtrudeType = {
}));
const O = {

    [H.Side]: 1,
    [H.Top]: 2,
    [H.Bottom]: 3
};
class L extends u.Entity_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0],
    a = [];
    return e.faceMap.forEach(((e, t) => a.push({

        fId: t,
        record: e.dump()
    }))),
r.fM = a,
r.holes = e.holes.map((e => e.dump(t, o, i)[0])),
t  &&  t(n, e),
n
}
load(e, t, o) {

    super.load(e, t, o);
    const {

        fM: i,
        holes: n
    } = t,
r = {
};
if (i) {

    const e = new Map;
    i.forEach((t => {

        e.set(t.fId, (0, v.loadRecordFace)(t.record))
    })),
r.faceMap = e,
r._holes = n.map((e => m.TgHole.load(e, o)))
}
u.Entity_IO.setEntityFields(e, r)
}
}
t.HoleBuilder_IO = L;
class F extends u.Entity {

    isRoot() {

        return !0
    }
getIO() {

    return L.instance()
}
getOpeningHelper(e) {

    return new C.OpeningHelper(e)
}
constructor(e = "", t) {

    super(e),
    this._layer = t,
    this._holes = [],
    this.faceMap = new Map,
    this._removeHoleSet = new Set
}
get fp() {

    return HSCore.Doc.getDocManager().activeDocument
}
get holes() {

    return this._holes
}
getHole(e) {

    return this._holes.find((t => t.sourceId   == =  e))
}
_handleOpening(e, t) {

    e  &&  Object.values(this._layer.openings).filter((e => I.ContentUtil.isSlabOpening(e))).forEach((e => w.OpeningUtil.refreshSlabOpeningHost(e, void 0, this._layer)));
    const o = Object.values(this._layer.openings).filter((e => {

        const t = e.getHost();
        return t instanceof T.Wall  ||  t instanceof f.Slab
    })),
i = Object.values(this._layer.parametricOpenings).filter((e => {

    const t = e.getHost();
    return t instanceof T.Wall  ||  t instanceof f.Slab
})),
n = o.map((e => e.id)).concat(i.map((e => e.id)));
t  &&  t.forEach((e => {

    e  &&  HSCore.Util.Opening.isOpeningPartialInLayer(e, this._layer)  &&  n.push(e.id)
}));
const r = this._holes.slice();
r.forEach((e => {

    n.includes(e.sourceId) ? this._removeHoleSet.delete(e) : this._removeHoleSet.add(e)
}));
const a = r.map((e => e.sourceId));
o.forEach((e => {

    a.includes(e.id)  ||  r.push(new m.TgHole({

        sourceId: e.id,
        bizType: I.ContentUtil.isSlabOpening(e) ? m.BizType.Slab : m.BizType.Wall
    }))
})),
i.forEach((e => {

    a.includes(e.id)  ||  r.push(new m.TgHole({

        sourceId: e.id,
        bizType: m.BizType.Wall
    }))
})),
t  &&  t.forEach((e => {

    e  &&  !a.includes(e.id)  &&  r.push(new m.TgHole({

        sourceId: e.id,
        bizType: m.BizType.Wall
    }))
})),
this._holes.length  ! ==   r.length  &&  (this._holes = r),
this._holes.find((e => !e.isValid()))  &&  (b.BuilderUtil.logError("HSCore.HoleBuilder", "tgHoleSource", "开洞能力，source不正确", "tgHoleSource", "开洞能力，source不正确"), D.Logger.console.error("开洞source不正确！！！！！！！！！！！！！！！！！！"))
}
_handleWallCollectMap(e, t) {

    const o = new Set,
    i = new Set,
    n = new Map;
    e.forEach(((e, t) => {

        const o = t.topoKey;
        n.has(o) ? n.get(o).push({

            wallTopoFace: t,
            collect: e
        }) : n.set(o, [{

            wallTopoFace: t,
            collect: e
        }])
})),
n.forEach(((e, t) => {

    const o = e.map((e => e.wallTopoFace.id)),
    i = this._layer.roomBuilder.getTopoFacesByTopoKey(t).map((e => e.id)).filter((e => !o.includes(e))),
    n = this._layer.roomBuilder.getFaceByTopoKey(t);
    n.forEach((t => {

        let o = !1;
        const r = t.holes.filter((e => !(e.id  &&  e.type   == =  g.FaceHoleType.OpeningHole  &&  !i.includes(e.id))));
        r.length  ! ==   t.holes.length  &&  (o = !0), e.forEach((e => {

            const {

                collect: {

                    selfHoles: i
                },
            wallTopoFace: a
        } = e;
    if (i.length)
    if (o = !0, 1   == =  n.length) i.forEach((e => {

        const t = n[0].surfaceObj.sameDirWithSurface  ! ==   a.brepFace.getSameDirWithSurface() ? d.TgWallUtil.reversePolygon(e) : e;
        r.push({

            id: a.id,
            outer: t.outer,
            holes: t.holes,
            type: g.FaceHoleType.OpeningHole
        })
}));
else {

    const e = r.filter((e => e.type  ! ==   g.FaceHoleType.ClipHole)),
    o = d.TgWallUtil.getBool3d([t.wirePath], e, t.surfaceObj, M.ClipMode.Diff, 1);
    if (o.length) {

        const e = d.TgWallUtil.getBool3d(o, i, t.surfaceObj, M.ClipMode.Inter, 1);
        e.length  &&  e.forEach((e => r.push({

            id: a.id,
            outer: e.outer,
            holes: e.holes,
            type: g.FaceHoleType.OpeningHole
        })))
}
}
})), o  &&  (t.holes = r, t.dirtyGeometry())
}))
}));
const r = new Map,
a = e => {

    if (!r.has(e)) {

        const t = n.get(e)[0].wallTopoFace.groupBrepFace;
        if (!t) return;
        const o = [];
        this._layer.roomBuilder.getFaceByTopoKey(e).forEach((e => e.holes.forEach((e => o.push(e)))));
        const {

            outerPath: i,
            innerPaths: a,
            surface: l,
            sameDirWithSurface: c
        } = s.TgUtil.getFaceBaseInfo(t),
    h = new _.SurfaceObj(l, c),
    u = d.TgWallUtil.getBool3d([{

            outer: i,
            holes: a
        }], o, h, M.ClipMode.Diff, 1);
r.set(e, {

    paths: u,
    surfaceObj: h
})
}
return r.get(e)
},
l = new Set;
n.forEach(((e, t) => {

    const n = e.reduce(((e, t) => (t.collect.updateHoleFaceIds.forEach((t => e.add(t))), e)), new Set);
    if (!n.size) return;
    const r = a(t);
    if (!r) return void n.forEach((e => l.add(e)));
    const {

        paths: s
    } = r;
s.length ? n.forEach((e => {

    const t = this._layer.doc.getEntityById(e),
    n = t.wirePath;
    t.holes = d.TgWallUtil.getBool3d([n], s, t.surfaceObj, M.ClipMode.Diff, 1), o.add(t), i.add(t)
})) : n.forEach((e => l.add(e)))
})),
l.forEach((e => t.delete(e)));
const c = new Map;
return n.forEach(((e, n) => {

    let r = e.reduce(((e, t) => (t.collect.brotherDataSources.forEach((t => e.push(t))), e)), []);
    if (!r.length) return;
    const l = a(n);
    if (!l) return;
    const {

        paths: h,
        surfaceObj: u
    } = l;
if (!h.length) return;
const g = new Set;
for (e.forEach((e => {

    e.wallTopoFace.coEdge  &&  g.add(e.wallTopoFace.coEdge.topoName.id)
})); r.length;) {

const e = r.filter((e => e.holeId   == =  r[0].holeId));
r = r.filter((t => !e.includes(t)));
const n = e.reduce(((e, t) => {

    const o = s.TgUtil.getFaceBaseInfo(t.brepFace);
    let i = {

        outer: o.outerPath,
        holes: o.innerPaths
    };
return o.sameDirWithSurface   == =  u.sameDirWithSurface  &&  (i = d.TgWallUtil.reversePolygon(i)), e.push(i), e
}), []),
{

    holeId: a,
    type: l,
    topoKey: p,
    isBottom: f,
    ignoreMatch: m
} = this._getMultiHoleData(e);
n.forEach((e => {

    var n;
    const r = null  ! ==   (n = c.get(p))  &&  void 0  ! ==   n ? n : 0,
    s = 0   == =  r ? p : `${
        p
    }_${
    r
}`,
y = d.TgWallUtil.getBool3d([e], h, u, M.ClipMode.Inter, 1),
_ = d.TgWallUtil.getBool3d([e], y, u, M.ClipMode.Diff, 1),
C = !!y[0],
S = C ? y[0] : e,
{

    face: P
} = this._addOrUpdateFaceFromPolygon(a, l, S, u.surface, u.sameDirWithSurface, s, t, f, void 0, Array.from(g), m);
!C  &&  (P.holes = _), o.add(P), i.add(P), c.set(p, r + 1)
}))
}
})),
{

    existHoleFaces: o,
    dirtyHoleFaces: i
}
}
_buildWallHolesInBatch(e, t) {

    const o = new Map,
    i = new Map(this.faceMap),
    n = new Set,
    r = new Set,
    a = new Set;
    this._getWallMiniGroups(e, t).forEach(((e, t) => {

        e.holes.forEach((e => a.add(e))), D.Logger.console.log(`---------------------------------openingIds:${
            e.holes.map((e => e.sourceId))
        }, wallRegionIds:${
        Array.from(e.regionIds).map((e => e))
    }`);
const s = this._buildWallHole(e, o, i);
s  &&  (s.dirtyHoleFaces.forEach((e => r.add(e))), s.existHoleFaces.forEach((e => n.add(e.id))))
}));
const s = this._handleWallCollectMap(o, i);
return s.dirtyHoleFaces.forEach((e => r.add(e))),
s.existHoleFaces.forEach((e => n.add(e.id))),
{

    allHoles: a,
    allExistHoleFaceIds: n,
    allDirtyHoleFaces: r,
    faceMap: i
}
}
buildHole(e, t, o) {

    var i,
    n;
    const r = this._getExistingCrossLayerOpenings(),
    a = Array.from(new Set([...r, ...o  ||  []]));
    this._handleOpening(void 0, a);
    const s = Array.isArray(e) ? e : [e],
    l = this.holes.filter((e => e.source  &&  (0, C.openingNotChildOfLayer)(e.source, this._layer)));
    let c = s.map((e => this.getHole(e))).filter((e => void 0  ! ==   e));
    if (!c.length  &&  !l.length) return;
    const d = (null   == =  (i = c[0])  ||  void 0   == =  i ? void 0 : i.bizType)  ||  (null   == =  (n = l[0])  ||  void 0   == =  n ? void 0 : n.bizType);
    if (c.find((e => e.bizType  ! ==   d))) throw Error("一次只支持一种type，不允许混合调用该函数");
    if (D.Logger.console.time("HoleBuilder.buildOneHole"), d   == =  m.BizType.Wall) {

        c = [...new Set([...c, ...l])],
        this._calWallHoleLinkNames(c.filter((e => !this._removeHoleSet.has(e))));
        const {

            faceMap: e,
            allHoles: t,
            allDirtyHoleFaces: o,
            allExistHoleFaceIds: i
        } = this._buildWallHolesInBatch(c);
    this._clipSlabSideFaceHole(c, i, o, e),
    this._updateHoleFaces(t, i, o, e),
    this._handleHole(Array.from(t))
} else d   == =  m.BizType.Slab  &&  (c.filter((e => !this._removeHoleSet.has(e))).forEach((e => this._calSlabHoleLinkNames(e))), this._getSlabMinis(c).forEach((e => {

const {

    holes: t,
    slab: o
} = e;
D.Logger.console.log(`---------------------------------openingIds:${
    t.map((e => e.sourceId))
}, slabId:${
null  ==  o ? void 0 : o.id
}`), this._buildSlabHole(t, o)
})));
this.cleanFreeFaces(),
t  &&  this._handleSlabOpeningOldInfos([t]),
D.Logger.console.timeEnd("HoleBuilder.buildOneHole")
}
_clipSlabSideFaceHole(e, t, o, i) {

    const n = e.filter((e => e.source  &&  (0, C.openingNotChildOfLayer)(e.source, this._layer)));
    if (n.length) {

        const e = new WeakMap;
        n.forEach((t => {

            let o;
            const i = t.source;
            if (i instanceof h.ParametricOpening) {

                const e = i.getBoundingBox3D();
                o = a.Loop.createByRectangle(e.min, e.max).translate(i)
            } else i instanceof p.Opening  &&  (o = new a.Loop(i.bottomProfile));
        o  &&  e.set(t, o)
    })),
this._layer.forEachFloorSlab((r => {

    const s = E.TgSlabUtil.getSlabRealPath(this._layer, r),
    l = new a.Loop(s.outer),
    c = n.filter((t => {

        const o = e.get(t);
        return o  &&  a.MathAlg.PositionJudge.loopToLoop(l, o)  ! ==   a.MathAlg.LoopLoopPositonType.OUT
    }));
c.length  &&  this._buildSlabSideHole(c, r, t, o, i)
}))
}
}
_getCoEdgeTopoNameIdsByFaceIds(e) {

    const t = new Set;
    return e.forEach((e => {

        const o = this._layer.roomBuilder.getFaceInfo(e);
        o  &&  o.topoFaces.forEach((e => {

            e.coEdge  &&  t.add(e.coEdge.topoName.id)
        }))
})),
Array.from(t)
}
_getExistingCrossLayerOpenings() {

    return this.holes.filter((e => {

        var t;
        return (null   == =  (t = e.source)  ||  void 0   == =  t ? void 0 : t.getUniqueParent())  &&  (0, C.openingNotChildOfLayer)(e.source, this._layer)
    })).map((e => e.source))
}
updateWallHole(e, t) {

    D.Logger.console.time("HoleBuilder.updateWall");
    const o = this._getExistingCrossLayerOpenings();
    this._handleOpening(void 0, o);
    const i = this._holes.filter((e => e.bizType   == =  m.BizType.Wall));
    if (i.length) {

        const o = this._getCoEdgeTopoNameIdsByFaceIds(e),
        n = new Set,
        r = i.filter((e => !this._removeHoleSet.has(e)  ||  (n.add(e), !1))),
        a = this._calWallHoleLinkNames(r);
        a.forEach((e => n.add(e))),
        r.length  ! ==   a.length  &&  r.forEach((e => {

            !a.includes(e)  &&  e.allLinkNames.some((e => o.includes(e)))  &&  n.add(e)
        }));
    const {

        faceMap: s,
        allHoles: l,
        allDirtyHoleFaces: c,
        allExistHoleFaceIds: d
    } = this._buildWallHolesInBatch(Array.from(n), t);
this._clipSlabSideFaceHole([...n], d, c, s),
this._updateHoleFaces(l, d, c, s),
this._handleHole(Array.from(l));
const h = [];
n.forEach((e => {

    (w.OpeningUtil.isCrossLayerOpening(e.source)  ||  w.OpeningUtil.wasCrossLayerOpening(e.source))  &&  h.push(e.source)
})),
h.length  &&  w.OpeningUtil.buildOpeningsInRelevantLayers(h, [this._layer])
}
this.cleanFreeFaces(),
D.Logger.console.timeEnd("HoleBuilder.updateWall")
}
updateSlabHole(e, t) {

    D.Logger.console.time("HoleBuilder.updateSlab"),
    this._handleOpening(!0);
    const o = this._holes.filter((e => e.bizType   == =  m.BizType.Slab));
    if (o.length) {

        const i = [];
        o.forEach((e => {

            this._removeHoleSet.has(e) ? i.push(e) : e.source.getHost()   == =  t  &&  (this._calSlabHoleLinkNames(e), e.hasChange()  &&  i.push(e))
        })),
    this._getSlabMinis(i, Array.from(e), t).forEach((e => {

        this._buildSlabHole(e.holes, e.slab)
    }))
}
D.Logger.console.timeEnd("HoleBuilder.updateSlab")
}
_calWallHoleLinkNames(e) {

    if (!e.length) return [];
    D.Logger.console.time("HoleBuilder.wallLinkName");
    const t = new Map;
    e.forEach((e => {

        const o = e.source;
        o instanceof p.Opening  ||  o instanceof x.DOpening ? t.set(e.id, {

            outers: [o.bottomProfile]
        }) : o instanceof h.ParametricOpening  &&  t.set(e.id, {

        outers: o.bottomProfile,
        wallIds: o.relatedWalls.map((e => e.id))
    })
}));
const o = this._layer.roomBuilder.getLinkTopoNames(t);
return e.forEach((e => {

    const t = o.get(e.id);
    t  &&  e.setNextLinkNames(t)
})),
D.Logger.console.timeEnd("HoleBuilder.wallLinkName"),
e.filter((e => e.hasChange()))
}
_calSlabHoleLinkNames(e) {

    const t = new Set,
    o = e.source,
    i = o.getHost(),
    n = new C.OpeningHelper(o).getFinalFrontProfile(o.frontProfile).outer.map((e => e.curve));
    n.length  &&  (Object.values(i.topFaces).forEach((e => {

        s.TgUtil.isPathPathOverlap(e.worldRawPath2d, {

            outer: n,
            holes: []
        })  &&  t.add(e.id)
})), a.MathUtil.isNearlyBiggerOrEqual(o.thickness, i.thickness)  &&  Object.values(i.bottomFaces).forEach((e => {

s.TgUtil.isPathPathOverlap(e.worldRawPath2d, {

    outer: n,
    holes: []
})  &&  t.add(e.id)
}))),
e.setNextLinkNames(t)
}
refreshOutdoorLayerSlabOpening() {

    if (this._layer  ! ==   this.doc.scene.outdoorLayer) return;
    const e = Object.values(this._layer.openings).filter((e => I.ContentUtil.isSlabOpening(e)));
    e.length  &&  (e.forEach((e => {

        var t;
        w.OpeningUtil.refreshSlabOpeningHost(e), e.getUniqueParent()  ! ==   this._layer  &&  (null   == =  (t = e.getUniqueParent())  ||  void 0   == =  t  ||  t.removeChild(e))
    })), this._handleOpening(), this._holes.filter((e => !this._removeHoleSet.has(e))).forEach((e => this._calSlabHoleLinkNames(e))), Object.values(this._layer.floorSlabs).forEach((e => {

    this._getSlabMinis(void 0, void 0, e).forEach((e => this._buildSlabHole(e.holes, e.slab)))
})), this._removeHoleSet.size  &&  this._removeHoleAndFaces(Array.from(this._removeHoleSet)), this.cleanFreeFaces())
}
buildAllWallHole(e) {

    D.Logger.console.time("HoleBuilder.allWall"),
    this._handleOpening(void 0, e);
    const t = this._holes.filter((e => e.bizType   == =  m.BizType.Wall));
    if (t.length) {

        this._calWallHoleLinkNames(t);
        const {

            faceMap: e,
            allHoles: o,
            allDirtyHoleFaces: i,
            allExistHoleFaceIds: n
        } = this._buildWallHolesInBatch(t);
    this._clipSlabSideFaceHole(t, n, i, e),
    this._updateHoleFaces(o, n, i, e),
    this._handleHole(Array.from(o)),
    Object.values(this._layer.faces).forEach((e => e instanceof HSCore.Model.Floor  &&  e.dirtyGeometry()))
}
this.cleanFreeFaces(),
D.Logger.console.timeEnd("HoleBuilder.allWall")
}
buildAllSlabHole() {

    D.Logger.console.time("HoleBuilder.allSlab"),
    this._handleOpening();
    const e = this._holes.filter((e => e.bizType   == =  m.BizType.Slab));
    e.length  &&  (e.forEach((e => this._calSlabHoleLinkNames(e))), this._getSlabMinis(e).forEach((e => this._buildSlabHole(e.holes, e.slab)))),
    this.cleanFreeFaces(),
    D.Logger.console.timeEnd("HoleBuilder.allSlab")
}
_getGroupMapping(e) {

    const t = [];
    e.forEach(((e, o) => o instanceof S.HoleTopoFace  &&  t.push({

        topoFace: o,
        visiableFaces: e
    })));
const o = [];
for (let e = 0; e < t.length; e++)
for (let i = e + 1; i < t.length; i++) {

    const n = o.findIndex((o => o.includes(t[e]))),
    r = o.findIndex((e => e.includes(t[i])));
    n   == =  r  &&  n  >=  0  ||  t[e].topoFace.holeId   == =  t[i].topoFace.holeId  &&  t[e].visiableFaces.some((e => t[i].visiableFaces.some((t => this._canMerge(e, t)))))  &&  (n < 0  &&  r < 0 ? o.push([t[e], t[i]]) : n  >=  0  &&  r  >=  0 ? o.splice(Math.max(n, r), 1)[0].forEach((e => o[Math.min(n, r)].push(e))) : n  >=  0 ? o[n].push(t[i]) : r  >=  0  &&  o[r].push(t[e]))
}
return t.forEach((e => {

    o.find((t => t.includes(e)))  ||  o.push([e])
})),
o
}
_canMerge(e, t) {

    if (e   == =  t) return !0;
    if (!this._isSameDirection(e.getSurface(), e.getSameDirWithSurface(), t.getSurface(), t.getSameDirWithSurface())) return !1;
    if (e.getTwinFaces().includes(t)) return !0;
    const o = t.getEdges(),
    i = [a.MathAlg.CurveCuvePositonType.OVERLAP,
        a.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP];
    return e.getEdges().some((e => o.some((t => i.includes(a.MathAlg.PositionJudge.curveToCurve(e.getCurve(), t.getCurve()))))))
}
_handleWallFace(e, t, o, i) {

    t.forEach((t => {

        var n;
        if (t.coEdge  &&  !o.has(t.coEdge.topoName.id)) return;
        let r;
        if (i.has(t)  ||  i.set(t, {

            selfHoles: [],
            updateHoleFaceIds: [],
            brotherDataSources: []
        }), e.has(t)) {

        const o = [s.TgUtil.getFaceBaseInfo(t.brepFace)].map((e => ({

            outer: e.outerPath,
            holes: e.innerPaths
        }))),
    i = e.get(t).visiables.map((e => s.TgUtil.getFaceBaseInfo(e))).map((e => ({

        outer: e.outerPath,
        holes: e.innerPaths
    })));
r = d.TgWallUtil.getBool3d(o, i, new _.SurfaceObj(t.brepFace.getSurface(), t.brepFace.getSameDirWithSurface()), M.ClipMode.Diff, 1)
} else r = [t.path];
if (r.forEach((e => i.get(t).selfHoles.push(e))), t.isAux) {

    const o = null   == =  (n = t.coEdge)  ||  void 0   == =  n ? void 0 : n.topoName.id;
    o  &&  Array.from(this.faceMap.keys()).filter((e => this.faceMap.get(e).observeCoEdgeTopoNameIds.includes(o))).forEach((e => i.get(t).updateHoleFaceIds.push(e)));
    const r = this._layer.roomBuilder.getBrotherTopoFaces(t).find((e => e.isAux));
    if (r) {

        const o = e.has(t) ? e.get(t).connectHoleTopoFaces : [];
        o.length  &&  (i.has(r)  ||  i.set(r, {

            selfHoles: [],
            updateHoleFaceIds: [],
            brotherDataSources: []
        }), o.forEach((e => i.get(r).brotherDataSources.push(e))))
}
}
}))
}
_handleHoleFace(e, t, o, i, n) {

    const r = [],
    a = [];
    return this._getGroupMapping(e).forEach((e => {

        const {

            holeId: o,
            type: i,
            topoKey: s,
            isBottom: l,
            ignoreMatch: c
        } = this._getMultiHoleData(e.map((e => e.topoFace)), n), h = new Set;
    e.forEach((e => e.visiableFaces.forEach((e => h.add(e)))));
    const u = d.TgWallUtil.getMergeBrepFace(Array.from(h));
    this._getSplitBrepFaceData(u, o).forEach((e => {

        const {

            face: n,
            dirty: d
        } = this._addOrUpdateFace(o, i, e.brepFace, s, t, l, e.extraKey, void 0, c);
    r.push(n), d  &&  a.push(n)
}))
})),
o  &&  o.length  &&  o.forEach((e => {

    e.brepFace.setSameDirWithSurface(!e.brepFace.getSameDirWithSurface());
    const {

        holeId: o,
        type: i,
        topoKey: n,
        isBottom: s,
        ignoreMatch: l
    } = this._getMultiHoleData([e]), {

    face: c,
    dirty: d
} = this._addOrUpdateFace(o, i, e.brepFace, n, t, s, void 0, void 0, l);
r.push(c), d  &&  a.push(c)
})),
{

    existHoleFaces: r,
    dirtyHoleFaces: a
}
}
_addOrUpdateFace(e, t, o, i, n, r, a, l = [], c = !1) {

    const {

        outerPath: d,
        innerPaths: h,
        surface: u,
        sameDirWithSurface: g
    } = s.TgUtil.getFaceBaseInfo(o);
return this._addOrUpdateFaceFromPolygon(e, t, {

    outer: d,
    holes: h
}, u, g, i, n, r, a, l, c)
}
_addOrUpdateFaceFromPolygon(e, t, o, i, n, r, a, s, c, h = [], u = !1) {

    const g = this._getHostFaceXAxis(e, t, i, n),
    p = new v.HoleRecordFace({

        masterId: e,
        originKey: r,
        extraKey: c
    });
p.type = t,
p.isBottom = s,
p.observeCoEdgeTopoNameIds = h;
let f = !0,
m = u ? void 0 : this._getFaceByFinalKey(p.finalKey);
if (m) {

    const e = m.wirePath;
    d.TgWallUtil.isSameBrepFace({

        s: m.surfaceObj.surface,
        o: e.outer,
        i: e.holes,
        d: m.surfaceObj.sameDirWithSurface
    }, {

    s: i,
    o: o.outer,
    i: o.holes,
    d: n
}) ? f = !1 : (l.FaceUtil.updateFace(m, o.outer, o.holes, i, n, g), HSCore.Util.Paints.updateFaceMixpaint(m))
} else m = d.TgWallUtil.createModelFaceFromPolygon(o, i, n, void 0, g),
this._layer.addChild(m),
HSCore.Util.Paints.updateFaceMixpaint(m);
return a.set(m.id, p),
{

    face: m,
    dirty: f
}
}
_getMultiHoleData(e, t) {

    const o = e.filter((e => e.isStrange())),
    i = e.filter((e => !o.includes(e)));
    if (i.length) {

        const e = i[0].holeId,
        o = i[0].topoName.type;
        let n;
        if (1   == =  i.length) n = i[0].id;
        else {

            const e = i.slice().map((e => e.id));
            e.sort(((e, t) => e.localeCompare(t))),
            n = e.join("$")
        }
    return {

        holeId: e,
        type: o,
        topoKey: t ? n + "_slab" : n,
        isBottom: void 0  ! ==   i.find((e => e.isBottom))
    }
}
return {

    holeId: o[0].holeId,
    type: o[0].topoName.type,
    topoKey: t ? o[0].id + "_slab" : o[0].id,
    isBottom: void 0  ! ==   o.find((e => e.isBottom)),
    ignoreMatch: !0
}
}
_getSlabMinis(e, t, o) {

    const i = this._holes.filter((e => e.bizType   == =  m.BizType.Slab)),
    n = new Set;
    null  ==  e  ||  e.forEach((e => n.add(e))),
    o  &&  i.forEach((e => {

        e.source  &&  e.source.getHost()   == =  o  &&  n.add(e)
    }));
const r = new Set;
n.forEach((e => e.allLinkNames.forEach((e => r.add(e))))),
null  ==  t  ||  t.forEach((e => r.add(e)));
const a = Array.from(r);
for (let e = 0; e < a.length; e++) {

    const t = i.filter((t => !n.has(t)  &&  t.linkNames.includes(a[e])));
    t.length  &&  (t.forEach((e => n.add(e))), this._getHolesLinkNames(t).forEach((e => {

        a.includes(e)  ||  a.push(e)
    })))
}
const s = new Map,
l = [];
n.forEach((e => {

    var t;
    const o = null   == =  (t = e.source)  ||  void 0   == =  t ? void 0 : t.getHost();
    o instanceof f.Slab ? s.has(o) ? s.get(o).push(e) : s.set(o, [e]) : l.push(e)
})),
o  &&  !s.has(o)  &&  s.set(o, []),
a.forEach((e => {

    const t = this._layer.slabBuilder.faceMap.get(e);
    if (t) {

        const e = this._doc.getEntityById(t.masterId);
        e instanceof f.Slab  &&  !s.has(e)  &&  s.set(e, [])
    }
}));
const c = [];
return s.forEach(((e, t) => c.push({

    holes: e,
    slab: t
}))),
l.length  &&  c.push({

    holes: l
}),
c
}
_getWallMiniGroups(e, t) {

    const o = [];
    if (!e.length) return o;
    const i = new Map,
    n = e => (i.has(e)  ||  i.set(e, this._layer.roomBuilder.getRegionIdByCoEdgeTopoNameId(e, !0)), i.get(e)),
    r = new Map,
    a = e => {

        if (!r.has(e)) {

            const t = new Set;
            this.faceMap.forEach((o => {

                o.masterId   == =  e  &&  o.observeCoEdgeTopoNameIds.forEach((e => t.add(e)))
            })),
        r.set(e, Array.from(t))
    }
return r.get(e)
},
s = this._holes.filter((e => e.bizType   == =  m.BizType.Wall)),
l = new Set(e),
c = new Set;
let d;
l.forEach((e => e.allLinkNames.forEach((e => c.add(e)))));
do {

    d = new Set,
    s.forEach((e => {

        if (!l.has(e)) {

            const t = e.allLinkNames.filter((e => !c.has(e)));
            if (t.length  ! ==   e.allLinkNames.length) l.add(e), t.forEach((e => d.add(e)));
            else {

                const t = a(e.sourceId),
                o = t.filter((e => !c.has(e)));
                o.length  ! ==   t.length  &&  (l.add(e), o.forEach((e => d.add(e))))
            }
    }
})),
d.forEach((e => c.add(e)))
} while (d.size);
const h = new Map;
l.forEach((e => {

    h.has(e)  ||  h.set(e, new Set), e.linkNames.forEach((t => {

        const o = n(t);
        o  &&  h.get(e).add(o)
    }))
}));
let u = [];
for (h.forEach(((e, t) => u.push({

    hole: t,
    regionIds: Array.from(e)
}))); u.length;) {

const e = u.shift(),
t = new Set(e.regionIds),
i = [e];
let n;
do {

    n = u.filter((e => e.regionIds.some((e => t.has(e))))),
    n.length  &&  (n.forEach((e => {

        e.regionIds.forEach((e => t.add(e))), i.push(e)
    })), u = u.filter((e => !n.includes(e))))
} while (n.length);
o.push({

    holes: i.map((e => e.hole)),
    regionIds: t
})
}
const g = new Map;
return l.forEach((e => e.allLinkNames.forEach((e => {

    var o;
    if (null   == =  (o = null  ==  t ? void 0 : t.get(e))  ||  void 0   == =  o ? void 0 : o.size) [...null  ==  t ? void 0 : t.get(e).values()].map(((e, t, o) => ({

        regionId: n(e),
        curCoEdgeTopoNameIds: o
    }))).forEach((({

    regionId: e,
    curCoEdgeTopoNameIds: t
}) => {

e  &&  (g.has(e) ? t.forEach((t => g.get(e).add(t))) : g.set(e, new Set(t)))
}));
else {

    const t = n(e);
    t  &&  (g.has(t) ? g.get(t).add(e) : g.set(t, new Set([e])))
}
})))),
g.forEach(((e, t) => {

    o.find((e => e.regionIds.has(t)))  ||  o.push({

        regionIds: new Set([t]),
        holes: [],
        structureLinkNames: e
    })
})),
o
}
_handleSlabOpeningOldInfos(e) {

    e.forEach((e => {

        const {

            layer: t,
            slab: o
        } = e, i = t.holeBuilder, n = i.holes.filter((e => e.source.getUniqueParent()  ! ==   t));
    n.forEach((e => i._removeHoleSet.add(e))), i._getSlabMinis(void 0, void 0, o).forEach((e => {

        i._buildSlabHole(e.holes, e.slab)
    })), n.length  &&  i._removeHoleAndFaces(n), i.cleanFreeFaces()
}))
}
_buildSlabHole(e, t) {

    if (!e.length  &&  !t) return;
    const o = new Map(this.faceMap),
    i = e.map((e => e.sourceId)),
    n = [],
    r = [];
    if (t) {

        const {

            diffShells: i,
            unionShells: a,
            topoFaces: s
        } = this._collectTopoInfos(e, t, !0),
    l = y.Clipper3D.clip2(a, i, M.ClipMode.Diff),
    c = this._getMapping(l.originalFace, s);
    this._handleSlab(c, s, t, e.length ? this._getHolesLinkNames(e) : void 0, !0);
    const d = this._handleHoleFace(c, o);
    d.existHoleFaces.forEach((e => n.push(e.id))),
    d.dirtyHoleFaces.forEach((e => r.push(e)))
}
this.faceMap.forEach(((e, t) => {

    i.includes(e.masterId)  &&  !n.includes(t)  &&  (o.delete(t), this._layer.removeChild(t))
})),
this.faceMap = o,
r.forEach((e => e.dirtyGeometry())),
this._handleHole(e)
}
_buildSlabSideHole(e, t, o, i, n) {

    if (!e.length  &&  !t) return;
    const {

        diffShells: r,
        unionShells: s,
        topoFaces: l
    } = this._collectTopoInfos(e, t, !0),
c = y.Clipper3D.clip2(s, r, M.ClipMode.Diff),
d = this._getMapping(c.originalFace, l);
this._handleSlab(d, l, t, e.length ? this._getHolesLinkNames(e) : void 0, !0);
const u = new Map;
e.map((e => e.source)).forEach((e => {

    const o = new a.Loop(e instanceof h.ParametricOpening ? e.bottomProfile[0] : e.bottomProfile);
    t.auxFaceList.forEach((e => {

        if (u.get(e)) return;
        const t = e.wirePath.outer.find((e => a.MathUtil.isNearlyZero(e.getMidPt().z)));
        if (t) {

            const i = a.Plane.XOY().getCurve2d(t);
            a.MathAlg.PositionJudge.ptToLoop(i.getMidPt(), o).type   == =  a.MathAlg.PtLoopPositonType.IN  &&  u.set(e, !0)
        }
}))
})),
t.auxFaceList.forEach((e => {

    u.get(e) ? e.setFlagOn(HSCore.Model.EntityFlagEnum.hidden) : e.setFlagOff(HSCore.Model.EntityFlagEnum.hidden)
}));
const g = this._handleHoleFace(d, n, void 0, void 0, !0);
g.existHoleFaces.forEach((e => o.add(e.id))),
g.dirtyHoleFaces.forEach((e => i.add(e)))
}
_handleSlab(e, t, o, i, n) {

    const r = Object.values(o.topFaces).filter((e => !i  ||  i.has(e.id))),
    a = Object.values(o.bottomFaces).filter((e => !i  ||  i.has(e.id))),
    s = t.find((e => e instanceof S.SlabTopoFace  &&  e.topoName.type   == =  f.SlabFaceType.top)),
    l = t.find((e => e instanceof S.SlabTopoFace  &&  e.topoName.type   == =  f.SlabFaceType.bottom));
    if (this._handleSlabTopOrBottomFace(r, s  &&  {

        topoFace: s,
        visiableFaces: e.get(s)  ||  []
    }), this._handleSlabTopOrBottomFace(a, l  &&  {

    topoFace: l,
    visiableFaces: e.get(l)  ||  []
}), this._isOutdoorLayer()  ||  n) {

const i = Object.values(o.sideFaces),
n = t.filter((e => e instanceof S.SlabTopoFace  &&  e.topoName.type   == =  f.SlabFaceType.side));
this._handleSlabSideFace(i, n.map((t => ({

    topoFace: t,
    visiableFaces: e.get(t)  ||  []
}))))
}
}
_handleSlabSideFace(e, t) {

    (null  ==  t ? void 0 : t.length) ? e.length  &&  e.forEach((e => {

        const o = t.filter((t => d.TgWallUtil.isSameBrepFace({

            s: e.surfaceObj.surface,
            o: e.rawPath.outer,
            i: [],
            d: e.surfaceObj.sameDirWithSurface
        }, {

        s: t.topoFace.brepFace.getSurface(),
        o: t.topoFace.brepFace.getWires()[0].toPath(),
        i: [],
        d: t.topoFace.brepFace.getSameDirWithSurface()
    })));
if (!e.holes.length  &&  !o.length) return;
const i = [];
o.forEach((t => {

    t.visiableFaces.forEach((t => {

        const o = t.getWires().map((t => e.surfaceObj.getCurve2ds(t.toPath())));
        i.push({

            outer: o[0],
            holes: o.slice(1)
        })
}))
}));
const n = s.TgUtil.clip([e.rawPath2d], i, M.ClipMode.Diff);
e.holes = n.map((t => ({

    outer: e.surfaceObj.getCurve3ds(t.outer),
    holes: (t.holes  ||  []).map((t => e.surfaceObj.getCurve3ds(t))),
    type: g.FaceHoleType.OpeningHole
}))), e.dirtyGeometry()
})) : e.forEach((e => {

const t = e.rawPath;
e.holes = [{

        outer: t.outer,
        holes: t.holes,
        type: g.FaceHoleType.OpeningHole
    }], e.dirtyGeometry()
}))
}
_handleSlabTopOrBottomFace(e, t) {

    if (!t) return void e.forEach((e => {

        const t = e.rawPath;
        e.holes = [{

                outer: t.outer,
                holes: t.holes,
                type: g.FaceHoleType.OpeningHole
            }], e.dirtyGeometry()
}));
if (!e.length) return;
const o = new _.SurfaceObj(a.Plane.XOY(), !0),
i = this._getDiffs2d([t.topoFace.brepFace], t.visiableFaces, o);
e.forEach((e => {

    const t = e.rawPath,
    n = s.TgUtil.getBrepFacePath({

        outerPath: t.outer,
        innerPaths: t.holes
    }, o);
e.holes = s.TgUtil.clip([n], i, M.ClipMode.Inter).map((t => {

    let i = {

        outer: o.getCurve3ds(t.outer),
        holes: (t.holes  ||  []).map((e => o.getCurve3ds(e)))
    };
return e.surfaceObj.getNormal().equals(a.Vector3.readonlyZ())  ||  (i = {

    outer: i.outer.reverse().map((e => e.reversed())),
    holes: i.holes.map((e => e.reverse().map((e => e.reversed()))))
}), {

outer: i.outer,
holes: i.holes,
type: g.FaceHoleType.OpeningHole
}
})), e.dirtyGeometry()
}))
}
_wallHoleUnion(e, t, o) {

    const i = [],
    n = [];
    t.forEach((e => {

        n.push(e.shell), e.topoFaces.forEach((e => i.push(e)))
    }));
const r = new Map,
a = y.Clipper3D.clip2(n, o, M.ClipMode.Diff),
s = 0   == =  a.bodys.length,
l = new Map;
a.originalFace.forEach(((e, t) => {

    if (1   == =  e.length) {

        const o = i.find((t => t.brepFace   == =  e[0]));
        o  &&  l.set(o, t)
    }
}));
const {

    originalFace: c
} = y.Clipper3D.clip2(e, s ? n : a.bodys[0], M.ClipMode.Union);
return c.forEach(((e, t) => {

    if (1   == =  e.length) {

        const o = s ? i.find((t => t.brepFace   == =  e[0])) : i.find((t => l.get(t)   == =  e[0]));
        o  &&  (r.has(o) ? r.get(o).push(t) : r.set(o, [t]))
    }
})),
r
}
_getConnectHoleTopoFaces(e, t) {

    if (!e.isAux) return [];
    const o = [],
    {

        outerPath: i,
        innerPaths: n,
        surface: r,
        sameDirWithSurface: a
    } = s.TgUtil.getFaceBaseInfo(e.brepFace),
l = new _.SurfaceObj(r, a);
return t.forEach((e => {

    if (e instanceof S.HoleTopoFace) {

        const {

            outerPath: t,
            innerPaths: c,
            surface: h,
            sameDirWithSurface: u
        } = s.TgUtil.getFaceBaseInfo(e.brepFace);
    d.TgWallUtil.isSameDirection(r, a, h, u)  &&  d.TgWallUtil.getBool3d([{

            outer: i,
            holes: n
        }], [{

        outer: t,
        holes: c
    }], l, M.ClipMode.Inter, 1).length  &&  o.push(e)
}
})),
o
}
_buildWallHole(e, t, o) {

    const {

        holes: i,
        regionIds: n,
        structureLinkNames: r
    } = e;
if (!r  &&  !i.length) return;
let s = Array.from(n).map((e => this._layer.roomBuilder.getWallRegion(e)));
const l = s.filter((e => e.shellWrapper.inValid));
s = s.filter((e => !l.includes(e)));
const c = i.map((e => {

    if (this._removeHoleSet.has(e)) return {

        hole: e,
        shellInfos: {

            diffs: []
        }
};
const t = e.shellInfos,
o = e.source.getUniqueParent();
if ((0, C.openingNotChildOfLayer)(e.source, this._layer)) {

    const e = HSCore.Util.Layer.getAltitude(o) - HSCore.Util.Layer.getAltitude(this._layer);
    t.diffs.forEach((t => {

        t.shell.translate({

            x: 0,
            y: 0,
            z: e
        });
    const o = t.topoFaces.find((e => e.mustExist));
    o  &&  (o.mustExist = !1)
})), t.results = void 0
}
return {

    hole: e,
    shellInfos: t
}
})),
h = c.reduce(((e, t) => {

    var o;
    return null   == =  (o = t.shellInfos.results)  ||  void 0   == =  o  ||  o.forEach((t => e.push(t))), e
}), []),
u = [],
g = new Map,
p = new Map,
f = new Map;
if (s.forEach((e => {

    const t = e.coEdgePath.outer.map((e => this._layer.roomBuilder.getCoEdgeInfo(e.id))),
    o = i.filter((e => t.some((t => e.linkNames.includes(t.coEdge.topoName.id))))),
    n = c.reduce(((e, t) => (o.includes(t.hole)  &&  t.shellInfos.diffs.forEach((t => e.push(t))), e)), []),
    r = [e.shellWrapper.shell],
    a = e.topoFaces.slice(),
    s = [];
    n.forEach((e => {

        s.push(e.shell), e.topoFaces.forEach((e => a.push(e)))
    }));
const l = y.Clipper3D.clip2(r, s, M.ClipMode.Diff);
l.bodys.forEach((e => e.forEach((e => u.push(e))))), l.originalFace.forEach(((e, t) => {

    const o = a.filter((t => e.includes(t.brepFace)));
    if (o[0] instanceof S.WallTopoFace) {

        const e = o.slice();
        e.sort(((e, t) => parseInt(e.topoName.sourceId) - parseInt(t.topoName.sourceId))), g.has(e[0]) ? g.get(e[0]).visiables.push(t) : g.set(e[0], {

            visiables: [t],
            connectHoleTopoFaces: this._getConnectHoleTopoFaces(e[0], a)
        })
} else o[0] instanceof S.HoleTopoFace  &&  o.forEach((e => {

p.has(e) ? p.get(e).push(t) : p.set(e, [t])
}))
}))
})), h.length) {

const e = i.reduce(((e, t) => {

    const o = t.source;
    let i;
    i = o instanceof HSCore.Model.ParametricOpening ? HSCore.Util.Opening.getParametricOpeningDistanceToFloor(o) : o.z;
    const n = i + o.ZSize;
    return n > e ? n : e
}), -1 / 0),
t = s.map((t => d.TgWallUtil.getShellWrapper(a.Plane.XOY(), t.path, 0, e + 1).shell));
this._wallHoleUnion(u, h, t).forEach(((e, t) => p.set(t, e)))
}
const m = s.reduce(((e, t) => (t.topoFaces.forEach((t => e.push(t))), e)), []);
if (this._handleWallFace(g, m, r  ||  this._getHolesLinkNames(i), t), l.forEach((e => {

    e.topoFaces.forEach((e => {

        t.set(e, {

            selfHoles: [],
            updateHoleFaceIds: [],
            brotherDataSources: []
        })
}))
})), i.length) {

const e = c.reduce(((e, t) => {

    var o;
    return null   == =  (o = t.shellInfos.results)  ||  void 0   == =  o  ||  o.forEach((t => t.topoFaces.forEach((t => e.push(t))))), t.shellInfos.diffs.forEach((t => t.topoFaces.forEach((t => e.push(t))))), e
}), []),
t = i.filter((e => this._removeHoleSet.has(e))).map((e => e.id)),
n = e.filter((e => e.mustExist  &&  !t.includes(e.holeId)  &&  !p.has(e)));
return this._handleHoleFace(p, o, n, f)
}
}
_handleHole(e) {

    const t = e.filter((e => this._removeHoleSet.has(e)));
    e.filter((e => !t.includes(e))).forEach((e => {

        e.refreshLinkNames(), e.refreshLinkFaces(this._layer), e.source instanceof p.Opening  &&  (I.ContentUtil.isSlabOpening(e.source)  &&  e.source.dirtyGeometry(), e.source.updateHostFace())
    })),
t.length  &&  (this._holes = this._holes.filter((e => !t.includes(e))), t.forEach((e => this._removeHoleSet.delete(e))))
}
_getHolesLinkNames(e) {

    const t = new Set;
    return e.forEach((e => e.allLinkNames.forEach((e => t.add(e))))),
    t
}
_getMapping(e, t, o) {

    const i = new Map;
    e.forEach(((e, n) => {

        let r = t.filter((t => e.includes(t.brepFace)));
        o  &&  (r = this._getTopoFaces(r, n)), i.set(n, r)
    }));
const n = new Map;
return i.forEach(((e, t) => e.forEach((e => {

    n.has(e)  ||  n.set(e, []), n.get(e).push(t)
})))),
n
}
_collectTopoInfos(e, t, o) {

    const {

        diffShells: i,
        unionShells: n,
        topoFaces: r
    } = this._collectHoles(e, t);
return (o ? E.TgSlabUtil.getEditedSlabShells(t) : [E.TgSlabUtil.getSlabShell(t)]).forEach((e => {

    n.push(e.shell), r.push(new S.SlabTopoFace(e.topFace, new P.TopoName(t.id, f.SlabFaceType.top, 0, 0), [])), r.push(new S.SlabTopoFace(e.bottomFace, new P.TopoName(t.id, f.SlabFaceType.bottom, 0, 0), [])), (this._isOutdoorLayer()  ||  o)  &&  e.sideFaces.flat().forEach(((e, o) => {

        r.push(new S.SlabTopoFace(e, new P.TopoName(t.id, f.SlabFaceType.side, 0, o), []))
    }))
})),
{

    diffShells: i,
    unionShells: n,
    topoFaces: r
}
}
_isOutdoorLayer() {

    return this._layer   == =  this._layer.doc.scene.outdoorLayer
}
_collectHoles(e, t) {

    const o = [],
    i = [];
    return e.forEach((e => {

        if (this._removeHoleSet.has(e)) return;
        const n = e.shellInfos,
        r = e.source,
        s = r.getHost(),
        l = r.getUniqueParent();
        if (l  &&  l  ! ==   this._layer) {

            const e = HSCore.Util.Layer.getAltitude(l) - HSCore.Util.Layer.getAltitude(this._layer);
            if (r instanceof h.ParametricOpening) {

                const o = r.bottomProfile[0];
                o  ||  D.Logger.console.error("Opening has no bottom profile: ", r);
                const i = [a.MathAlg.CurveCuvePositonType.OVERLAP, a.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP],
                s = t.auxFaceList.filter((e => {

                    const t = e.wirePath.outer.find((e => a.MathUtil.isNearlyZero(e.getMidPt().z)));
                    if (t) {

                        const e = a.Plane.XOY().getCurve2d(t);
                        if (null  ==  o ? void 0 : o.some((t => i.includes(a.MathAlg.PositionJudge.curveCurveOverlap(e, t))))) return !0
                    }
                return !1
            }));
        n.diffs.forEach((t => {

            t.shell.translate({

                x: 0,
                y: 0,
                z: e
            }), t.topoFaces = t.topoFaces.filter((e => !s.some((t => e.brepFace.getSurface().isCoplanar(t.surfaceObj.surface, a.Tolerance.DEFAULT)))))
    }))
} else {

let t = ["top", "bottom"];
r instanceof p.Opening  &&  s instanceof T.Wall  &&  (t = r.thickness < s.width ? ["top"] : ["top", "bottom"]);
const o = e => e instanceof S.HoleTopoFace  &&  t.includes(e.topoName.type);
n.diffs.forEach((t => {

    t.shell.translate({

        x: 0,
        y: 0,
        z: e
    });
let i = t.topoFaces.findIndex(o);
for (; i > -1;) t.topoFaces.splice(i, 1), i = t.topoFaces.findIndex(o)
}))
}
}
n.diffs.forEach((e => {

    o.push(e.shell), e.topoFaces.forEach((e => i.push(e)))
}))
})),
{

    diffShells: o,
    unionShells: [],
    topoFaces: i
}
}
_getSplitBrepFaceData(e, t) {

    let o = [];
    const i = this.doc.getEntityById(t);
    if (i instanceof h.ParametricOpening) {

        const t = i.getChildrenPartsPath();
        if (t.length > 2) {

            const i = a.Plane.makePlaneByTreePoints(t[0].getStartPt(), t[1].getStartPt(), t[2].getStartPt()),
            s = [];
            if (i) {

                const o = r.Face.createByBoundary3d(i, [t], !0);
                e.forEach((e => {

                    const t = r.Face.createByBoundary3d(e.getSurface(), Array.from(e.getLoops().map((e => e.concat()))), !0);
                    n.alg.BRepCalculateIntersect.faceFace(o, t).forEach((e => s.push(e)))
                }))
        }
    s.length  &&  e.forEach((e => {

        d.TgWallUtil.splitBrepFace(e, s).forEach((e => o.push(e)))
    }))
}
}
return o.length  ||  (o = e),
o.map(((e, t) => 0   == =  t ? {

    brepFace: e
} : {

brepFace: e,
extraKey: `${
    t
}`
}))
}
_getTopoFaces(e, t) {

    const o = e.filter((e => e instanceof S.WallTopoFace)),
    i = e.filter((e => e instanceof S.HoleTopoFace));
    let n = [];
    if (o.length) {

        const e = o.filter((e => e.isAux));
        e.length ? i.length  &&  (n = e.filter((e => !this._isSameDirection(e.brepFace.getSurface(), e.brepFace.getSameDirWithSurface(), i[0].brepFace.getSurface(), i[0].brepFace.getSameDirWithSurface())))) : n = o.filter((e => this._isSameDirection(e.brepFace.getSurface(), e.brepFace.getSameDirWithSurface(), t.getSurface(), t.getSameDirWithSurface())))
    }
return n.length ? (n.sort(((e, t) => parseInt(e.topoName.sourceId) - parseInt(t.topoName.sourceId))), [n[0]]) : i
}
_isSameDirection(e, t, o, i) {

    if (e.isCoplanar(o, a.Tolerance.DEFAULT)) {

        if (e instanceof a.Plane  &&  o instanceof a.Plane) return e.getNorm().equals(o.getNorm())   == =  (t   == =  i);
        if (e instanceof a.Cylinder  &&  o instanceof a.Cylinder) return t   == =  i
    }
return !1
}
updateBottomByShellInfos(e, t) {

    if (!e.length) return;
    const o = a.Plane.XOY(),
    i = [];
    if (e.forEach((e => e.topoFaces.forEach((e => {

        const t = e.brepFace.getSurface();
        t.isPlane()  &&  t.isParellel(o)  &&  i.push(e)
    })))), i.length) {

    i.sort(((e, t) => e.brepFace.getSurface().getOrigin().z - t.brepFace.getSurface().getOrigin().z));
    const e = i[0].brepFace.getSurface().getOrigin().z;
    i.forEach((o => {

        a.MathUtil.isNearlyEqual(e, o.brepFace.getSurface().getOrigin().z)  &&  (o.isBottom = !0, t  &&  (o.mustExist = !0))
    }))
}
}
getShell(e) {

    var t;
    const {

        path: o,
        surface: i,
        start: n,
        end: r,
        id: a
    } = e,
{

    sideFaces: s,
    topFace: l,
    bottomFace: c,
    shell: h
} = d.TgWallUtil.getShellWrapper(i, {

outer: o.outer.map((e => e.curve)),
holes: null   == =  (t = o.holes)  ||  void 0   == =  t ? void 0 : t.map((e => e.map((e => e.curve))))
}, n, r),
u = [],
g = [o.outer].concat(o.holes);
return s.forEach(((e, t) => e.forEach(((e, o) => {

    u.push(new S.HoleTopoFace(e, new P.TopoName(a, H.Side, g[t][o].extraId, g[t][o].id)))
})))),
u.push(new S.HoleTopoFace(c, new P.TopoName(a, H.Bottom, void 0, 0))),
u.push(new S.HoleTopoFace(l, new P.TopoName(a, H.Top, void 0, 0))),
{

    shell: h,
    topoFaces: u
}
}
getInterShell(e) {

    const t = e.map((e => this.getShell(e))),
    o = [],
    i = new Map;
    t.forEach((e => {

        o.push(e.shell), e.topoFaces.forEach((e => i.set(e.brepFace, e)))
    }));
const n = y.Clipper3D.clip2([o[0]], o.slice(1), M.ClipMode.Inter);
return this._handleHoleShellInfos(n, i)[0]
}
getResultShellInfos(e, t) {

    const o = new Map;
    e.forEach((e => e.topoFaces.forEach((e => o.set(e.brepFace, e))))),
    t.forEach((e => e.topoFaces.forEach((e => o.set(e.brepFace, e)))));
    const i = y.Clipper3D.clip2(e.map((e => e.shell)), t.map((e => e.shell)), M.ClipMode.Diff, !0);
    return this._handleHoleShellInfos(i, o)
}
_removeHoleAndFaces(e) {

    const t = new Map(this.faceMap);
    this.faceMap.forEach(((o, i) => {

        e.find((e => e.sourceId   == =  o.masterId))  &&  (t.delete(i), this._layer.removeChild(i))
    })),
this._handleHole(e),
this.faceMap = t
}
_handleHoleShellInfos(e, t) {

    const {

        originalFace: o,
        bodys: i
    } = e,
n = [];
o.forEach(((e, o) => {

    const i = e.slice().sort(((e, o) => {

        const {

            topoName: i
        } = t.get(e), {

        topoName: n
    } = t.get(o);
return i.sourceId  ! ==   n.sourceId ? i.sourceId.localeCompare(n.sourceId) : i.type  ! ==   n.type ? O[i.type] - O[n.type] : i.index - n.index
}))[0],
r = t.get(i);
n.push(new S.HoleTopoFace(o, r.topoName.clone(), r.isBottom, r.mustExist))
}));
const r = [];
return i.forEach((e => e.forEach((e => {

    const t = e.getFaces();
    r.push({

        shell: e,
        topoFaces: n.filter((e => t.includes(e.brepFace)))
    })
})))),
r
}
_getFaceByFinalKey(e) {

    for (const [t, o] of this.faceMap)
    if (o.finalKey   == =  e) return this.doc.getEntityById(t)
}
_getHostFaceXAxis(e, t, o, i) {

    const n = Object.values(this._layer.openings).find((t => t.id   == =  e));
    if (!n) return;
    const r = n.hostFace;
    if (!r) return;
    if (!HSCore.Util.Content.isWallOpening(n)) return;
    if (!(n instanceof HSCore.Model.Hole  ||  n instanceof HSCore.Model.Door  ||  n instanceof HSCore.Model.Window  ||  n instanceof HSCore.Model.DHole)) return;
    if (t  ! ==   p.OpeningFaceType.side) return;
    if (!(o instanceof a.Plane)) return;
    const s = i ? o.getNorm() : o.getNorm().reversed();
    return a.MathUtil.isNearlyEqual(s.z, 0)  ||  a.MathUtil.isNearlyEqual(s.z, 1)  &&  a.MathUtil.isNearlyEqual(o.getOrigin().z, 0) ? void 0 : r.surfaceObj.getXAxis()
}
_getDiffs2d(e, t, o) {

    const i = e.map((e => s.TgUtil.getBrepFacePath(s.TgUtil.getFaceBaseInfo(e), o))),
    n = t.map((e => s.TgUtil.getBrepFacePath(s.TgUtil.getFaceBaseInfo(e), o)));
    return s.TgUtil.clip(i, n, M.ClipMode.Diff)
}
cleanFreeFaces() {

    b.BuilderUtil.cleanFreeFaces(this._layer, this)
}
_updateHoleFaces(e, t, o, i) {

    const n = Array.from(e).map((e => e.sourceId));
    this.faceMap.forEach(((e, o) => {

        n.includes(e.masterId)  &&  !t.has(o)  &&  (i.delete(o), this._layer.removeChild(o))
    })),
this.faceMap = i,
o.forEach((e => e.dirtyGeometry()))
}
}
i([(0, c.EntityField)()], F.prototype, "_holes", void 0),
i([(0, c.EntityField)()], F.prototype, "faceMap", void 0),
t.HoleBuilder = F
}

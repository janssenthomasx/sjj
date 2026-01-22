/**
 * Module: SlabUtil
 * Original ID: 44369
 * Exports: SlabUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SlabUtil = void 0;
const i = o(47264),
n = o(94828),
r = o(11502),
a = o(3565),
s = o(26502),
l = o(55256),
c = o(81711),
d = o(62412),
h = o(85492),
u = o(20198),
g = o(33167),
p = o(41861),
f = o(55256),
m = o(97771),
y = (0, s.makeObj)(a.SlabUtil, {

    autoFitToSlab(e, t) {

        HSCore.Util.Content.isSlabHole(t) ? (t.z = -e.thickness / 2, t.thickness = e.thickness) : HSCore.Util.Content.isSlabNiche(t)  &&  HSCore.Util.Face.autoFitContentToFace(e, t)
    },
updateOutdoorLayerSlabs(e) {

    this.buildOutDoorSlabAndFaces(e)
},
updateOutdoorLayerSlabsByCurves(e, t = !0, o = [], i = !1, n) {

    this.buildOutDoorSlabAndFacesByCurves(e, t, o, i, n)
},
validateSlabFaces(e) {

    e.forEachFace((e => {

        assert(e.outerLoop, `face${
            e.id
        } do not have outerloop`, "HSCore.Util"), e.outerLoop  &&  assert(e.outerLoop.validate(), "outerLoop validate", "HSCore.Util"), e.innerLoops  &&  Object.values(e.innerLoops).forEach((e => {

        assert(e.validate(), "innerLoops validate", "HSCore.Util")
    }))
}))
},
isSlabProfile(e) {

    if (e  &&  e instanceof HSCore.Model.Loop) {

        const t = e.getUniqueParent();
        if (t  &&  t instanceof HSCore.Model.Slab  &&  t.baseProfile   == =  e) return t
    }
},
isSlabProfileVertex(e) {

    const t = HSCore.Util.Loop.getVertexLoops(e);
    for (const e of Object.keys(t)) {

        const o = t[e],
        i = this.isSlabProfile(o);
        if (i) return i
    }
},
isSlabProfileCoEdge(e) {

    const t = HSCore.Util.Edge.getCoEdgeLoop(e),
    o = this.isSlabProfile(t);
    if (o) return o
},
getSlabForCoEdge(e) {

    let t = HSCore.Util.Edge.getCoEdgeLoop(e).getUniqueParent();
    for (; t;) {

        if (t instanceof HSCore.Model.Slab) return t;
        t = t.getUniqueParent()
    }
return t
},
buildOutDoorSlabAndFaces(e, t = [], o = !1) {

    const {

        rootLayer: i,
        outdoorLayer: r
    } = HSCore.Doc.getDocManager().activeDocument.scene, a = i.slabBuilder.getGlobalPaths().map((e => new l.Loop(e.outer).toPath().map((e => new l.Vector2({

    x: e.x,
    y: e.y
}))))), s = a;
for (let e = 0; e < a.length; e++) {

    const t = a[e],
    o = new l.Loop(t);
    o.isAnticlockwise()  ||  (s[e] = o.reverse().toPath())
}
const c = [],
d = [],
h = [];
{

    const e = r.slabBuilder,
    t = Array.from(Object.values(r.faces));
    c.push(...t.filter((e => e instanceof HSCore.Model.Floor)).filter((t => {

        const o = e.faceMap.get(t.id);
        return !!o  &&  o.type   == =  n.SlabFaceType.top
    }))), d.push(...t.filter((t => {

    const o = e.faceMap.get(t.id);
    return !!o  &&  o.type   == =  n.SlabFaceType.bottom
}))), h.push(...t.filter((t => {

const o = e.faceMap.get(t.id);
return !!o  &&  o.type   == =  n.SlabFaceType.side
})))
}
const u = [];
if (u.push(...Object.values(r.floorSlabs)), !o  &&  0   == =  e.length  &&  !this._shouldRefreshOutdoor(u, s, t)) return;
const g = this._getOutdoorRegions(e, t, HSConstants.Constants.OUTDOOR_TOP_FACE_Z),
p = new Map,
f = this._generateNewSlabs(g, p);
return g.forEach((e => {

    const t = this._matchRegionSlab(e, p);
    t  &&  (this._generateOutdoorTopFace(e, c, t), e.newFace ? this._generateOutdoorBottomFace(e) : this._refreshOldBottomFaces(e))
})), f.forEach((e => {

const t = this._matchRegionSlab(e, p);
t  &&  this._generateOutdoorSideFace(e, t)
})), u.forEach((e => {

r.removeChild(e)
})), this._cleanOutDoorFacesBySlab(), r.holeBuilder.refreshOutdoorLayerSlabOpening(), !0
},
buildOutDoorSlabAndFacesByCurves(e, t = !0, o = [], i = !1, r) {

    const a = e.map((e => e.outer)),
    {

        rootLayer: s,
        outdoorLayer: c
    } = HSCore.Doc.getDocManager().activeDocument.scene,
d = s.slabBuilder.getGlobalPaths().map((e => new l.Loop(e.outer).toPath().map((e => new l.Vector2({

    x: e.x,
    y: e.y
}))))),
u = d;
for (let e = 0; e < d.length; e++) {

    const t = d[e],
    o = new l.Loop(t);
    o.isAnticlockwise()  ||  (u[e] = o.reverse().toPath())
}
const g = [],
p = [],
f = [];
{

    const e = c.slabBuilder,
    t = Array.from(Object.values(c.faces));
    g.push(...t.filter((e => e instanceof HSCore.Model.Floor)).filter((t => {

        const o = e.faceMap.get(t.id);
        return !!o  &&  o.type   == =  n.SlabFaceType.top
    }))), p.push(...t.filter((t => {

    const o = e.faceMap.get(t.id);
    return !!o  &&  o.type   == =  n.SlabFaceType.bottom
}))), f.push(...t.filter((t => {

const o = e.faceMap.get(t.id);
return !!o  &&  o.type   == =  n.SlabFaceType.side
})))
}
const m = [];
if (m.push(...Object.values(c.floorSlabs)), !i  &&  0   == =  a.length  &&  !this._shouldRefreshOutdoor(m, u, o)) return;
const y = new Map,
_ = this._getOutdoorRegionsByCurves(a, t),
C = this._generateNewSlabsByCurves(_, y);
return _.forEach((t => {

    const o = this._matchRegionSlab(t, y);
    if (o) {

        const i = h.TgWallUtil.getShellWrapper(l.Plane.XOY(), t, -o.thickness, HSConstants.Constants.OUTDOOR_TOP_FACE_Z);
        this._generateOutdoorTopFaceByCurves(t, g, o, i, e, r), t.newFace ? this._generateOutdoorBottomFaceByCurves(t, o, i) : this._refreshOldBottomFaces(t)
    }
})), C.forEach((e => {

const t = this._matchRegionSlab(e, y);
if (t) {

    const o = h.TgWallUtil.getShellWrapper(l.Plane.XOY(), {

        outer: e.getAllCurves()
    }, -t.thickness, HSConstants.Constants.OUTDOOR_TOP_FACE_Z);
this._generateOutdoorSideFaceByCurves(e, t, o)
}
})), m.forEach((e => {

c.removeChild(e)
})), this._cleanOutDoorFacesBySlab(), c.holeBuilder.refreshOutdoorLayerSlabOpening(), !0
},
_generateNewSlabs(e, t) {

    const o = HSCore.Doc.getDocManager().activeDocument.scene.outdoorLayer,
    i = e.map((e => {

        const t = new l.Loop(e.outer);
        return t.isAnticlockwise()  ||  t.reverse(), t
    })),
n = l.MathAlg.BoolOperate2d.union(i).getLoops().filter((e => e.isAnticlockwise()));
return n.forEach((e => {

    const i = e.getAllPoints().map((e => new l.Vector3(e.x, e.y, HSConstants.Constants.OUTDOOR_TOP_FACE_Z))),
    n = HSCore.Model.Slab.create(d.LoopUtil.createModelLoop(i), 0, o.slabThickness);
    o.addFloorSlab(n), t.set(n, e)
})), n
},
_generateNewSlabsByCurves(e, t) {

    const o = HSCore.Doc.getDocManager().activeDocument.scene.outdoorLayer,
    i = e.map((e => {

        const t = new l.Loop(e.outer);
        return t.isAnticlockwise()  ||  t.reverse(), t
    })),
n = l.MathAlg.BoolOperate2d.polygonExUnion(i).map((e => e.loops[0]));
return n.forEach((e => {

    const i = HSCore.Model.Slab.create(r.Loop.createFromCurves(this._curves2Curves3(e.getAllCurves(), HSConstants.Constants.OUTDOOR_TOP_FACE_Z)), HSConstants.Constants.OUTDOOR_TOP_FACE_Z, o.slabThickness);
    o.addFloorSlab(i), t.set(i, e)
})), n
},
_matchRegionSlab(e, t) {

    let o;
    const i = e instanceof l.Loop ? e : new l.Loop(e.outer);
    i.isAnticlockwise()  ||  i.reverse();
    for (const [e, n] of t) l.MathAlg.PositionJudge.loopToLoop(i, n)  ! ==   l.MathAlg.LoopLoopPositonType.OUT  &&  (o = e);
    return p.Logger.console.assert(!!o, "generate out door slab: failed to find slab!"), o
},
_shouldRefreshOutdoor(e, t, o) {

    if (o.length > 0) return !0;
    const i = [];
    return e.forEach((e => {

        var t;
        null   == =  (t = e.path)  ||  void 0   == =  t  ||  t.outer.forEach((e => {

            i.push({

                curve: e,
                lregion: "slab"
            })
    }))
})), t.forEach((e => {

new l.Loop(e).getAllCurves().forEach((e => {

    i.push({

        curve: e,
        lregion: "room"
    })
}))
})), !!h.TgWallUtil.PTInstance().exbool(i).list.some((e => e.oldId  &&  e.oldId.includes("slab")  &&  e.oldId.includes("room")))
},
deleteOutdoorRegion(e) {

    const t = Object.values(HSCore.Doc.getDocManager().activeDocument.scene.outdoorLayer.faces).filter((t => t instanceof i.Floor  &&  !e.includes(t))).map((e => e.worldRawPath2d));
    return this.buildOutDoorSlabAndFacesByCurves(t, !1, e)
},
_getOutdoorRegions(e, t, o) {

    const {

        rootLayer: i,
        outdoorLayer: n
    } = HSCore.Doc.getDocManager().activeDocument.scene, r = [], a = i.slabBuilder.getGlobalPaths().map((e => new l.Loop(e.outer).toPath().map((e => new l.Vector2({

    x: e.x,
    y: e.y
})))));
for (let e = 0; e < a.length; e++) {

    const t = a[e],
    o = new l.Loop(t);
    o.isAnticlockwise()  ||  o.reverse(), r.push(o)
}
const s = [],
c = Object.values(n.faces).filter((e => e instanceof HSCore.Model.Floor)).filter((e => !t.includes(e)));
for (const e of c) {

    const t = e.wirePath.outer[0].getStartPt().z,
    o = l.Plane.XOY(t);
    s.push(new l.Loop(e.wirePath.outer.map((e => o.getCurve2d(e)))))
}
const d = e.map((e => new l.Line2d(e.from, e.to))),
u = d.map((e => e.clone().reverse())),
g = [...r.map((e => e.getAllCurves())).flat(), ...s.map((e => e.getAllCurves())).flat(), ...d, ...u],
p = [];
g.forEach((e => {

    p.push({

        curve: e
    })
}));
const f = h.TgWallUtil.PTInstance().exbool(p).list.filter((e => e.outer.length > 0)).map((e => ({

    outer: e.outer.map((e => e.isRev ? e.edge.to.point.clone() : e.edge.from.point.clone())),
    holes: e.holes.map((e => e.map((e => e.isRev ? e.edge.to.point.clone() : e.edge.from.point.clone()))))
}))),
m = [],
y = r.map((e => ({

    outer: e.toPath(),
    holes: []
})));
return f.forEach((e => {

    const t = {

        operation: HSCore.Util.Collision.ClipType.diff,
        subject_fillType: HSCore.Util.Collision.PolyFillType.positive,
        clip_fillType: HSCore.Util.Collision.PolyFillType.positive
    },
o = HSCore.Util.Collision.ClipFaces([e], y, t).filter((e => this._isZeroArea(e.outer)));
o.length > 0  &&  m.xPushCollection(o)
})), m.forEach((e => {

[e.outer].concat(e.holes).forEach((e => e.forEach((e => {

    e.z = o
}))))
})), m
},
getOutdoorRegionUnionsDiffSlabsOuter(e, t = !0) {

    const o = HSCore.Doc.getDocManager().activeDocument.scene.rootLayer.slabBuilder.getGlobalPaths().map((e => e.outer)),
    i = e.flat().map((e => e.clone().reverse())),
    n = [...o.flat(), ...e.flat(), ...i],
    r = [];
    n.forEach((e => {

        r.push({

            curve: e
        })
}));
const a = h.TgWallUtil.PTInstance().exbool(r).list.filter((e => e.outer.length > 0)).map((e => new l.Polygon([new l.Loop(e.outer.map((e => e.isRev ? e.edge.curve.clone().reverse() : e.edge.curve.clone()))), ...e.holes.map((e => new l.Loop(e.map((e => e.isRev ? e.edge.curve.clone().reverse() : e.edge.curve.clone())))))]))),
s = t ? l.MathAlg.BoolOperate2d.polygonExUnion(a) : a,
c = [],
d = o.map((e => new l.Loop(e)));
return s.forEach((e => {

    const t = l.MathAlg.BoolOperate2d.polygonExDifference([e], d);
    c.push(...t.map((e => ({

        outer: e.loops[0].getAllCurves(),
        holes: e.loops.slice(1).map((e => e.getAllCurves()))
    }))))
})), c
},
_getOutdoorRegionsByCurves(e, t = !0) {

    return this.getOutdoorRegionUnionsDiffSlabsOuter(e, t)
},
_createOutdoorFace(e, t, o) {

    let i;
    const n = e => {

        const t = [];
        for (let o = 0; o < e.length; o++) {

            const i = e[o],
            n = o   == =  e.length - 1 ? e[0] : e[o + 1],
            r = new l.Line3d(i, n);
            t.push(r)
        }
    return t
},
r = n(e.outer),
a = e.holes.map((e => n(e)));
let s = o  &&  !o.mixpaint ? o.getMaterialData() : void 0;
return s  ||  (s = t   == =  HSCore.Model.SlabFaceType.top ? HSConstants.Constants.DEFAULT_OUTDOORFLOOR_MATERIAL : HSConstants.Constants.DEFAULT_CEILING_MATERIAL), i = ((e, t, o, i) => {

    const n = [],
    r = c.alg.ShellEdit.addEdges(e, n, l.Plane.makePlaneByPoints(e.map((e => e.getStartPt()))));
    r.addShells  &&  n.push(...r.addShells);
    for (const e of t) {

        const t = c.alg.ShellEdit.addEdges(e, n, l.Plane.makePlaneByPoints(e.map((e => e.getStartPt()))));
        t.addShells  &&  n.push(...t.addShells)
    }
const a = n[0].getFaces().filter((e => e.getWires()[0].getCoedge3ds().map((e => e.getCurve())).some((e => t.flat().some((t => t.equals(e)))))));
c.alg.ShellEdit.deleteFacesAndEdges(a, []);
const s = n[0].getFaces()[0];
return h.TgWallUtil.createModelFaceFromBrepFace(s, o, void 0, i   == =  HSCore.Model.SlabFaceType.top ? "floor" : "face")
})(r, a, s, t), o  &&  o.mixpaint  &&  this._setFaceMixpaintMaterial(i, o), i
},
_curve2ToCurve3(e, t) {

    const o = {

        x: e.getStartPt().x,
        y: e.getStartPt().y,
        z: t
    },
i = {

    x: e.getEndPt().x,
    y: e.getEndPt().y,
    z: t
};
let n = null;
if (e instanceof l.Line2d) n = new f.Line3d(o, i);
else if (e instanceof l.Arc2d) {

    const r = {

        x: e.getCenter().x,
        y: e.getCenter().y,
        z: t
    },
a = l.Plane.XOY().getNorm();
n = f.Arc3d.makeArcByStartEndPoints(r, e.getRadius(), a, o, i, e.isCCW())
}
return n
},
_curves2Curves3(e, t) {

    return e.map((e => this._curve2ToCurve3(e, t))).filter((e => !!e))
},
_createOutdoorFaceByBrepFace(e, t, o) {

    let i, n = o  &&  !o.mixpaint ? o.getMaterialData() : void 0;
    return n  ||  (n = t   == =  HSCore.Model.SlabFaceType.top ? HSConstants.Constants.DEFAULT_OUTDOORFLOOR_MATERIAL : HSConstants.Constants.DEFAULT_CEILING_MATERIAL), i = h.TgWallUtil.createModelFaceFromBrepFace(e, n, void 0, t   == =  HSCore.Model.SlabFaceType.top ? "floor" : "face"), o  &&  o.mixpaint ? this._setFaceMixpaintMaterial(i, o) : m.PaintsUtil.updateFaceMixpaint(i), i
},
_isZeroArea: e => !(new l.Loop(e).calcArea() < 1e-4),
_filterSimilarFaceMaterialInfo(e, t, o) {

    let i, n, r;
    const a = new l.Loop(e).getAllCurves();
    return o.forEach((e => {

        var o, s;
        if (e.wirePath.outer.some((e => a.some((t => {

            const o = l.Plane.XOY().getCurve2d(e),
            i = new l.Line2d(o.getStartPt(), o.getEndPt()),
            n = l.MathAlg.CalculateOverlap.curve2ds(i, t);
            return !(1  ! ==   n.length  ||  !n[0].isSameDirection  ||  n[0].range1.getLength() < 1e-4  ||  n[0].range2.getLength() < 1e-4)  &&  i.getDirection().normalized().equals(t.getDirection())
        }))))) {

        i = null   == =  (o = e.material)  ||  void 0   == =  o ? void 0 : o.cloneDeep(), n = null   == =  (s = e.parent.slabBuilder.faceMap.get(e.id))  ||  void 0   == =  s ? void 0 : s.masterId;
        const c = new l.Loop(e.wirePath.outer.map((e => l.Plane.XOY().getCurve2d(e)))),
        d = new l.Loop(a),
        h = l.MathAlg.PositionJudge.loopToLoop(c, d)   == =  l.MathAlg.LoopLoopPositonType.EQUAL;
        let u = t.length   == =  e.wirePath.holes.length;
        u  &&  (u = e.wirePath.holes.every((e => {

            const o = new l.Loop(e.map((e => l.Plane.XOY().getCurve2d(e))));
            t.some((e => {

                const t = new l.Loop(e);
                return l.MathAlg.PositionJudge.loopToLoop(o, t)   == =  l.MathAlg.LoopLoopPositonType.EQUAL
            }))
    }))), h  &&  u  &&  (r = e)
}
})), i  &&  n ? {

m: i,
slabId: n,
sameOldFace: r
} : void 0
},
_filterSimilarFaceMaterialInfoByCurves(e, t, o, n, r) {

    var a, s;
    const c = [],
    d = (e, t) => {

        const o = l.MathAlg.CalculateOverlap.curve2ds(e, t);
        return 1   == =  o.length  &&  o[0].isSameDirection  &&  o[0].range1.getLength()  >=  1e-4  &&  o[0].range2.getLength()  >=  1e-4
    },
h = r ? (new l.Vector2).subtract(r) : new l.Vector2;
if (!h.equals(l.Vector2.O())) {

    const t = new Set(o),
    r = new Set(n);
    n.forEach((e => {

        const i = o.find((o => {

            if (!t.has(o)) return !1;
            const i = new l.Loop(e.outer),
            n = new l.Loop(o.worldRawPath2d.outer);
            return l.MathAlg.PositionJudge.loopToLoop(i, n)   == =  l.MathAlg.LoopLoopPositonType.EQUAL
        }));
    i  &&  (t.delete(i), r.delete(e))
}));
const u = Array.from(t),
g = new l.Loop(e.map((e => e.clone().translate(h)))),
p = u.find((e => {

    const t = new l.Loop(e.worldRawPath2d.outer);
    return l.MathAlg.PositionJudge.loopToLoop(g, t)   == =  l.MathAlg.LoopLoopPositonType.EQUAL
}));
p instanceof i.Floor ? c.push({

    face: p,
    overlaps: g.getAllCurves(),
    material: null   == =  (a = p.material)  ||  void 0   == =  a ? void 0 : a.cloneDeep(),
    slabId: null   == =  (s = p.parent.slabBuilder.faceMap.get(p.id))  ||  void 0   == =  s ? void 0 : s.masterId,
    sameOldFace: void 0,
    roomType: p.roomType,
    roomName: p.roomTypeDisplayName
}) : u.forEach((e => {

var t, o;
e instanceof i.Floor  &&  e.worldRawPath2d.outer.some((e => g.getAllCurves().some((t => d(e, t)))))  &&  c.push({

    face: e,
    overlaps: g.getAllCurves().filter((t => e.worldRawPath2d.outer.some((e => d(e, t))))),
    material: null   == =  (t = e.material)  ||  void 0   == =  t ? void 0 : t.cloneDeep(),
    slabId: null   == =  (o = e.parent.slabBuilder.faceMap.get(e.id))  ||  void 0   == =  o ? void 0 : o.masterId,
    sameOldFace: void 0,
    roomType: e.roomType,
    roomName: e.roomTypeDisplayName
})
}));
const f = c.sort(((e, t) => t.overlaps.length - e.overlaps.length))[0];
if ((null  ==  f ? void 0 : f.material)  &&  (null  ==  f ? void 0 : f.slabId)) return {

    m: f.material,
    slabId: f.slabId,
    sameOldFace: f.sameOldFace,
    roomType: f.roomType,
    roomName: f.roomName
}
}
o.forEach((o => {

    var n, r;
    if (o instanceof i.Floor  &&  o.worldRawPath2d.outer.some((t => e.some((e => d(t, e)))))) {

        const i = new l.Loop(o.worldRawPath2d.outer),
        a = new l.Loop(e),
        s = i.getAllCurves().every((e => a.getAllCurves().some((t => l.MathAlg.PositionJudge.curveCurveOverlap(e, t)   == =  l.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP))));
        let h = t.length   == =  o.worldRawPath2d.holes.length;
        h  &&  (h = o.worldRawPath2d.holes.every((e => {

            const o = new l.Loop(e);
            return t.some((e => {

                const t = new l.Loop(e);
                return l.MathAlg.PositionJudge.loopToLoop(o, t)   == =  l.MathAlg.LoopLoopPositonType.EQUAL
            }))
    }))), c.push({

    face: o,
    overlaps: e.filter((e => o.worldRawPath2d.outer.some((t => d(t, e))))),
    material: null   == =  (n = o.material)  ||  void 0   == =  n ? void 0 : n.cloneDeep(),
    slabId: null   == =  (r = o.parent.slabBuilder.faceMap.get(o.id))  ||  void 0   == =  r ? void 0 : r.masterId,
    sameOldFace: s  &&  h ? o : void 0,
    roomType: o.roomType,
    roomName: o.roomTypeDisplayName
})
}
}));
const u = c.sort(((e, t) => t.overlaps.length - e.overlaps.length))[0];
return (null  ==  u ? void 0 : u.material)  &&  (null  ==  u ? void 0 : u.slabId) ? {

    m: u.material,
    slabId: u.slabId,
    sameOldFace: u.sameOldFace,
    roomType: u.roomType,
    roomName: u.roomName
} : void 0
},
_generateOutdoorTopFace(e, t, o) {

    const i = HSCore.Model.SlabFaceType.top,
    n = HSCore.Doc.getDocManager().activeDocument.scene.outdoorLayer,
    r = n.slabBuilder;
    let s = e.outer;
    const c = e.holes,
    d = new l.Loop(e.outer);
    d.isAnticlockwise()  ||  (s = d.reversed().toPath(), a.SlabUtil._reverseRegions([e]));
    const h = this._filterSimilarFaceMaterialInfo(s, c, t),
    u = h ? h.m : void 0,
    g = h ? n.slabs[h.slabId] : void 0,
    p = h ? h.sameOldFace : void 0;
    if (e.slab = o, p) r.updateOutdoorFace(p.id, {

        id: o.id,
        type: i
    }), e.newFace = !1, e.oldSlab = g;
else {

    const t = this._createOutdoorFace(e, i, u);
    n.addChild(t), r.addOutdoorFace(t, {

        id: o.id,
        type: i
    }), e.newFace = !0
}
},
_generateOutdoorTopFaceByCurves(e, t, o, i, n, r) {

    var s;
    const c = HSCore.Model.SlabFaceType.top,
    d = HSCore.Doc.getDocManager().activeDocument.scene.outdoorLayer,
    h = d.slabBuilder;
    let u = e.outer;
    const g = e.holes,
    p = new l.Loop(e.outer);
    p.isAnticlockwise()  ||  (u = p.reversed().getAllCurves(), a.SlabUtil._reverseRegions([e]));
    const f = this._filterSimilarFaceMaterialInfoByCurves(u, g, t, n, r),
    m = f ? f.m : void 0,
    y = f ? d.slabs[f.slabId] : void 0,
    _ = f ? f.sameOldFace : void 0,
    C = null  ==  f ? void 0 : f.roomType,
    S = null  ! ==   (s = null  ==  f ? void 0 : f.roomName)  &&  void 0  ! ==   s ? s : "";
    if (e.slab = o, _) h.updateOutdoorFace(_.id, {

        id: o.id,
        type: c
    }), e.newFace = !1, e.oldSlab = y;
else {

    const t = i.topFace,
    n = this._createOutdoorFaceByBrepFace(t, c, m);
    n.roomType = C, n.roomTypeDisplayName = S, d.addChild(n), h.addOutdoorFace(n, {

        id: o.id,
        type: c
    }), e.newFace = !0
}
},
_generateOutdoorSideFace(e, t) {

    const o = HSCore.Model.SlabFaceType.side,
    i = HSCore.Doc.getDocManager().activeDocument.scene.outdoorLayer,
    n = i.slabBuilder;
    e.getAllCurves().map((e => e.reverse())).map((e => ({

        outer: [{

                x: e.getStartPt().x,
                y: e.getStartPt().y,
                z: 0
            }, {

            x: e.getEndPt().x,
            y: e.getEndPt().y,
            z: 0
        }, {

        x: e.getEndPt().x,
        y: e.getEndPt().y,
        z: -t.thickness
    }, {

    x: e.getStartPt().x,
    y: e.getStartPt().y,
    z: -t.thickness
}],
holes: []
}))).map((e => this._createOutdoorFace(e, o))).forEach((e => {

i.addChild(e), n.addOutdoorFace(e, {

    id: t.id,
    type: o
})
}))
},
_generateOutdoorSideFaceByCurves(e, t, o) {

    e.isAnticlockwise()  ||  e.reverse();
    const i = HSCore.Model.SlabFaceType.side,
    n = HSCore.Doc.getDocManager().activeDocument.scene.outdoorLayer,
    r = n.slabBuilder;
    e.getAllCurves().map(((e, t) => {

        var n;
        const r = null   == =  (n = o.sideFaces[0])  ||  void 0   == =  n ? void 0 : n[t];
        return r ? this._createOutdoorFaceByBrepFace(r, i) : null
    })).filter((e => !!e)).forEach((e => {

    n.addChild(e), r.addOutdoorFace(e, {

        id: t.id,
        type: i
    })
}))
},
_generateOutdoorBottomFace(e) {

    const t = this._copyRegion(e),
    o = HSCore.Model.SlabFaceType.bottom,
    i = HSCore.Doc.getDocManager().activeDocument.scene.outdoorLayer,
    n = i.slabBuilder;
    new l.Loop(t.outer).isAnticlockwise()  &&  a.SlabUtil._reverseRegions([t]), [t.outer].concat(t.holes).forEach((e => e.forEach((e => {

        e.z = -t.slab.thickness
    }))));
const r = this._createOutdoorFace(t, o);
i.addChild(r), n.addOutdoorFace(r, {

    id: t.slab.id,
    type: o
})
},
_generateOutdoorBottomFaceByCurves(e, t, o) {

    const i = this._copyRegionByCurves(e);
    if (!i.slab) return;
    const n = HSCore.Model.SlabFaceType.bottom,
    r = HSCore.Doc.getDocManager().activeDocument.scene.outdoorLayer,
    s = r.slabBuilder;
    new l.Loop(i.outer).isAnticlockwise()  &&  a.SlabUtil._reverseRegions([i]);
    const c = o.bottomFace,
    d = this._createOutdoorFaceByBrepFace(c, n);
    r.addChild(d), s.addOutdoorFace(d, {

        id: i.slab.id,
        type: n
    })
},
_copyRegion: e => ({

    outer: e.outer.map((e => ({

        x: e.x,
        y: e.y,
        z: e.z
    }))),
holes: e.holes.map((e => e.map((e => ({

    x: e.x,
    y: e.y,
    z: e.z
}))))),
slab: e.slab,
oldSlab: e.oldSlab,
newFace: e.newFace
}),
_copyRegionByCurves: e => ({

    outer: e.outer.map((e => e.clone())),
    holes: e.holes.map((e => e.map((e => e.clone())))),
    slab: e.slab,
    oldSlab: e.oldSlab,
    newFace: e.newFace
}),
_refreshOldBottomFaces(e) {

    const t = e.slab,
    o = e.oldSlab,
    i = HSCore.Doc.getDocManager().activeDocument.scene.outdoorLayer.slabBuilder,
    n = new Map;
    for (const [e, t] of i.faceMap) o  &&  t.masterId   == =  o.id  &&  t.type   == =  HSCore.Model.SlabFaceType.bottom  &&  n.set(e, {

        topoKey: "",
        isAux: t.isAux,
        linkSlabInfo: {

            id: t.masterId,
            type: t.type
        }
});
for (const [e, o] of n) i.updateOutdoorFace(e, {

    id: t.id,
    type: o.linkSlabInfo.type
}, o.topoKey, o.isAux)
},
_setFaceMixpaintMaterial(e, t) {

    const o = e.rawPath2d;
    let i;
    const n = new u.MixPaveApi;
    if (HSCore.Paint.MaterialUtil.isMixPaintMaterial(t)) i = t.mixpaint.mixPave, (new u.RegionApi).setPath(i.regions[0], o);
    else {

        i = n.createMixPave();
        const e = i.backgroundMaterial.seekId;
        n.addRegion(i, o, void 0, e)
    }
t.mixpaint = new g.MixPaint, t.mixpaint.mixPave = i, e.material = t.cloneDeep(), e.material.mixpaint.faceEntity = e
},
_cleanOutDoorFacesBySlab() {

    const e = HSCore.Doc.getDocManager().activeDocument.scene.outdoorLayer,
    t = e.slabBuilder,
    o = Array.from(Object.keys(e.slabs));
    for (const [e, i] of t.faceMap) o.includes(i.masterId)  ||  t.removeOutdoorFace(e)
}
});
t.SlabUtil = y
}

/**
 * Module: SlabUtil
 * Original ID: 3565
 * Exports: SlabUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SlabUtil = void 0;
const i = o(61009),
n = o(41464),
r = o(386),
a = o(82625),
s = o(11502),
l = o(59145),
c = o(62412),
d = o(82400),
h = o(40747),
u = o(41861);
t.SlabUtil = {

    getUnclosedPath: e => !Array.isArray(e)  ||  e.length < 3 ? e : e[0]   == =  e[e.length - 1] ? e.slice(0, -1) : e,
    _getLayerOutBound(e, t) {

        const o = e.getRootLoops().map((e => e.loopPath.reverse())),
        i = t.getRootLoops().map((e => e.loopPath.reverse()));
        if (i.length < 1  ||  o.length < 1) return o.concat(i);
        const n = {

            operation: HSCore.Util.Collision.ClipType.union,
            subject_fillType: HSCore.Util.Collision.PolyFillType.nonZero,
            clip_fillType: HSCore.Util.Collision.PolyFillType.nonZero
        },
    r = o.concat(i);
    if (1   == =  r.length) return r;
    {

        let e = [];
        return r.forEach((t => {

            const o = [t];
            e = HSCore.Util.Collision.ClipPolygon(o, e, n)
        })),
    e
}
},
updateLayersSlabAfterWallChanged(e, o) {

    const i = t.SlabUtil.getLayerSlabAutoRegions(e),
    {

        underLayer: n,
        nextLayer: r,
        underLayerLoops: a,
        nextLayerLoops: s,
        thisLayerLoops: l
    } = i;
let c,
d;
o ? (c = t.SlabUtil._getSlabUpdateRegions(o.floorSlabRegions, o.floorSlabAutoRegions, i.floorSlabAutoRegions), d = t.SlabUtil._getSlabUpdateRegions(o.ceilingSlabRegions, o.ceilingSlabAutoRegions, i.ceilingSlabAutoRegions)) : (c = i.floorSlabAutoRegions, d = i.ceilingSlabAutoRegions),
this._updateLayerFloorSlabs(e, c, l, a, n),
r  &&  this._updateLayerFloorSlabs(r, d, s, l, e)
},
_isValidRoomLoop(e, t, o) {

    const i = {

        operation: HSCore.Util.Collision.ClipType.diff,
        subject_fillType: HSCore.Util.Collision.PolyFillType.nonZero,
        clip_fillType: HSCore.Util.Collision.PolyFillType.nonZero
    },
n = [];
for (const e of t.boundEdgeIds) {

    const t = o.children[e];
    if (!t) continue;
    const i = t.unshelveredWallGeometry();
    !i  ||  i.length < 3  ||  n.push({

        outer: i,
        holes: []
    })
}
const r = HSCore.Util.Collision.ClipFaces(e, n, i);
return r  &&  r.length > 0
},
updateLayerSlabs(e) {

    const o = c.LoopUtil.getLayerWallLoops(e),
    i = HSCore.Util.Layer.getUnderLayer(e),
    n = c.LoopUtil.getLayerWallLoops(i),
    r = t.SlabUtil._getLayerRoomLoops(e, o),
    a = t.SlabUtil._getLayerRoomLoops(i, n),
    s = t.SlabUtil._getLayerOutBound(o, n),
    l = new Map,
    d = Object.values(e.floorSlabs);
    s.forEach((e => {

        const t = function (e, t) {

            return t.find((t => HSCore.Util.Math.isPolygonOverlapped(e, t.baseProfile.toPolygon())))
        }(e, d);
    t  &&  d.xRemove(t), l.set(e, t)
}));
const h = this._getInsertArcWallPoints(e, i);
for (const [o, i] of l)
if (i) t.SlabUtil._updateSlabAndFaces(i, o, r, a, h);
else {

    const i = t.SlabUtil._createLayerFloorSlab(e, o, r, a, h);
    l.set(o, i)
}
const u = Array.from(l.values());
e.setFloorSlabs(u),
i  &&  i.setCeilingSlabs(u);
const g = Object.values(e.walls),
p = HSCore.Util.Wall.getWallsPoints(g),
f = Object.values(e.floorSlabs);
if (t.SlabUtil._updateSlabsProfileAssociations(f, p, g), t.SlabUtil._updateSlabFaceVerticesAssociations(f, HSCore.Model.SlabFaceType.top, p, g), i) {

    const e = Object.values(i.walls),
    o = HSCore.Util.Wall.getWallsPoints(e);
    t.SlabUtil._updateSlabFaceVerticesAssociations(f, HSCore.Model.SlabFaceType.bottom, o, e)
}
},
updateCeilingLayerSlabs(e, o) {

    if (!o) return;
    const i = HSCore.Util.Loop.getLayerWallLoops(o),
    n = HSCore.Util.Loop.getLayerWallLoops(void 0),
    r = t.SlabUtil._getLayerOutBound(i, n),
    a = {

        layer: void 0,
        roomLoops: []
    },
s = t.SlabUtil._getLayerRoomLoops(o, i),
l = Object.values(e.floorSlabs),
c = new Map,
d = this._getInsertArcWallPoints(e, o);
r.forEach((o => {

    let i = l.find((e => HSCore.Util.Math.isPolygonOverlapped(o, e.baseProfile.toPolygon())));
    if (i  ||  (i = l.length > 0 ? l[0] : void 0), i) l.xRemove(i), t.SlabUtil._updateSlabAndFaces(i, o, a, s, d), c.set(o, i);
    else {

        const i = t.SlabUtil._createLayerFloorSlab(e, o, a, s, d);
        c.set(o, i)
    }
}));
const h = Array.from(c.values());
e.setFloorSlabs(h),
o  &&  o.setCeilingSlabs(h);
const u = Object.values(o.walls),
g = HSCore.Util.Wall.getWallsPoints(u);
t.SlabUtil._updateSlabsProfileAssociations(Object.values(o.floorSlabs), g, u)
},
_updateVertexAssociation(e, t) {

    const o = HSCore.Doc.getDocManager().associationManager,
    a = o.getEntityByTarget(e, !1);
    if (a  ! ==   t  &&  (a  &&  o.removeAssociation(a.ID, e), t)) {

        let a;
        (t instanceof n.Wall  ||  t instanceof i.Edge)  &&  (a = HSConstants.ModelClass.PointOnLineAssociation),
        t instanceof r.Vertex  &&  (a = HSConstants.ModelClass.PointOnPointAssociation),
        o.addAssociation(t, e, a)
    }
},
_updateVertexAssociationToWalls(e, o, i) {

    for (const n of e) {

        let e;
        for (const t of o)
        if (l.isSamePoint(n, t)) {

            e = t;
            break
        }
    if (!e)
    for (const t of i)
    if (HSCore.Util.Wall.isPointOnWall(t, n)) {

        e = t;
        break
    }
t.SlabUtil._updateVertexAssociation(n, e)
}
},
_updateSlabsProfileAssociations(e, o, i) {

    const n = [];
    for (const t of e) n.xPushCollection(t.baseProfile.getLoopVertices());
    t.SlabUtil._updateVertexAssociationToWalls(n, o, i)
},
_getRegions(e, o, i, n) {

    const r = [],
    {

        roomLoops: a,
        layer: s
    } = o,
l = {

    outer: e,
    holes: []
},
c = a.map((e => ({

    outer: e.loopPath,
    holes: Array.from(e.children).map((e => e.loopPath)),
    roomLoop: e
})));
if (c.length > 0) {

    c.forEach((e => {

        const o = {

            operation: HSCore.Util.Collision.ClipType.inter,
            subject_fillType: HSCore.Util.Collision.PolyFillType.positive,
            clip_fillType: HSCore.Util.Collision.PolyFillType.positive
        },
    i = HSCore.Util.Collision.ClipFaces([l], [e], o);
    !i  ||  i.length < 1  ||  t.SlabUtil._isValidRoomLoop(i, e.roomLoop, s)  &&  (i.forEach((t => {

        t.roomLoop = e.roomLoop
    })), r.xPushCollection(i))
}));
const e = {

    operation: HSCore.Util.Collision.ClipType.diff,
    subject_fillType: HSCore.Util.Collision.PolyFillType.positive,
    clip_fillType: HSCore.Util.Collision.PolyFillType.positive
},
o = HSCore.Util.Collision.ClipFaces([l], c, e);
r.xPushCollection(o)
} else r.push(l);
return r.forEach((e => {

    n  &&  n(e.outer)
})),
r.forEach((e => {

    [e.outer].concat(e.holes).forEach((e => e.forEach((e => {

        e.z = i
    }))))
})),
r
},
_reverseRegions(e) {

    e.forEach((e => {

        e.outer.reverse(), e.holes.forEach((e => e.reverse()))
    }))
},
_createLayerFloorSlab(e, o, i, n, r) {

    const a = e   == =  HSCore.Doc.getDocManager().activeDocument.scene.outdoorLayer ? HSConstants.Constants.DEFAULT_OUTDOORFLOOR_MATERIAL : void 0,
    s = this._createSlabAndFaces(o, e.slabThickness, a, i, n, r),
    l = Object.values(e.walls),
    c = HSCore.Util.Wall.getWallsPoints(l);
    return t.SlabUtil._updateSlabsProfileAssociations([s], c, l),
    s
},
_createSlabAndFaces(e, o, i, n, r, a) {

    const s = c.LoopUtil.createModelLoop(e),
    l = HSCore.Model.Slab.create(s, 0, o);
    if (!i) {

        const o = HSCore.Model.SlabFaceType.top;
        t.SlabUtil._getRegions(e, n, l.thickness / 2, a).map((e => t.SlabUtil._createFaceFromRegion(e, o, i)))
    } {

    const o = HSCore.Model.SlabFaceType.bottom,
    i = t.SlabUtil._getRegions(e, r, -l.thickness / 2, a);
    t.SlabUtil._reverseRegions(i),
    i.map((e => t.SlabUtil._createFaceFromRegion(e, o, void 0)))
}
return l
},
_updateSlabAndFaces(e, o, i, n, r) {

    t.SlabUtil._updateSlabProfile(e, o)  &&  t.SlabUtil._updateSlabSideFaces(e),
    t.SlabUtil._updateSlabTopBottomFaces(e, HSCore.Model.SlabFaceType.top, i, r),
    t.SlabUtil._updateSlabTopBottomFaces(e, HSCore.Model.SlabFaceType.bottom, n, r)
},
_updateSlabProfile(e, t) {

    const o = HSCore.Doc.getDocManager().associationManager;
    return e.baseProfile  &&  HSCore.Util.Loop.updateLoopPoints(e.baseProfile, t) ? (e.baseProfile.getLoopVertices().forEach((e => {

        o.updateAssociation(e)
    })), e.baseProfile.forEachCoEdge((e => {

    o.updateAssociation(e.edge)
})), !1) : (e.baseProfile = c.LoopUtil.createModelLoop(t), !0)
},
_updateSlabSideFaces(e) {

    const t = HSCore.Doc.getDocManager().associationManager,
    o = e.baseProfile.getLoopVertices(),
    i = o.map((o => {

        const i = r.Vertex.create(o.x, o.y, e.height + .5 * e.thickness);
        return t.addAssociation(o, i, HSConstants.ModelClass.PointOnPointAssociation), i
    })),
n = o.slice();
n.reverse();
const l = n.map((o => {

    const i = r.Vertex.create(o.x, o.y, e.height - .5 * e.thickness);
    return t.addAssociation(o, i, HSConstants.ModelClass.PointOnPointAssociation), i
})),
c = Object.values(e.getFaces(HSCore.Model.SlabFaceType.side)),
d = o.length,
h = l.slice();
h.reverse();
const u = [];
o.forEach(((e, t) => {

    const o = (t + 1) % d,
    n = [h[t], h[o], i[o], i[t]];
    let r = function (e) {

        for (const t of c)
        if (HSCore.Util.Math.isSamePoint(e[0], t.outerLoop.lastVertex)) return t;
        if (c.length > 0) return c[0]
    }(n);
if (r) c.xRemove(r), r.updateOuterLoopByPoints(n);
else {

    const e = s.Loop.createFromPoints(n);
    r = a.Face.create([], e, HSConstants.Constants.DEFAULT_WALL_WHITE_PAINT)
}
u.push(r)
})),
e.setFaces(HSCore.Model.SlabFaceType.side, u)
},
_getLayerRoomLoops: (e, t) => ({

    layer: e,
    roomLoops: t ? t.getCCWLoops() : []
}),
updateLayerSlabFaces(e) {

    const o = HSCore.Doc.getDocManager().activeDocument.scene.outdoorLayer;
    let i;
    if (o   == =  e) {

        const e = d.LayerUtil.getLayerProfileEdges(o);
        i = c.LoopUtil.getLoopFinder(e)
    } else i = c.LoopUtil.getLayerWallLoops(e);
const n = c.LoopUtil.getLayerWallLoops(e.prev),
r = t.SlabUtil._getLayerRoomLoops(e, i),
a = t.SlabUtil._getLayerRoomLoops(e.prev, n),
s = this._getInsertArcWallPoints(e, e.prev);
Object.values(e.floorSlabs).forEach((e => {

    t.SlabUtil._updateSlabSideFaces(e), t.SlabUtil._updateSlabTopBottomFaces(e, HSCore.Model.SlabFaceType.top, r, s), t.SlabUtil._updateSlabTopBottomFaces(e, HSCore.Model.SlabFaceType.bottom, a, s)
}))
},
_updateSlabTopBottomFaces(e, o, i, n) {

    let r = [];
    const a = e.baseProfile.toPolygon(!1);
    if (a  &&  a.length > 2) {

        const s = o   == =  HSCore.Model.SlabFaceType.top ? e.thickness / 2 : -e.thickness / 2;
        r = t.SlabUtil._getRegions(a, i, s, n)
    }
o   == =  HSCore.Model.SlabFaceType.bottom  &&  t.SlabUtil._reverseRegions(r);
const s = Object.values(e.getFaces(o));
if (o   == =  HSCore.Model.SlabFaceType.top) {

    const e = s.filter((e => {

        let t = !1;
        return e.outerLoop.forEachCoEdge((e => !!e.edge.isSplitEdge  &&  (t = !0, !0))), t
    })),
t = new Set;
e.forEach((e => {

    let o = e.getOuterLoopPolygon();
    if (!o) return;
    if (o.splice(o.length - 1), o = c.LoopUtil.cleanupLoopArray(o, l.isSamePoint), c.LoopUtil.isSelfIntersect(o)) return;
    const i = HSCore.Util.Collision.offsetPolygon(o, -.001);
    !i  ||  i.length  <=  2  ||  r.some((o => !!l.isPolygonInSidePolygon(i, o.outer)  &&  (o.splitFaces = o.splitFaces  ||  [], o.splitFaces.push(e), t.add(o), !0)))
}));
const o = {

    operation: HSCore.Util.Collision.ClipType.xor,
    subject_fillType: HSCore.Util.Collision.PolyFillType.positive,
    clip_fillType: HSCore.Util.Collision.PolyFillType.positive
};
t.forEach((e => {

    if (!e.splitFaces) return;
    const t = e.splitFaces.map((e => ({

        outer: (e.getOuterLoopPolygon()  ||  []).map(GeLib.VectorUtils.toTHREEVector3),
        holes: [],
        roomLoop: {

            boundEdgeIds: e.outerLoop.getLoopEdges().map((e => e.id))
        },
    isSplitFace: !0
}))),
i = HSCore.Util.Collision.ClipFaces([e], t, o);
i  &&  0  ! ==   i.length  ||  (r.xRemove(e), r = t.concat(r))
}))
}
const d = new Map;
r.forEach((e => {

    if (!d.get(e)) {

        const t = function (e, t) {

            const o = e.roomLoop ? e.roomLoop.boundEdgeIds : void 0;
            if (o) return t.find((e => {

                const t = e.roomInfo ? e.roomInfo.boundWalls : void 0;
                return !(!t  ||  !c.LoopUtil.isSameLoop(o, t))
            }))
    }(e, s);
t  &&  s.xRemove(t), d.set(e, t)
}
})),
r.forEach((e => {

    if (!d.get(e)) {

        const t = function (e, t) {

            return t.find((t => {

                if (t instanceof HSCore.Model.Floor  ||  t instanceof HSCore.Model.Ceiling) {

                    if (!e.roomLoop) return
                } else if (e.roomLoop) return;
            const o = t.getOuterLoopPolygon()  ||  [],
            i = HSCore.Util.Collision.OffsetPolygon([o], -.001);
            return HSCore.Util.Math.isPolygonOverlapped(i[0], e.outer)
        }))
}(e, s);
t  &&  s.xRemove(t), d.set(e, t)
}
})),
s.forEach((t => {

    e.removeFace(o, t)
}));
for (let [i, n] of d) n ? i.isSplitFace ? i.isSplitFace  &&  n.outerLoop.forEachCoEdge((e => {

    e.edge.isSplitEdge  &&  e.edge._invalidateSubgraph()
})) : t.SlabUtil._updateFaceRegion(n, o, i) : (n = t.SlabUtil._createFaceFromRegion(i, o, void 0), e.addFace(o, n))
},
_getFaceVertexAssociation(e, t, o, i, n) {

    for (const o of t)
    if (l.isSamePoint(e, o)) return o;
    for (const t of o)
    if (HSCore.Util.Edge.isPointOnEdge(t, e)) return t;
    for (const t of i)
    if (l.isSamePoint(e, t)) return t;
    for (const t of n)
    if (HSCore.Util.Wall.isPointOnWall(t, e)) return t
},
_updateSlabFaceVerticesAssociations(e, o, i, n) {

    for (const r of e) {

        const e = r.baseProfile.getLoopEdges(),
        a = r.baseProfile.getLoopVertices(),
        s = new Set,
        l = Object.values(r.getFaces(o));
        for (const e of l) {

            for (const t of e.getOuterLoopVertices()) s.add(t);
            const t = Object.values(e.innerLoops);
            for (const e of t)
            for (const t of e.getLoopVertices()) s.add(t)
        }
    for (const o of s) {

        const r = t.SlabUtil._getFaceVertexAssociation(o, a, e, i, n);
        t.SlabUtil._updateVertexAssociation(o, r)
    }
}
},
_createFaceFromRegion(e, t, o) {

    let i;
    const n = c.LoopUtil.createModelLoop(e.outer),
    r = e.holes.map(c.LoopUtil.createModelLoop);
    if (t   == =  HSCore.Model.SlabFaceType.top) o = e.roomLoop ? o  ||  HSConstants.Constants.DEFAULT_FLOOR_MATERIAL : HSConstants.Constants.DEFAULT_WALL_WHITE_PAINT,
    e.roomLoop ? (i = HSCore.Model.Floor.create(r, n, o), e.roomLoop.material  &&  (i.material = e.roomLoop.material.clone())) : i = HSCore.Model.Face.create(r, n, o);
    else if (t   == =  HSCore.Model.SlabFaceType.bottom) {

        const t = e.roomLoop ? HSConstants.Constants.DEFAULT_CEILING_MATERIAL : HSConstants.Constants.DEFAULT_WALL_WHITE_PAINT;
        i = e.roomLoop ? HSCore.Model.Ceiling.create(r, n, t) : HSCore.Model.Face.create(r, n, t),
        e.roomLoop  &&  e.roomLoop.material  &&  (i.material = e.roomLoop.material.clone())
    } else i = HSCore.Model.Face.create(r, n, HSConstants.Constants.DEFAULT_WALL_WHITE_PAINT);
return i
},
_updateFaceRegion(e, t, o) {

    HSCore.Util.Face.updateIsolateFace(e, o.outer, o.holes),
    o.roomLoop ? (e.roomInfo = {

        boundWalls: o.roomLoop.boundEdgeIds
    }, e.material  &&  e.material.seekId  !=  HSConstants.Constants.DEFAULT_WALL_WHITE_PAINT.seekId  ||  t  ! ==   HSCore.Model.SlabFaceType.top  ||  (e.material = h.Material.create(HSConstants.Constants.DEFAULT_FLOOR_MATERIAL))) : e.roomInfo = void 0
},
_updateSlabEdgesWallCurve(e, t, o, i) {

    function n(e) {

        let n = !0;
        return !!i.has(e.id)  ||  (e.forEachCoEdge((e => {

            const i = e.edge;
            if (!i) return void u.Logger.console.assert(!1, `invalid ${
                e.tag
            }`);
        if (o.has(i.id)) return;
        let r;
        if (n = !1, HSCore.Util.Math.isSamePoint(i.from, t.from)  &&  HSCore.Util.Math.isSamePoint(i.to, t.to)) r = t.curve ? t.curve.clone() : void 0;
        else {

            if (!HSCore.Util.Math.isSamePoint(i.from, t.to)  ||  !HSCore.Util.Math.isSamePoint(i.to, t.from)) return;
            r = t.curve ? t.curve.reverseClone() : void 0
        }
    r  &&  i.changeToArcEdge(r.center, r.clockwise), o.set(i.id, !0)
})), n  &&  i.set(e.id, n), n)
}
const r = n(e.baseProfile);
let a = !0,
s = !1;
return e.forEachFace((e => {

    const t = n(e.outerLoop);
    let o = !0;
    Object.values(e.innerLoops).forEach((e => {

        n(e)  ||  (o = !1)
    })), t  &&  o  ||  (a = !1)
})),
r  &&  a  &&  (s = !0),
s
},
_getSlabUpdateRegions(e, t, o) {

    const i = {

        operation: HSCore.Util.Collision.ClipType.diff,
        subject_fillType: HSCore.Util.Collision.PolyFillType.positive,
        clip_fillType: HSCore.Util.Collision.PolyFillType.positive
    },
n = HSCore.Util.Collision.ClipFaces(t, o, i),
r = HSCore.Util.Collision.ClipFaces(o, t, i);
if (r  &&  r.length > 0) {

    const t = {

        operation: HSCore.Util.Collision.ClipType.union,
        subject_fillType: HSCore.Util.Collision.PolyFillType.positive,
        clip_fillType: HSCore.Util.Collision.PolyFillType.positive
    };
e = HSCore.Util.Collision.ClipFaces(e, r, t)
}
return e  &&  e.length > 0  &&  n  &&  n.length > 0  &&  (e = HSCore.Util.Collision.ClipFaces(e, n, i)),
e
},
_getSlabRegions: e => e.map((e => ({

    outer: e.baseProfile.toPolygon(!1),
    holes: []
}))),
getLayerSlabAutoRegions(e) {

    const o = c.LoopUtil.getLayerWallLoops(e),
    i = HSCore.Util.Layer.getUnderLayer(e),
    n = c.LoopUtil.getLayerWallLoops(i),
    r = HSCore.Util.Layer.getNextLayer(e),
    a = c.LoopUtil.getLayerWallLoops(r),
    s = t.SlabUtil._getSlabRegions(Object.values(e.floorSlabs)),
    l = t.SlabUtil._getSlabRegions(Object.values(e.ceilingSlabs)),
    d = t.SlabUtil._getLayerOutBound(o, n),
    h = t.SlabUtil._getLayerOutBound(o, a);
    return {

        floorSlabAutoRegions: d.map((e => ({

            outer: e,
            holes: []
        }))),
    ceilingSlabAutoRegions: h.map((e => ({

        outer: e,
        holes: []
    }))),
floorSlabRegions: s,
ceilingSlabRegions: l,
underLayer: i,
nextLayer: r,
underLayerLoops: n,
nextLayerLoops: a,
thisLayerLoops: o
}
},
_getInsertArcWallPoints(e, t) {

    const o = e ? Object.values(e.walls) : [],
    i = t ? Object.values(t.walls) : [],
    n = o.concat(i),
    r = new Set;
    return n.forEach((e => {

        HSCore.Util.Wall.isArcWall(e)  &&  (r.add(e.from), r.add(e.to))
    })),
e => {

    for (const t of r) {

        const o = HSCore.Util.Polygon.getPointIndexPosOnPolygon(t, e);
        if (!o) continue;
        const {

            indexPos: i,
            distance: n
        } = o;
    n < l.defaultTolerance  &&  i > Math.floor(i)  &&  e.xInsert(Math.floor(i) + 1, {

        x: t.x,
        y: t.y
    })
}
}
},
_updateLayerFloorSlabs(e, o, i, n, r) {

    const a = Object.values(e.floorSlabs),
    s = t.SlabUtil._getLayerRoomLoops(e, i),
    c = t.SlabUtil._getLayerRoomLoops(r, n),
    d = new Map;
    o.forEach((e => {

        const t = function (e, t) {

            return t.find((t => HSCore.Util.Math.isPolygonOverlapped(e, t.baseProfile.toPolygon())))
        }(e.outer, a);
    t  &&  a.xRemove(t), d.set(e, t)
}));
const h = this._getInsertArcWallPoints(e, r);
for (const [o, i] of d) {

    const n = l.simplifyPolygon(o.outer);
    if (h(n), i) t.SlabUtil._updateSlabAndFaces(i, n, s, c, h);
    else {

        const i = t.SlabUtil._createLayerFloorSlab(e, n, s, c, h);
        d.set(o, i)
    }
}
const u = Array.from(d.values());
e.setFloorSlabs(u),
r  &&  r.setCeilingSlabs(u);
const g = e ? Object.values(e.walls) : [],
p = r ? Object.values(r.walls) : [],
f = g.concat(p),
m = HSCore.Util.Wall.getWallsPoints(g);
if (t.SlabUtil._updateSlabsProfileAssociations(u, m, g), t.SlabUtil._updateSlabFaceVerticesAssociations(u, HSCore.Model.SlabFaceType.top, m, g), r) {

    const e = HSCore.Util.Wall.getWallsPoints(p);
    t.SlabUtil._updateSlabFaceVerticesAssociations(u, HSCore.Model.SlabFaceType.bottom, e, p)
}
u.forEach((e => {

    const o = new Map,
    i = new Map;
    for (const n of f)
    if (t.SlabUtil._updateSlabEdgesWallCurve(e, n, o, i)) break
}))
}
}
}

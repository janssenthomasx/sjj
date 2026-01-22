/**
 * Module: FaceUtil
 * Original ID: 98790
 * Exports: FaceUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FaceUtil = void 0;
const i = o(82400),
n = o(59145),
r = o(64144),
a = o(76233),
s = o(41464),
l = o(77181),
c = o(82625),
d = o(93611),
h = o(47264),
u = o(94828),
g = o(83663),
p = o(49234),
f = o(80601),
m = o(55256),
y = o(9690),
_ = o(11502),
C = o(30817),
S = o(81711),
P = o(49604),
E = o(85492),
M = o(83549),
v = o(64926),
b = o(34449),
T = o(73961),
x = o(93932),
I = o(39078),
w = o(74098),
D = o(4061),
H = o(20198),
O = o(62266),
L = o(40239),
F = {

    findFaceMidPoint(e) {

        if (!e  ||  !e.outerLoop) return;
        let t,
        o = e.outerLoop.root;
        if (o) {

            for (; o;) {

                if (n.isZero(o.from.z - o.to.z, .001)) {

                    t = o;
                    break
                }
            if (o = o.next, o   == =  e.outerLoop.rootEdge) break
        }
    return t ? t.middle : void 0
}
},
getHostFaceFromWall(e, t) {

    return this.findNearestWallFace(e, t)
},
findNearestWallFace(e, t) {

    if (!e  ||  !e.from  ||  !e.to) return;
    let o,
    i,
    r = [];
    return r = a.WallUtil.isLeftSide(e, t) ? Object.values(e.getFaces(s.WallFaceType.left)) : Object.values(e.getFaces(s.WallFaceType.right)),
    r.forEach((e => {

        const r = function (e) {

            const t = HSCore.Doc.getDocManager().geometryManager.getGeometryObject(e.id);
            if (!t) return;
            let o = t  &&  t.provider.getFacePath(e);
            if (o  &&  0  ! ==   o.length  ||  (o = e.getOuterLoopPolygon()), !o) return;
            const i = o[0],
            n = o.find((e => e.x  ! ==   i.x  ||  e.y  ! ==   i.y));
            return n ? new P.Line3(GeLib.VectorUtils.toTHREEVector3({

                x: i.x,
                y: i.y,
                z: 0
            }), GeLib.VectorUtils.toTHREEVector3({

            x: n.x,
            y: n.y,
            z: 0
        })) : void 0
}(e);
if (!r) return;
const a = n.getPerpendicularIntersect(t, r.start, r.end),
s = new n.Vec2(a.x - t.x, a.y - t.y).magnitude();
(!i  ||  s < i)  &&  (i = s, o = e)
})),
o
},
findNeighborFace(e) {

    const t = e.faceInfo,
    o = e => {

        const o = e.faceInfo;
        if (t  &&  o  &&  t.curve  &&  o.curve) {

            const i = m.MathAlg.CalculateIntersect.curve2ds(t.curve, o.curve);
            if (i[0]) return {

                face: e,
                intersected: i[0].point
            }
    }
};
return {

    pre: t  &&  t.prev ? o(t.prev) : void 0,
    next: t  &&  t.next ? o(t.next) : void 0
}
},
findCoplanarFaces(e) {

    const t = [],
    o = HSCore.Util.Face.getFaceType(e);
    if ("left"   == =  o  ||  "right"   == =  o) {

        const o = HSCore.Util.Layer.getEntityLayer(e);
        if (o) {

            const i = o.slabBuilder.roomRegions,
            n = e.getMaster();
            let r = [];
            i.length > 0  &&  n  &&  i.forEach((e => {

                e.linkWallIds.forEach((t => {

                    t   == =  n.id  &&  (r = e.linkWallIds)
                }))
        }));
    let a = [];
    r.length > 0  &&  r.forEach((e => {

        const t = o.walls[e];
        t  &&  (a = a.concat(t.faceList))
    }));
const s = e.wirePath.outer.find((e => Math.abs(e.getEndPt().z) < 1e-6  &&  Math.abs(e.getStartPt().z) < 1e-6)),
l = [];
a.length > 0  &&  a.forEach((t => {

    const o = HSCore.Util.Face.getFaceType(t);
    if ("left"   == =  o  ||  "right"   == =  o) {

        const o = t.wirePath.outer.find((e => Math.abs(e.getEndPt().z) < 1e-6  &&  Math.abs(e.getStartPt().z) < 1e-6));
        o  &&  s  &&  m.MathAlg.CurveCurveColinear.curve3ds(o, s)  &&  t  ! ==   e  &&  l.push(t)
    }
})),
t.push(e);
let c = l.length;
for (; c > 0;) {

    const e = l.length;
    for (let e = l.length - 1; e > -1; e--) {

        const o = l[e];
        if (o) {

            const i = o.wirePath.outer.find((e => Math.abs(e.getEndPt().z) < 1e-6  &&  Math.abs(e.getStartPt().z) < 1e-6));
            for (let n = 0; n < t.length; n++) {

                const r = t[n];
                if (r) {

                    const n = r.wirePath.outer.find((e => Math.abs(e.getEndPt().z) < 1e-6  &&  Math.abs(e.getStartPt().z) < 1e-6));
                    if (i  &&  n  &&  (i.getStartPt().equals(n.getEndPt())  ||  i.getStartPt().equals(n.getStartPt())  ||  i.getEndPt().equals(n.getStartPt())  ||  i.getEndPt().equals(n.getEndPt()))) {

                        t.push(o),
                        l.splice(e, 1),
                        c--;
                        break
                    }
            }
    }
}
}
c   == =  e  &&  (c = 0)
}
if (t.length > 0) {

    const o = t.findIndex((t => t.id   == =  e.id));
    o > -1  &&  t.splice(o, 1)
}
}
}
return t
},
isMoldingIntersectClipHole(e) {

    if (e  &&  e instanceof M.Baseboard) {

        const t = e.parent;
        if (t) return t.clipHoles.some((t => {

            const o = t.find((e => Math.abs(e.getEndPt().z) < 1e-6  &&  Math.abs(e.getStartPt().z) < 1e-6));
            return o  &&  e.topoPathers.some((e => {

                const t = e.getSweepPath();
                return t  &&  m.MathAlg.Intersect.curve3ds(o, t)
            }))
    }))
}
return !1
},
getRoomInfosByFace(e) {

    const t = [],
    o = HSCore.Util.Layer.getEntityLayer(e);
    return o ? (o.slabBuilder.roomInfos.forEach((e => {

        const i = new L.TgRoomInfo(e, o, new Map);
        t.push(i)
    })), t.filter((t => t.faces.includes(e)))) : []
},
getRoomInfosByWall(e) {

    if (e) {

        const t = [],
        o = e.getUniqueParent();
        if (o) return o.slabBuilder.roomInfos.forEach((e => {

            const i = new L.TgRoomInfo(e, o, new Map);
            t.push(i)
        })),
    t.filter((t => t.structures.includes(e)))
}
return []
},
getFloorWallFaceIn(e) {

    if (!e) return;
    const t = e.getUniqueParent();
    if (!t) return;
    const o = t.getUniqueParent();
    if (!(o instanceof d.Layer)) return;
    const i = this.findFaceMidPoint(e);
    if (!i) return;
    let n = [];
    return o.forEachFloorSlab((e => {

        const t = e.getFaces(u.SlabFaceType.top);
        t  &&  (n = n.concat(Object.values(t)))
    })),
n.find((e => this.isPointInFace(i, e, !0)))
},
isPointInFace(e, t, o = !1) {

    const {

        outer: i,
        holes: r
    } = this.getFacePolygon(t),
a = {

    x: e.x,
    y: e.y
};
return !!n.isPointInPolygonWithHoles(a, i, r, o)
},
getFacePolygon(e) {

    let t = [];
    const o = [];
    return e.outerLoop  &&  (t = e.outerLoop.toPolygon()  ||  []),
    e.innerLoops  &&  Object.values(e.innerLoops).forEach((e => {

        o.push(e.toPolygon())
    })),
{

    outer: t,
    holes: o
}
},
getHolesOnWallFace(e) {

    const t = e.getMaster();
    return t instanceof s.Wall ? HSCore.Util.Wall.getOpeningsOnWall(t).filter((t => this.isHoleOnWallFace(e, t))) : []
},
isHoleOnWallFace(e, t) {

    const o = e.getMaster();
    if (!(o instanceof s.Wall)) return !1;
    const i = o.getFaceType(e);
    if (i  ! ==   s.WallFaceType.left  &&  i  ! ==   s.WallFaceType.right) return !1;
    if (t.isFlagOn(HSCore.Model.EntityFlagEnum.removed)) return !1;
    const c = o.transDirection,
    d = e.getOuterLoopPolygon();
    if (!d  ||  d.length < 3) return !1;
    const h = new n.PlaneProjector(c, new P.Vector3(0, 0, 1), d[0]),
    u = d.map((e => h.to2D(e))),
    m = new P.Vector3(1, 0, 0),
    y = new P.Vector3(0, 0, 1),
    _ = a.WallUtil.getWallHeightRange(o),
    C = l.OpeningUtil.getOpeningHeightRange(t).base - _.base + t.ZSize / 2,
    S = function (e) {

        const o = r.ContentUtil.getOpeningCenterProfile(e);
        if (!o) return !1;
        const i = o.map((t => new P.Vector3(t.x, t.y, 0).applyAxisAngle(m, Math.PI / 2).applyAxisAngle(y, P.Math.degToRad(-e.rotation))));
        i.forEach((e => {

            const o = t.XScale,
            i = t.YScale,
            n = t.ZScale;
            e.x  *=  i, e.y  *=  o, e.z  *=  n, e.x  +=  t.x, e.y  +=  t.y, e.z  +=  C
        }));
    const n = i.map((e => h.to2D(e))),
    a = HSCore.Util.Collision.ClipPolygon([u], [n], {

        operation: HSCore.Util.Collision.ClipType.inter
    });
return !!(a  &&  a.length > 0)
};
if (t instanceof HSCore.Model.Opening  ||  t instanceof f.WindowHole  ||  t instanceof g.DHole  ||  t instanceof O.DOpening) {

    if (t instanceof HSCore.Model.Opening  &&  HSCore.Util.Content.isWallNiche(t)) {

        const e = HSCore.Util.Opening.getSnapFaceType(t);
        if (e  &&  i  ! ==   e  &&  t.thickness < o.width) return !1
    }
return S(t)
}
if (t instanceof p.ParametricWindow) {

    const e = Object.values(t.children).filter((e => e instanceof f.WindowHole));
    let o = !1;
    return e.forEach((e => {

        S(e)  &&  (o = !0)
    })),
o
}
return !1
},
findWallsLoopWithFloor(e) {

    if (!i.LayerUtil.getEntityLayer(e)) return;
    const t = HSCore.Doc.getDocManager().geometryManager.getFaceWallLoopInfo(e);
    return t ? t.wallFaces : void 0
},
updateIsolateFace(e, t, o) {

    e.outerLoop = HSCore.Util.Loop.updateLoopByPoints(e.outerLoop, t);
    const i = {
    },
n = Object.values(e.innerLoops);
o.forEach((e => {

    const t = function (e, t) {

        return t.find((t => t.getLoopVertices().length   == =  e.length))  ||  t[0]
    }(e, n);
t  &&  n.xRemove(t);
const o = HSCore.Util.Loop.updateLoopByPoints(t, e);
o  &&  (i[o.ID] = o)
})),
e.innerLoops = i
},
updateFace(e, t, o, i, n, r, a = !1) {

    e.outerLoop = a ? _.Loop.createFromCurves(t) : y.TgLoopUtil.createOrUpdateLoopByCurves(e.outerLoop, t),
    e.surfaceObj = C.SurfaceObj.create(t, i, n, r);
    const s = {
    },
l = Object.values(e.innerLoops);
o.forEach((e => {

    const t = function (e, t) {

        return t.find((t => t.getLoopVertices().length   == =  e.length))  ||  t[0]
    }(e, l);
t  &&  l.xRemove(t);
const o = y.TgLoopUtil.createOrUpdateLoopByCurves(t, e);
o  &&  (s[o.id] = o)
})),
e.innerLoops = s
},
getMaterialUvParam(e, t) {

    const o = {

        override: {
        }
};
if (!e) return;
let i = new P.Vector2;
"normal"   == =  t  &&  (i = HSCore.Material.Manager.instance().getCustomizedMaterialDefaultOffset(e)),
o.override.offset_x = e.offsetX  ||  0 + (i ? i.x : 0)  ||  0,
o.override.offset_y = e.offsetY  ||  0 + (i ? i.y : 0)  ||  0,
e.localId  &&  e.localId.indexOf("id_brick") > -1 ? (o.override.tileSize_x = e.initTileSize_x  ||  e.tileSize_x  ||  1, o.override.tileSize_y = e.initTileSize_y  ||  e.tileSize_y  ||  1) : (o.override.tileSize_x = e.tileSize_x  ||  1, o.override.tileSize_y = e.tileSize_y  ||  1),
o.override.normalTileSizeX = e.normalTileSize_x  ||  1,
o.override.normalTileSizeY = e.normalTileSize_y  ||  1,
o.override.srcTileSize_x = e.srcTileSize_x ? e.srcTileSize_x : o.override.tileSize_x,
o.override.srcTileSize_y = e.srcTileSize_y ? e.srcTileSize_y : o.override.tileSize_y;
let r = 0;
return "normal"   == =  t  &&  (r = e.rotation, r = n.isZero(r) ? 0 : r),
o.textureRotation = r,
o.rotateCenter = {

    x: 0,
    y: 0
},
e.flipX  &&  (o.override.tileSize_x  *=  -1),
e.flipY  &&  (o.override.tileSize_y  *=  -1),
o
},
getUvTransformFromUvParam(e) {

    if (!e  ||  !e.override) return new P.Matrix3;
    const t = e.override.offset_x  ||  0,
    o = e.override.offset_y  ||  0,
    i = (new P.Matrix3).translate(t, o),
    n = e.textureRotation  ||  0,
    r = e.rotateCenter  ||  new P.Vector2,
    a = (new P.Matrix3).translate(-r.x, -r.y),
    s = (new P.Matrix3).rotate(P.Math.degToRad(-n)),
    l = (new P.Matrix3).translate(r.x, r.y),
    c = (new P.Matrix3).multiplyMatrices(s, a),
    d = (new P.Matrix3).multiplyMatrices(c, l),
    h = e.override.tileSize_x  ||  e.override.srcTileSize_x  ||  1,
    u = e.override.tileSize_y  ||  e.override.srcTileSize_y  ||  1,
    g = (new P.Matrix3).scale(1 / h, 1 / u),
    p = (new P.Matrix3).multiplyMatrices(d, i),
    f = (new P.Matrix3).multiplyMatrices(g, p),
    m = e.override.normalTileSizeX  ||  1,
    y = e.override.normalTileSizeY  ||  1;
    return {

        diffuseMapUvTransform: f,
        normalMapUvTransform: (new P.Matrix3).scale(1 / m, 1 / y)
    }
},
getUvTransformFromMaterial(e, t) {

    if (!e) return {

        diffuseMapUvTransform: new P.Matrix3,
        normalMapUvTransform: new P.Matrix3
    };
const o = F.getMaterialUvParam(e, t);
if (!o  ||  !o.override) return {

    diffuseMapUvTransform: new P.Matrix3,
    normalMapUvTransform: new P.Matrix3
};
const {

    diffuseMapUvTransform: i,
    normalMapUvTransform: n
} = F.getUvTransformFromUvParam(o);
return {

    diffuseMapUvTransform: i,
    normalMapUvTransform: n
}
},
applyMaterialToUV(e, t, o) {

    const i = e.vertexUVs.slice(0);
    let r;
    if ("normal"   == =  o  &&  (r = HSCore.Material.Manager.instance().getCustomizedMaterialDefaultOffset(t)), t) {

        const e = new P.Vector2;
        let a;
        "normal"   == =  o  &&  (a = P.Math.degToRad(t.rotation  ||  0), a = n.isZero(a) ? 0 : a);
        const s = a ? {

            x: 0,
            y: 0
        } : null,
    l = t.flipX  ||  !1,
    c = t.flipY  ||  !1;
    for (let o = 0, n = i.length; o < n; o  +=  2) e.fromArray(i, o),
    e.x  +=  t.offsetX  ||  0 + (r ? r.x : 0)  ||  0,
    e.y  +=  t.offsetY  ||  0 + (r ? r.y : 0)  ||  0,
    a  &&  e.rotateAround(s, a),
    e.x = e.x / (t.tileSize_x  ||  1),
    e.y = e.y / (t.tileSize_y  ||  1),
    e.x = l ? -e.x : e.x,
    e.y = c ? -e.y : e.y,
    e.toArray(i, o)
}
return {

    meshKey: e.meshKey,
    vertexCount: e.vertexCount,
    vertexPositions: new Float32Array(e.vertexPositions),
    vertexNormals: new Float32Array(e.vertexNormals),
    vertexUVs: new Float32Array(i),
    indexCount: e.indexCount,
    faceIndices: e.indices
}
},
getBottomEdgeOfFace(e) {

    if (!e) return;
    const t = e.outerLoop.getCoEdges();
    for (let e = 0; e < t.length; e++)
    if (HSCore.Util.Math.nearlyEquals(t[e].from.z, 0)  &&  HSCore.Util.Math.nearlyEquals(t[e].to.z, 0)) return t[e]
},
isFacePreview(e) {

    const t = this.getMovingHolesFromCurFace(e);
    return t  &&  t.length > 0
},
getMovingHolesFromCurFace(e) {

    const t = [];
    return e instanceof HSCore.Model.Face  &&  HSCore.Doc.getDocManager().activeDocument.forEachOpening((o => {

        o  &&  o.hostFace  &&  this._isHoleHostFaceChildOfWall(e, o)  &&  (o instanceof HSCore.Model.Hole  ||  o instanceof HSCore.Model.Door  ||  o instanceof HSCore.Model.Window)  &&  HSCore.Util.Content.isWallOpening(o)  &&  !HSCore.Util.Content.isWallNiche(o)  &&  o.previewParams  &&  t.push(o)
    })),
t
},
_isHoleHostFaceChildOfWall(e, t) {

    const o = e.getUniqueParent();
    return !!(t  &&  t.hostFace  &&  o instanceof s.Wall  &&  o.children  &&  o.children[t.hostFace.id])
},
canAddMolding: e => !!e,
isOutdoorSpace(e) {

    if (!(e instanceof h.Floor)) return !1;
    const t = e.getUniqueParent();
    if (!(t instanceof u.Slab)) return !1;
    const o = t.getBaseLayer();
    return !!o  &&  o   == =  HSCore.Doc.getDocManager().activeDocument.scene.outdoorLayer
},
isPointInFace2(e, t) {

    const o = [t.rawPath.outer,
        ...t.rawPath.holes],
    i = S.Face.createByBoundary3d(t.surfaceObj.surface, o, t.surfaceObj.sameDirWithSurface);
    return S.alg.BrepPositionJudge.isPtInFace(new m.Vector3(e), i)
},
isContentInPolygon(e, t, o) {

    const i = new m.Vector3(e),
    n = o.getUVAt(i),
    r = o.getNormAtPoint(i),
    a = r.isParallel(m.Vector3.Z()),
    s = m.MathUtil.isNearlyZero(r.dot(m.Vector3.Z()));
    if (!a  &&  !s) return !1;
    let l;
    const c = e.XSize,
    d = a ? e.YSize : e.ZSize;
    if (s) {

        const e = new m.Vector2(n.x - c / 2, n.y),
        t = new m.Vector2(e.x + c, e.y + d);
        l = m.Polygon.createByRectangle(e, t)
    } else l = new m.Polygon(e.outline.map((e => m.Vector3.XY(e))));
return [t.outer].concat(t.holes).map((e => {

    const t = e.map((e => o.getCurve2d(e)));
    return new m.Polygon(new m.Loop(t))
})).some((e => !m.MathAlg.BoolOperate2d.intersect([e, l]).isEmpty()))
},
isContentInFace(e, t) {

    if (e.getHost()  ! ==   t) return !1;
    const o = new m.Vector3(e),
    i = t.surfaceObj.surface,
    n = i.getNormAtPoint(o),
    r = n.isParallel(m.Vector3.Z()),
    a = m.MathUtil.isNearlyZero(n.dot(m.Vector3.Z()));
    if (!r  &&  !a) return !1;
    const s = t.surfaceObj.sameDirWithSurface ? t.rawPath : x.TgUtil.reversedPath(t.rawPath);
    return F.isContentInPolygon(e, s, i)
},
isContentInFaceClipHoles(e, t) {

    if (!e.getHost()  ||  t.clipHoles.length < 1) return !1;
    const o = new m.Vector3(e),
    i = t.surfaceObj.surface,
    n = i.getNormAtPoint(o),
    r = n.isParallel(m.Vector3.Z()),
    a = m.MathUtil.isNearlyZero(n.dot(m.Vector3.Z()));
    if (!r  &&  !a) return !1;
    let s = x.TgUtil.reversedPath({

        outer: [],
        holes: t.clipHoles
    });
return t.surfaceObj.sameDirWithSurface  ||  (s = x.TgUtil.reversedPath(s)),
F.isContentInPolygon(e, s, i)
},
reassignContent(e = new Map) {

    const t = e => {

        const t = e.rawPath,
        o = [t.outer,
            ...t.holes];
        return S.Face.createByBoundary3d(e.surfaceObj.surface, o, e.surfaceObj.sameDirWithSurface)
    },
o = m.Coordinate3.XOY(),
i = (e, t) => {

    var i;
    const n = new m.Vector3(e),
    r = S.alg.BRepCalculateProject.face(t, o);
    if (r instanceof m.Polygon) return S.alg.BrepPositionJudge.isPtInFace(n, t);
    {

        const e = null   == =  (i = r[0])  ||  void 0   == =  i ? void 0 : i.getAllCurves()[0];
        return null  ==  e ? void 0 : e.containsProjectedPt(n)
    }
},
n = new Set;
for (const [o, r] of e) {

    const e = Object.values(o.contents);
    if (r.length > 1) {

        const o = r.map((e => t(e)));
        e.forEach((e => {

            const t = o.findIndex((t => i(e, t)));
            t  >=  0  &&  e.assignTo(r[t])
        }))
} else r[0]  &&  o  ! ==   r[0]  &&  e.forEach((e => e.assignTo(r[0])));
e.forEach((e => n.add(e)))
}
n.forEach((e => {

    (e instanceof HSCore.Model.CustomizedFeatureModel  ||  e instanceof HSCore.Model.NCustomizedSketchModel)  &&  HSCore.Util.CustomizedFeatureModel.updateSketchModel(e)
}))
},
mapOldFace2NewFaces(e, t) {

    const o = new Map;
    for (const [i, n] of e) {

        const e = F.getMatchFaces(n, t);
        o.set(i, e)
    }
return o
},
getMatchFaces(e, t) {

    const o = [];
    for (const [i, n] of t) {

        const t = E.TgWallUtil.brepFaceBrepFace(e, n),
        r = E.TgWallUtil.getArea(t);
        t.length > 0  &&  o.push({

            face: i,
            area: r
        })
}
return o.map((e => e.face))
},
removeHoleForMolding(e) {

    if (!e.parent) return;
    const t = e.parent;
    e instanceof M.Baseboard  &&  e.topoPathers.forEach((e => {

        let o = t;
        if (e.isAux) {

            const t = e.getSweepPath();
            if (!t) return;
            const i = t.getStartPt(),
            n = t.getEndPt(),
            r = o.openings.filter((e => !e.getPocket())).map((e => e.sideFaces)).flat().find((e => e.wirePath.outer.some((e => e.getStartPt().equals(i)  &&  e.getEndPt().equals(n)  ||  e.getStartPt().equals(n)  &&  e.getEndPt().equals(i)))));
            if (!r) return;
            o = r
        }
    const i = o.rawPath.outer.filter((e => Math.abs(e.getStartPt().z - e.getEndPt().z) < 1e-6)).sort(((e, t) => t.getStartPt().z - e.getStartPt().z)),
    n = i.filter((e => Math.abs(e.getStartPt().z - i[0].getStartPt().z) < 1e-6)),
    r = n[0];
    if (n.length > 1) {

        const e = [];
        for (let t = 1; t < n.length; t++) {

            const o = n[t].getStartPt(),
            i = n[t].getEndPt(),
            a = r.getParamAt(o),
            s = r.getParamAt(i);
            e.push(a), e.push(s)
        }
    e.sort(((e, t) => e - t));
    const t = r.getRange();
    e[0] < t.min  &&  (t.min = e[0]), e[e.length - 1] > t.max  &&  (t.max = e[e.length - 1])
}
const a = e.getSweepPath();
if (!a) return;
const s = a.getStartPt(),
l = a.getEndPt(),
c = r.getParamAt(s),
d = r.getParamAt(l);
r.setRange(Math.min(c, d), Math.max(c, d));
const h = r.reversed().transform(m.Matrix4.makeTranslate({

    x: 0,
    y: 0,
    z: -i[0].getStartPt().z
})),
u = o.holes.slice().filter((e => e.type  ! ==   HSCore.Model.FaceHoleType.MoldingHole  ||  !e.outer.some((e => {

    const t = m.MathAlg.CalculateOverlap.curve3ds(h, e);
    return 0  ! ==   t.length  &&  !(t[0].range1.getLength() < 1e-6)
}))));
u.length  ! ==   o.holes.length  &&  (o.holes = u, HSCore.Util.Paints.updateFaceMixpaint(o), o.dirtyGeometry())
}))
},
makeHoleForMolding(e) {

    if (!e.parent) return;
    const t = e.parent;
    e.topoPathers.forEach((o => {

        let i = t;
        if (o.isAux) {

            const e = o.getSweepPath();
            if (!e) return;
            const t = e.getStartPt(),
            n = e.getEndPt(),
            r = i.openings.filter((e => !e.getPocket())).map((e => e.sideFaces)).flat().find((e => e.wirePath.outer.some((e => e.getStartPt().equals(t)  &&  e.getEndPt().equals(n)  ||  e.getStartPt().equals(n)  &&  e.getEndPt().equals(t)))));
            if (!r) return;
            i = r
        }
    const n = i.rawPath.outer.filter((e => Math.abs(e.getStartPt().z - e.getEndPt().z) < 1e-6)).sort(((e, t) => t.getStartPt().z - e.getStartPt().z)),
    r = n.filter((e => Math.abs(e.getStartPt().z - n[0].getStartPt().z) < 1e-6)),
    a = r[0];
    if (r.length > 1) {

        const e = [];
        for (let t = 1; t < r.length; t++) {

            const o = r[t].getStartPt(),
            i = r[t].getEndPt(),
            n = a.getParamAt(o),
            s = a.getParamAt(i);
            e.push(n), e.push(s)
        }
    e.sort(((e, t) => e - t));
    const t = a.getRange();
    e[0] < t.min  &&  (t.min = e[0]), e[e.length - 1] > t.max  &&  (t.max = e[e.length - 1])
}
const s = o.getSweepPath();
if (!s) return;
const l = s.getStartPt(),
d = s.getEndPt(),
h = a.getParamAt(l),
u = a.getParamAt(d);
a.setRange(Math.min(h, u), Math.max(h, u));
const g = a.reversed().transform(m.Matrix4.makeTranslate({

    x: 0,
    y: 0,
    z: -n[0].getStartPt().z
})),
p = g.transformed(m.Matrix4.makeTranslate({

    x: 0,
    y: 0,
    z: e.height
})).reversed(),
f = g.getEndPt(),
y = p.getStartPt(),
_ = new m.Line3d(f, y),
C = p.getEndPt(),
S = g.getStartPt(),
P = [g, _, p, new m.Line3d(C, S)],
E = i.holes.slice();
E.push({

    isRaw: !0,
    type: c.FaceHoleType.MoldingHole,
    outer: P,
    holes: []
}), i.holes = E
}))
},
calcVertPositiveCorner(e, t) {

    const o = (e, t) => {

        const o = t.getFaces(),
        i = [];
        for (const t of o) {

            const o = this.curveIntersectFace(e, t);
            0  ! ==   o.length  &&  o.forEach((o => {

                const n = e.getPtAt(o),
                r = t.getNormAt(n),
                a = e.getTangentAt(o);
                r.dot(a) > 0 ? i.push({

                    param: o,
                    type: "from"
                }) : i.push({

                param: o,
                type: "to"
            })
    }))
}
return i
},
i = e.rawPath.holes.flat().concat(e.rawPath.outer),
n = t.rawPath.holes.flat().concat(t.rawPath.outer);
let r = [];
for (const e of i)
for (const t of n) {

    const o = m.MathAlg.CalculateOverlap.curve3ds(e, t);
    0  ! ==   o.length  &&  r.push(o.map((t => e.clone().setRange(t.range1))))
}
if (0   == =  r.length) return [];
const a = i.map((e => e.getStartPt())),
s = n.map((e => e.getStartPt())),
l = a.concat(s),
c = new m.Box3(l);
r = r.filter((o => {

    const i = e.surfaceObj.getNormal(o[0].getMidPt()).normalized(),
    n = t.surfaceObj.getNormal(o[0].getMidPt()).normalized();
    if (Math.abs(i.angle(n) - Math.PI / 2) > 1e-6) return !1;
    const r = o[0].getMidPt().added(i.added(n));
    return !c.containsPoint(r)
}));
const d = e.parent,
h = [],
u = Object.values(d.children).filter((e => e instanceof v.NCustomizedCeilingModel  ||  e instanceof b.NCustomizedPlatform  ||  e instanceof T.NCustomizedParametricCeiling)).map((e => e.breps.map((t => t.clone().transform((new m.Matrix4).fromArray(e.getLocalToWorldMatrix().toArray())))))).flat();
for (const e of r)
for (const t of e) {

    let e = [];
    for (const i of u) {

        const n = o(t, i);
        e = e.concat(n)
    }
e.push({

    param: t.getStartParam(),
    type: "from"
}),
e.push({

    param: t.getEndParam(),
    type: "to"
}),
e.sort(((e, t) => e.param - t.param));
const i = [];
let n;
for (let o = 0; o < e.length; o++)
if (void 0  ! ==   n)
if ("from"  ! ==   e[o].type) {

    const r = t.clone().setRange(n.param, e[o].param);
    i.push(r),
    n = void 0
} else n = e[o];
else "from"   == =  e[o].type  &&  (n = e[o]);
h.push(i)
}
return h
},
curveIntersectFace(e, t, o = m.Tolerance.DEFAULT) {

    const i = t.calcPolygon(),
    n = i.getLoops()[0].getBoundingBox(),
    r = t.getSurface(),
    a = r.getDomainU().set(n.min.x, n.max.x),
    s = r.getDomainV().set(n.min.y, n.max.y),
    l = m.MathAlg.CalculateIntersect.curveSurfaceAll(e, r, o, [a, s]),
    c = [],
    d = r.getCurve2d(e);
    for (const t of l)
    if (t.overlapRange) {

        const o = d.clone().setRange(t.overlapRange);
        m.MathAlg.BoolOperate2d.polylineIntersect(new m.PolyCurve([o]), [i], !0).forEach((t => {

            c.push(...t.toPath().map((t => e.getParamAt(r.getPtAt(t)))))
        }))
} else m.MathAlg.PositionJudge.ptToPolygon(new m.Vector2(t.surfaceUV), i, o.numberEps)  ! ==   m.MathAlg.PtLoopPositonType.OUT  &&  c.push(t.curveT);
return c
},
getFaceRcpBackground(e) {

    const t = this.getFaceRcpSurfaceObj(e);
    return {

        outer: t.getCurve2ds(e.wirePath.outer),
        holes: e.wirePath.holes.map((e => t.getCurve2ds(e)))
    }
},
getFaceRcpSurfaceObj: e => C.SurfaceObj.create(e.rawPath.outer, e.surfaceObj.surface, !e.surfaceObj.sameDirWithSurface),
getBottomFaceHoles(e) {

    if (!(e instanceof h.Floor)) return [];
    const t = e.spaceInfos;
    if (!t.length) return [];
    const o = e.getUniqueParent(),
    i = e.worldRawPath2d,
    n = [i.outer].concat(i.holes).flat(),
    r = [];
    t.forEach((e => e.structureFaces.forEach((e => {

        const t = e.faceInfo;
        t  &&  t.curve  &&  n.some((e => [m.MathAlg.CurveCuvePositonType.OVERLAP, m.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP].includes(m.MathAlg.PositionJudge.curveCurveOverlap(e, t.curve, 1e-5, 1e-5))))  &&  r.push(t.face)
    }))));
const a = [];
return Object.values(o.openings).forEach((e => {

    e.isFlagOff(HSCore.Model.EntityFlagEnum.hidden)  &&  HSCore.Util.Content.isWallOpening(e)  &&  e.hostFace  &&  r.includes(e.hostFace)  &&  e.getZeroHeightBottomFace()  &&  a.push(e)
})),
Object.values(o.parametricOpenings).forEach((t => {

    t.isFlagOff(HSCore.Model.EntityFlagEnum.hidden)  &&  HSCore.Util.Content.isParametricDoor(t.metadata)  &&  t.getRefreshFloors().includes(e)  &&  t.getZeroHeightBottomFace()  &&  a.push(t)
})),
a
},
getFloorLinkRawPath2d(e) {

    const t = [];
    return F.getBottomFaceHoles(e).forEach((o => {

        const i = o.getZeroHeightBottomFace();
        if (i) {

            let o = i.rawPath.outer;
            i.surfaceObj.sameDirWithSurface  ! ==   e.surfaceObj.sameDirWithSurface  &&  (o = o.map((e => e.reversed())).reverse()), t.push(e.surfaceObj.getCurve2ds(o))
        }
})),
t
},
isRcpFace: e => (!w.FaceGroupUtil.isFaceGroup(e)  ||  !w.FaceGroupUtil.faceGroupNeedClearRCP(e))  &&  I.MaterialUtil.isRCP(e),
getFaceFGIData(e, t) {

    let o = e.rawPath2d,
    i = e.surfaceObj;
    if (F.isRcpFace(e)  ! ==   I.MaterialUtil.isRCP(e)) {

        i = F.getFaceRcpSurfaceObj(e);
        const t = i.getCurve2ds(e.wirePath.outer),
        n = e.wirePath.holes.map((e => i.getCurve2ds(e)));
        o = {

            outer: t,
            holes: n
        }
}
return null  ==  t  ||  t.forEach((t => o.holes.push(e.surfaceObj.getCurve2ds(t)))),
{

    path2ds: x.TgUtil.clip([o], e.holesPath2d, D.ClipMode.Diff),
    surfaceObj: i,
    faceGroupTransform: w.FaceGroupUtil.getFaceGroupTransform(e),
    mergePaths: F.getFloorLinkRawPath2d(e).map((e => ({

        outer: e
    })))
}
},
handleFaceFGIData(e) {

    var t;
    const {

        faceGroupTransform: o
    } = e;
o  &&  !o.isIdentity()  &&  e.path2ds.concat(e.mergePaths  ||  []).forEach((e => {

    var t;
    e.outer.forEach((e => e.transform(o))), null   == =  (t = e.holes)  ||  void 0   == =  t  ||  t.forEach((e => e.forEach((e => e.transform(o)))))
})),
(null   == =  (t = e.mergePaths)  ||  void 0   == =  t ? void 0 : t.length)  &&  (e.path2ds = H.ServiceManager.getClipperService().clip(e.path2ds, e.mergePaths, D.ClipMode.Union, new m.Tolerance(H.FloorUnionTolerance)))
},
isPlaneDiscreteControl(e) {

    var t;
    const o = e.surfaceObj.surface;
    if (!o.isPlane()) return !1;
    const i = o.getNorm();
    if (!i.equals({

        x: 0,
        y: 0,
        z: 1
    })  &&  !i.equals({

    x: 0,
    y: 0,
    z: -1
})) return !1;
const n = e.rawPath;
return !!n.outer.some((e => !e.isLine3d()))  ||  !!(null   == =  (t = n.holes)  ||  void 0   == =  t ? void 0 : t.some((e => e.some((e => !e.isLine3d())))))
},
isCylinderDiscreteControl(e) {

    if (e.surfaceObj.surface instanceof m.Cylinder) {

        const t = e.getUniqueParent(),
        o = e.surfaceObj.surface.getCoord().getDz();
        if ((o.equals({

            x: 0,
            y: 0,
            z: 1
        })  ||  o.equals({

        x: 0,
        y: 0,
        z: -1
    }))  &&  !t.layerInfo.slabInfos.some((t => t.faces.includes(e)))) return !0
}
return !1
},
getCeilingBound(e) {

    const t = HSCore.Util.Floor.getFaceLayer(e).height,
    o = (new P.Matrix4).makeTranslation(0, 0, t),
    i = {

        outer: e.rawPath.outer,
        holes: e.rawPath.holes
    };
e.holes.filter((e => !e.isRaw  &&  e.type  ! ==   HSCore.Model.FaceHoleType.ClipHole)).forEach((e => i.holes.push(e.outer.map((e => e.reversed())).reverse())));
const n = HSCore.Util.TgWall.getPathGeometry(i);
return {

    outer: n.outer.map((e => new P.Vector3(e.x, e.y, e.z))),
    holes: n.holes.map((e => e.map((e => new P.Vector3(e.x, e.y, e.z))))),
    convert3dMatrix: o
}
}
};
t.FaceUtil = F
}

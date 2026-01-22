/**
 * Module: OpeningUtil
 * Original ID: 77181
 * Exports: OpeningUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.OpeningUtil = void 0;
const i = o(93611),
n = o(86866),
r = o(59145),
a = o(41464),
s = o(55256),
l = o(94828),
c = o(12239),
d = o(20198),
h = o(92910),
u = o(93932),
g = o(44369),
p = o(85492),
f = o(41861),
m = o(62266),
y = o(55483);
t.OpeningUtil = {

    updateRoofOpeningRotationAndPos(e, t, o, i) {

        const r = e.getFaceByTag(t);
        if (!r) return;
        const a = y.RoofUtil.getOpeningRotationOnRoofFace(e, r);
        a  &&  (o.XRotation = -THREE.Math.radToDeg(a.x), o.YRotation = -THREE.Math.radToDeg(a.y), o.ZRotation = o instanceof n.Opening ? 180 - THREE.Math.radToDeg(a.z) : -THREE.Math.radToDeg(a.z));
        const l = y.RoofUtil.getProjectedPtOnRoof(e, r, i),
        c = new s.Vector3(l).subtracted({

            x: o.x,
            y: o.y,
            z: o.z
        });
    o.translate(c)
},
getHostRoofFaceNoraml(e) {

    const t = e.getHost();
    if (!(t  &&  t instanceof m.NCustomizedParametricRoof)) return;
    const o = e.getHostRoofFaceId();
    if (!o) return;
    const i = t.getFaceByTag(o);
    return i ? i.getSameDirWithSurface() ? i.getCenterNorm() : i.getCenterNorm().reversed() : void 0
},
setWindowSillOff(e) {

    if (e instanceof m.Window) e.removeSill();
    else if (e instanceof m.ParametricOpening) {

        const t = "cts";
        let o;
        const i = e => {

            if (e.boolInputData  &&  e.boolInputData.name   == =  t) o = e.boolInputData;
            else if (e.children)
            for (const n of e.children) {

                if (n.boolInputData  &&  n.boolInputData.name   == =  t) {

                    o = n.boolInputData;
                    break
                }
            if (i(n), o) break
        }
},
n = e.propertytree;
i(n),
o  &&  o.value  &&  o.onEnter(o, !1)
}
},
getOpeningHostRoofFace(e) {

    const t = e.getHost();
    if (!(t  &&  t instanceof m.NCustomizedParametricRoof)) return;
    if (!t.isFlagOn(m.EntityFlagEnum.removed)) return;
    let o;
    const i = e.YLength,
    a = HSCore.Util.Layer.getEntityBaseHeight(t);
    if (e instanceof n.Opening) {

        const t = HSCore.Doc.getDocManager().geometryManager.getGeometryObject(e.id).matrix,
        i = new THREE.Vector3,
        n = new THREE.Quaternion,
        r = new THREE.Vector3;
        t.decompose(i, n, r),
        o = new s.Vector3(i.x / 10, i.y / 10, i.z / 10 + a)
    } else o = e.getCenterPoint();
const {

    top: l
} = t.getPartFaceIds();
for (const e of l) {

    const n = t.getFaceByMeshKey(e);
    if (!n) continue;
    const a = n.getSurface(),
    l = void 0,
    c = s.MathAlg.CalculateDistance.pointToSurface(o, a, l);
    if (!l  ||  !r.nearlyEquals(c, i)) continue;
    const d = n.getTrimmedSurface();
    if (d  &&  d.containsPoint(l)) return n
}
},
refreshSlabOpeningHost(e, t, o) {

    var i;
    const n = e.getUniqueParent(),
    r = t => {

        n  ! ==   t  &&  e.assignTo(null)
    };
{

    const n = HSCore.Doc.getDocManager().activeDocument,
    a = n  &&  n.scene,
    s = a.outdoorLayer,
    l = a.activeLayer,
    c = t  ||  this.getOpeningOwnedSlab(e, o);
    if (c  &&  c.parent   == =  s) return r(s),
    e.replaceParent(s),
    void (c.id  ! ==   (null   == =  (i = e.getHost())  ||  void 0   == =  i ? void 0 : i.id)  &&  (c  &&  g.SlabUtil.autoFitToSlab(c, e), e.assignTo(c)));
    c  &&  c.parent  ! ==   s ? (r(c.parent  ||  l), e.replaceParent(c.parent  ||  l)) : (r(l), e.replaceParent(l))
} {

const t = e.getUniqueParent(),
o = new c.OpeningHelper(e).getRealFrontProfile(e.frontProfile),
i = {

    outer: o.outer.map((e => e.curve)),
    holes: o.holes.map((e => e.map((e => e.curve))))
};
let n = Object.values(t.floorSlabs).map((e => {

    const t = e.path;
    return {

        slab: e,
        area: d.ServiceManager.getClipperService().clip([t], [i], d.ClipMode.Inter).reduce(((e, t) => e + new s.Loop(t.outer).calcArea()), 0)
    }
}));
n = n.filter((e => s.MathUtil.isNearlyBigger(e.area, 0))),
n.sort(((e, t) => t.area - e.area));
const r = n.length ? n[0].slab : null;
r  ! ==   e.getHost()  &&  (r  &&  g.SlabUtil.autoFitToSlab(r, e), e.assignTo(r))
}
},
getOpeningOwnedSlab(e, t) {

    var o;
    const i = HSCore.Doc.getDocManager().activeDocument,
    n = i  &&  i.scene,
    r = n.outdoorLayer,
    a = t  ||  n.activeLayer,
    l = [],
    d = Object.values(r.slabs),
    h = Object.values(a.floorSlabs);
    [...d,
        ...h].map((e => {

        var t, o, i;
        null   == =  (t = e.path)  ||  void 0   == =  t  ||  t.outer.forEach((t => {

            l.push({

                curve: t,
                lregion: e.id
            })
    })), null   == =  (i = null   == =  (o = e.path)  ||  void 0   == =  o ? void 0 : o.holes)  ||  void 0   == =  i  ||  i.forEach((t => {

    t.forEach((t => {

        l.push({

            curve: t,
            rregion: e.id
        })
}))
}))
})),
new c.OpeningHelper(e).getRealFrontProfile(e.frontProfile).outer.map((t => {

    l.push({

        curve: t.curve,
        lregion: e.id
    })
}));
const u = p.TgWallUtil.PTInstance().exbool(l, 1e-6, {

    clean: 1,
    scaleFix: 0
}).list.filter((t => t.oldId  &&  t.oldId.length > 1  &&  t.oldId.includes(e.id))).sort(((e, t) => {

const o = e.outer.map((e => e.isRev ? e.edge.curve.reversed() : e.edge.curve.clone())),
i = t.outer.map((e => e.isRev ? e.edge.curve.reversed() : e.edge.curve.clone())),
n = new s.Loop(o),
r = new s.Loop(i),
a = n.calcArea(),
l = r.calcArea();
return Math.abs(a - l) < 1e-4 ? t.depth - e.depth : l - a
}));
if (0   == =  u.length) return;
const g = null   == =  (o = u[0].oldId)  ||  void 0   == =  o ? void 0 : o.filter((t => t  ! ==   e.id)),
f = [...d,
    ...h].filter((e => null  ==  g ? void 0 : g.map((e => String(e))).includes(String(e.id))));
return f.sort(((e, t) => new s.Loop(e.path.outer).calcArea() - new s.Loop(t.path.outer).calcArea())),
f[0]
},
getBelongSpaceInfo(e) {

    var t;
    if (!HSCore.Util.Content.isDoorOpening(e)  &&  !HSCore.Util.Content.isParametricDoor(e)) return;
    const o = e.getUniqueParent();
    if (!(o instanceof i.Layer)) return;
    const n = e.getBottomFaces().map((e => e.worldRawPath2d.outer)),
    r = o.layerInfo.getSpaceInfos().filter((e => n.some((t => u.TgUtil.isCurvesOverLap(t, e.path.outer)))));
    if (!r.length) return;
    if (1   == =  r.length) return r[0];
    const a = r[0].getBelongSlab();
    if (!a) return;
    const s = u.TgUtil.getBBoxCenter(null   == =  (t = a.path)  ||  void 0   == =  t ? void 0 : t.outer),
    l = h.RoomUtil.getSpaceLevel(o),
    c = r.map((e => ({

        space: e,
        level: l.get(e)  ||  0,
        dist: u.TgUtil.getBBoxCenter(e.path.outer).distanceTo(s)
    })));
return c.sort(((e, t) => e.level  ! ==   t.level ? t.level - e.level : t.dist - e.dist)),
c[0].space
},
getInsideFaces(e) {

    const t = [];
    if (!HSCore.Util.Content.isParametricIsBay(e.metadata)) return t;
    const o = e.getTowardDirection(),
    i = e.host,
    n = i.curve,
    r = n.getTangentAt(n.getParamAt(e)).cross(o) > 0 ? i.leftFaces : i.rightFaces,
    a = new Set;
    if (Object.values(r).forEach((e => {

        e.roomInfos.forEach((e => e.faces.forEach((e => a.add(e)))))
    })), !a.size) return t;
const l = Array.from(a),
c = 1e-6;
e.faceList.forEach((e => {

    e.rawPath.outer.some((o => l.some((i => {

        i.surfaceObj.surface.containsCurve(o, c)  &&  t.push(e)
    }))))
}));
const d = e.faceList.filter((o => !(t.includes(o)  ||  e.isSplitFace  &&  t.some((t => e.getBrotherFace(t.id)   == =  o))))),
h = t.slice();
for (; h.length;) {

    const e = h.shift();
    for (let o = 0; o < d.length; o++) {

        const i = d[o];
        e.surfaceObj.surface.isCoplanar(i.surfaceObj.surface, new s.Tolerance(c))  &&  e.rawPath.outer.some((e => i.rawPath.outer.some((t => e.containsPoint(t.getMidPt())))))  &&  (h.push(i), t.push(i), d.splice(o, 1), o  -=  1)
    }
}
return t
},
isContentInRoom(e, t) {

    if (!(t instanceof HSCore.Model.Face)) return !1;
    if (!HSCore.Util.Layer.isInSameLayer(t, e)) return !1;
    const o = e.getHost();
    if (!o) {

        const o = t.getOuterLoopPolygon();
        return !!o  &&  HSCore.Util.Math.isPointInPolygon(e, o, !0)
    }
const i = t.worldRawPath2d,
r = [i.outer].concat(i.holes).flat();
return e instanceof n.Opening  &&  o instanceof l.Slab ? !!o.faceList.includes(t)  &&  d.ServiceManager.getClipperService().clip([{

        outer: new c.OpeningHelper(e).getFinalFrontProfile(e.frontProfile).outer.map((e => e.curve))
    }], [i], d.ClipMode.Inter).length > 0 : 0   == =  e.getBottomFaces().length ? t.roomInfos.some((e => e.faces.some((e => e.getMaster()   == =  o)))) : e.getBottomFaces().some((e => e.worldRawPath2d.outer.some((e => r.some((t => [s.MathAlg.CurveCuvePositonType.OVERLAP, s.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP].includes(s.MathAlg.PositionJudge.curveCurveOverlap(t, e))))))))
},
getWallChangeUpdater(e, t, o) {

    const i = this._needReverseDirection(e, o);
    return {

        update: () => {

            const n = this._getUpdatePosition(e, t, o);
            e.x = n.x,
            e.y = n.y;
            const r = this.getOpeningAngle(e, o, i);
            void 0  ! ==   r  &&  (e.rotation = r)
        }
}
},
getOpeningAngle(e, t, o) {

    const i = t  ||  e.getHost();
    if (!(i instanceof a.Wall)) return;
    const n = i.curve,
    r = n.getParamAt(e),
    l = n.getTangentAt(r);
    o  &&  l.reverse();
    const c = 180 * l.angleTo(s.Vector2.X(1)) / Math.PI;
    return c  >=  180 ? c - 360 : c
},
_needReverseDirection(e, t) {

    const o = t  ||  e.getHost();
    if (!(o instanceof a.Wall)) return !1;
    const i = this.getSingleWallSnapInfo(e, o),
    n = o.curve,
    r = n.getParamAt(e),
    l = null  ==  i ? void 0 : i.find((e => e.range.containsPoint(r)));
    if (l)
    if (e instanceof HSCore.Model.ParametricOpening) {

        if (n instanceof s.Arc2d) {

            if (l.leftFace.roomInfos.length) return !0
        } else if (l.leftFace.roomInfos.length) return !0
} else if (n instanceof s.Arc2d) {

if (l.rightFace.roomInfos.length  &&  0   == =  l.leftFace.roomInfos.length) return !0
} else if (l.rightFace.roomInfos.length  &&  0   == =  l.leftFace.roomInfos.length) return !0;
return !1
},
getSnapFaceType(e) {

    const t = e.getHost();
    let o;
    if (HSCore.Util.Content.isValidWallOpeningHost(t, e)) {

        const i = t,
        n = HSCore.Doc.getDocManager().geometryManager.getWallInfo(i),
        r = HSCore.Model.WallFaceType;
        switch (e.swing) {

            case 1:
            o = n  &&  n.outerWallSide   == =  r.left ? r.left : r.right;
            break;
            case 0:
            o = n  &&  n.outerWallSide   == =  r.left ? r.right : r.left
        }
} else if (HSCore.Util.Content.isValidSlabOpeningHost(t, e)) {

const t = HSCore.Model.SlabFaceType;
switch (e.swing) {

    case 1:
    o = t.bottom;
    break;
    case 0:
    o = t.top
}
}
return o
},
isValidOpeningOnWall: e => e instanceof HSCore.Model.Opening  ||  e instanceof HSCore.Model.Parametrization.WindowHole  ||  e instanceof HSCore.Model.DHole,
isTransparentDoor(e) {

    if (!e) return;
    const t = e.metadata  &&  e.metadata.extension  &&  e.metadata.extension.objInfo;
    if (t  &&  t.bounding) {

        const o = e.XSize * e.ZSize;
        return t.bounding.some((e => {

            if (!e.obj_name) return !1;
            if (!e.obj_name.includes("glass")) return !1;
            const t = GeLib.VectorUtils.toTHREEVector3(e.min_vertex),
            i = GeLib.VectorUtils.toTHREEVector3(e.max_vertex),
            n = new THREE.Box3(t, i).size();
            return n.x * n.y > o / 2 * 1e4
        }))
}
return !1
},
getOpeningHeightRange(e) {

    const t = HSCore.Util.Layer.getEntityBaseHeight(e) + e.z;
    return {

        base: t,
        top: t + e.ZSize
    }
},
getHostWalls(e, t) {

    if (!((t = t  ||  e.getHost()) instanceof HSCore.Model.Wall)) return [];
    const o = [t],
    i = HSCore.Util.Wall.getOtherLayerOverlapWalls(t),
    n = this.getOpeningHeightRange(e);
    for (const e of i) {

        const t = HSCore.Util.Wall.getWallHeightRange(e);
        r.getOverlappedRange(t.base, t.top, n.base, n.top)  &&  o.push(e)
    }
return o
},
getSlabHoleAffectedWallFaces(e, t = {
}) {

const o = e.getUniqueParent();
if (!o) return [];
const i = HSCore.Util.Object.getValueByPaths,
n = i(["xScale"], t, e.XScale),
a = i(["yScale"], t, e.YScale),
s = i(["xPos"], t, e.x),
l = i(["yPos"], t, e.y),
c = e.baseProfile.toPolygon().map((e => (e.x  *=  n, e.y  *=  a, {

    x: e.x + s,
    y: e.y + l
}))),
d = [];
return o.forEachWall((e => {

    Object.values(e.faces.left).concat(Object.values(e.faces.right)).forEach((e => {

        const t = (e => e.outerLoop.findCoEdge((e => !HSCore.Util.Math.isSamePoint(e.from, e.to))))(e);
        t  &&  r.isLineSegmentIntersectPolygons(t.from, t.to, [c])  &&  d.push(e)
    }))
})),
d
},
isOutsideOpening(e) {

    const t = e  &&  e.getHost  &&  e.getHost();
    return HSCore.Util.Wall.isOutsideWall(t)
},
resizeContent(e, t, o = void 0) {

    if (HSCore.Util.Wall.isArcWall(t)) return;
    let i = t;
    if (i  ||  (i = e.getHost()), !(i  &&  i instanceof a.Wall)) return;
    const r = HSCore.Util.Object.getValueByPaths(["fitOpeningTop"], o, !1),
    l = i.curve,
    c = l.getParamAt(e);
    let d;
    const h = Object.values(i.faces.left).find((e => {

        const t = this.getFaceCurve(e);
        if (!t) return !1;
        const o = l.getParamAt(t.getStartPt()),
        i = l.getParamAt(t.getEndPt()),
        n = Math.max(o, i),
        r = Math.min(o, i);
        return d = {

            max: n,
            min: r,
            face: e
        }, n > c  &&  r < c
}));
let u;
const g = Object.values(i.faces.right).find((e => {

    const t = this.getFaceCurve(e);
    if (!t) return !1;
    const o = l.getParamAt(t.getStartPt()),
    i = l.getParamAt(t.getEndPt()),
    n = Math.max(o, i),
    r = Math.min(o, i);
    return u = {

        max: n,
        min: r,
        face: e
    }, n > c  &&  r < c
}));
if (!h  ||  !g) return !1;
const p = l.getLength(new s.Interval(Math.max(d.min, u.min), Math.min(d.max, u.max)));
if (HSCore.Util.Content.isWallOpening(e)) {

    const t = e.getPocket();
    let o = 0,
    a = 0;
    t  &&  t instanceof HSCore.Model.Pocket  &&  (o = t.XSize, a = t.YSize),
    p < e.XLength * e.XScale + o  &&  (e instanceof n.Opening  &&  e.supportPM() ? (e.XLength = p - o, e.updateByPM()) : e.XScale = (p - o) / e.XLength),
    r  &&  i.height3d < e.ZLength * e.ZScale + e.z + a  &&  (e instanceof n.Opening  &&  e.supportPM() ? (e.ZScale = i.height3d - e.z - a, e.updateByPM()) : e.ZScale = (i.height3d - e.z - a) / e.ZLength)
} else e.instanceOf(HSConstants.ModelClass.NgCornerWindow)  &&  (p < e.parameters.sideB  &&  (e.parameters.sideB = p), e.buildPartsInfo(), e._dirtyGeometry());
return !0
},
getSingleWallSnapInfo(e, t) {

    const o = t  ||  e.getHost();
    if (!(o instanceof a.Wall)) return;
    const i = e.XSize,
    n = [],
    r = [],
    l = o.curve;
    Object.values(o.leftFaces).forEach((e => {

        let t = this.getFaceCurve(e);
        if (t  &&  (t instanceof s.Arc2d  &&  l instanceof s.Arc2d  &&  (t = t.isCCW()  ! ==   l.isCCW() ? t.reversed() : t), t.getLength() > i)) {

            let o = t.getRange();
            if (!(t instanceof s.Arc2d)) {

                const e = l.getParamAt(t.getStartPt()),
                i = l.getParamAt(t.getEndPt());
                o = new s.Interval(e, i, !0)
            }
        n.push({

            face: e,
            range: o
        })
}
})),
Object.values(o.rightFaces).forEach((e => {

    let t = this.getFaceCurve(e);
    if (t  &&  (t instanceof s.Arc2d  &&  l instanceof s.Arc2d  &&  (t = t.isCCW()  ! ==   l.isCCW() ? t.reversed() : t), t.getLength() > i)) {

        let o = t.getRange();
        if (!(t instanceof s.Arc2d)) {

            const e = l.getParamAt(t.getStartPt()),
            i = l.getParamAt(t.getEndPt());
            o = new s.Interval(e, i, !0)
        }
    r.push({

        face: e,
        range: o
    })
}
})),
n.sort(((e, t) => e.range.min - t.range.min)),
r.sort(((e, t) => e.range.min - t.range.min));
const c = [];
for (let e = 0; e < n.length; e++) {

    const t = n[e];
    for (let e = 0; e < r.length; e++) {

        const o = r[e],
        i = t.range.intersected(o.range);
        i.length > 0  &&  i.forEach((e => {

            c.push({

                leftFace: t.face,
                rightFace: o.face,
                range: e
            })
    }))
}
}
return c
},
getFaceCurve(e) {

    const t = e.getUniqueParent();
    if (t) return t.roomBuilder.getWallFaceCurve2d(e)
},
_getUpdatePosition(e, t, o) {

    const i = (o  ||  e.getHost()).curve,
    {

        openingPos: r,
        wallCurve: a
    } = t,
l = a.getProjectedPtBy(r),
c = r.subtracted(l),
d = (a.getParamAt(l) - a.getStartParam()) / a.getRange().getLength(),
h = i.getRange().getLength() * d + i.getStartParam(),
u = i.getPtAt(h);
let g = u;
if (e instanceof n.Opening  &&  HSCore.Util.Content.isWallNiche(e)  &&  s.MathUtil.isNearlyBigger(c.getLength(), 0)) {

    let e;
    i instanceof s.Line2d ? e = i.getDirection().normalized().vecRotated(s.CONST.PI_2) : i instanceof s.Arc2d  &&  (e = i.getCenter().subtracted(u).normalized()),
    e  &&  (Math.abs(c.angle(e)) > s.CONST.PI_2  &&  e.reverse(), g = u.added(e.multiplied(c.getLength())))
}
return g
},
isOpeningPartialInLayer(e, t) {

    const o = null  ==  e ? void 0 : e.getUniqueParent();
    if (!o  ||  !t  ||  !e) return !1;
    const i = HSCore.Util.Layer.getAltitude(t),
    n = HSCore.Util.Layer.getAltitude(o),
    r = i - t.slabThickness,
    a = i + t.height;
    let s;
    s = e instanceof HSCore.Model.ParametricOpening ? n + this.getParametricOpeningDistanceToFloor(e) : n + e.z;
    const l = s + e.ZSize;
    return s < a  &&  l > r
},
buildOpeningsInRelevantLayers(e, t) {

    const o = new Map;
    e.forEach((e => {

        if (!e) return;
        const i = e.getUniqueParent();
        if (i) {

            let n = i;
            for (; n  &&  (this.isOpeningPartialInLayer(e, n)  ||  this.wasOpeningPartialInLayer(e, n));)(null  ==  t ? void 0 : t.includes(n))  ||  (o.has(n) ? o.get(n).push(e) : o.set(n, [e])), n = n.next
        } else f.Logger.console.error("buildOpeningsInRelevantLayers: Opening shall has parent.")
})),
o.forEach(((e, t) => t.holeBuilder.buildHole([], void 0, e)))
},
isCrossLayerOpening(e) {

    if (!e) return !1;
    const t = e.getUniqueParent();
    if (t) {

        let o;
        return o = e instanceof HSCore.Model.ParametricOpening ? this.getParametricOpeningDistanceToFloor(e) : e.z,
        o + e.ZSize > t.height
    }
return !1
},
wasCrossLayerOpening(e) {

    if (!e) return !1;
    const t = e.getUniqueParent();
    if (t) {

        let o = t.next;
        for (; o;) {

            if (o.holeBuilder.getHole(e.id)) return !0;
            o = o.next
        }
}
return !1
},
wasOpeningPartialInLayer: (e, t) => !(!e  ||  !(null  ==  t ? void 0 : t.holeBuilder)  ||  !t.holeBuilder.getHole(e.id)),
getParametricOpeningDistanceToFloor: e => e.z
}
}

/**
 * Module: PaintsUtil
 * Original ID: 62786
 * Exports: PaintFaceMarker, PaintsUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PaintFaceMarker = t.PaintsUtil = void 0;
const i = o(64701),
n = o(3499),
r = o(68073),
a = o(35414),
s = o(98283),
l = o(20327),
c = o(93596),
d = o(46368),
h = o(1081),
u = o(59145),
g = o(39078),
p = o(20198),
f = o(55256),
m = o(62266),
y = o(32441),
C = o(41861);
class S {

    static getPaintInfo(e) {

        const t = {

            paints: [],
            points: void 0,
            bbx: void 0
        };
    if (!e) return t;
    const o = new HSCore.Util.BrepBound;
    o.reset();
    const i = [];
    return e.forEach((e => {

        t.paints.push(e), e.path.forEach((e => {

            i.push(e), o.appendPoint(e)
        }))
})),
t.points = i,
t.bbx = o,
t
}
static mirrorPaint(e, t) {

    if (!e) return;
    const o = (e, o) => {

        const i = {

            x: e.x,
            y: e.y
        };
    return t ? i.x = o.width - e.x : i.y = o.height - e.y,
    i
},
i = new HSCore.Util.BrepBound,
n = HSCore.Material.Manager.instance(),
{

    paints: r,
    bbx: a
} = (e => {

const t = new HSCore.Util.BrepBound;
t.reset();
const o = [],
i = e => {

    e.grid  &&  e.grid.gridPolygons.forEach((e => {

        o.push(e)
    }))
};
return e.paints.forEach((e => {

    o.push(e), i(e), e.waistline  &&  e.waistline.waistlinePolygons.forEach((e => {

        o.push(e), i(e)
    })), e.path.forEach((e => {

    t.appendPoint(e)
}))
})), e.boundaries  &&  e.boundaries.forEach((e => {

e.wallCorners  &&  e.wallCorners.forEach((e => {

    o.push(e)
})), e.wallPolygons  &&  e.wallPolygons.forEach((e => {

o.push(e)
}))
})), {

paints: o,
bbx: t
}
})(e);
r.forEach((e => {

    ((e, r) => {

        e.path  &&  (e.path = e.path.map((e => o(e, r)))), e.originPoints  &&  (e.originPoints = e.originPoints.map((e => o(e, r)))), e.hole  &&  (e.hole = e.hole.map((e => o(e, r)))), e.pavingOption  &&  (e => {

            if (n  &&  n.getIsRectangleFromMaterialData(e.material)) {

                const n = e.pavingOption;
                i.reset(), e.path.forEach((e => {

                    i.appendPoint(e)
                })), n.point  &&  (n.point = o(n.point, i)), t ? (n.rotation  *=  -1, HSCore.Util.Object.isNumber(n.sliderOffsetX)  &&  (n.sliderOffsetX = i.width - n.sliderOffsetX)) : (n.rotation = (180 - n.rotation) % 360, HSCore.Util.Object.isNumber(n.sliderOffsetY)  &&  (n.sliderOffsetY = i.height - n.sliderOffsetY))
        }
})(e)
})(e, a)
}))
}
static getCustomizedModelFromWall(e, t, o) {

    const i = Object.values(e.contents).filter((e => e instanceof HSCore.Model.CustomizedModel)),
    n = e.getParentRoom ? e.getParentRoom() : null,
    r = HSCatalog.ContentTypeEnum;
    n  &&  n.getRoomCoWalls().forEach((t => {

        t.id  ! ==   e.id  &&  Object.values(t.contents).filter((e => e instanceof HSCore.Model.CustomizedModel)).forEach((e => {

            i.push(e)
        }))
})),
n  &&  Object.values(n.contents).filter((e => e instanceof HSCore.Model.CustomizedModel  &&  e.contentType.isTypeOf([r.CustomizedCeiling, r.CustomizedPlatform, r.SmartCustomizedCeiling, r.CustomizedPersonalizedModel]))).forEach((e => {

    i.push(e)
}));
const a = HSCore.Doc.getDocManager().geometryManager.getGeometry(e),
s = [];
if ("inner"   == =  t  &&  s.push(a.geometry[a.indices[0]], a.geometry[a.indices[1]]), !s.length) return [];
const l = s[0],
c = s[1],
d = (new THREE.Vector2).subVectors(l, c).normalize();
return i.map((t => {

    const i = (t.getPathsCoplanarWithWall(e, o)  ||  []).filter((e => e.length)).map((t => t.map((t => t.map((t => ({

        x: new THREE.Vector3(t.x - c.x, t.y - c.y, t.z - 0).dot(new THREE.Vector3(d.x, d.y, 0)),
        y: e.height3d - t.z
    }))).reverse()))));
return {

    contentType: t.contentType,
    paths: i
}
}))
}
static isCustomizedBackgroundWallOnFace(e, t, o) {

    if (e instanceof HSCore.Model.NCustomizedParametricBackgroundWall  ||  e instanceof HSCore.Model.NCPBackgroundWallUnit) return !0;
    if (!(e instanceof HSCore.Model.CustomizedBackgroundWall  ||  e instanceof HSCore.Model.NCustomizedBackgroundWall)) return !1;
    o  &&  o.canAddFeatureModelFace  &&  (t = o.canAddFeatureModelFace);
    let i = e.getHost();
    if (i instanceof m.Wall  &&  (i = HSCore.Util.Face.getHostFaceFromWall(i, e)), !i) return !1;
    if ((null  ==  i ? void 0 : i.getMaster())  ! ==   t.getMaster()) return !1;
    const n = HSCore.Doc.getDocManager().geometryManager.getFaceGeomInfo(t);
    if (!n  ||  n.faceGeomPath.length < 3) return !1;
    const r = n.faceGeomPath.slice(0, 3),
    a = (new THREE.Plane).setFromCoplanarPoints(r[0], r[1], r[2]),
    s = e.getFrontProjectionPlane();
    let l = s.normal;
    if (s instanceof f.Plane) {

        const e = s.getNorm();
        l = new THREE.Vector3(e.x, e.y, e.z)
    }
const c = a.normal.dot(l);
return HSCore.Util.Math.nearlyEquals(c, 1)
}
static _isStructureOnFace(e, t) {

    const o = e.getPathsCoplanarWithFace(t).flat(2).map((e => t.surfaceObj.getVector2(e))),
    i = p.MathService.ins.getBoxFromPath(t.rawPath2d);
    return o.some((e => i.containsPoint(e)))
}
static getCustomizedModelFromWallFace(e, t, o, i) {

    const n = e.getMaster();
    if (!(n instanceof HSCore.Model.Wall  ||  n instanceof HSCore.Model.NCustomizedStructure  ||  n instanceof HSCore.Model.NCustomizedBeam)) return;
    let r = [];
    const a = e.roomInfo;
    let s = null;
    if (a  &&  a.ceilings  &&  a.ceilings.length > 0  &&  (s = a.ceilings[0]), a  &&  a.floors  &&  a.floors.length > 0  &&  (s = a.floors[0]), s) {

        const t = HSCore.Util.Layer.getEntityLayer(e);
        t  &&  (t.forEachContent((t => {

            !(t instanceof HSCore.Model.CustomizedModel  ||  t instanceof HSCore.Model.NCustomizedFeatureModel)  ||  (t instanceof HSCore.Model.CustomizedBackgroundWall  ||  t instanceof HSCore.Model.NCustomizedBackgroundWall  ||  t instanceof HSCore.Model.NCustomizedParametricBackgroundWall  ||  t instanceof HSCore.Model.NCPBackgroundWallUnit)  &&  this.isCustomizedBackgroundWallOnFace(t, e, o)  ||  !t.isContentInRoom(s)  ||  r.push(t)
        })), t.forEachStructure((t => {

        t instanceof HSCore.Model.NCustomizedStructure  &&  t.isContentInRoom(s)  &&  !t.isWallPart()  &&  ((null  ==  i ? void 0 : i.filterOnFace)  &&  !this._isStructureOnFace(t, e)  ||  r.push(t))
    })))
} else r = Object.values(n.contents).filter((t => (t instanceof HSCore.Model.CustomizedModel  ||  t instanceof HSCore.Model.NCustomizedFeatureModel)  &&  !this.isCustomizedBackgroundWallOnFace(t, e, o)));
const l = e.faceInfo.curve,
c = [];
if (c.push(l.getEndPt(), l.getStartPt()), !c.length) return [];
const d = new THREE.Vector2(c[0].x, c[0].y),
h = new THREE.Vector2(c[1].x, c[1].y),
u = (new THREE.Vector2).subVectors(d, h).normalize();
return r.map((t => {

    const i = (t.getPathsCoplanarWithFace(e, o)  ||  []).filter((e => e.length)).map((e => e.map((e => e.map((e => ({

        x: new THREE.Vector3(e.x - h.x, e.y - h.y, e.z - 0).dot(new THREE.Vector3(u.x, u.y, 0)),
        y: e.z
    }))).reverse()))));
return {

    contentType: t.contentType,
    paths: i
}
}))
}
static getOpeningTopPath(e, t) {

    const o = new HSCore.Util.Math.Vec2(0, 0),
    i = t.YSize,
    n = function (e) {

        return new THREE.Vector2(e.x, e.y)
    };
if (e) {

    const e = t.XLength * t.XScale / 2,
    r = t.rotation * Math.PI / 180,
    a = new u.Vec2(1, 0).rotate(-r),
    s = a.clone().invert().rotate(Math.PI / 2),
    l = n(o.clone().add(a.clone().scale(e)).add(s.clone().invert().scale(i / 2))),
    c = n(o.clone().add(a.clone().invert().scale(e)).add(s.clone().invert().scale(i / 2))),
    d = n(l.clone().add(s.clone().scale(i))),
    h = n(c.clone().add(s.clone().scale(i)));
    return [l,
        c,
        h,
        d]
}
}
static getTgFaceGeometry2D(e) {

    if (!e) return [];
    let t = [];
    const o = HSCore.Doc.getDocManager().geometryManager.getFaceGeomInfo(e);
    if (o) {

        const e = o.faceInfo;
        if (e  &&  e.outer  &&  (t = e.outer, t = HSCore.Util.Loop.cleanupLoopArray(t, HSCore.Util.Math.isSamePoint), t.length > 0)) {

            const o = e.holes  ||  [];
            t.holes = o
        }
}
return t
}
static getFaceGeometry2DRelative(e) {

    const t = HSCore.Doc.getDocManager().geometryManager.getFaceGeomInfo(e).faceInfo;
    return {

        outer: t.outer,
        holes: t.holes
    }
}
static getFaceGeometry2D(e, t = !1) {

    if (!e) return [];
    if (e instanceof HSCore.Model.Floor) {

        const t = e.rawGeometry,
        o = t.outer.map((e => e.toXY()));
        return o.holes = t.holes.map((e => e.map((e => e.toXY())))),
        o
    }
const o = e.rawGeometry2d,
i = o.outer.map((e => e.toXY()));
return i.holes = o.holes.map((e => e.map((e => e.toXY())))),
e.holes.filter((e => !e.isRaw)).forEach((t => {

    const o = e.surfaceObj.getCurve2ds(t.outer);
    i.holes.push(HSCore.Util.TgWall.getVectorsFromCurves(o).reverse())
})),
t  &&  (i.convert3dMatrix = (new THREE.Matrix4).fromArray(e.surfaceObj.localToWorld.toArray())),
i
}
static getCustomizedModelFacePaintInfo(e, t, o, i) {

    if (!(e instanceof HSCore.Model.CustomizedModel  ||  e instanceof HSCore.Model.NCustomizedFeatureModel  ||  e instanceof HSCore.Model.NCustomizedModelLightSlot  ||  e instanceof HSCore.Model.NCPBackgroundWallArray)) return;
    o  ||  (o = e.getGraphicsData().faces.get(t));
    const n = e.getFaceProjectionPlane(t, o);
    if (!n) return;
    const r = g.MaterialUtil.isRCP(e, t),
    a = HSCore.Util.Math.getPlaneProjectionMatrix(n, n.projectPoint(new THREE.Vector3)),
    s = o.facePaths.map((e => e.map((e => new THREE.Vector3(e.x, e.y, e.z).applyMatrix4(a))))),
    l = !i  &&  r,
    d = (new THREE.Matrix4).makeScale(1, l ? -1 : 1, 1);
    s.forEach((e => e.forEach((e => e.applyMatrix4(d))))),
    s.forEach(((e, t) => {

        (0   == =  t  &&  p.ServiceManager.getMathService().isClockWise(e)  ||  t > 0  &&  !p.ServiceManager.getMathService().isClockWise(e))  &&  e.reverse()
    }));
const [h,
    f] = (0, u.getBounds)(s[0]),
y = (new THREE.Matrix4).makeTranslation(-h, -f, 0);
s.forEach((e => e.forEach((e => e.applyMatrix4(y)))));
const _ = d.clone().premultiply(y),
C = a.clone().premultiply(_),
S = s.map((e => e.map((e => ({

    x: e.x,
    y: e.y
}))))),
[P,
    E,
    M,
    v] = (0, u.getBounds)(S[0]);
return {

    svgMatrix: a.clone().premultiply(d),
    matrixPrjToPaintSpace: _,
    projMatrix: C,
    worldProjectMatrix: (new THREE.Matrix4).getInverse(c.TransUtil.computeWorldTransform(e instanceof m.NCustomizedModelLightSlot ? e.getUniqueParent() : e)).premultiply(C),
    facePaths2d: S,
    paintBound: {

        left: P,
        top: E + v,
        width: M,
        height: v
    },
isRCP: r
}
}
static getCustomizedPMModelFacePaintInfo(e, t, o) {

    if (!(e instanceof HSCore.Model.CustomizedPMModel  &&  t  &&  o.pts.length)) return;
    const [i,
        n,
        r,
        a] = HSCore.Util.Math.getBounds(o.pts[0]),
    s = (new THREE.Matrix4).makeTranslation(-i, -n, 0),
    l = (new THREE.Matrix3).translate(-i, -n),
    c = o.pts.map((e => e.map((e => new THREE.Vector2(e.x, e.y).applyMatrix3(l))))),
    d = s.multiply((new THREE.Matrix4).fromArray(o.projectM)),
    h = o.globalM ? (new THREE.Matrix4).fromArray(o.globalM) : void 0,
    u = (new THREE.Matrix4).makeScale(.001, .001, .001);
    return h  &&  u.multiply(h),
    u.multiply((new THREE.Matrix4).getInverse(d)),
    {

        id: t,
        facePaths2d: c,
        diyToPaveMatrix: d,
        paveTo3dMatrix: u,
        globalMatrix: h,
        paintBound: {

            left: i,
            top: n + a,
            width: r,
            height: a
        }
}
}
static updateFaceMixpaint(e, t) {

    g.MaterialUtil.isMixPaintMaterial(e.material) ? S.updateMixPaintMaterial(e, void 0, t) : e.refreshMaterialUniquePolygon()
}
static getPaintBoundingSize(e, t) {

    let o,
    i,
    n,
    r,
    a,
    s;
    const l = HSCore.Doc.getDocManager().geometryManager;
    if (e instanceof HSCore.Model.Wall) {

        const n = l.getGeometry(e);
        if (n  &&  (a = n.geometry, s = n.indices), a  &&  s) {

            const n = function (e, t) {

                return a[e].arcInfo ? HSCore.Util.Geometry.getPathPerimeter([a[e], a[t]]) : (new THREE.Vector2).subVectors(a[t], a[e]).length()
            },
        r = function (e, t) {

            let o;
            switch (e) {

                case HSCore.Model.WallSurfaceTypeEnum.from:
                o = t.from;
                break;
                case HSCore.Model.WallSurfaceTypeEnum.to:
                o = t.to;
                break;
                default:
                return !1
            }
        return 1  ! ==   HSCore.Util.Point.getParentWalls(o).length
    };
switch (t) {

    case HSCore.Model.WallSurfaceTypeEnum.outer:
    o = n(s[3], s[2]),
    i = e.height3d;
    break;
    case HSCore.Model.WallSurfaceTypeEnum.inner:
    o = n(s[0], s[1]),
    i = e.height3d;
    break;
    case HSCore.Model.WallSurfaceTypeEnum.top:
    o = e.length,
    i = e.width;
    break;
    case HSCore.Model.WallSurfaceTypeEnum.from:
    case HSCore.Model.WallSurfaceTypeEnum.to:
    o = r(t, e) ? e.width / 2 : e.width,
    i = e.height3d;
    break;
    case HSCore.Model.WallSurfaceTypeEnum.outerfrom:
    case HSCore.Model.WallSurfaceTypeEnum.outerto:
    o = e.width,
    i = e.height3d
}
}
} else if (e instanceof HSCore.Model.Face) {

const t = new THREE.Box2;
t.makeEmpty(),
S.getFaceGeometry2D(e).forEach((e => {

    t.expandByPoint(e)
}));
const a = t.getSize();
o = a.x,
i = a.y,
n = t.min.x,
r = t.max.y
} else if (e instanceof HSCore.Model.CustomizedModel) {

const a = S.getCustomizedModelFacePaintInfo(e, t, void 0);
a  &&  a.paintBound  &&  (o = a.paintBound.width, i = a.paintBound.height, n = a.paintBound.left, r = a.paintBound.top)
} else if (e instanceof HSCore.Model.CustomizedPMModel) e.curMixPaintFaceInfo  &&  (o = e.curMixPaintFaceInfo.paintBound.width, i = e.curMixPaintFaceInfo.paintBound.height, n = e.curMixPaintFaceInfo.paintBound.left, r = e.curMixPaintFaceInfo.paintBound.top);
else if (e instanceof HSCore.Model.NCustomizedFeatureModel) {

    const a = S.getCustomizedModelFacePaintInfo(e, t, void 0);
    a  &&  a.paintBound  &&  (o = a.paintBound.width, i = a.paintBound.height, n = a.paintBound.left, r = a.paintBound.top)
}
return {

    width: o,
    height: i,
    left: n,
    top: r
}
}
static getBackgroundPaintPath(e, t) {

    let o = [];
    const i = {

        outer: [],
        holes: []
    };
if (e instanceof HSCore.Model.Slab) {

    const n = S.getPaintBoundingSize(e, t),
    r = n.top - n.height;
    o = t.geometry[0].map((function (e) {

        return {

            x: e.x - n.left,
            y: e.y - r
        }
})),
i.outer = o
} else if (e instanceof HSCore.Model.Face) {

const t = e.rawPath2d;
i.outer = p.ServiceManager.getMathService().getVectorsFromCurves(t.outer, f.DiscreteParameter.HIGH),
i.holes = t.holes.map((e => p.ServiceManager.getMathService().getVectorsFromCurves(e, f.DiscreteParameter.HIGH)))
} else if (e instanceof HSCore.Model.CustomizedModel) {

const n = S.getCustomizedModelFacePaintInfo(e, t, void 0);
n  &&  n.facePaths2d  &&  n.facePaths2d.length > 0  &&  (o = n.facePaths2d[0], i.outer = o, i.holes = n.facePaths2d.slice(1))
} else if (e instanceof HSCore.Model.CustomizedPMModel) e.curMixPaintFaceInfo  &&  e.curMixPaintFaceInfo.facePaths2d.length  &&  (o = e.curMixPaintFaceInfo.facePaths2d[0], i.outer = o, i.holes = e.curMixPaintFaceInfo.facePaths2d.slice(1));
else if (e instanceof HSCore.Model.NCustomizedFeatureModel  ||  e instanceof HSCore.Model.NCustomizedModelLightSlot) {

    const n = S.getCustomizedModelFacePaintInfo(e, t, void 0);
    n  &&  n.facePaths2d  &&  n.facePaths2d.length > 0  &&  (o = n.facePaths2d[0], i.outer = o, i.holes = n.facePaths2d.slice(1))
}
return i
}
static convertMassToLocal(e, t, o) {

    const i = {

        x: e.point.x,
        y: e.point.y
    };
o  &&  o.bound  &&  (i.x  +=  o.bound.left + e.sliderOffsetX, i.y  +=  o.bound.top + e.sliderOffsetY);
const n = HSCore.Util.Math.rotatePointCW(i, {

    x: t.x,
    y: t.y
}, e.rotation);
return {

    x: n.x - i.x,
    y: n.y - i.y
}
}
static createPolygonsByPatternSimple(e, t) {

    if (!e) return [];
    const o = [];
    if (!t.path  ||  t.path.length < 2) return o;
    let n = new d.PavingOption(t.pavingOption);
    const r = i.MixPaint.getBoundingBox(t.path);
    n = n.clone({

        point: {

            x: n.point.x + r.x,
            y: n.point.y + r.y
        }
});
const a = [];
e.forEachChild((e => {

    a.push(e)
}));
const s = [{

        outer: t.path,
        holes: t.holes
    }];
return h.DiscretePolygon2d.verify(s),
a.forEach((t => {

    const i = e.getPatternData();
    l.PatternUtil.createPolygons(i, s, n).forEach((e => {

        e.subPolygons.forEach((t => {

            const i = {

                path: void 0,
                key: void 0,
                pavingOption: void 0,
                anchorPointIndex: void 0,
                localId: void 0,
                absoluteMass: void 0
            },
        {

            pavingOption: n
        } = t;
    i.path = t.path, i.pavingOption = new d.PavingOption(n), i.anchorPointIndex = t.anchorPointIndex, i.key = t.anchorPointIndex, i.absoluteMass = t.absoluteMass, i.localId = e.localId, o.push(i)
}))
}))
})),
o
}
static createPolygonsByBlock(e, t, o, n, r) {

    const a = e,
    s = _.cloneDeep(o),
    l = i.MixPaint.getBoundingBox(e);
    s.point.x  +=  l.x,
    s.point.y  +=  l.y;
    const c = {

        x: s.point.x,
        y: s.point.y
    },
d = s.rotation,
h = n,
g = new THREE.Vector2(h, 0),
p = g.length(),
f = r,
m = new THREE.Vector2(0, f),
y = m.length();
let C = g,
S = m;
const P = Math.min(p, y);
HSCore.Util.Math.nearlyEquals(y, P)  &&  (C = m, S = g);
const E = C.clone().rotateAround(new THREE.Vector2, -S.angle()),
M = Math.abs(E.y),
v = 2 * Math.max(p, y),
b = a.slice();
HSCore.Util.Math.isSamePoint(b[0], b[b.length - 1])  ||  b.push(b[0]);
const T = HSCore.Util.Math.isClockwise(b),
x = [a],
I = HSCore.Util.Collision.OffsetPolygon(x, v)[0];
t  &&  t.length > 0  &&  t.forEach((e => {

    const t = e.slice();
    HSCore.Util.Math.isSamePoint(t[0], t[t.length - 1])  ||  t.push(t[0]);
    const o = HSCore.Util.Math.isClockwise(t);
    T   == =  o  &&  t.reverse(), x.push(t)
}));
let w = 0;
I  &&  I.forEach((e => {

    const t = HSCore.Util.Math.getDistance(e, c);
    t > w  &&  (w = t)
}));
const D = Math.ceil(w / M) + 1,
H = [],
O = HSCore.Util.Math.toRadians(d),
L = m.clone().rotateAround(new THREE.Vector2, O),
F = g.clone().rotateAround(new THREE.Vector2, O);
for (let e = -D; e  <=  D; e++) {

    const t = L.clone().multiplyScalar(e).add(c);
    for (let o = -D; o  <=  D; o++) {

        const i = F.clone().multiplyScalar(o),
        n = t.clone().add(i);
        if (n.x  +=  s.sliderOffsetX  ||  0, n.y  +=  s.sliderOffsetY  ||  0, HSCore.Util.Math.isPointInPolygon(n, I)) {

            const t = {

                offsetPoint: n,
                vIndex: e,
                uIndex: o
            };
        H.push(t)
    }
}
}
const R = {

    operation: HSCore.Util.Collision.ClipType.inter,
    closed: !0
},
A = [];
A.push(new HSCore.Util.Math.Vec2(0, 0)),
A.push(new HSCore.Util.Math.Vec2(n, 0)),
A.push(new HSCore.Util.Math.Vec2(n, r)),
A.push(new HSCore.Util.Math.Vec2(0, r));
const B = new HSCore.Util.Math.Vec2(.5 * n, .5 * r),
U = A.map((e => e.clone().rotateAround(new THREE.Vector2, O))),
k = [];
return H.forEach((e => {

    const t = e.offsetPoint,
    o = U.map((e => new HSCore.Util.Math.Vec2(e.x + t.x, e.y + t.y))),
    i = u.BoundingBox2D.getBound(o);
    HSCore.Util.Collision.ClipPolygon2([o], x, R).forEach((t => {

        const o = t.outer,
        n = t.holes,
        r = o.slice();
        HSCore.Util.Math.isSamePoint(r[0], r[r.length - 1])  ||  r.push(r[0]);
        const a = HSCore.Util.Math.getBounds(r),
        s = i.center.clone();
        s.x  -=  a[0], s.y  -=  a[1];
        const l = {

            path: r,
            holes: n  ||  [],
            pavingOption: {

                point: s,
                rotation: d,
                defaultOffsetX: -B.x,
                defaultOffsetY: -B.y
            },
        anchorPointIndex: new THREE.Vector2(e.vIndex, e.uIndex),
        rotation: d
    };
k.push(l)
}))
})),
k
}
static getBound(e) {

    if (e.length < 1) return;
    const t = new HSCore.Util.BrepBound;
    return e.forEach((e => {

        t.appendPoint(e)
    })),
t
}
static splitBrickSeam(e) {

    const t = [],
    o = [],
    i = e.originalMaterial;
    let n;
    if (e.seamMaterial  &&  e.seamMaterial.hasOwnProperty("color")) n = _.cloneDeep(e.seamMaterial);
    else {

        n = _.cloneDeep(HSConstants.Constants.DEFAULT_SEAM_MATERIAL);
        const t = e.seamColor  ||  "#ffffff",
        o = HSCore.Material.Util.convertColorToNumber(t);
        n.color = o,
        n.colorMode = HSCore.Material.ColorModeEnum.color
    }
const r = S.processSeamMaterialForFGI(n);
n = r.seamMaterial;
const a = r.seamPavingOption,
s = (e, t) => {

    if (!t  ||  0   == =  t.length) return;
    let o = t[0],
    i = HSCore.Util.Math.getDistance(e, o);
    for (let n = 1; n < t.length; n++) {

        const r = HSCore.Util.Math.getDistance(e, t[n]);
        r < i  &&  (i = r, o = t[n])
    }
return o
},
l = e.path.slice();
HSCore.Util.Math.isSamePoint(l[0], l[l.length - 1])  ||  l.push(l[0]),
HSCore.Util.Math.isClockwise(l)  &&  l.reverse();
const c = [l],
d = [];
e.holes  &&  e.holes.length > 0  &&  e.holes.forEach((e => {

    const t = e.slice();
    HSCore.Util.Math.isSamePoint(t[0], t[t.length - 1])  ||  t.push(t[0]), HSCore.Util.Math.isClockwise(t)  ||  t.reverse(), d.push(t)
}));
const h = .5 * e.seamWidth,
u = {

    miterLimit: .02,
    arcTolerance: .01
},
g = HSCore.Util.Collision.offsetPolygons(c, -h, u);
if (g  &&  g.length > 1) {

    const i = g[0].slice(),
    n = HSCore.Util.Collision.offsetPolygons([i], h, u),
    r = {

        outer: l,
        holes: d
    },
a = {

    outer: n[0],
    holes: []
},
s = [],
c = {

    operation: HSCore.Util.Collision.ClipType.inter,
    subject_fillType: HSCore.Util.Collision.PolyFillType.positive,
    clip_fillType: HSCore.Util.Collision.PolyFillType.positive
},
p = HSCore.Util.Collision.ClipFaces([r], [a], c);
p  &&  p.length > 0  &&  s.xPushCollection(p);
const f = {

    operation: HSCore.Util.Collision.ClipType.diff,
    subject_fillType: HSCore.Util.Collision.PolyFillType.positive,
    clip_fillType: HSCore.Util.Collision.PolyFillType.positive
},
m = HSCore.Util.Collision.ClipFaces([r], [a], f);
m  &&  m.length > 0  &&  s.xPushCollection(m);
const y = 1e-4;
s.forEach((i => {

    const n = _.cloneDeep(e);
    let r = HSCore.Util.Collision.CleanPolygons([i.outer], y);
    if (r  &&  0  ! ==   r.length) {

        r = r[0], n.path = r, n.holes = i.holes;
        const e = S.splitBrickSeam(n);
        t.xPushCollection(e.brickData), o.xPushCollection(e.seamData)
    }
}))
} else if (g  &&  1   == =  g.length) {

const r = g[0].slice(),
c = d,
u = {

    path: r,
    matBound: S.getBound(r),
    holes: c,
    pavingOption: e.pavingOption,
    material: i,
    isBrick: !0
};
t.push(u);
for (let e = 0; e < l.length - 1; e++) {

    const t = l[e],
    i = s(t, r),
    c = l[e + 1],
    d = s(c, r),
    u = [];
    u.push(t),
    u.push(c),
    u.push(d),
    HSCore.Util.Math.isSamePoint(d, i)  ||  u.push(i);
    const g = new THREE.Vector2(t.x, t.y),
    p = new THREE.Vector3(t.x, t.y, 0),
    f = new THREE.Vector3(c.x, c.y, 0),
    m = new THREE.Line3(p, f),
    y = f.distanceTo(p),
    C = new THREE.Vector2(c.x - t.x, c.y - t.y).normalize();
    C.multiplyScalar(h).add(g).rotateAround(g, -Math.PI / 2);
    const S = new THREE.Vector3(C.x, C.y, 0),
    P = {

        uDirection: m,
        uLength: y,
        vDirection: new THREE.Line3(p, S),
        vLength: S.distanceTo(p)
    },
E = {

    path: _.cloneDeep(u),
    holes: [],
    pavingOption: _.cloneDeep(a),
    material: _.cloneDeep(n),
    uvDescription: P,
    isSeam: !0
};
o.push(E)
}
} else {

const o = S.getBound(e.path),
n = {

    path: e.path,
    matBound: o,
    holes: e.holes,
    pavingOption: e.pavingOption,
    material: i,
    isBrick: !0
};
t.push(n)
}
return {

    brickData: t,
    seamData: o
}
}
static getPatternBrickSeamData(e, t) {

    if (!e) return [];
    const o = S.processSeamMaterialForFGI(e.seam);
    if (!o) return [];
    const i = [],
    {

        seamMaterial: n,
        seamPavingOption: r
    } = o,
a = e.seam.seamWidth,
s = t  &&  t.rotation  ||  0,
l = HSCore.Util.Math.toRadians(s),
c = new THREE.Vector2;
return (e.pathsByProduct  ||  []).forEach((e => {

    const o = {

        path: e.outline[0].map((e => new THREE.Vector2(e.x, e.y))).map((e => e.rotateAround(c, l))),
        holes: [],
        material: e.materialData ? e.materialData : e.material  &&  e.material.getMaterialData(),
        seamWidth: a,
        seamMaterial: n,
        seamPavingOption: r,
        pavingOption: t,
        originalMaterial: e.material
    },
{

    brickData: s,
    seamData: d
} = S.splitBrickSeam(o),
h = {

    localId: e.localId,
    brickData: s,
    seamData: d
};
i.push(h)
})),
i
}
static processSeamMaterialForFGI(e) {

    const t = _.cloneDeep(e);
    return t.textureURI = t.iconSmallURI  ||  t.textureURI,
    HSCore.Material.Util.isUseTextureOfMaterial(t) ? t.color = 16777215 : HSCore.Material.Util.isUseColorOfMaterial(t)  &&  (t.textureURI = ""),
    {

        seamMaterial: t,
        seamPavingOption: {

            rotation: 0,
            point: {

                x: 0,
                y: 0
            }
    }
}
}
static splitBlockToBrickAndSeam(e, t) {

    if (!e  ||  !t) return void C.Logger.console.assert(!1, "invalid args!");
    const o = S.splitBrickSeam(e);
    e.brickData = o.brickData,
    e.seamData = o.seamData,
    e.brickData.forEach((t => {

        t.material  &&  (t.material.localId = e.localId)
    }))
}
static getChildByLocalId(e, t) {

    let o;
    return e.blocks.forEach((e => {

        e.localId   == =  t  &&  (o = e)
    })),
o
}
static createPolygonsByPatternSync(e, t, o, n) {

    const r = [];
    if (!t.path  ||  t.path.length < 2) return r;
    let a = new d.PavingOption(t.pavingOption);
    const c = t.leftTop  ||  i.MixPaint.getBoundingBox(t.path);
    a = a.clone({

        point: {

            x: a.point.x + c.x,
            y: a.point.y + c.y
        }
});
const u = new Map;
if (o)
for (const e of o) {

    const t = s.CommonUtil.parseMassPropertyToKey(e.key, e.localId);
    u.set(t, e)
}
const g = S.getPatternBrickSeamData(e, a),
{

    seamMaterial: p,
    seamPavingOption: f
} = S.processSeamMaterialForFGI(e.seam),
m = e.seam.seamWidth,
y = [{

        outer: t.path,
        holes: t.holes
    }];
return h.DiscretePolygon2d.verify(y),
l.PatternUtil.createPolygons(e, y, a.clone()).forEach((e => {

    const t = g.filter((t => t.localId   == =  e.localId));
    C.Logger.console.assert(t.length > 0);
    const o = e.materialData ? e.materialData : e.material.getMaterialData();
    e.subPolygons.forEach((i => {

        const a = {

            path: void 0,
            holes: [],
            key: void 0,
            material: void 0,
            pavingOption: void 0,
            originalMaterial: void 0,
            anchorPointIndex: void 0,
            localId: void 0,
            isSingleWoodBlock: void 0,
            seamMaterial: p,
            seamPavingOption: f,
            seamWidth: m,
            isUnbroken: !1,
            brickData: void 0,
            seamData: void 0
        },
    l = _.cloneDeep(o);
    let c;
    a.isSingleWoodBlock = !1, a.path = i.path, a.holes = i.holes  ||  [], a.originalMaterial = _.cloneDeep(o), a.anchorPointIndex = i.anchorPointIndex, a.key = i.anchorPointIndex, a.localId = e.localId, a.isUnbroken = i.isUnbroken  ||  !1;
    const h = s.CommonUtil.parseMassPropertyToKey(a.key, a.localId);
    if (c = u.get(h), c) a.material = c.material, a.originalMaterial = c.originalMaterial, a.pavingOption = new d.PavingOption(c.pavingOption), a.key = a.anchorPointIndex;
    else {

        const {

            brickPatternOption: e
        } = i;
    e.textureURI  &&  (l.textureURI = e.textureURI), a.material = l, a.pavingOption = new d.PavingOption(i.pavingOption)
}
if (a.pavingOption = a.pavingOption.clone({

    rotation: i.blockRotation
}), !0   == =  a.isSingleWoodBlock) {

const e = {

    rotation: 0,
    point: {

        x: 0,
        y: 0
    },
defaultOffsetX: 0,
defaultOffsetY: 0
};
e.rotation = a.pavingOption.rotation, e.point = a.pavingOption.point, e.defaultOffsetX = a.pavingOption.defaultOffsetX, e.defaultOffsetY = a.pavingOption.defaultOffsetY, a.pavingOption = new d.PavingOption(e)
}
S.processFreeBlocks(a, n).forEach((e => {

    S.splitBlockToBrickAndSeam(e, t[0]), r.push(e)
}))
}))
})),
r
}
static processFreeBlocks(e, t) {

    if (t  &&  0   == =  t.length) return [e];
    const o = [];
    e  &&  e.path  &&  o.push(e.path),
    e  &&  e.holes  &&  o.xPushCollection(e.holes);
    const i = [];
    t.forEach((e => {

        i.push(e.path)
    }));
const n = HSCore.Util.Collision.ClipPolygon2(o, i, {

    operation: HSCore.Util.Collision.ClipType.diff
}),
r = [];
return n.forEach((t => {

    const o = _.cloneDeep(e);
    o.path = t.outer, o.holes = t.holes  ||  [], o.isUnbroken = !1, e.isUnbroken  &&  0   == =  o.holes.length  &&  HSCore.Util.Math.isSamePolygonEx(e.path, o.path)  &&  (o.isUnbroken = !0), r.push(o)
})),
r
}
static createPolygonsByPattern(e, t, o, i, n = !1) {

    const r = [];
    if (!t  ||  t.length < 1  ||  t[0].outer.length < 2  ||  !e) return [];
    const a = _.cloneDeep(o),
    c = h.DiscretePolygon2d.getBound(t);
    c  &&  (a.point.x  +=  c.min.x, a.point.y  +=  c.min.y);
    const d = [];
    e.forEachChild((e => {

        d.push(e.getImageUrl())
    }));
const u = e.getPatternData();
return l.PatternUtil.createPolygons(u, t, a).forEach((t => {

    let o = d.find((e => e[t.localId]));
    o  &&  (o = o[t.localId]);
    const a = t.materialData ? t.materialData : t.material.getMaterialData();
    t.subPolygons.forEach((l => {

        const c = {

            path: void 0,
            holes: void 0,
            key: void 0,
            material: void 0,
            pavingOption: void 0,
            originalMaterial: void 0,
            anchorPointIndex: void 0,
            localId: void 0,
            absoluteMass: void 0
        };
    let d = a.clone(),
    h = a.clone(),
    {

        brickPatternOption: u,
        pavingOption: g
    } = l;
const {

    digest: p
} = u, f = s.CommonUtil.parseMassPropertyToKey(l.key, t.localId), m = i  &&  i.get(f), y = e.getChildByLocalId(t.localId);
if (o  &&  o.length > 1)
if (n  &&  m) {

    d = m.material, h = m.originalMaterial, u = m.pavingOptions;
    const e = a.metadata;
    !h.metadata  &&  (h.metadata = e), !d.metadata  &&  (d.metadata = e)
} else {

let t;
if (m  &&  y) {

    const i = y.material;
    e.isRotationMixPaving()  &&  m.originalMaterial.seekId   == =  i.seekId ? t = o.find((e => void 0  ! ==   e.textureRotation  &&  HSCore.Util.Math.nearlyEquals(e.textureRotation, -m.originalMaterial.rotation))) : i  &&  i.metadata.refSeekIds  &&  i.metadata.refSeekIds.length > 0  &&  (t = o.find((e => e.refSubSeekId  &&  e.refSubSeekId   == =  m.originalMaterial.seekId)))
}
if (!t) {

    const e = Math.floor(Math.random() * o.length);
    t = o[e]
}
const i = HSCore.Paint.PaintImageManager.instance().activeProvider.getDataImageFromCache(t.digest);
if (i ? d.textureURI = i : u.textureURI  &&  (d.textureURI = u.textureURI), h.rotation = -t.textureRotation, h.textureURI = t.refSubTextureURI  ||  a.textureURI, t.refSubSeekId) {

    h.seekId = d.seekId = t.refSubSeekId, h.refSeekId = d.refSeekId = t.refSubSeekId;
    const e = a.metadata;
    !h.metadata  &&  (h.metadata = e), !d.metadata  &&  (d.metadata = e)
}
d.tileSize_x = u.tileSize_x, d.tileSize_y = u.tileSize_y
}
else {

    if (m  &&  m.originalMaterial.seekId  ! ==   y.material.seekId) d = m.material, h = m.originalMaterial, g = m.pavingOptions;
    else {

        const e = HSCore.Paint.PaintImageManager.instance().activeProvider.getDataImageFromCache(p);
        e ? d.textureURI = e : u.textureURI  &&  (d.textureURI = u.textureURI)
    }
d.tileSize_x = u.tileSize_x, d.tileSize_y = u.tileSize_y
}
c.path = l.path, c.holes = l.holes, c.material = d, c.originalMaterial = h, c.pavingOption = Object.assign({
}, g), c.anchorPointIndex = l.anchorPointIndex, c.key = l.anchorPointIndex, c.absoluteMass = l.absoluteMass, c.localId = t.localId, r.push(c)
}))
})),
e.setReady(!0),
r
}
static createPatternPolygons(e, t = !1) {

    C.Logger.console.assert(e  &&  e.pattern, "polygon should have pattern");
    let o = [];
    if (e instanceof HSCore.Model.Region  &&  !(e instanceof HSCore.Model.Polygon)) o = e.geomPolygons;
    else {

        const t = e.getInnerBoundaryPoints().map((e => ({

            x: e.x,
            y: e.y
        }))),
    i = [];
    e.innerLoops  &&  e.innerLoops.forEach((e => {

        const t = e.getDiscretePoints().map((e => ({

            x: e.x,
            y: e.y
        })));
    i.push(t)
})),
o = [{

        outer: t,
        holes: i
    }],
h.DiscretePolygon2d.verify(o)
}
const {

    pattern: i,
    grid: n,
    pavingOption: r
} = e,
a = r.getArgs();
if (e instanceof HSCore.Model.Polygon) {

    const t = e.getBoundaryWidth();
    a.point.x  -=  t,
    a.point.y  -=  t
}
return S.createBlocksByPattern(i, o, a, n, t)
}
static getModifiedBlocks(e) {

    const t = new Map;
    for (const o in e.children)
    if (Object.prototype.hasOwnProperty.call(e.children, o)) {

        const i = e.children[o];
        if (i instanceof HSCore.Model.PatternBlock  &&  !(i instanceof HSCore.Model.FreePatternBlock)) {

            const e = i.keyInString,
            o = i.pavingOption,
            n = i.originalMaterial,
            r = i.material,
            a = i.key;
            t.set(e, {

                pavingOptions: o,
                material: r,
                originalMaterial: n,
                key: a,
                localId: i.localId
            })
    }
}
return t
}
static createBlocksByPattern(e, t, o, i = void 0, r = !1) {

    const a = new Map;
    if (i) {

        const e = S.getModifiedBlocks(i);
        for (const t of e) a.set(t[0], t[1])
    }
const l = S.createPolygonsByPattern(e, t, o, a, r),
c = [];
if (e  &&  l  &&  l.length > 0) {

    const t = [];
    l.forEach((o => {

        const r = n.PatternBlock.create(o.path, o.holes);
        r.setOriginPoints(o.path), r.localId = o.localId, o.material  &&  (o.originalMaterial  &&  (r.originalMaterial = o.originalMaterial), o.material  &&  r.setMaterial(o.material)), r.key = o.anchorPointIndex, r.pavingOption = new d.PavingOption(o.pavingOption), r.absoluteMass = o.absoluteMass;
        const l = e.isRotationMixPaving()  ||  Object.values(e.children).find((e => r.localId   == =  e.localId  &&  e.material.metadata.refSeekIds  &&  e.material.metadata.refSeekIds.length > 1)),
        h = s.CommonUtil.parseMassPropertyToKey(o.key, o.localId);
        (a.has(h)  ||  l)  &&  c.push(r), i  &&  (r.parents[i.id] = i), t.push(r)
    })),
i ? i.patternBlocks = t : C.Logger.console.log("null patternGrid!!!")
}
return c
}
static _getValue(e) {

    return HSCore.Util.Math.isZero(e) ? 0 : e
}
static getFreeBlockCreator(e) {

    return e.isGussetPattern() ? a.GussetBlock.create : r.FreePatternBlock.create
}
static createFreePavingBlocksByPattern(e, t, o) {

    let i = [];
    t  &&  (i = [{

            outer: t.path,
            holes: t.holes
        }], h.DiscretePolygon2d.verify(i));
const n = S.getFreeBlockCreator(e),
r = t.pavingOption,
a = S.createPolygonsByPattern(e, i, r, void 0);
if (e._ready) {

    const t = [];
    return a.forEach((i => {

        const r = n(i.path);
        r.setOriginPoints(i.path), r.localId = i.localId, i.material  &&  (i.originalMaterial  &&  (r.originalMaterial = i.originalMaterial), r.setMaterial(i.material)), r.key = i.anchorPointIndex, r.pavingOption = new d.PavingOption(i.pavingOption), r.absoluteMass = i.absoluteMass, r.pattern = e, o  &&  (r.parents[o.id] = o), t.push(r)
    })),
t
}
}
static getPavingPointFromMaterial(e, t, o) {

    const i = e.right - e.left,
    n = e.bottom - e.top;
    let r = S._getValue((t.offsetX  ||  0) * t.tileSize_x),
    a = S._getValue((t.offsetY  ||  0) * t.tileSize_y);
    o  &&  (r = S._getValue((t.defaultoffsetX  ||  0) * t.tileSize_x), a = S._getValue((t.defaultoffsetY  ||  0) * t.tileSize_y));
    const s = t.rotation ? {

        x: (0 + i) / 2,
        y: (0 + n) / 2
    } : null,
l = t.rotation ? t.rotation / 180 * Math.PI : 0,
c = Math.sin(l),
d = Math.cos(l),
h = {

    x: -r * d - a * c,
    y: a * d + -r * c
};
t.rotation  &&  (h.x  +=  (1 - d) * s.x + c * s.y, h.y  +=  (1 - d) * s.y - c * s.x);
const u = {

    x: h.x * d + h.y * c,
    y: h.y * d - h.x * c
};
return u.x = u.x % t.tileSize_x,
u.y = u.y % t.tileSize_y,
u.x < 0  &&  (u.x  +=  t.tileSize_x),
u.y < 0  &&  (u.y  +=  t.tileSize_y),
h.x = u.x * d - u.y * c,
h.y = u.y * d + u.x * c,
h
}
static getBlockMaterialDataFromPattern(e, t) {

    if (C.Logger.console.assert(e  &&  t, "pattern and localId should not be empty"), !t) return null;
    const o = e.getChildByLocalId(t);
    return C.Logger.console.assert(o, "brick of pattern should not be null"),
    o ? HSCore.Material.Util.getSafeMaterialData(o.material) : null
}
static getMaterial(e, t) {

    let o;
    return e instanceof HSCore.Model.Face ? o = e.material : e instanceof HSCore.Model.CustomizedModel  ||  e instanceof HSCore.Model.CustomizedPMModel  ||  e instanceof HSCore.Model.NCustomizedFeatureModel  ||  e instanceof HSCore.Model.NCustomizedModelLightSlot ? o = e.getFaceMaterial(t) : e instanceof HSCore.Model.Content  &&  (o = e.getMaterial(t)),
    o
}
static _isNormalPainted(e, t) {

    return "normal"   == =  S._getPaintType(e, t)
}
static _isMixPainted(e, t) {

    const o = HSCore.Material.Util.getEntityMaterial(e, t);
    return HSCore.Util.PaintMaterial.isMixPaintMaterial(o)
}
static _getPaintType(e, t) {

    const o = this._loadPaintData(e, t);
    return o  &&  o.meta  &&  o.meta.type ? o.meta.type : "none"
}
static updateEntityPaints(e) {

    e instanceof HSCore.Model.Face  &&  (S._isMixPainted(e)  ||  S._isNormalPainted(e))  &&  S.updateEntityFacePaint(e)
}
static updateEntityFacePaint(e, t, o) {

    e.isValid  &&  !e.isValid()  ||  (S._isNormalPainted(e, t) ? S._updateNormalPaintMaterial(e, t) : this._isMixPainted(e, t)  &&  S.updateMixPaintMaterial(e, t, o))
}
static _dumpMaterialData(e) {

    if (!e) return null;
    const t = {

        seekId: e.seekId,
        textureURI: e.textureURI,
        tileSize_x: e.tileSize_x,
        tileSize_y: e.tileSize_y,
        offsetX: e.offsetX,
        offsetY: e.offsetY,
        flipX: e.flipX,
        flipY: e.flipY,
        color: e.color,
        rotation: e.rotation,
        normalTexture: e.normalTexture,
        normalTileSize_x: e.normalTileSize_x,
        normalTileSize_y: e.normalTileSize_y,
        seamFillerSupported: e.seamFillerSupported,
        seamColor: e.seamColor,
        seamWidth: e.seamWidth,
        textureURIDefault: e.textureURIDefault,
        categoryId: e.categoryId,
        paintData: void 0
    },
o = "pinhua";
return e.paintData  &&  (t.paintData = {
}, HSCore.Util.PaintMaterial.isCustomizedTilesMaterial(e)  &&  (t.paintData[o] = e.paintData[o])),
t
}
static initNormalPaintData(e, t) {

    const o = S.getMaterial(e, t);
    return o ? o.mixpaint ? null : S._dumpMaterialData(o) : null
}
static getNormalPaintData(e, t) {

    let o;
    return o = S._isNormalPainted(e, t) ? _.cloneDeep(S._loadPaintData(e, t).data) : S.initNormalPaintData(e, t),
    o  &&  (o.paintData = o.paintData  ||  {
    }),
o
}
static _updateNormalPaintMaterial(e, t) {

    const o = S.getMaterial(e, t),
    i = S.getNormalPaintData(e, t),
    n = HSCore.Material.Manager.instance();
    ""   == =  i.textureURI  &&  n.getImageFromMaterialData(i).then((function (e) {

        e  &&  i.textureURI  ! ==   e  &&  (i.textureURI = e, o.set(i))
    })),
o.set(i)
}
static _loadPaintData(e, t) {

    const o = HSCore.Paint.PaintsUtil.getMaterial(e, t);
    if (!o) return null;
    const i = o.paintData;
    return i ? i.mixpaint : null
}
static _isConnected(e) {

    const t = .001;
    for (let o = 0; o < e.length; o++) {

        const i = e[o],
        n = HSCore.Util.Face.getBottomEdgeOfFace(i);
        if (!n) return !1;
        if (o > 0) {

            const i = HSCore.Util.Face.getBottomEdgeOfFace(e[o - 1]);
            if (!(HSCore.Util.Math.isSamePoint(n.from, i.from, t)  ||  HSCore.Util.Math.isSamePoint(n.from, i.to, t)  ||  HSCore.Util.Math.isSamePoint(n.to, i.from, t)  ||  HSCore.Util.Math.isSamePoint(n.to, i.to, t))) return !1
        }
}
return !0
}
static getCustomizedModelFacesBounding(e, t = []) {

    const o = {

        width: 0,
        height: 0,
        left: 0,
        top: 0
    };
if (!(e instanceof HSCore.Model.CustomizedModel  ||  e instanceof HSCore.Model.NCustomizedFeatureModel)) return o;
const i = S.getCustomizedModelFacePaintInfo(e, t[0]);
if (!i) return o;
const n = [];
t.forEach((t => {

    const o = e.getFacePaths(t);
    o.length  &&  o[0].forEach((e => {

        const {

            x: t,
            y: o
        } = new THREE.Vector3(e.x, e.y, e.z).applyMatrix4(i.svgMatrix);
    n.push({

        x: t,
        y: o
    })
}))
}));
const r = (0, u.getBounds)(n);
if (!r) return o;
const [a,
    s,
    l,
    c] = r;
return o.left = a,
o.top = s + c,
o.width = l,
o.height = c,
o
}
static getCustomizedModelFacesBackground(e, t, o) {

    const i = (e, t, i) => {

        const n = e.getFacePaths(t),
        r = o.left,
        a = o.top - o.height,
        s = n.map((e => e.map((e => {

            const {

                x: t,
                y: o
            } = new THREE.Vector3(e.x, e.y, e.z).applyMatrix4(i);
        return {

            x: t - r,
            y: o - a
        }
}))));
return s.forEach(((e, t) => {

    0   == =  t   == =  HSCore.Util.Math.isClockwise(e)  &&  e.reverse()
})),
{

    outer: s[0],
    holes: s.slice(1)
}
};
if (!t  ||  !t.length) return [];
const n = S.getCustomizedModelFacePaintInfo(e, t[0]);
if (!n) return [];
let r = [S.offsetPolygon(i(e, t[0], n.svgMatrix), .001)];
for (let o = 1; o < t.length; o++) {

    const a = i(e, t[o], n.svgMatrix);
    r = HSCore.Util.Collision.ClipFaces(r, [S.offsetPolygon(a, .001)], {

        operation: HSCore.Util.Collision.ClipType.union
    })
}
return r.map((e => S.offsetPolygon(e, -.001)))
}
static getNCustomizedModelFacesBounding(e, t = []) {

    const o = {

        width: 0,
        height: 0,
        left: 0,
        top: 0
    },
i = [];
t.forEach(((t, o) => {

    const n = e[o],
    r = S.getCustomizedModelFacePaintInfo(n, t),
    a = n.getFacePaths(t);
    a.length  &&  r  &&  a[0].forEach((e => {

        const {

            x: t,
            y: o
        } = new THREE.Vector3(e.x, e.y, e.z).applyMatrix4(r.svgMatrix);
    i.push({

        x: t,
        y: o
    })
}))
}));
const n = (0, u.getBounds)(i);
if (!n) return o;
const [r,
    a,
    s,
    l] = n;
return o.left = r,
o.top = a + l,
o.width = s,
o.height = l,
o
}
static getNCustomizedModelFacesBackground(e, t, o) {

    const i = (e, t, i) => {

        const n = e.getFacePaths(t),
        r = o.left,
        a = o.top - o.height,
        s = n.map((e => e.map((e => {

            const {

                x: t,
                y: o
            } = new THREE.Vector3(e.x, e.y, e.z).applyMatrix4(i);
        return {

            x: t - r,
            y: o - a
        }
}))));
return s.forEach(((e, t) => {

    0   == =  t   == =  HSCore.Util.Math.isClockwise(e)  &&  e.reverse()
})),
{

    outer: s[0],
    holes: s.slice(1)
}
};
if (!t  ||  !t.length) return [];
const n = S.getCustomizedModelFacePaintInfo(e[0], t[0]);
if (!n) return [];
let r = [S.offsetPolygon(i(e[0], t[0], n.svgMatrix), .001)];
for (let o = 1; o < t.length; o++) {

    const a = i(e[o], t[o], n.svgMatrix);
    r = HSCore.Util.Collision.ClipFaces(r, [S.offsetPolygon(a, .001)], {

        operation: HSCore.Util.Collision.ClipType.union
    })
}
return r.map((e => S.offsetPolygon(e, -.001)))
}
static updateMixPaintWithGroupBackground(e, t, o = []) {

    const i = t.map((t => {

        const i = t.split(";
        "),
        n = i.find((e => o.includes(e)))  ||  i[0],
        r = e.getFaceMaterial(n);
        return r  &&  r.mixpaint
    }));
if (i.some((e => !e))) return;
const n = [];
for (let o = 0; o < t.length; o++) {

    const r = t[o].split(";
    "),
    a = S.getCustomizedModelFacesBounding(e, r),
    s = HSCore.Util.Paints.getCustomizedModelFacesBackground(e, r, a)[0],
    l = {
    };
for (let t = 0; t < r.length; t++) {

    const o = S.getCustomizedModelFacesBounding(e, [r[t]]),
    i = {

        x: o.left - a.left,
        y: o.top - a.top
    };
l[r[t]] = {

    left: i.x,
    top: i.y,
    width: o.width,
    height: o.height
}
}
i[o].faceGroup.faceGroupId = t[o],
i[o].faceGroup.faceGroupBoundMap = l,
i[o].updateBackgroundPolygon(y.BackgroundPathUtil.toCurvePath(s)),
r.forEach((t => {

    const r = e.getFaceMaterial(t);
    r  &&  (r.mixpaint = i[o]), r  &&  n.push(t)
}))
}
e.dirtyFaceMaterial(n)
}
static updateNCusomizedModelMixPaintWithGroupBackground(e, t, o) {

    const i = null  ==  o ? void 0 : o.mixpaint;
    if (!i) return;
    const n = S.getNCustomizedModelFacesBounding(e, t),
    r = HSCore.Util.Paints.getNCustomizedModelFacesBackground(e, t, n)[0],
    a = {
    };
for (let o = 0; o < t.length; o++) {

    const i = S.getNCustomizedModelFacesBounding([e[o]], [t[o]]),
    r = {

        x: i.left - n.left,
        y: i.top - n.top
    };
a[t[o]] = {

    left: r.x,
    top: r.y,
    width: i.width,
    height: i.height
}
}
i.faceGroup.faceGroupId = t.join(";
"),
i.faceGroup.faceGroupBoundMap = a,
i.updateBackgroundPolygon(y.BackgroundPathUtil.toCurvePath(r)),
t.forEach(((t, o) => {

    const n = e[o].getFaceMaterial(t);
    n  &&  (n.mixpaint = i), e[o].dirtyFaceMaterial([t])
}))
}
static isSameModelFaceGroup(e, t) {

    if (t.length < 2) return !1;
    const o = e.getFaceMaterial(t[0]),
    i = o  &&  o.mixpaint;
    return i  &&  t.slice(1).every((t => {

        const o = e.getFaceMaterial(t);
        return o  &&  o.mixpaint   == =  i
    }))
}
static updateCustomizedFaceGroupMixpaint(e, t) {

    const o = t.mixpaint.faceGroupId,
    i = o.split(";
    ");
    (t => !!S.isSameModelFaceGroup(e, t)  &&  S.isCoplanarModelFaces(e, t)  &&  S.getUnitedModelFacePath(e, t))(i) ? S.updateMixPaintWithGroupBackground(e, [o]) : i.forEach((t => {

        const o = e.getFaceMaterial(t);
        if (o  &&  o.mixpaint) {

            const i = o.clone(),
            n = S.getCustomizedModelFacesBounding(e, [t]),
            r = HSCore.Util.Paints.getCustomizedModelFacesBackground(e, [t], n)[0];
            r  &&  i.mixpaint.updateBackgroundPolygon(y.BackgroundPathUtil.toCurvePath(r)), i.mixpaint.clearFaceGroup(), i.mixpaint.faceId = t, e.setFaceMaterial(t, i)
        }
}))
}
static disconnectFromFaceGroup(e) {

    var t;
    const o = null   == =  (t = e.material)  ||  void 0   == =  t ? void 0 : t.mixpaint,
    i = HSCore.Util.FaceGroup.getFaceGroupTransformMixpaint(e.id, o);
    if (!o  ||  !i) return;
    const n = i.inversed()  ||  new f.Matrix3,
    r = (new THREE.Matrix3).fromArray(n.toArray()),
    a = i.isIdentity() ? e.rawPath2d : this._transformPath(e.rawPath2d, i),
    s = o.clone();
    s  &&  e.material  &&  (s.updateBackgroundPolygon(a), s.transform(r), s.faceGroup.clear(), e.material.mixpaint = s)
}
static clearNCustomizedFaceGroup(e, t, o) {

    var i;
    const n = null  !=  o ? o : e.getFaceMaterial(t);
    let r;
    if (r = n  &&  n.mixpaint ? n.clone() : e.createFaceMaterial(t), r) {

        const o = this.getCustomizedModelFacePaintInfo(e, t);
        o  &&  r.mixpaint.updateBackgroundPolygon({

            outer: p.MathService.ins.getLinesFromVectors(o.facePaths2d[0]),
            holes: null   == =  (i = o.facePaths2d.slice(1))  ||  void 0   == =  i ? void 0 : i.map((e => p.MathService.ins.getLinesFromVectors(e)))
        }),
    r.mixpaint.faceGroup.clear(),
    r.mixpaint.faceId = t,
    e.setFaceMaterial(t, r)
}
}
static updateNCustomizedFaceGroupMixpaint(e, t) {

    const o = HSCore.Util.NCustomizedFaceGroup.getFaceItems(e, t);
    0   == =  o.length ? this.clearNCustomizedFaceGroup(e, t) : HSCore.Util.NCustomizedFaceGroup.hasFaceBackgroundChanged(e, t)  ||  !HSCore.Util.NCustomizedFaceGroup.isNCustomizedConnected(e, t) ? o.forEach((e => {

        this.clearNCustomizedFaceGroup(e.entity, e.faceType)
    })) : S.updateNCusomizedModelMixPaintWithGroupBackground(o.map((e => e.entity)), o.map((e => e.faceType)))
}
static _transformPath(e, t) {

    const o = e => e.forEach((e => e.transform(t)));
    return o(e.outer),
    e.holes  &&  e.holes.forEach((e => o(e))),
    e
}
static updateWallFaceGroupMixpaint(e, t) {

    const o = HSCore.Doc.getDocManager().activeDocument,
    i = e.mixpaint.faceGroupId.split(";
    "),
    n = [];
    for (let e = 0; e < i.length; e++) {

        const t = o.getEntityById(i[e]);
        t  &&  n.push(t)
    }
if (n.length > 1  &&  this._isConnected(n)) {

    const o = [];
    for (let e = 0; e < n.length; e++) {

        const t = HSCore.Util.FaceGroup.getFaceGroupTransform(n[e]),
        i = t  &&  !t.isIdentity() ? this._transformPath(n[e].rawPath2d, t) : n[e].rawPath2d;
        o.push(i)
    }
let i = e.mixpaint.getBackgroundPath();
const r = p.ServiceManager.getClipperService().clip(o, [], p.ClipMode.Union);
if (1   == =  r.length  &&  (i = r[0]), !i) return;
e.mixpaint.updateBackgroundPolygon(i, t)
} else n.forEach((e => {

this.disconnectFromFaceGroup(e)
}))
}
static offsetPolygon(e, t) {

    const o = (e, t) => (HSCore.Util.Math.isSamePoint(e[0], e[e.length - 1], .001)  ||  e.push(e[0]), t  &&  !HSCore.Util.Math.isClockwise(e)  &&  e.reverse(), !t  &&  HSCore.Util.Math.isClockwise(e)  &&  e.reverse(), e);
    o(e.outer, !1),
    e.holes.forEach((e => o(e, !0)));
    const i = HSCore.Util.Collision.OffsetPolygon([e.outer, ...e.holes], t, {

        miterLimit: .02,
        arcTolerance: .01
    });
return {

    outer: i[0],
    holes: i.slice(1)
}
}
static isCoplanarModelFaces(e, t) {

    if (t.length < 2) return !1;
    const o = e.getGraphicsData(),
    i = t.map((t => {

        const i = o.faces.get(t);
        return e.getFaceProjectionPlane(t, i)
    })),
n = i[0];
return n  &&  i.slice(1).every((e => e  &&  HSCore.Util.Math.nearlyEquals(e.constant, n.constant)  &&  HSCore.Util.Math.nearlyEquals(e.normal.dot(n.normal), 1)))
}
static getUnitedModelFacePath(e, t) {

    const o = t.map((t => {

        const o = HSCore.Util.Paints.getCustomizedModelFacePaintInfo(e, t);
        let i = e.getFacePaths(t);
        return i.length  &&  o ? (i = i.map((e => e.map((e => {

            const {

                x: t,
                y: i
            } = new THREE.Vector3(e.x, e.y, e.z).applyMatrix4(o.svgMatrix);
        return {

            x: t,
            y: i
        }
})))), {

outer: i[0],
holes: i.slice(1)
}) : {

outer: [],
holes: []
}
}));
let i = [S.offsetPolygon(o[0], .001)];
return o.slice(1).forEach((e => {

    i = HSCore.Util.Collision.ClipFaces(i, [S.offsetPolygon(e, .001)], {

        operation: HSCore.Util.Collision.ClipType.union
    })
})),
i.map((e => S.offsetPolygon(e, -.001)))
}
static updateMixPaintMaterial(e, t, o) {

    const i = S.getMaterial(e, t);
    if (i.mixpaint)
    if (i.mixpaint.faceGroupId) e instanceof HSCore.Model.CustomizedModel ? this.updateCustomizedFaceGroupMixpaint(e, i) : e instanceof HSCore.Model.NCustomizedFeatureModel  ||  e instanceof HSCore.Model.NCustomizedModelLightSlot ? this.updateNCustomizedFaceGroupMixpaint(e, t) : this.updateWallFaceGroupMixpaint(i, o);
    else {

        const n = y.BackgroundPathUtil.getDiscretePath(e, t);
        if (n.outer.length < 3) return;
        if (HSCore.Util.Math.simplifyPolygon(n.outer, HSConstants.Constants.SKETCH2D_LENGTH_TOL).length < 3) return;
        const r = y.BackgroundPathUtil.toCurvePath(n);
        i.mixpaint.updateBackgroundPolygon(r, o)
    }
}
static recomputeFullPaving(e) {

    if (!e  ||  !e.fullPavingOption  ||  0   == =  e.freePatternBlocks.length) return;
    const t = e.parent.getInnerBoundaryPoints().map((e => ({

        x: e.x,
        y: e.y
    })));
t  &&  t[0]  ! ==   t[t.length - 1]  &&  t.push(t[0]);
const o = e.parent.getAllHoles(),
i = {

    path: t,
    pavingOption: e.fullPavingOption,
    holes: o
},
n = e.freePatternBlocks[0].pattern,
r = S.createFreePavingBlocksByPattern(n, i, e);
r  &&  (r.forEach((e => {

    e.rotationAngle = HSCore.Util.Math.toRadians(i.pavingOption.rotation), e.localPavingPoint = ((e, t) => {

        const o = (e => {

            const t = e.points.concat();
            t.push(t[0]);
            const o = HSCore.Util.Math.getMassProperties(t);
            return {

                x: o[1],
                y: o[2]
            }
    })(t),
i = e.x - o.x,
n = e.y - o.y,
r = HSCore.Util.Math.rotatePointCW({

    x: 0,
    y: 0
}, {

x: i,
y: n
}, HSCore.Util.Math.toDegrees(t.rotationAngle));
return {

    x: r.x,
    y: r.y
}
})(i.pavingOption.point, e), e.free = !0
})), e.freePatternBlocks = r)
}
static recomputeFreePatternBlock(e) {

    if (!(e instanceof HSCore.Model.PatternGrid)  ||  e.fullPavingOption) return;
    const t = e.getUniqueParent();
    if (!(t instanceof HSCore.Model.Region)) return;
    const o = e.freePatternBlocks;
    if (!o  ||  !o.length) return;
    const i = [],
    n = (e, t) => {

        let o = 0,
        i = !0,
        n = !1;
        for (let o = 0; o < t.length; o++) {

            const r = t[o];
            if (HSCore.Util.Math.isPointInPolygon(r, e) ? n = !0 : i = !1, !i  &&  n) break
        }
    return o = i ? 2 : n ? 1 : 0,
    o
};
t.geomPolygons.forEach((e => {

    if (!e  ||  !e.outer  ||  !e.holes) return;
    const t = e.outer,
    r = e.holes;
    o.forEach((e => {

        const o = e.points;
        let a = 0;
        for (let e = 0; e < r.length; e++) {

            const t = r[e];
            if (a = n(t, o), 1   == =  a  ||  2   == =  a) break
        }
    const s = n(t, o);
    if (!(2   == =  s  &&  2  ! ==   a  ||  1   == =  s  &&  2  ! ==   a)) return;
    const l = o.slice(),
    c = [];
    if (1   == =  s  &&  c.push(t), 1   == =  a  &&  c.xPushCollection(r), !c.length) return void i.push(e);
    const d = HSCore.Util.Collision.ClipPolygon2([l], c, {

        operation: HSCore.Util.Collision.ClipType.inter
    });
d  &&  1   == =  d.length ? (e.points = d[0].outer, i.push(e)) : d  &&  d.length > 1  &&  d.forEach((t => {

    e.clone().points = t.outer, i.push(e)
}))
}))
})),
e.freePatternBlocks = i
}
}
t.PaintsUtil = S,
t.PaintFaceMarker = class {

    constructor() {

        this.entityPaintStatusById = {
        },
    this.geometryChangedFaces = new Set,
    this.eventHooks = {
    }
}
dispose() {

    for (const e in this.eventHooks) Object.prototype.hasOwnProperty.call(this.eventHooks, e)  &&  this.eventHooks[e].dispose();
    this.eventHooks = {
    },
this.clearEntityPaintStatus()
}
bindEvents(e) {

    if (this.eventHooks[e.id]) return;
    const t = this;
    e instanceof HSCore.Model.Scene ? e.forEachLayer((e => {

        t.bindEvents(e)
    })) : e instanceof HSCore.Model.Layer ? (e.forEachSlab((e => {

    t.bindEvents(e)
})), e.forEachWall((e => {

t.bindEvents(e)
}))) : e instanceof HSCore.Model.Wall  ||  e instanceof HSCore.Model.Slab ? e.forEachFace((e => {

t.bindEvents(e)
})) : e instanceof HSCore.Model.Face  &&  t._tryMarkPaintedFace(e);
const o = new HSCore.Util.SignalHook(this);
o.listen(e.signalChildAdded, (e => {

    const t = e.data.entity;
    this.bindEvents(t), (t instanceof HSCore.Model.Wall  ||  t instanceof HSCore.Model.Slab)  &&  t.forEachFace((e => this.geometryChangedFaces.add(e)))
})),
this.eventHooks[e.id] = o
}
clearEntityPaintStatus() {

    Object.keys(this.entityPaintStatusById).forEach((e => {

        const t = this.entityPaintStatusById[e];
        t  &&  t.dispose(), delete this.entityPaintStatusById[e]
    }))
}
onEntityChanged(e, t) {

    const {

        data: o
    } = t;
o  &&  o.type   == =  HSCore.Model.EntityEventType.Geometry  &&  this.geometryChangedFaces.add(e)
}
updateChangedFaces() {

    for (const e of this.geometryChangedFaces) e instanceof HSCore.Model.Face  &&  S.updateFaceMixpaint(e);
    this.geometryChangedFaces.clear()
}
_tryMarkPaintedFace(e, t) {

    let o = this.entityPaintStatusById[e.id];
    o  &&  o.dispose(),
    o = new HSCore.Util.SignalHook(this),
    o.listen(e.signalDirty, this.onEntityChanged.bind(this, e)),
    this.entityPaintStatusById[e.id] = o
}
}
}

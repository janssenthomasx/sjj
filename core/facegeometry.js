/**
 * Module: FaceGeometry
 * Original ID: 98415
 * Exports: FaceGeometry
 */

function (e, t, o) {

    "use strict";
    var i = this  &&  this.__awaiter  ||  function (e, t, o, i) {

        return new (o  ||  (o = Promise))((function (n, r) {

            function a(e) {

                try {

                    l(i.next(e))
                } catch (e) {

                r(e)
            }
    }

function s(e) {

    try {

        l(i.throw(e))
    } catch (e) {

    r(e)
}
}

function l(e) {

    var t;
    e.done ? n(e.value) : (t = e.value, t instanceof o ? t : new o((function (e) {

        e(t)
    }))).then(a, s)
}
l((i = i.apply(e, t  ||  [])).next())
}))
};
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.FaceGeometry = void 0;
const n = o(75312),
r = o(48890),
a = o(87861),
s = o(61403),
l = o(8013),
c = o(93596),
d = o(59145),
h = o(39078),
u = o(24768),
g = o(74098),
p = o(41861),
f = "unknown",
m = 1e-4,
y = new THREE.Vector3(0, 0, 1);

function _(e) {

    return !(!e  ||  !e.segments)
}

function C(e, t) {

    const o = [];
    if (e.holes.length > 0) {

        const t = HSCore.Util.Collision.ClipPolygon2([e.outer], e.holes, {

            operation: HSCore.Util.Collision.ClipType.diff
        });
    t  &&  t.length > 0  &&  o.xPushCollection(t)
} else o.push(e);
const i = e => e.map((e => new THREE.Vector3(e.x, e.y, 0).applyMatrix4(t)));
return o.map((e => ({

    outer: i(e.outer),
    holes: e.holes.map(i)
})))
}
class S extends n.BaseObject {

    constructor(e, t, o, i, n) {

        super(e, t, o),
        this.faceInfo = null,
        this._provider = i,
        this._customAttrs = n  ||  {
        }
}
set customRCP(e) {

    this._customRCP = e
}
get geometryDirty() {

    return this._geometryDirty
}
set geometryDirty(e) {

    e  &&  HSCore.Doc.getDocManager().activeDocument.geometryManager.clearCacheFaceGeomInfo(this.entity.id),
    this._geometryDirty = e
}
onInit() {

    Object.values(this.entity.children).forEach((e => {

        this.createViewModel(e)
    }), this)
}
get provider() {

    return this._provider
}
onEntityDirty(e) {

    this._provider instanceof r.SlabDataProvider  &&  this._provider.clearCacheGeometryData  &&  this._provider.clearCacheGeometryData(this.entity)
}
_getTransform(e, t, o) {

    const i = (new THREE.Matrix4).makeTranslation(t.x, t.y, t.z);
    return i.multiply(o).multiply((new THREE.Matrix4).makeTranslation(-e.width / 2, -e.height / 2, 0)),
    i
}
isRcpFace() {

    if (void 0  ! ==   this._customRCP) return this._customRCP;
    let e = h.MaterialUtil.isRCP(this.entity);
    return g.FaceGroupUtil.isFaceGroup(this.entity)  &&  g.FaceGroupUtil.faceGroupNeedClearRCP(this.entity)  &&  (e = !1),
    e
}
_updateFaceInfo(e) {

    const t = this._provider.getFacePath(this.entity, e);
    if (!t  ||  t.length < 3) return this.faceInfo = null,
    void (this.positionDirty = !1);
    t.surface ? this._updateSurFaceInfo(t.surface) : this._updatePlaneFaceInfo(t, this.isRcpFace())
}
_updatePlaneFaceInfo(e, t = !1) {

    t  &&  (e = e.slice().reverse());
    const o = this._getTransInfoFromGeom(e),
    i = o.outer;
    if (!i) return void (this.faceInfo = null);
    const n = o.matrix,
    r = o.bbound;
    let a;
    e.holes  &&  (a = e.holes.map((e => e.map((e => new THREE.Vector3(e.x, e.y, e.z).applyMatrix4(n))))));
    const s = this.entity;
    let l = this._provider.getFaceHoles([{

            face: s,
            matrixToXY: n
        }])[s.id]  ||  [];
if (a  &&  (l = l.concat(a)), l = l.map((e => e.map((e => ({

    x: e.x - r.left,
    y: e.y - r.bottom
}))))), this.context.enableModelClip) {

const e = this._provider.getCustomizedModelsOnFace(s),
t = function (e, t, o) {

    const i = [];
    if (e.length  <=  2) return i;
    const n = new THREE.Vector3(e[0].x, e[0].y, 0),
    r = new THREE.Vector3(e[1].x, e[1].y, 0),
    a = new THREE.Line3(n, r);
    let s = new THREE.Vector3(e[2].x, e[2].y, 0);
    for (const t of e)
    if (!GeLib.LineUtils.isPointOnLine(new THREE.Vector3(t.x, t.y, s.z), a)) {

        s = new THREE.Vector3(t.x, t.y, s.z);
        break
    }
const l = (new THREE.Plane).setFromCoplanarPoints(n, r, s);
return t.forEach((e => {

    const t = ((e, t) => {

        const o = e.rotation / 180 * Math.PI,
        i = new THREE.Quaternion;
        i.setFromAxisAngle(y, -o);
        const n = new THREE.Vector3(e.x, e.y, e.z);
        n.multiplyScalar(1);
        const r = new THREE.Vector3(1, 1, 1),
        a = new THREE.Matrix4;
        return a.compose(n, i, r), a
    })(e);
if (!e.webCADDocument) return;
const n = WebCADModelAPI.getPathsOnPlane(e.webCADDocument, t, l, .001);
n  &&  n.length > 0  &&  n.forEach((e => {

    for (let t = 0; t < e.length; t++) e[t] = e[t].map((e => ({

        x: e.x - o.left,
        y: e.y - o.top
    }))), e[t].reverse(), i.push(e[t])
}))
})),
i
}(this.geometry, e, r)  ||  [];
l = l.concat(t)
}
const d = new THREE.Vector3(r.left, r.bottom, 0);
this._matrixLocal = (new THREE.Matrix4).getInverse(n).multiply((new THREE.Matrix4).setPosition(d)),
this.faceInfo = {

    outer: i,
    holes: l,
    geometry: C({

        outer: i,
        holes: l
    }, this._matrixLocal),
isRCP: t
},
c.TransUtil.convertMatrixUnit(this._matrixLocal, void 0),
this.positionDirty = !1,
this.needUpdateMatrix = !0
}
_getProjectPolygonInfo(e, t) {

    const o = [];
    let i;
    e.forEach((e => {

        i = void 0   == =  i  ||  i > e.z ? e.z : i
    }));
const n = {

    x: t.x,
    y: t.y,
    z: i
};
return e.forEach((e => {

    o.push({

        x: Math.sqrt((e.x - n.x) * (e.x - n.x) + (e.y - n.y) * (e.y - n.y)),
        y: e.z - (i  ||  0)
    })
})),
{

    polygon: o,
    leftBottom: n
}
}
_getProjectPoint(e, t) {

    return {

        x: Math.sqrt((e.x - t.leftBottom.x) * (e.x - t.leftBottom.x) + (e.y - t.leftBottom.y) * (e.y - t.leftBottom.y)),
        y: e.z - t.leftBottom.z
    }
}
_getFlipType(e, t, o, i) {

    const n = t[i[0]],
    r = t[i[1]],
    a = this._getProjectPoint(n, o),
    s = this._getProjectPoint(r, o),
    l = {

        x: (a.x + s.x) / 2,
        y: (a.y + s.y) / 2
    };
if ("xy"   == =  e) {

    if (!HSCore.Util.Math.nearlyEquals(n.z, r.z, m)) return f;
    if (HSCore.Util.Math.isPointInPolygonFast({

        x: l.x,
        y: l.y + 2 * m
    }, o.polygon)) return "flipUp";
if (HSCore.Util.Math.isPointInPolygonFast({

    x: l.x,
    y: l.y - 2 * m
}, o.polygon)) return "flipDown"
} else if ("yz"   == =  e) {

if (!HSCore.Util.Math.nearlyEquals(n.x, r.x, m)  ||  !HSCore.Util.Math.nearlyEquals(n.y, r.y, m)) return f;
if (HSCore.Util.Math.isPointInPolygonFast({

    x: l.x + 2 * m,
    y: l.y
}, o.polygon)) return "flipRight";
if (HSCore.Util.Math.isPointInPolygonFast({

    x: l.x - 2 * m,
    y: l.y
}, o.polygon)) return "flipLeft"
}
return f
}
_getPointIndex(e, t) {

    for (let o = 0; o < t.length; o++)
    if (HSCore.Util.Math.isSamePoint3(e, t[o], m)) return o;
    return -1
}
_isPointInHoleProfile(e, t, o) {

    const i = this._getProjectPoint(e, t);
    for (let n = 0; n < t.polygon.length - 1; n++)
    if (HSCore.Util.Math.isPointInLineSegment(i, t.polygon[n], t.polygon[n + 1], m)  &&  GeLib.VectorUtils.isSameDirection(GeLib.VectorUtils.toTHREEVector3ByTwoPoints(e, o[n]), GeLib.VectorUtils.toTHREEVector3ByTwoPoints(o[n + 1], o[n]), m)  &&  GeLib.VectorUtils.isSameDirection(GeLib.VectorUtils.toTHREEVector3ByTwoPoints(e, o[n + 1]), GeLib.VectorUtils.toTHREEVector3ByTwoPoints(o[n], o[n + 1]), m)) return !0;
    return !1
}
getMatrixToLocal(e) {

    if (!e) return;
    const t = c.TransUtil.toXYPlanMatrixUp(e, this.getOpenginHostFaceXAxis(e));
    if (!t) return;
    const o = e.map((e => new THREE.Vector3(e.x, e.y, e.z).applyMatrix4(t))),
    i = new s.Bound;
    return o.forEach((e => {

        i.appendPoint(e)
    })),
(new THREE.Matrix4).setPosition(new THREE.Vector3(-i.left, -i.bottom, 0)).multiply(t)
}
getOpenginHostFaceXAxis(e) {

    if (!e  ||  e.length < 3) return;
    const t = this.entity.getUniqueParent();
    if (!t) return;
    const o = t.hostFace;
    if (!o) return;
    if (!HSCore.Util.Content.isWallOpening(t)) return;
    if (!(t instanceof HSCore.Model.Hole  ||  t instanceof HSCore.Model.Door  ||  t instanceof HSCore.Model.Window  ||  t instanceof HSCore.Model.DHole)) return;
    const i = t.getFaceType(this.entity);
    if ([HSCore.Model.WallFaceType.top, HSCore.Model.WallFaceType.bottom].includes(i)) return;
    if (this.getHostFaceOfBottomFace()) return;
    const n = (new THREE.Plane).setFromCoplanarPoints(e[0], e[1], e[2]).normal;
    if ((0, d.nearlyEquals)(n.z, 0)  ||  (0, d.isSamePoint3)(n, {

        x: 0,
        y: 0,
        z: 1
    })  &&  (0, d.nearlyEquals)(e[0].z, 0)) return;
const r = HSCore.Doc.getDocManager().activeDocument.geometryManager.getFaceGeomInfo(o);
if (r  &&  r.matrix) {

    const e = new THREE.Vector3;
    return r.matrix.extractBasis(e, new THREE.Vector3, new THREE.Vector3),
    e.normalize()
}
}
_updateSurFaceInfo(e) {

    if (this.faceInfo = null, !e  ||  !e.path  ||  e.path.length < 3) return void (this.positionDirty = !1);
    const t = this.getMatrixToLocal(e.planePath),
    o = e => new THREE.Vector3(e.x, e.y, e.z).applyMatrix4(t),
    i = e.path.map(o),
    n = e.planePath.map(o),
    r = (e.planeHoles  ||  []).map((e => e.map(o))),
    a = e.segments.map((e => {

        const t = e.planePath.map(o);
        return {

            path: e.path.map(o),
            planePath: t
        }
}));
this.faceInfo = {

    outer: n,
    holes: r,
    path: i,
    planePath: n,
    planeHoles: r,
    segments: a
},
this._matrixLocal = (new THREE.Matrix4).getInverse(t),
c.TransUtil.convertMatrixUnit(this._matrixLocal, void 0),
this.positionDirty = !1,
this.needUpdateMatrix = !0
}
onUpdate(e) {

    this._updateFaceInfo(e),
    this._previewData = null
}
onUpdatePosition(e) {

    this.positionDirty  &&  (this._updateFaceInfo(e), this._previewData = null)
}
_getWallFaceCustomAttrs(e) {

    const t = HSCore.Doc.getDocManager().geometryManager,
    o = e.parent  ||  this.entity.getUniqueParent();
    let i,
    n = e.roomType ? e.roomType : "none",
    r = "",
    s = e.roomArea;
    if ("none"   == =  n) {

        const e = t.getWallRoomsInfo(o)[0];
        e  &&  e.floor  &&  (n = e.floor.roomType ? e.floor.roomType : "none", r = e.floor.id, n = `${
            n
        }-${
        r
    }`, s = a.Util.getRoomArea(e.floor))
}
for (const e in o.faces)
if (o.faces[e][this.entity.id]) {

    i = e;
    break
}
let l = "";
switch (i) {

    case "left":
    case "right":
    l = e.inRoom ? "WallInner" : "WallOuter";
    break;
    case "top":
    l = "WallTop";
    break;
    case "bottom":
    l = "WallBottom";
    break;
    case "front":
    l = "Front";
    break;
    case "back":
    l = "Back"
}
return {

    roomType: n,
    type: l,
    roomArea: s
}
}
_isLowestFace(e, t) {

    const o = [],
    i = [];
    for (const t in e.faces.bottom) o.push(e.faces.bottom[t]);
    if (1  ! ==   o.length  ||  o[0].ID  ! ==   t) return !1;
    for (const t in e.faces.top) i.push(e.faces.top[t]);
    return !(i.length < 1  ||  !o[0].instanceOf(HSConstants.ModelClass.NgFace)  ||  !i[0].instanceOf(HSConstants.ModelClass.NgFloor))
}
_isHighestFace(e, t) {

    const o = [],
    i = [];
    for (const t in e.faces.top) i.push(e.faces.top[t]);
    if (1  ! ==   i.length  ||  i[0].ID  ! ==   t) return !1;
    for (const t in e.faces.bottom) o.push(e.faces.bottom[t]);
    return !(o.length < 1  ||  !o[0].instanceOf(HSConstants.ModelClass.NgCeiling)  ||  !i[0].instanceOf(HSConstants.ModelClass.NgFace))
}
_getSlabFaceCustomAttrs(e) {

    const t = e.parent  ||  this.entity.getUniqueParent();
    let o = e.roomType ? e.roomType : "none",
    i = "",
    n = e.roomArea ? e.roomArea : 0;
    if ("none"   == =  o  &&  !this._isLowestFace(t, e.entityId)  &&  !this._isHighestFace(t, e.entityId)) {

        const e = t.faces.top;
        for (const t in e) {

            const r = e[t];
            if (r  &&  r instanceof HSCore.Model.Floor) {

                o = r.roomType ? r.roomType : o,
                i = r.id,
                o = `${
                    o
                }-${
                i
            }`,
        n = a.Util.getRoomArea(r);
        break
    }
}
}
let r = "";
for (const e in t.faces)
if (t.faces[e][this.entity.id]) {

    r = e;
    break
}
if (r  &&  r.length) {

    const e = r.slice(0, 1).toUpperCase();
    r = e + r.slice(1)
}
let s = r  &&  r.length ? `Slab${
    r
}` : "Slab";
return this.entity instanceof HSCore.Model.Floor  &&  (s = "Floor"),
this.entity instanceof HSCore.Model.Ceiling  &&  (s = "Ceiling"),
{

    roomType: o,
    type: s,
    roomArea: n
}
}
_getOpeningFaceCustomAttrs(e) {

    const t = e.parent  ||  this.entity.getUniqueParent();
    let o = e.roomType ? e.roomType : "none",
    i = "",
    n = e.roomArea;
    if ("none"   == =  o) {

        const e = t.hostFace,
        r = HSCore.Doc.getDocManager().geometryManager.getFaceRoomInfo(e);
        r  &&  r.floor  &&  (o = r.floor.roomType ? r.floor.roomType : "none", i = r.floor.id, o = `${
            o
        }-${
        i
    }`, n = a.Util.getRoomArea(r.floor))
}
let r = "";
switch (!0) {

    case t.instanceOf(HSConstants.ModelClass.NgHole):
    r = "Hole";
    break;
    case t.instanceOf(HSConstants.ModelClass.NgDoor):
    r = "Door";
    break;
    case t.instanceOf(HSConstants.ModelClass.NgWindow):
    r = "Window"
}
return {

    roomType: o,
    type: r,
    roomArea: n
}
}
_getFaceCustomAttrs() {

    const e = this.entity,
    t = HSCore.Doc.getDocManager().geometryManager.getFaceRoomInfo(e);
    let o,
    i = "none",
    n = "",
    r = !1;
    t  &&  t.floor  &&  (i = t.floor.roomType ? t.floor.roomType : "none", n = t.floor.id, r = !0, o = a.Util.getRoomArea(t.floor)),
    i = n  &&  n.length ? `${
        i
    }-${
    n
}` : i;
const s = this.entity.getUniqueParent();
let l = "";
if (s) {

    let e;
    if (s.instanceOf(HSConstants.ModelClass.NgWall)  &&  s.faces  &&  (e = this._getWallFaceCustomAttrs({

        inRoom: r,
        roomType: i,
        parent: s,
        roomArea: o
    }), i = e.roomType, l = e.type, o = e.roomArea), s.instanceOf(HSConstants.ModelClass.Slab)  &&  s.faces) {

    const t = this.entity.ID;
    e = this._getSlabFaceCustomAttrs({

        inRoom: r,
        roomType: i,
        parent: s,
        roomArea: o,
        entityId: t
    }),
i = e.roomType,
l = e.type,
o = e.roomArea
} (s.instanceOf(HSConstants.ModelClass.NgHole)  ||  s.instanceOf(HSConstants.ModelClass.NgDoor)  ||  s.instanceOf(HSConstants.ModelClass.NgWindow))  &&  s.hostFace  &&  s.faces  &&  (e = this._getOpeningFaceCustomAttrs({

inRoom: r,
roomType: i,
parent: s,
roomArea: o
}), i = e.roomType, l = e.type, o = e.roomArea)
}
return {

    roomType: i,
    type: l,
    parentId: s ? s.id : "",
    roomArea: o
}
}
updateRoomCustomAttrs() {

    return this._getFaceCustomAttrs()
}
_getFaceData() {

    const e = this.faceInfo,
    t = e.outer.map((e => ({

        x: e.x,
        y: e.y
    }))),
o = e.holes.map((e => e.map((e => ({

    x: e.x,
    y: e.y
})))));
let i = null;
this.entity instanceof HSCore.Model.Floor  &&  (i = this.getBottomFaceGeometries());
const n = g.FaceGroupUtil.getFaceGroupTransform(this.entity);
return {

    isNewFGI: !0,
    bg: {

        outer: t,
        holes: o
    },
isNewMixPaint: !!n,
bottomFaceGeometries: i,
transform: n
}
}
toGraphicsDataAsync(e) {

    return i(this, void 0, void 0, (function* () {

        if (!this.faceInfo) return {

            objects: [],
            meshDefs: []
        };
    HSCore.Util.Face.isFacePreview(this.entity)  &&  p.Logger.console.log("should not call this when face in preview");
    const e = {

        entityId: this.entity.id,
        type: HSConstants.GraphicsObjectType.Mesh,
        visible: this.entity.isValid()
    },
t = this.entity.id + HSCore.Util.Math.random(13),
o = this.entity.material.getMaterialDataForFGI(),
i = {

    mergeMesh: !0,
    entityTag: this.entity.tag
};
let n = [];
if (_(this.faceInfo)) {

    const e = this._getFaceData(),
    t = Object.assign(Object.assign({
    }, e), this.faceInfo);
n = yield u.MixPaveIntegration.ins.getMeshsByArcAsync(this.entity.material, t, o, i)
} else {

if (this.getHostFaceOfBottomFace()) return {

    objects: [],
    meshDefs: []
};
const e = this._getFaceData();
n = yield u.MixPaveIntegration.ins.getMeshsAsync(this.entity.material, e, o, i)
}
return this.meshToGraphicDatas(e, n, t, 0, {
})
}))
}
meshToGraphicDatas(e, t, o, i, n) {

    let r = [];
    const s = [];
    return t.forEach((t => {

        if (!t.meshDef) return void assert(!1, `${
            this.entity.tag
        }: invalid graphics data, meshDef is undefined.`, "HSCore.Geometrymanager.Fgi");
    this.faceInfo  &&  this.faceInfo.isRCP  &&  this._reverseMeshDefByRCP(t.meshDef), t.meshDef.meshKey = o + "/" + i++;
    const l = a.Util.getSeekIdSortByArea(t.material),
    c = a.Util.getMaterialObject(t.material);
    let d;
    if (c.texture  ||  c.normalTexture  ||  (c.colorMode = HSCore.Material.ColorModeEnum.color), t.material.absoluteUseUVTransform) d = a.Util.getFgiMeshDef(t.meshDef), c.diffuseMapUvTransform = t.material.uvTransform, c.normalMapUvTransform = t.material.normalUvTransform;
    else {

        const e = this._getFgiMeshDefWithUvTransform(t.meshDef, t.material, t.dataType);
        d = e.meshDef, c.diffuseMapUvTransform = e.diffuseMapUvTransform ? e.diffuseMapUvTransform.clone() : new THREE.Matrix3, c.normalMapUvTransform = e.normalMapUvTransform ? e.normalMapUvTransform.clone() : new THREE.Matrix3
    }
d  &&  (t.meshDef = d);
const h = Object.assign({

    mesh: t.meshDef.meshKey,
    material: c,
    outlines: t.outlines
}, e);
n = l ? Object.assign(n, {

    seekIds: l
}) : n, Object.assign(n, this._customAttrs), n.index = i, h.customAttrs = n, r.push(h), s.push(t.meshDef)
})),
r = r.map((function (t) {

    return Object.assign(t, {

        graphicsPath: e.entityId + "/" + t.mesh
    })
})),
{

    objects: r,
    meshDefs: s
}
}
toGraphicsData() {

    if (!this.faceInfo) return {

        objects: [],
        meshDefs: []
    };
HSCore.Util.Face.isFacePreview(this.entity)  &&  p.Logger.console.log("should not call this when face preview");
const e = {

    entityId: this.entity.id,
    type: HSConstants.GraphicsObjectType.Mesh,
    visible: this.entity.isValid()
},
t = this.entity.id + HSCore.Util.Math.random(13),
o = this.entity.material.getMaterialDataForFGI(),
i = {

    mergeMesh: !0,
    entityTag: this.entity.tag
};
let n = [];
if (_(this.faceInfo)) {

    const e = this._getFaceData(),
    t = Object.assign(Object.assign({
    }, e), this.faceInfo);
n = u.MixPaveIntegration.ins.getMeshsByArc(this.entity.material, t, o, i)
} else {

if (this.getHostFaceOfBottomFace()) return {

    objects: [],
    meshDefs: []
};
const e = this._getFaceData();
n = u.MixPaveIntegration.ins.getMeshs(this.entity.material, e, o, i)
}
return this.meshToGraphicDatas(e, n, t, 0, {
})
}
toPreviewData() {

    if (this.faceInfo  &&  !this.geometryDirty  ||  this._updateFaceInfo(), !this.faceInfo) return {

        objects: [],
        meshDefs: []
    };
const e = {

    entityId: this.entity.id,
    type: HSConstants.GraphicsObjectType.Mesh,
    visible: this.entity.isValid()
},
t = this.entity.id + HSCore.Util.Math.random(13),
o = this.entity.material.getMaterialData(),
i = {

    mergeMesh: !0,
    entityTag: this.entity.tag
};
let n = [];
if (_(this.faceInfo)) {

    const e = this._getFaceData(),
    t = Object.assign(Object.assign({
    }, e), this.faceInfo);
n = u.MixPaveIntegration.ins.getMeshsByArc(this.entity.material, t, o, i)
} else {

if (this.getHostFaceOfBottomFace()) return {

    objects: [],
    meshDefs: []
};
const e = this._getFaceData();
n = u.MixPaveIntegration.ins.getMeshs(this.entity.material, e, o, i)
}
const r = this.meshToGraphicDatas(e, n, t, 0, {
});
return this.context.convertUnit(r.objects, r.meshDefs),
r
}
_getTransInfoFromGeom(e) {

    const t = c.TransUtil.toXYPlanMatrixUp(e, this.getOpenginHostFaceXAxis(e));
    let o;
    const i = e.map((e => new THREE.Vector3(e.x, e.y, e.z).applyMatrix4(t))),
    n = l.GeometryUtil.getPoints(i, !1),
    r = new s.Bound;
    return n.forEach((e => {

        r.appendPoint(e)
    })),
GeLib.MathUtils.isZero(GeLib.PolygonUtils.getArea(n))  ||  (o = [], n.forEach((e => {

    o.push({

        x: e.x - r.left,
        y: e.y - r.bottom
    })
}))),
{

    outer: o,
    matrix: t  ||  new THREE.Matrix4,
    bbound: r
}
}
_getNewMaterial(e) {

    return HSCore.Util.PaintMaterial.isMixPaintMaterial(e)  &&  (e = e.mixpaint.backgroundMaterial),
    e
}
_getUVbox(e) {

    const t = {

        x: 1 / 0,
        y: 1 / 0
    },
o = {

    x: -1 / 0,
    y: -1 / 0
},
i = new THREE.Vector2;
for (let n = 0, r = e.length; n < r; n  +=  2) i.fromArray(e, n),
t.x = Math.min(t.x, i.x),
t.y = Math.min(t.y, i.y),
o.x = Math.max(o.x, i.x),
o.y = Math.max(o.y, i.y);
return {

    min: t,
    max: o
}
}
_reverseMeshDefByRCP(e) {

    for (let t = 0, o = e.vertexNormals.length; t < o; t++) e.vertexNormals[t] = -e.vertexNormals[t];
    for (let t = 0, o = e.indices.length; t < o; t  +=  3) {

        const o = e.indices[t + 2];
        e.indices[t + 2] = e.indices[t],
        e.indices[t] = o
    }
}
_applyMaterialToUV(e, t, o, i) {

    return HSCore.Util.Face.applyMaterialToUV(e, t, o)
}
_getFgiMeshDefWithUvTransform(e, t, o) {

    const i = a.Util.getFgiMeshDef(e),
    {

        diffuseMapUvTransform: n,
        normalMapUvTransform: r
    } = HSCore.Util.Face.getUvTransformFromMaterial(t, o);
return n.multiply(t  &&  t.uvTransform  ||  new THREE.Matrix3),
{

    meshDef: i,
    diffuseMapUvTransform: n,
    normalMapUvTransform: r
}
}
updateWorldMatrix(e) {

    if (!e  &&  !this.needUpdateMatrix) return;
    const t = this.getModelMatrix().clone();
    let o = this.parent;
    for (; o;) {

        if (o.matrix)
        if ((o.entity instanceof HSCore.Model.Hole  ||  o.entity instanceof HSCore.Model.Door  ||  o.entity instanceof HSCore.Model.Window)  &&  HSCore.Util.Content.isWallOpening(o.entity)) t.premultiply((new THREE.Matrix4).identity());
        else {

            if (o.entity instanceof HSCore.Model.DHole) break;
            t.premultiply(o.matrix)
        }
    o = o.parent
}
this._matrixWorld = t,
this.needUpdateMatrix = !1
}
getBottomFacePaths() {

    const e = this.getBottomFaceHoles(),
    t = [];
    return e.forEach((e => {

        const o = e.getZeroHeightBottomFace();
        if (o) {

            const e = HSCore.Doc.getDocManager().activeDocument.geometryManager.getFaceGeomInfo(o),
            i = e  &&  e.faceGeomPath;
            i  &&  t.push(i)
        }
})),
HSCore.Doc.getDocManager().activeDocument.forEachContent((e => {

    if (e instanceof HSCore.Model.DAssembly  &&  e.getUniqueParent() instanceof HSCore.Model.Layer) {

        const o = Object.values(e.children).find((e => e instanceof HSCore.Model.DHole)),
        i = null  ==  o ? void 0 : o.getZeroHeightBottomFace(),
        n = null  ==  o ? void 0 : o.hostFace;
        if (i  &&  n) {

            const e = HSCore.Util.Wall.getFloorWallFaceIn(n);
            if (e  &&  e.id   == =  this.entity.id) {

                const e = HSCore.Doc.getDocManager().activeDocument.geometryManager.getFaceGeomInfo(i),
                o = e  &&  e.faceGeomPath;
                o  &&  t.push(o)
            }
    }
}
})),
t
}
getBottomFaceHoles() {

    const e = [];
    return HSCore.Doc.getDocManager().activeDocument.forEachWall((t => {

        for (const o in t.openings) {

            const i = t.openings[o];
            if (HSCore.Util.Content.isWallOpening(i)  &&  !HSCore.Util.Content.isWallNiche(i)  &&  i.getZeroHeightBottomFace()) {

                const t = i.hostFace,
                o = HSCore.Util.Wall.getFloorWallFaceIn(t);
                o  &&  o.id   == =  this.entity.id  &&  e.push(i)
            }
    }
})),
e
}
getHostFaceOfBottomFace() {

    const e = this.entity.getUniqueParent();
    if (!e._preViewParam) {

        if (e  &&  (e instanceof HSCore.Model.Hole  ||  e instanceof HSCore.Model.Door  ||  e instanceof HSCore.Model.Window)  &&  HSCore.Util.Content.isWallOpening(e)  &&  !HSCore.Util.Content.isWallNiche(e)) {

            const t = e.getZeroHeightBottomFace();
            if (t  &&  t.id   == =  this.entity.id) {

                const t = e.hostFace;
                return HSCore.Util.Wall.getFloorWallFaceIn(t)
            }
    }
if (e instanceof HSCore.Model.DHole) {

    const t = e.getZeroHeightBottomFace();
    if (t  &&  t.id   == =  this.entity.id) {

        const t = e.hostFace;
        return HSCore.Util.Wall.getFloorWallFaceIn(t)
    }
}
}
}
getBottomFaceGeometries() {

    const e = [],
    t = this._provider.getFacePath(this.entity),
    o = t  &&  this._getTransInfoFromGeom(t);
    return o  &&  this.getBottomFacePaths().forEach((t => {

        t = (t = t.map((e => new THREE.Vector3(e.x, e.y, e.z).applyMatrix4(o.matrix)))).map((e => ({

            x: e.x - o.bbound.left,
            y: e.y - o.bbound.bottom
        }))), e.push(t)
})),
e
}
onCleanup() {

    HSCore.Doc.getDocManager().activeDocument.geometryManager.clearCacheFaceGeomInfo(this.entity.id),
    super.onCleanup()
}
}
t.FaceGeometry = S
}

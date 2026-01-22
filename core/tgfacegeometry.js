/**
 * Module: TgFaceGeometry
 * Original ID: 2066
 * Exports: TgFaceGeometry
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.TgFaceGeometry = void 0;
const i = o(75312),
n = o(24768),
r = o(87861),
a = o(67629),
s = o(85492),
l = o(55256),
c = o(39078),
d = o(20198),
h = o(73858),
u = o(86866),
g = o(98790),
p = o(41464),
f = o(41861);
class m extends i.BaseObject {

    constructor(e, t, o, i) {

        super(e, t, o),
        this._provider = null,
        this._customAttrs = i  ||  {
        }
}
get provider() {

    return this._provider  ||  (this._provider = new a.IDataProvider),
    this._provider
}
get geometryDirty() {

    return this._geometryDirty
}
set geometryDirty(e) {

    e  &&  HSCore.Doc.getDocManager().activeDocument.geometryManager.clearCacheFaceGeomInfo(this.entity.id),
    this._geometryDirty = e
}
get _geometryMgr() {

    return this.context.WallGeometryService
}
onInit() {

    Object.values(this.entity.children).forEach((e => {

        this.createViewModel(e)
    }), this)
}
onEntityDirty(e) {

    var t,
    o,
    i;
    (null   == =  (o = null   == =  (t = e.data)  ||  void 0   == =  t ? void 0 : t.options)  ||  void 0   == =  o ? void 0 : o.clipHolesChanged)  ||  null   == =  (i = this._graphicsCache)  ||  void 0   == =  i  ||  i.clear()
}
onUpdate(e) {

    this._updateFaceInfo(e),
    this._previewData = null
}
onUpdatePosition(e) {

    this.positionDirty  &&  (this._updateFaceInfo(e), this._previewData = null)
}
_updateFaceInfo(e) {

    this.positionDirty = !1,
    this.needUpdateMatrix = !0
}
_getFgiMeshDefWithUvTransform(e, t, o) {

    const i = r.Util.getFgiMeshDef(e),
    {

        diffuseMapUvTransform: n,
        normalMapUvTransform: a
    } = HSCore.Util.Face.getUvTransformFromMaterial(t, o);
return n.multiply(t  &&  t.uvTransform  ||  new THREE.Matrix3),
{

    meshDef: i,
    diffuseMapUvTransform: n,
    normalMapUvTransform: a
}
}
needGenerateHighResolutionData() {

    var e;
    const t = this.entity;
    if (g.FaceUtil.isPlaneDiscreteControl(t)  ||  g.FaceUtil.isCylinderDiscreteControl(t)) return !0;
    const o = t.getUniqueParent();
    return !!(o instanceof HSCore.Model.Layer  &&  (null   == =  (e = o.slabBuilder.faceMap.get(t.id))  ||  void 0   == =  e ? void 0 : e.isAux))
}
toGraphicsData(e = !1) {

    var t,
    o;
    HSCore.Util.Face.isFacePreview(this.entity)  &&  f.Logger.console.log("should not call this when face preview");
    const i = this.entity,
    r = i.getUniqueParent();
    if (!(r instanceof HSCore.Model.Layer)) return {

        objects: [],
        meshDefs: []
    };
const a = i.getMaster();
if ((a instanceof u.Opening  ||  a instanceof HSCore.Model.ParametricDoor  ||  a instanceof HSCore.Model.DOpening)  &&  a.getZeroHeightBottomFace()   == =  i) return {

    objects: [],
    meshDefs: []
};
const l = i.clipHoles.slice();
if (e  &&  (null   == =  (t = r.slabBuilder.faceMap.get(i.id))  ||  void 0   == =  t ? void 0 : t.isAux)) {

    const e = Array.from(Object.values(r.openings).reduce(((e, t) => (HSCore.Util.Content.isSlabOpening(t)  &&  t.host  &&  t.sideFaces.forEach((t => e.add(t))), e)), new Set));
    e.length  &&  e.filter((e => s.TgWallUtil.isSameDirection(e.surfaceObj.surface, !e.surfaceObj.sameDirWithSurface, i.surfaceObj.surface, i.surfaceObj.sameDirWithSurface))).forEach((e => {

        e.surfaceObj.sameDirWithSurface ? l.push(e.rawPath.outer) : l.push(e.rawPath.outer.reverse())
    }))
}
const c = () => {

    var t,
    o,
    n;
    const a = g.FaceUtil.getFaceFGIData(i, l);
    g.FaceUtil.handleFaceFGIData(a);
    const s = {

        mergePaths: a.mergePaths
    },
c = HSCore.Geometry.GeometryManager.getGlobalSetting("fgiFaceByRegion");
s.exportByRegion = c;
let h = a.path2ds;
if (e  &&  g.FaceUtil.isPlaneDiscreteControl(i)) {

    const e = this._geometryMgr.layerDiscretePoints.get(r.id);
    if (e) {

        const t = e.flat().map((e => {

            const t = i.surfaceObj.getVector2(e);
            return a.faceGroupTransform  &&  !a.faceGroupTransform.isIdentity()  &&  t.transform(a.faceGroupTransform), t
        }));
    h = a.path2ds.map((e => {

        var o;
        return {

            outer: this._getCurve2d(e.outer, t),
            holes: null   == =  (o = e.holes)  ||  void 0   == =  o ? void 0 : o.map((e => this._getCurve2d(e, t)))
        }
}))
}
s.expand = .1
}
const u = null   == =  (o = null   == =  (t = i.material)  ||  void 0   == =  t ? void 0 : t.mixpaint)  ||  void 0   == =  o ? void 0 : o.mixPave,
p = u ? d.ServiceManager.getFGIService().toMesh3D(u, h, s) : d.ServiceManager.getFGIService().toMesh3DByDefaultPattern(this.entity.material.getMaterialData().toMaterialObj(), h, s);
let f;
f = e  &&  g.FaceUtil.isCylinderDiscreteControl(i) ? {

    points: this._geometryMgr.layerDiscretePoints.get(r.id)
} : {

count: i.discreteCount
};
const m = null   == =  (n = a.faceGroupTransform)  ||  void 0   == =  n ? void 0 : n.inversed();
return a.surfaceObj.discreteMeshs(p, f, m)
};
let h;
const p = i.getMaster();
if (p instanceof HSCore.Model.Wall  &&  void 0   == =  (null   == =  (o = p.wallInfo)  ||  void 0   == =  o ? void 0 : o.outerWallSide)) h = c();
else {

    this._graphicsCache  ||  (this._graphicsCache = new Map);
    const e = l.map((e => e.map((e => e.getStartPt().toArray2().map((e => e.toFixed(2))))))).join();
    h = this._graphicsCache.get(e),
    h  ||  (h = c(), this._graphicsCache.set(e, h))
}
const m = n.MixPaveIntegration.ins.convertMesh(h),
y = {

    entityId: this.entity.id,
    type: HSConstants.GraphicsObjectType.Mesh,
    visible: this.entity.isValid()
};
return this.meshToGraphicDatas(y, m, this.entity.id + HSCore.Util.Math.random(13), 0)
}
meshToGraphicDatas(e, t, o, i) {

    let n = [];
    const a = [];
    return t.forEach((t => {

        if (!t.meshDef) return void assert(!1, `${
            this.entity.tag
        }: invalid graphics data, meshDef is undefined.`, "HSCore.Geometrymanager.Fgi");
    g.FaceUtil.isRcpFace(this.entity)  &&  this._reverseMeshDefByRCP(t.meshDef), t.meshDef.meshKey = o + "/" + i++;
    const s = r.Util.getSeekIdSortByArea(t.material),
    l = r.Util.getMaterialObject(t.material);
    let c;
    if (l.texture  ||  l.normalTexture  ||  (l.colorMode = HSCore.Material.ColorModeEnum.color), t.material.absoluteUseUVTransform) c = r.Util.getFgiMeshDef(t.meshDef), l.diffuseMapUvTransform = t.material.uvTransform, l.normalMapUvTransform = t.material.normalUvTransform;
    else {

        const e = this._getFgiMeshDefWithUvTransform(t.meshDef, t.material, t.dataType);
        c = e.meshDef, l.diffuseMapUvTransform = e.diffuseMapUvTransform ? e.diffuseMapUvTransform.clone() : new THREE.Matrix3, l.normalMapUvTransform = e.normalMapUvTransform ? e.normalMapUvTransform.clone() : new THREE.Matrix3
    }
c  &&  (t.meshDef = c);
const d = Object.assign({

    mesh: t.meshDef.meshKey,
    material: l,
    outlines: t.outlines
}, e);
let h = {
};
h = s ? Object.assign(h, {

    seekIds: s
}) : h, t.customAttrs  &&  Object.assign(h, t.customAttrs), Object.assign(h, this._customAttrs), h.index = i, d.customAttrs = h, n.push(d), a.push(t.meshDef)
})),
n = n.map((function (t) {

    return Object.assign(t, {

        graphicsPath: e.entityId + "/" + t.mesh
    })
})),
{

    objects: n,
    meshDefs: a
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
onCleanup() {

    HSCore.Doc.getDocManager().activeDocument.geometryManager.clearCacheFaceGeomInfo(this.entity.id),
    this._provider = null,
    super.onCleanup()
}
get faceInfo() {

    const e = this.entity,
    t = e.rawGeometry2d;
    return {

        isRCP: c.MaterialUtil.isRCP(e),
        outer: t.outer,
        holes: t.holes
    }
}
getMatrixToLocal(e) {

    return s.TgWallUtil.getWorldToLocal(e)
}
getModelMatrix() {

    return this.matrix
}
get matrix() {

    const e = this.entity.getLinkStructure().filter((e => e instanceof h.NCustomizedStructure));
    if (1  ! ==   e.length) return (new THREE.Matrix4).identity();
    if (e[0].isWallPart()) return (new THREE.Matrix4).identity();
    const t = e[0].getLocalToWorldTransform(),
    o = (new THREE.Matrix4).fromArray(t.toArray());
    return o.elements[12]  *=  100,
    o.elements[13]  *=  100,
    o.elements[14]  *=  100,
    o
}
updateRoomCustomAttrs() {

    return this._getFaceCustomAttrs()
}
_getFaceCustomAttrs() {

    const e = this.entity,
    t = HSCore.Doc.getDocManager().geometryManager.getFaceRoomInfo(e);
    let o,
    i = "none",
    n = "",
    a = !1;
    t  &&  t.floor  &&  (i = t.floor.roomType ? t.floor.roomType : "none", n = t.floor.id, a = !0, o = r.Util.getRoomArea(t.floor)),
    i = n  &&  n.length ? `${
        i
    }-${
    n
}` : i;
const s = e.getMaster();
let l = "";
if (s) {

    let e;
    if ((s instanceof p.Wall  ||  s instanceof h.NCustomizedStructure)  &&  (e = this._getWallFaceCustomAttrs({

        inRoom: a,
        roomType: i,
        parent: s,
        roomArea: o
    }), i = e.roomType, l = e.type, o = e.roomArea), s instanceof HSCore.Model.Slab) {

    const t = this.entity.ID;
    e = this._getSlabFaceCustomAttrs({

        inRoom: a,
        roomType: i,
        parent: s,
        roomArea: o,
        entityId: t
    }),
i = e.roomType,
l = e.type,
o = e.roomArea
} (s instanceof HSCore.Model.Opening  ||  s instanceof HSCore.Model.ParametricOpening)  &&  s.getHost()  &&  (e = this._getOpeningFaceCustomAttrs({

inRoom: a,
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
_getWallFaceCustomAttrs(e) {

    const t = HSCore.Doc.getDocManager().geometryManager,
    o = e.parent  ||  this.entity.getMaster();
    let i = e.roomType ? e.roomType : "none",
    n = "",
    a = e.roomArea;
    if ("none"   == =  i) {

        const e = t.getWallRoomsInfo(o)[0];
        e  &&  e.floor  &&  (i = e.floor.roomType ? e.floor.roomType : "none", n = e.floor.id, i = `${
            i
        }-${
        n
    }`, a = r.Util.getRoomArea(e.floor))
}
let s = "";
switch (o.getFaceType(this.entity)) {

    case "left":
    case "right":
    s = e.inRoom ? "WallInner" : "WallOuter";
    break;
    case "top":
    s = "WallTop";
    break;
    case "bottom":
    s = "WallBottom";
    break;
    case "front":
    s = "Front";
    break;
    case "back":
    s = "Back";
    break;
    default:
    s = "CustomizedStructure"
}
return {

    roomType: i,
    type: s,
    roomArea: a
}
}
_getSlabFaceCustomAttrs(e) {

    const t = e.parent  ||  this.entity.getMaster();
    let o = e.roomType ? e.roomType : "none",
    i = "",
    n = e.roomArea ? e.roomArea : 0;
    if ("none"   == =  o  &&  !this._isLowestFace(t, e.entityId)  &&  !this._isHighestFace(t, e.entityId)) {

        const e = t.faces.top;
        for (const t of Object.values(e))
        if (t  &&  t instanceof HSCore.Model.Floor) {

            o = t.roomType ? t.roomType : o,
            i = t.id,
            o = `${
                o
            }-${
            i
        }`,
    n = r.Util.getRoomArea(t);
    break
}
}
let a = t.getFaceType(this.entity);
if (a  &&  a.length) {

    const e = a.slice(0, 1).toUpperCase();
    a = e + a.slice(1)
}
let s = a  &&  a.length ? `Slab${
    a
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

    const t = e.parent  ||  this.entity.getMaster();
    let o = e.roomType ? e.roomType : "none",
    i = "",
    n = e.roomArea;
    if ("none"   == =  o) {

        const e = t.hostFace,
        a = HSCore.Doc.getDocManager().geometryManager.getFaceRoomInfo(e);
        a  &&  a.floor  &&  (o = a.floor.roomType ? a.floor.roomType : "none", i = a.floor.id, o = `${
            o
        }-${
        i
    }`, n = r.Util.getRoomArea(a.floor))
}
let a = "";
switch (!0) {

    case t instanceof HSCore.Model.Hole:
    a = "Hole";
    break;
    case t instanceof HSCore.Model.Door:
    a = "Door";
    break;
    case t instanceof HSCore.Model.Window:
    a = "Window";
    break;
    case t instanceof HSCore.Model.ParametricOpening:
    a = "ParametricOpening"
}
return {

    roomType: o,
    type: a,
    roomArea: n
}
}
_isLowestFace(e, t) {

    const o = [],
    i = [];
    for (const t of Object.values(e.faces.bottom)) o.push(t);
    if (1  ! ==   o.length  ||  o[0].ID  ! ==   t) return !1;
    for (const t of Object.values(e.faces.top)) i.push(t);
    return !(i.length < 1  ||  !o[0].instanceOf(HSConstants.ModelClass.NgFace)  ||  !i[0].instanceOf(HSConstants.ModelClass.NgFloor))
}
_isHighestFace(e, t) {

    const o = [],
    i = [];
    for (const t of Object.values(e.faces.top)) i.push(t);
    if (1  ! ==   i.length  ||  i[0].ID  ! ==   t) return !1;
    for (const t of Object.values(e.faces.bottom)) o.push(t);
    return !(o.length < 1  ||  !o[0].instanceOf(HSConstants.ModelClass.NgCeiling)  ||  !i[0].instanceOf(HSConstants.ModelClass.NgFace))
}
_getCurve2d(e, t) {

    const o = [];
    return e.forEach((e => {

        if (e.isLine2d()) return void o.push(e);
        let i = [e.getStartPt()];
        if (t.forEach((t => {

            e.containsPoint(t)  &&  i.every((e => !e.equals(t)))  &&  i.push(t)
        })), 1  ! ==   i.length) {

        const t = new Map;
        i.forEach((o => t.set(o, e.getParamAt(o)))), i.sort(((e, o) => t.get(e) - t.get(o)))
    } else i = e.discrete();
const n = e.getEndPt();
i[i.length - 1].equals(n)  ||  i.push(n), i.forEach(((e, t) => {

    i[t + 1]  &&  o.push(new l.Line2d(e, i[t + 1]))
}))
})),
o
}
}
t.TgFaceGeometry = m
}

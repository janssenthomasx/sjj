/**
 * Module: NCustomizedModelFace
 * Original ID: 63417
 * Exports: NCustomizedFeatureModel, ParametricModelArray, NCustomizedModelFace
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
t.NCustomizedFeatureModel = t.ParametricModelArray = t.NCustomizedModelFace = void 0;
const n = o(75312),
r = o(81634),
a = o(9318),
s = o(87861),
l = o(73196),
c = o(24768),
d = o(30522),
h = o(62266),
u = o(77237),
g = o(62781),
p = o(72517),
f = o(89527),
m = o(62266),
y = o(97740),
C = o(55483);
class S {

    constructor(e, t) {

        this.faceInfo = void 0,
        this.entity = e,
        this.compositeFaceTag = t
    }
_getFgiMeshDefWithUvTransform(e, t, o) {

    const i = s.Util.getFgiMeshDef(e),
    {

        diffuseMapUvTransform: n,
        normalMapUvTransform: r
    } = HSCore.Util.Face.getUvTransformFromMaterial(t, o);
return n.multiply(t.uvTransform  ||  new THREE.Matrix3),
{

    meshDef: i,
    diffuseMapUvTransform: n,
    normalMapUvTransform: r
}
}
meshToGraphicDatas(e, t, o, i, n) {

    const r = this.entity;
    let a = [];
    const l = [];
    return e.forEach((e => {

        if (!e.meshDef) return void assert(!1, `${
            r.tag
        }: invalid graphics data, meshDef is undefined.`, "HSCore.Geometrymanager.Fgi");
    e.meshDef.meshKey = t + "/" + o++;
    const c = s.Util.getSeekIdSortByArea(e.material),
    d = s.Util.getMaterialObject(e.material);
    let h;
    if (e.material.absoluteUseUVTransform) h = s.Util.getFgiMeshDef(e.meshDef), d.diffuseMapUvTransform = e.material.uvTransform, d.normalMapUvTransform = e.material.normalUvTransform;
    else {

        const t = this._getFgiMeshDefWithUvTransform(e.meshDef, e.material, e.dataType);
        h = t.meshDef, d.diffuseMapUvTransform = t.diffuseMapUvTransform ? t.diffuseMapUvTransform.clone() : new THREE.Matrix3, d.normalMapUvTransform = t.normalMapUvTransform ? t.normalMapUvTransform.clone() : new THREE.Matrix3
    }
h  &&  (e.meshDef = h);
const u = Object.assign({

    mesh: e.meshDef.meshKey,
    material: d,
    outlines: e.outlines
}, n);
i = c ? Object.assign(i, {

    seekIds: c
}) : i, Object.assign(i, this._customAttrs), i.index = o, u.customAttrs = i, a.push(u), l.push(e.meshDef)
})),
a = a.map((function (e) {

    return Object.assign(e, {

        graphicsPath: n.entityId + "/" + e.mesh
    })
})),
{

    objects: a,
    meshDefs: l
}
}
toGraphicsData(e = !0) {

    let t = {

        objects: [],
        meshDefs: []
    };
const o = (e ? this.entity.getGraphicsData() : this.entity.getUnClippedGraphicsData()).faces.get(this.compositeFaceTag);
if (!o) return t;
this._updateFaceInfo(o);
const {

    faceInfo: i
} = this;
if (!i) return t;
const n = this.entity,
r = {

    isNewFGI: !0,
    bg: {

        outer: i.outer,
        holes: i.holes
    },
isNewMixPaint: i.isNewMixPaint,
left: i.left,
bottom: i.bottom,
transform: i.transform
},
a = n.getFaceMaterial(this.compositeFaceTag),
s = a.getMaterialDataForFGI();
s  &&  s.mixData  &&  s.mixData.data  &&  s.mixData.data.paints  &&  (s.mixData.data.paints = s.mixData.data.paints.filter((e => void 0  ! ==   e.pavingOption)));
const l = c.MixPaveIntegration.ins.getMeshs(a, r, s);
return t = this.meshToGraphicDatas(l, n.id + "/" + this.compositeFaceTag, 0, {
}, {

entityId: n.id,
type: HSConstants.GraphicsObjectType.Mesh,
visible: n.isValid()
}),
this._handleMeshDef(t.meshDefs, o),
t
}
_handleMeshDef(e, t) {

    const {

        faceInfo: o
    } = this,
i = (new THREE.Matrix4).getInverse(o.projMatrix);
e.forEach((e => {

    if (s.Util.applyMatrix4ToVector3Array(i, e.vertexPositions), o.isRCP)
    for (let t = 0, o = e.faceIndices.length; t < o; t  +=  3) {

        const o = e.faceIndices[t + 2];
        e.faceIndices[t + 2] = e.faceIndices[t], e.faceIndices[t] = o
    }
for (let o = 0, i = e.vertexNormals.length; o < i; o  +=  3) {

    const i = {

        x: e.vertexPositions[o],
        y: e.vertexPositions[o + 1],
        z: e.vertexPositions[o + 2]
    },
n = t.surface.getUVAt(i),
r = t.surface.getNormAt(n);
e.vertexNormals[o] = r.x, e.vertexNormals[o + 1] = r.y, e.vertexNormals[o + 2] = r.z
}
e.indexCount = e.faceIndices.length
}))
}
_updateFaceInfo(e) {

    const t = this.entity,
    o = u.NCustomizedFaceGroupUtil.faceGroupNeedClearRCP(this.entity, this.compositeFaceTag),
    i = HSCore.Paint.PaintsUtil.getCustomizedModelFacePaintInfo(t, this.compositeFaceTag, e, o);
    if (!i) return;
    const {

        projMatrix: n,
        facePaths2d: r,
        isRCP: a
    } = i,
s = r[0],
c = r.slice(1),
d = !o  &&  a,
h = this.entity.getFaceMaterial(this.compositeFaceTag),
g = new l.MixPaintDecorator(h  &&  h.mixpaint).getFaceGroupOffset(this.compositeFaceTag),
p = g ? g.left : 0,
f = g ? g.bottom : 0,
m = !!g,
y = u.NCustomizedFaceGroupUtil.getFaceGroupTransform(this.entity, this.compositeFaceTag);
this.faceInfo = {

    projMatrix: n,
    outer: s,
    holes: c,
    left: p,
    bottom: f,
    isNewMixPaint: m,
    isRCP: d,
    transform: y
}
}
}
t.NCustomizedModelFace = S;
class P extends n.BaseObject {

    getChildFace(e) {

        return this.parent.getChildFace(e)
    }
_entityDirtied(e) {

    super._entityDirtied(e),
    e.data.type  ! ==   d.EntityEventType.Geometry  &&  e.data.type  ! ==   d.EntityEventType.Material  ||  this.parent._entityDirtied(e)
}
}
class E extends n.BaseObject {

    getChildFace(e) {

        return this.parent.getChildFace(e)
    }
_entityDirtied(e) {

    super._entityDirtied(e),
    e.data.type  ! ==   d.EntityEventType.Geometry  &&  e.data.type  ! ==   d.EntityEventType.Material  ||  this.parent._entityDirtied(e)
}
}
class M extends n.BaseObject {

    _entityDirtied(e) {

        super._entityDirtied(e),
        e.data.type  ! ==   d.EntityEventType.Geometry  &&  e.data.type  ! ==   d.EntityEventType.Material  ||  this.parent._entityDirtied(e)
    }
}
class v extends n.BaseObject {

    getChildFace(e) {

        return this.parent.getChildFace(e)
    }
_entityDirtied(e) {

    super._entityDirtied(e),
    e.data.type  ! ==   d.EntityEventType.Geometry  &&  e.data.type  ! ==   d.EntityEventType.Material  ||  this.parent._entityDirtied(e)
}
needGenerateHighResolutionData() {

    return !1
}
}
t.ParametricModelArray = v;
class b extends r.CustomizedModel {

    onInit() {

        Object.values(this.entity.children).forEach((e => {

            this.createViewModel(e)
        }), this)
}
toGraphicsData() {

    const e = {

        objects: [],
        meshDefs: []
    };
if (this.entity.isFlagOn(HSCore.Model.EntityFlagEnum.hidden)  ||  this.entity.isFlagOn(HSCore.Model.EntityFlagEnum.removed)) return e;
const t = _.cloneDeep(this.entity.getGraphicsData()),
o = Object.values(this.entity.children);
for (const e of o)
if (e instanceof HSCore.Model.NCustomizedModelLightSlot  ||  e instanceof HSCore.Model.NCustomizedModelMolding  ||  e instanceof HSCore.Model.NCustomizedModelLightBand  ||  e instanceof HSCore.Model.ParametricModelArray) {

    const o = e.getGraphicsData();
    for (const [e, i] of o.faces) t.faces.set(e, i);
    if (e instanceof HSCore.Model.NCustomizedModelLightSlot  ||  e instanceof HSCore.Model.ParametricModelArray)
    for (const [e, i] of o.edges) t.edges.set(e, i)
}
return this._dealGraphicsData(t, e)
}
toGraphicsDataAsync(e) {

    return i(this, void 0, void 0, (function* () {

        const t = {

            objects: [],
            meshDefs: []
        };
    if (this.entity.isFlagOn(HSCore.Model.EntityFlagEnum.hidden)  ||  this.entity.isFlagOn(HSCore.Model.EntityFlagEnum.removed)) return t;
    const o = e ? yield this.entity.getHighResolutionGraphicsDataAsync() : yield this.entity.getGraphicsDataAsync(), i = _.cloneDeep(o), n = Object.values(this.entity.children);
    for (const e of n)
    if (e instanceof HSCore.Model.NCustomizedModelLightSlot  ||  e instanceof HSCore.Model.NCustomizedModelMolding  ||  e instanceof HSCore.Model.NCustomizedModelLightBand  ||  e instanceof HSCore.Model.ParametricModelArray) {

        const t = e.getGraphicsData();
        for (const [e, o] of t.faces) i.faces.set(e, o);
        if (e instanceof HSCore.Model.NCustomizedModelLightSlot  ||  e instanceof HSCore.Model.ParametricModelArray)
        for (const [e, o] of t.edges) i.edges.set(e, o)
    }
return this._dealGraphicsData(i, t)
}))
}
isMoldingData(e) {

    return "MOLDING"   == =  e.sketchModelData.type
}
_meshTypeConverter(e) {

    return {

        meshKey: e.meshKey,
        vertexCount: e.vertexCount,
        vertexPositions: Array.from(e.vertexPositions),
        vertexNormals: Array.from(e.vertexNormals),
        vertexUVs: Array.from(e.vertexUVs),
        indexCount: e.indexCount,
        faceIndices: e.faceIndices
    }
}
_dealGraphicsData(e, t) {

    const o = this._toGraphicsObject(),
    i = (e, t) => {

        const o = s.Util.getSeekIdSortByArea(t);
        o  &&  (e.customAttrs = new Object, e.customAttrs.seekIds = o)
    };
if (this.entity instanceof HSCore.Model.NCPBackgroundWallBase) {

    const t = new Map,
    o = new Map;
    e.faces.forEach(((e, o) => {

        t.set(o, e)
    })),
e.edges.forEach(((e, t) => {

    o.set(t, e)
})),
e.faces = t,
e.edges = o
}
const n = new Map;
e.faces.forEach(((e, t) => {

    e.sketchModelData  &&  "LIGHTBAND"  ! ==   e.sketchModelData.type  &&  n.set(t, e)
}));
const r = this.entity.getLightBandData();
r  &&  r.forEach((e => {

    e.graphicsData  &&  e.graphicsData.faces  &&  e.graphicsData.faces.forEach(((e, t) => {

        n.set(t, e)
    }))
}));
const l = function (e) {

    for (let t = 0; t < r.length; ++t)
    if (r[t].docId   == =  e) return t;
    return -1
};
this._cacheLightBandData = r;
const c = this.entity.getDefaultMaterialData(),
{

    appendArray: d
} = HSCore.Util.Array,
h = this._getModelType(o);
if (n.forEach(((e, n) => {

    const r = this.entity.getFaceTagByMeshKey(n);
    if (this.entity.hasFaceMaterialByFaceTag(r)) {

        const e = this.getCustomizedFaceGeometry(n, !1, this.entity);
        return d(t.objects, e.objects), void d(t.meshDefs, e.meshDefs)
    }
const u = Object.values(this.entity.children).filter((e => e instanceof HSCore.Model.NCustomizedModelLightSlot)).map((e => e));
for (const e of u)
if (e.hasFaceMaterialByFaceTag(r)) {

    const o = this.getCustomizedFaceGeometry(n, !1, e);
    return d(t.objects, o.objects), void d(t.meshDefs, o.meshDefs)
}
const g = this.entity.getChildrenByClass(HSCore.Model.ParametricModelArray);
for (const e of g)
if (e.hasFaceMaterial(n)) {

    const o = this.getCustomizedFaceGeometry(n, !1, e);
    return d(t.objects, o.objects), void d(t.meshDefs, o.meshDefs)
}
const p = e.customData.fpMaterialData;
let f;
p ? (p.textureURI  ||  p.textureURIDefault  ||  void 0   == =  p.color ? p.colorMode  ||  (p.textureURI  ||  p.textureURIDefault ? p.colorMode = HSCore.Material.ColorModeEnum.texture : p.colorMode = HSCore.Material.ColorModeEnum.color) : p.colorMode = HSCore.Material.ColorModeEnum.color, f = s.Util.getMaterialObject(p)) : f = s.Util.getMaterialObject(c), f = f  ||  {
};
const m = Object.assign(Object.assign({
}, o), {

graphicsPath: this.entity.id + "/" + e.meshKey,
mesh: this.entity.id + e.meshKey,
material: f,
customAttrs: {

    roomType: "none",
    type: e.sketchModelData  &&  "LIGHTBAND"   == =  e.sketchModelData.type ? "LightBand" : h,
    lightBandIndex: e.sketchModelData  &&  "LIGHTBAND"   == =  e.sketchModelData.type ? l(e.sketchModelData.documentId) : -1,
    needGroup: !!this.entity.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)
}
}),
y = HSCore.Util.Object.JSONParse(HSCore.Util.Object.JSONStringify(e));
if (y.indices = new Uint32Array(Object.values(y.indices)), y.vertexNormals = new Float32Array(Object.values(y.vertexNormals)), y.vertexPositions = new Float32Array(Object.values(y.vertexPositions)), y.vertexUVs = new Float32Array(Object.values(y.vertexUVs)), this.isMoldingData(y)) {

    const e = y.customData.fpMaterialData  ||  {

        rotation: 0
    };
e.tileSize_x = e.tileSize_x  ||  1, e.tileSize_y = e.tileSize_y  ||  1;
const o = e.tileSize_y / e.tileSize_x;
i(m, e), m.material.moldingMaterialRotation = e ? e.rotation : 0, m.material.override = {
}, m.material.override.normalTileSizeX = e.tileSize_x, m.material.override.normalTileSizeY = e.tileSize_y, m.material.override.tileSize_x = e.tileSize_x, m.material.override.tileSize_y = e.tileSize_y;
const n = y.sketchModelData.profileData;
if (n) {

    const e = HSCore.Util.ProfileParser.parse(n.profile),
    t = a.Util.getProfileDistance(e, n.profileWidth, n.profileHeight);
    m.material.override.normalTileSizeX = t * o, m.material.override.normalTileSizeY = t, m.material.normalTexture = m.material.normalTexture  ||  n.normalTexture
}
const r = s.Util.getFgiMeshDef(y),
l = s.Util.getMoldingUvTransform(e);
l  &&  (m.material.diffuseMapUvTransform = l.diffuseMapUvTransform, m.material.normalMapUvTransform = l.diffuseMapUvTransform), m.customAttrs  &&  (m.customAttrs.realType = `${
    m.customAttrs.type
}Cornice`), r  &&  (r.meshKey = m.mesh), t.meshDefs.push(this._meshTypeConverter(r))
} else {

i(m, y.customData.fpMaterialData);
const {

    faceMeshDef: e,
    uvMat: o
} = this._getFaceMeshDefAndMaterial(r, y);
m.material.diffuseMapUvTransform = new THREE.Matrix3, m.material.normalMapUvTransform = new THREE.Matrix3, o  &&  (m.material.diffuseMapUvTransform = o.diffuseMapUvTransform, m.material.normalMapUvTransform = o.normalMapUvTransform), m.material.normalTexture  &&  (m.material.normalTexture = ""), e  &&  (e.meshKey = m.mesh), t.meshDefs.push(this._meshTypeConverter(e))
}
t.objects.push(m)
}), this), e.contents.forEach((e => {

this._createOrGetContentViewModel(e).toGraphicsData().objects.forEach((e => {

    t.objects.push(e)
}))
}), this), this.clipper) {

const e = this._getMeshFromGraphicData(t),
o = HSCore.Geometry.Util.getContentNode(this.entity);
o.updateMatrixWorld(!0),
e.sourceMeshes.forEach((e => {

    o.add(e)
})),
e.matrix = o.matrixWorld;
const i = this.clipper.getAllClipMeshes(o, e.matrix);
if (i  &&  (i.clipMeshes  &&  i.clipMeshes.length  ||  i.cutPlanes  &&  i.cutPlanes.length)) return this._doMeshClip(e, i.clipMeshes, i.cutPlanes)
}
return t
}
createViewModel(e) {

    if (e)
    if (e.instanceOf(HSConstants.ModelClass.NCustomizedModelLightSlot)) {

        const t = new P(e, this.context, this);
        this.childNodes  &&  this.childNodes.set(e.id, t)
    } else if (e.instanceOf(HSConstants.ModelClass.NCustomizedModelLightBand)) {

    const t = new E(e, this.context, this);
    this.childNodes  &&  this.childNodes.set(e.id, t)
} else if (e.instanceOf(HSConstants.ModelClass.NCustomizedModelMolding)) {

const t = new M(e, this.context, this);
this.childNodes  &&  this.childNodes.set(e.id, t)
} else {

if (!e.instanceOf(HSConstants.ModelClass.NCPBackgroundWallArray)  &&  !e.instanceOf(HSConstants.ModelClass.ParametricModelArray)) return super.createViewModel(e);
{

    const t = new v(e, this.context, this);
    this.childNodes  &&  this.childNodes.set(e.id, t)
}
}
}
onChildAdded(e) {

    const t = e.data.entity;
    t  &&  (this.createViewModel(t), this.geometryDirty = !0, this.context.dirtyObjectMap.set(this.getEntityID(), this))
}
onChildRemoved(e) {

    super.onChildRemoved(e),
    this.geometryDirty = !0,
    this.context.dirtyObjectMap.set(this.getEntityID(), this)
}
_onEntityDirty(e) {

    this._clipAidCSGs = void 0;
    const t = e.data;
    t.type   == =  d.EntityEventType.Material ? t.options  &&  t.options.faceIds ? t.options.faceIds.forEach((e => {

        this._cacheFaceMaterialFGI.delete(e)
    })) : this._cacheFaceMaterialFGI.clear() : t.type   == =  d.EntityEventType.Geometry  &&  (this._cacheLightBandData = void 0)
}
getCustomizedFaceGeometry(e, t = !1, o) {

    this._cacheFaceMaterialFGI.has(e)  ||  (o instanceof HSCore.Model.ParametricModelArray ? this._cacheFaceMaterialFGI.set(e, this.getArrayCustomizedFaceGeometry(e, t, o)) : o instanceof HSCore.Model.NCPBackgroundWallBase ? this._cacheFaceMaterialFGI.set(e, this.getNCPBackgroundWallFaceGeometry(e, o)) : o instanceof HSCore.Model.NCustomizedParametricRoof ? this._cacheFaceMaterialFGI.set(e, this.getNCPRoofFaceGeometry(e, o)) : this._cacheFaceMaterialFGI.set(e, new S(o  ||  this.entity, e).toGraphicsData()));
    const i = _.cloneDeep(this._cacheFaceMaterialFGI.get(e));
    return t  &&  this.context.convertUnit(i.objects, i.meshDefs),
    i
}
getNCPBackgroundWallFaceGeometry(e, t, o = !0) {

    if (!o  &&  this._cacheFaceMaterialFGI.has(e)) return this.getCustomizedFaceGeometry(e, !1, t);
    let i = new S(t  ||  this.entity, e).toGraphicsData(!1);
    if (!o  ||  !i  ||  !HSConstants.Config.ClipBackgroundWallEnable) return i;
    const n = p.NCustomizedFeatureModelUtil.getObstacleInfos(t);
    if (n  &&  n.length) {

        const e = n[0].baseCoord;
        i = g.GraphicsCutter.getInstance().clipMixpaveByObstacles(i, n, e)
    }
return i
}
getNCPRoofFaceGeometry(e, t, o = !0) {

    if (!o  &&  this._cacheFaceMaterialFGI.has(e)) return this.getCustomizedFaceGeometry(e, !1, t);
    let i = new S(t  ||  this.entity, e).toGraphicsData(!1);
    if (!o  ||  !i) return i;
    const n = C.RoofUtil.getRoofObstacleInfos(t);
    if (0   == =  n.size) return i;
    for (const [o, r] of n) {

        if (0   == =  r.length) continue;
        if (!t.getFaceByTag(o)) continue;
        if (t.getMeshKeyByFaceTag(o)   == =  e) {

            const e = r[0].baseCoord;
            i = g.GraphicsCutter.getInstance().clipMixpaveByObstacles(i, r, e);
            break
        }
    const n = C.RoofUtil.getAnotherFaceInPair(t, o);
    if (n  &&  t.getMeshKeyByFaceTag(n.tag)   == =  e) {

        const e = r[0].baseCoord;
        i = g.GraphicsCutter.getInstance().clipMixpaveByObstacles(i, r, e);
        break
    }
}
return i
}
getArrayCustomizedFaceGeometry(e, t = !1, o) {

    var i;
    const n = e.slice(0, e.lastIndexOf("-"));
    let r;
    if (this.childNodes  &&  this.childNodes.forEach((e => {

        e instanceof b  &&  e.entity   == =  o.srcModel  &&  (r = this.getExtendedFaceGeometry(n, e.entity, e))
    })), r  &&  r.meshDefs.length  ||  (r = this.getCustomizedFaceGeometry(n, !1, o.srcModel)), r) {

    const t = +e.slice(e.lastIndexOf("-") + 1).split(">")[1];
    if (o.matrixes  &&  t   == =  o.matrixes.length - 1) {

        const e = o.getClipCoord();
        e  &&  (r = g.GraphicsCutter.getInstance().clipMixpaveByPlanes(r, [e]))
    }
const n = null   == =  (i = o.matrixes)  ||  void 0   == =  i ? void 0 : i[t];
n  &&  (r = this.transformGraphicsData(r, n)),
r.meshDefs.forEach((t => {

    t.meshKey = e
})),
r.objects.forEach((t => {

    t.entityId = this.entity.id, t.graphicsPath = this.entity.id + "/" + e, t.mesh = e
}))
}
return r
}
getExtendedFaceGeometry(e, t, o) {

    var i;
    let n = t instanceof h.ParametricModelArray ? this.getArrayCustomizedFaceGeometry(e, !1, t) : o.getCustomizedFaceGeometry(e, !1, t);
    return n.meshDefs.length  ||  null   == =  (i = o.childNodes)  ||  void 0   == =  i  ||  i.forEach((t => {

        if (t.entity instanceof h.ParametricModelArray  ||  t.entity instanceof h.NCPBackgroundWallSubpart) {

            if (n.meshDefs.length) return;
            n = this.getExtendedFaceGeometry(e, t.entity, t), n  &&  n.meshDefs.length  &&  t.entity instanceof h.NCPBackgroundWallSubpart  &&  t.entity.subpartMatrix  &&  (n = this.transformGraphicsData(n, t.entity.subpartMatrix))
        }
})),
n
}
transformGraphicsData(e, t) {

    const o = t.toArray();
    return e.meshDefs.forEach((e => {

        y.MeshTransformUtil.transformPositions3d(e.vertexPositions, o)
    })),
e
}
_getFaceMeshDefAndMaterial(e, t) {

    return this.entity instanceof h.NCPBackgroundWallBase ? {

        faceMeshDef: s.Util.getNCustomizedModelFgiMeshDef(t, t.customData.fpMaterialData),
        uvMat: this._getNCPBkgWallBaseUvTransform(this.entity, e, t, t.customData.fpMaterialData)
    } : this.entity instanceof h.ParametricContentBase ? {

    faceMeshDef: s.Util.getNCustomizedModelFgiMeshDef(t, t.customData.fpMaterialData),
    uvMat: this._getNCPContentBaseUvTransform(this.entity, t, t.customData.fpMaterialData)
} : {

faceMeshDef: s.Util.getFgiMeshDef(t),
uvMat: s.Util.getCustomizedModelUvTransform(t, t.customData.fpMaterialData)
}
}
_getNCPBkgWallBaseUvTransform(e, t, o, i) {

    if (!o  ||  !i) return;
    let n;
    return this._fgiDecorator  ||  (this._fgiDecorator = new m.NCPBkgWallBaseFGIDecorator),
    n = f.NCParametricModelMaterialUtil.isOldVersionByFaceTag(e, t) ? this._fgiDecorator.getUvTransformV0(o, i) : this._fgiDecorator.getUvTransform(o, i),
    {

        diffuseMapUvTransform: (new THREE.Matrix3).fromArray(n.toArray()),
        normalMapUvTransform: new THREE.Matrix3
    }
}
_getNCPContentBaseUvTransform(e, t, o) {

    if (!t  ||  !o) return;
    this._fgiDecorator  ||  (this._fgiDecorator = new m.NCParametricModelFGIDecorator);
    const i = this._fgiDecorator.getUvTransform(t, o);
    return {

        diffuseMapUvTransform: (new THREE.Matrix3).fromArray(i.toArray()),
        normalMapUvTransform: new THREE.Matrix3
    }
}
}
t.NCustomizedFeatureModel = b
}

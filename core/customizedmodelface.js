/**
 * Module: CustomizedModelFace
 * Original ID: 81634
 * Exports: CustomizedModel, CustomizedModelFace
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
t.CustomizedModel = t.CustomizedModelFace = void 0;
const n = o(50265),
r = o(64144),
a = o(82400),
s = o(9318),
l = o(87861),
c = o(93596),
d = o(75312),
h = o(30522),
u = o(24768),
g = o(73196),
p = o(55256);
class f {

    constructor(e, t) {

        this.faceInfo = void 0,
        this.entity = e,
        this.faceId = t
    }
_getFgiMeshDefWithUvTransform(e, t, o) {

    const i = l.Util.getFgiMeshDef(e),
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
    const s = [];
    return e.forEach((e => {

        if (!e.meshDef) return void assert(!1, `${
            r.tag
        }: invalid graphics data, meshDef is undefined.`, "HSCore.Geometrymanager.Fgi");
    e.meshDef.meshKey = t + "/" + o++;
    const c = l.Util.getSeekIdSortByArea(e.material),
    d = l.Util.getMaterialObject(e.material);
    let h;
    if (e.material.absoluteUseUVTransform) h = l.Util.getFgiMeshDef(e.meshDef), d.diffuseMapUvTransform = e.material.uvTransform, d.normalMapUvTransform = e.material.normalUvTransform;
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
}) : i, Object.assign(i, this._customAttrs), i.index = o, u.customAttrs = i, a.push(u), s.push(e.meshDef)
})),
a = a.map((function (e) {

    return Object.assign(e, {

        graphicsPath: n.entityId + "/" + e.mesh
    })
})),
{

    objects: a,
    meshDefs: s
}
}
toGraphicsData() {

    let e = {

        objects: [],
        meshDefs: []
    };
const t = this.entity.getGraphicsData().faces.get(this.faceId);
if (!t) return e;
this._updateFaceInfo(t);
const {

    faceInfo: o
} = this;
if (!o) return e;
const i = this.entity,
n = {

    isNewFGI: !0,
    bg: {

        outer: o.outer,
        holes: o.holes
    },
isNewMixPaint: o.isNewMixPaint,
left: o.left,
bottom: o.bottom
},
r = i.getFaceMaterial(this.faceId),
a = r.getMaterialDataForFGI();
a  &&  a.mixData  &&  a.mixData.data  &&  a.mixData.data.paints  &&  (a.mixData.data.paints = a.mixData.data.paints.filter((e => void 0  ! ==   e.pavingOption)));
const s = u.MixPaveIntegration.ins.getMeshs(r, n, a);
return e = this.meshToGraphicDatas(s, i.id + "/" + this.faceId, 0, {
}, {

entityId: i.id,
type: HSConstants.GraphicsObjectType.Mesh,
visible: i.isValid()
}),
this._handleMeshDef(e.meshDefs, t),
e
}
_handleMeshDef(e, t) {

    const {

        faceInfo: o
    } = this,
i = t.faceNormal,
n = (new THREE.Matrix4).getInverse(o.projMatrix);
e.forEach((e => {

    if (l.Util.applyMatrix4ToVector3Array(n, e.vertexPositions), o.isRCP)
    for (let t = 0, o = e.faceIndices.length; t < o; t  +=  3) {

        const o = e.faceIndices[t + 2];
        e.faceIndices[t + 2] = e.faceIndices[t], e.faceIndices[t] = o
    }
for (let t = 0, o = e.vertexNormals.length; t < o; t  +=  3) e.vertexNormals[t] = i.x, e.vertexNormals[t + 1] = i.y, e.vertexNormals[t + 2] = i.z
}))
}
_updateFaceInfo(e) {

    const t = this.entity,
    o = HSCore.Paint.PaintsUtil.getCustomizedModelFacePaintInfo(t, this.faceId, e);
    if (!o) return;
    const {

        projMatrix: i,
        facePaths2d: n,
        isRCP: r
    } = o,
a = n[0],
s = n.slice(1),
l = this.entity.getFaceMaterial(this.faceId),
c = new g.MixPaintDecorator(l  &&  l.mixpaint).getFaceGroupOffset(this.faceId),
d = c ? c.left : 0,
h = c ? c.bottom : 0,
u = !!c;
this.faceInfo = {

    projMatrix: i,
    outer: a,
    holes: s,
    left: d,
    bottom: h,
    isNewMixPaint: u,
    isRCP: r
}
}
}
t.CustomizedModelFace = f;
class m extends d.BaseObject {

    getChildFace(e) {

        return this.parent.getChildFace(e)
    }
_entityDirtied(e) {

    super._entityDirtied(e),
    e.data.type  ! ==   h.EntityEventType.Geometry  &&  e.data.type  ! ==   h.EntityEventType.Material  ||  this.parent._entityDirtied(e)
}
}
class y extends d.BaseObject {

    getChildFace(e) {

        return this.parent.getChildFace(e)
    }
_entityDirtied(e) {

    super._entityDirtied(e),
    e.data.type  ! ==   h.EntityEventType.Geometry  &&  e.data.type  ! ==   h.EntityEventType.Material  ||  this.parent._entityDirtied(e)
}
}
class C extends d.BaseObject {

    _entityDirtied(e) {

        super._entityDirtied(e),
        e.data.type  ! ==   h.EntityEventType.Geometry  &&  e.data.type  ! ==   h.EntityEventType.Material  ||  this.parent._entityDirtied(e)
    }
}
class S extends n.Content {

    constructor(e, t, o) {

        super(e, t, o),
        this._cacheFaceMaterialFGI = new Map,
        this.signalHook.listen(e.signalMaterialChanged, (() => {

            this.geometryDirty = !0
        })),
    this.signalHook.listen(this.entity.signalDirty, this._onEntityDirty.bind(this)),
    e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)  &&  (this.clipper = HSCore.Doc.getDocManager().geometryManager.getContentClipper(e)),
    this._cacheFaceMaterialFGI = new Map,
    this._cacheLightBandData = void 0
}
_onEntityDirty(e) {

    this._clipAidCSGs = void 0;
    const t = e.data;
    t.type   == =  HSCore.Model.EntityEventType.Material ? t.options  &&  t.options.faceIds ? t.options.faceIds.forEach((e => {

        this._cacheFaceMaterialFGI.delete(e)
    })) : this._cacheFaceMaterialFGI.clear() : t.type   == =  HSCore.Model.EntityEventType.Geometry  &&  (this._cacheLightBandData = void 0)
}
onInit() {

    Object.values(this.entity.children).forEach((e => {

        this.createViewModel(e)
    }), this)
}
getCustomizedFaceGeometry(e, t = !1, o) {

    this._cacheFaceMaterialFGI.has(e)  ||  this._cacheFaceMaterialFGI.set(e, new f(o  ||  this.entity, e).toGraphicsData());
    const i = _.cloneDeep(this._cacheFaceMaterialFGI.get(e));
    return t  &&  this.context.convertUnit(i.objects, i.meshDefs),
    i
}
getLightBandData() {

    return this._cacheLightBandData
}
createViewModel(e) {

    if (e)
    if (e.instanceOf(HSConstants.ModelClass.CustomizedModelLightSlot)) {

        const t = new m(e, this.context, this);
        this.childNodes  &&  this.childNodes.set(e.id, t)
    } else if (e.instanceOf(HSConstants.ModelClass.CustomizedModelLightBand)) {

    const t = new y(e, this.context, this);
    this.childNodes  &&  this.childNodes.set(e.id, t)
} else {

if (!e.instanceOf(HSConstants.ModelClass.CustomizedModelMolding)) return super.createViewModel(e);
{

    const t = new C(e, this.context, this);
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
_createOrGetContentViewModel(e) {

    const t = new n.Content(e, this.context, this);
    return this.childNodes  &&  this.childNodes.set(e.id, t),
    t
}
_toGraphicsObject() {

    return Object.assign(this.toBasicObject(), {

        type: HSConstants.GraphicsObjectType.Mesh
    })
}
_getRoomInfo() {

    let e,
    t = "none";
    const o = HSCore.Util.Layer.getActiveLayer();
    if (e = this.entity.hasParent(o) ? o : this.entity.getUniqueParent()  ||  this.entity.getFirstParent(), e instanceof HSCore.Model.Layer) {

        const o = this.entity.getHost();
        let i;
        o  &&  o instanceof HSCore.Model.Floor  &&  (i = o),
        i = i  ||  r.ContentUtil.getFloorContentIn(this.entity, e),
        i  &&  (t = i.roomType ? `${
            i.roomType
        }-${
        i.id
    }` : `${
    t
}-${
i.id
}`)
}
return {

    roomType: t
}
}
updateRoomCustomAttrs() {

    return this._getRoomInfo()
}
_getModelType(e) {

    let t = this.entity.Class.includes("Flue")  ||  this.entity.Class.includes("Column")  ||  this.entity.Class.includes("SewerPipe") ? this.entity.Class.slice(this.entity.Class.lastIndexOf(".") + 1) : "";
    if (!t) {

        let o = e.contentType.slice(e.contentType.indexOf("/") + 1);
        for (; ;) {

            const e = o.indexOf(" ");
            if (-1   == =  e) {

                t  +=  o[0].toLocaleUpperCase() + o.slice(1);
                break
            }
        const i = o.slice(0, e);
        o = o.slice(e + 1),
        t  +=  i[0].toLocaleUpperCase() + i.slice(1)
    }
}
return t
}
_getMeshFromGraphicData(e) {

    const t = new Map,
    o = new Map,
    i = new Map;
    e.meshDefs.forEach((e => {

        if (!e) return;
        const i = l.Util.meshDefToGeometry(e);
        t.set(e.meshKey, i), o.set(e.meshKey, e)
    }));
const n = e.objects.map((e => {

    const o = t.get(e.mesh),
    n = new THREE.MeshBasicMaterial,
    r = new THREE.Mesh(o, n);
    if (e.position  &&  r.position.set(e.position[0], e.position[2], -e.position[1]), e.scale  &&  r.scale.set(e.scale[0], e.scale[2], e.scale[1]), e.rotation) {

        const t = new THREE.Quaternion(e.rotation[0], e.rotation[2], -e.rotation[1], e.rotation[3]);
        r.setRotationFromQuaternion(t)
    }
return r.updateMatrixWorld(!1), i.set(r.uuid, e), r
})),
r = n[0].matrixWorld;
return {

    sourceMeshes: n,
    objectMapmeshDef: o,
    meshMapobject: i,
    matrix: r
}
}
_getCatGraphicData(e, t, o) {

    const i = [],
    n = [];
    return e.forEach((e => {

        if (e.geometry) {

            const r = e.geometry,
            a = l.Util.bufferGeometrytoMeshDef(r);
            let {

                pos: s,
                normal: c,
                uv: d
            } = a;
        const {

            indices: h
        } = a;
    if (s) {

        const e = [];
        for (let t = s.length - 1; t - 2  >=  0; t  -=  3) e.push(s[t - 2]), e.push(s[t - 1]), e.push(s[t]);
        s = new Float32Array(e)
    }
if (c) {

    const e = [];
    for (let t = c.length - 1; t - 2  >=  0; t  -=  3) e.push(c[t - 2]), e.push(c[t - 1]), e.push(c[t]);
    c = new Float32Array(e)
}
if (d) {

    const e = [];
    for (let t = d.length - 1; t - 1  >=  0; t  -=  2) e.push(d[t - 1]), e.push(d[t]);
    d = new Float32Array(e)
}
if (c) {

    const e = new THREE.Vector3;
    for (let t = 0; t < c.length; t  +=  3) e.fromArray(c, t), e.multiplyScalar(-1), e.toArray(c, t)
}
const u = o.get(e.uuid),
g = t.get(u.mesh);
g.indexCount = h.length, g.vertexCount = s.length / 3, g.vertexNormals = c, g.vertexPositions = s, g.vertexUVs = d, g.faceIndices = new Uint32Array(h), i.push(g), u.customAttrs.needGroup = !1, n.push(u)
}
})),
{

    meshDefs: i,
    objects: n
}
}
_transformMesh(e, t, o, i) {

    const n = e.vertices.length / 3,
    r = [],
    a = [];
    for (let s = 0; s < n; ++s) {

        let n = {

            x: e.vertices[3 * s],
            y: e.vertices[3 * s + 1],
            z: e.vertices[3 * s + 2]
        },
    l = {

        x: e.normals[3 * s],
        y: e.normals[3 * s + 1],
        z: e.normals[3 * s + 2]
    };
i  &&  (n = {

    x: e.vertices[3 * s],
    y: e.vertices[3 * s + 2],
    z: -e.vertices[3 * s + 1]
}, l = {

x: e.normals[3 * s],
y: e.normals[3 * s + 2],
z: -e.normals[3 * s + 1]
});
const c = t.data[0][0] * n.x + t.data[1][0] * n.y + t.data[2][0] * n.z + t.data[3][0],
d = t.data[0][1] * n.x + t.data[1][1] * n.y + t.data[2][1] * n.z + t.data[3][1],
h = t.data[0][2] * n.x + t.data[1][2] * n.y + t.data[2][2] * n.z + t.data[3][2];
o ? (r.push(c), r.push(-h), r.push(d)) : (r.push(c), r.push(d), r.push(h));
const u = t.data[0][0] * l.x + t.data[1][0] * l.y + t.data[2][0] * l.z,
g = t.data[0][1] * l.x + t.data[1][1] * l.y + t.data[2][1] * l.z,
p = t.data[0][2] * l.x + t.data[1][2] * l.y + t.data[2][2] * l.z;
o ? (a.push(u), a.push(-p), a.push(g)) : (a.push(u), a.push(g), a.push(p))
}
return {

    vertices: r,
    faces: e.faces.slice(),
    uvs: e.uvs.slice(),
    normals: a
}
}
_doNewMeshClip(e, t, o, i) {

    const n = i.inversed(),
    r = (e, t) => {

        const o = [];
        e.vertexPositions.forEach((e => o.push(e)));
        const i = [];
        e.faceIndices.forEach((e => i.push(e)));
        const n = [];
        e.vertexNormals.forEach((e => n.push(e)));
        const r = [];
        e.vertexUVs.forEach((e => r.push(e)));
        const a = {

            vertices: o,
            faces: i,
            normals: n,
            uvs: r
        };
    return t ? this._transformMesh(a, t) : a
},
a = (e, t, o) => {

    const i = o ? this._transformMesh(e, o) : e;
    return Object.assign(Object.assign({
    }, t), {

    faceIndices: new Uint32Array(i.faces),
    indexCount: i.faces.length,
    meshKey: t.meshKey,
    vertexCount: i.vertices.length / 3,
    vertexNormals: new Float32Array(i.normals),
    vertexPositions: new Float32Array(i.vertices),
    vertexUVs: new Float32Array(i.uvs)
})
},
s = {

    objects: [],
    meshDefs: []
};
for (let o = 0; o < e.meshDefs.length; ++o) {

    let l = r(e.meshDefs[o], i);
    if (t.forEach((e => {

        const t = new p.MathAlg.Extruder(e.coord, e.loop, e.extruderHeight);
        l = p.MathAlg.ExtrudeClip.clip(t, l, {

            transformed: !1
        })
})), l  &&  l.faces.length  >=  3) {

const t = a(l, e.meshDefs[o], n);
s.objects.push(e.objects[o]),
s.meshDefs.push(t)
}
}
const l = {

    objects: [],
    meshDefs: []
};
for (let e = 0; e < s.meshDefs.length; ++e) {

    let t = r(s.meshDefs[e], i);
    if (o.forEach((e => {

        const o = e.map((e => new p.Vector3(e.x, -e.z, e.y))),
        i = new THREE.Vector3(o[1].x - o[0].x, o[1].y - o[0].y, o[1].z - o[0].z).normalize(),
        n = new THREE.Vector3(o[2].x - o[1].x, o[2].y - o[1].y, o[2].z - o[1].z).normalize(),
        r = i.clone().cross(n).normalize();
        r.cross(i).normalize(), n.set((o[2].x + o[0].x) / 2, (o[2].y + o[0].y) / 2, (o[2].z + o[0].z) / 2);
        const a = new p.Coordinate3(n, i, r);
        t = p.MathAlg.MeshUtil.clip(t, a, !0)
    })), t  &&  t.faces.length  >=  3) {

    const o = a(t, s.meshDefs[e], n);
    l.objects.push(s.objects[e]),
    l.meshDefs.push(o)
}
}
return l
}
_doMeshClip(e, t, o) {

    const {

        sourceMeshes: i,
        objectMapmeshDef: n,
        meshMapobject: r
    } = e;
return t  &&  t.length  &&  i.forEach((e => {

    const o = new THREE.Matrix4;
    o.getInverse(e.matrixWorld);
    const i = GeLib.CsgUtils.subtrctByMeshes(e, t);
    let n;
    if (i) {

        const t = i.geometry;
        t.applyMatrix(o), n = (new THREE.BufferGeometry).fromGeometry(t), e.geometry = n
    } else e.geometry = void 0
})),
o  &&  o.length  &&  i.forEach((e => {

    const t = new THREE.Matrix4;
    t.getInverse(e.matrixWorld);
    const i = o.map((e => e.map((e => e.clone().applyMatrix4(t)))));
    if (e.geometry) {

        const t = GeLib.CsgUtils.subtrctByPolygons(e.geometry, i);
        if (t) {

            const o = t,
            i = (new THREE.BufferGeometry).fromGeometry(o);
            e.geometry = i
        } else e.geometry = void 0
}
})),
this._getCatGraphicData(i, n, r)
}
toGraphicsDataAsync(e) {

    return i(this, void 0, void 0, (function* () {

        const t = {

            objects: [],
            meshDefs: []
        };
    if (!this.entity.webCADDocument) return t;
    if (this.entity.isFlagOn(HSCore.Model.EntityFlagEnum.hidden)  ||  this.entity.isFlagOn(HSCore.Model.EntityFlagEnum.removed)) return t;
    const o = e ? yield this.entity.getHighResolutionGraphicsDataAsync() : yield this.entity.getGraphicsDataAsync();
    return this._dealGraphicsData(o, t)
}))
}
needGenerateHighResolutionData() {

    return !!this.entity  &&  this.entity.getMoldingEntities().filter((e => e.profileHigh  &&  e.profileHigh  ! ==   e.profile)).length > 0
}
toGraphicsData() {

    const e = {

        objects: [],
        meshDefs: []
    };
if (!this.entity.webCADDocument) return e;
if (this.entity.isFlagOn(HSCore.Model.EntityFlagEnum.hidden)  ||  this.entity.isFlagOn(HSCore.Model.EntityFlagEnum.removed)) return e;
const t = this.entity.getGraphicsData();
return this._dealGraphicsData(t, e)
}
_dealGraphicsData(e, t) {

    const o = this._toGraphicsObject(),
    i = (e, t) => {

        const o = l.Util.getSeekIdSortByArea(t);
        o  &&  (e.customAttrs = new Object, e.customAttrs.seekIds = o)
    },
n = new Map;
e.faces.forEach(((e, t) => {

    e.sketchModelData  &&  "LIGHTBAND"  ! ==   e.sketchModelData.type  &&  n.set(t, e)
}));
const r = this.entity.getLightBandData();
r  &&  r.forEach((e => {

    e.graphicsData  &&  e.graphicsData.faces  &&  e.graphicsData.faces.forEach(((e, t) => {

        n.set(t, e)
    }))
}));
const c = function (e) {

    for (let t = 0; t < r.length; ++t)
    if (r[t].docId   == =  e) return t;
    return -1
};
this._cacheLightBandData = r;
const d = this.entity.getDefaultMaterialData(),
{

    appendArray: h
} = HSCore.Util.Array,
u = this._getModelType(o);
if (n.forEach(((e, n) => {

    if (this.entity.hasFaceMaterial(n)) {

        const e = this.getCustomizedFaceGeometry(n, !1, this.entity);
        return h(t.objects, e.objects), void h(t.meshDefs, e.meshDefs)
    }
const r = e.customData.fpMaterialData;
let a;
r ? (r.textureURI  ||  r.textureURIDefault  ||  void 0   == =  r.color ? r.colorMode  ||  (r.textureURI  ||  r.textureURIDefault ? r.colorMode = HSCore.Material.ColorModeEnum.texture : r.colorMode = HSCore.Material.ColorModeEnum.color) : r.colorMode = HSCore.Material.ColorModeEnum.color, a = l.Util.getMaterialObject(r)) : a = l.Util.getMaterialObject(d), a = a  ||  {
};
const g = Object.assign(Object.assign({
}, o), {

graphicsPath: this.entity.id + "/" + e.meshKey,
mesh: this.entity.id + e.meshKey,
material: a,
customAttrs: {

    roomType: "none",
    type: e.sketchModelData  &&  "LIGHTBAND"   == =  e.sketchModelData.type ? "LightBand" : u,
    lightBandIndex: e.sketchModelData  &&  "LIGHTBAND"   == =  e.sketchModelData.type ? c(e.sketchModelData.documentId) : -1,
    needGroup: !!this.entity.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)
}
}),
p = HSCore.Util.Object.JSONParse(HSCore.Util.Object.JSONStringify(e));
if (p.indices = new Uint32Array(Object.values(p.indices)), p.vertexNormals = new Float32Array(Object.values(p.vertexNormals)), p.vertexPositions = new Float32Array(Object.values(p.vertexPositions)), p.vertexUVs = new Float32Array(Object.values(p.vertexUVs)), this.entity.isMoldingData(p)) {

    const e = p.customData.fpMaterialData  ||  {

        rotation: 0
    };
e.tileSize_x = e.tileSize_x  ||  1, e.tileSize_y = e.tileSize_y  ||  1;
const o = e.tileSize_y / e.tileSize_x;
i(g, e), g.material.moldingMaterialRotation = e ? e.rotation : 0, g.material.override = {
}, g.material.override.normalTileSizeX = e.tileSize_x, g.material.override.normalTileSizeY = e.tileSize_y, g.material.override.tileSize_x = e.tileSize_x, g.material.override.tileSize_y = e.tileSize_y;
const n = p.sketchModelData.profileData;
if (n) {

    const e = HSCore.Util.ProfileParser.parse(n.profile),
    t = s.Util.getProfileDistance(e, n.profileWidth, n.profileHeight);
    g.material.override.normalTileSizeX = t * o, g.material.override.normalTileSizeY = t, g.material.normalTexture = g.material.normalTexture  ||  n.normalTexture
}
const r = l.Util.getFgiMeshDef(p),
a = l.Util.getMoldingUvTransform(e);
a  &&  (g.material.diffuseMapUvTransform = a.diffuseMapUvTransform, g.material.normalMapUvTransform = a.diffuseMapUvTransform), g.customAttrs  &&  (g.customAttrs.realType = `${
    g.customAttrs.type
}Cornice`), r  &&  (r.meshKey = g.mesh), t.meshDefs.push(r)
} else {

i(g, p.customData.fpMaterialData);
const e = l.Util.getFgiMeshDef(p),
o = l.Util.getCustomizedModelUvTransform(p, p.customData.fpMaterialData);
g.material.diffuseMapUvTransform = new THREE.Matrix3, g.material.normalMapUvTransform = new THREE.Matrix3, o  &&  (g.material.diffuseMapUvTransform = o.diffuseMapUvTransform, g.material.normalMapUvTransform = o.normalMapUvTransform), g.material.normalTexture  &&  (g.material.normalTexture = ""), e  &&  (e.meshKey = g.mesh), t.meshDefs.push(e)
}
t.objects.push(g)
}), this), e.contents.forEach((e => {

this._createOrGetContentViewModel(e).toGraphicsData().objects.forEach((e => {

    t.objects.push(e)
}))
}), this), this.clipper) {

const e = this._getMeshFromGraphicData(t),
o = HSCore.Geometry.Util.getContentNode(this.entity),
i = HSCore.Util.Layer.getEntityLayer(this.entity);
let n = 0;
i instanceof HSCore.Model.Layer  &&  (n = HSCore.Util.Layer.getAltitude(i)),
o.position.y  +=  n,
o.updateMatrixWorld(!0),
e.sourceMeshes.forEach((e => {

    o.add(e)
})),
e.matrix = o.matrixWorld;
const r = this.clipper.getAllClipMeshes(o, e.matrix);
if (r  &&  (r.cutObstacles  &&  r.cutObstacles.length  ||  r.cutPlanes  &&  r.cutPlanes.length)) {

    const e = this.entity.getLocalToWorldMatrix().toArray(),
    o = a.LayerUtil.getEntityLayer(this.entity),
    i = HSCore.Util.Layer.getEntityBaseHeight(o);
    e[14]  +=  i;
    const n = (new p.Matrix4).fromArray(e);
    return this._doNewMeshClip(t, r.cutObstacles, r.cutPlanes, n)
}
}
return t
}
getClipAidCSGs() {

    return this._clipAidCSGs  ||  (this.entity instanceof HSCore.Model.Obstacle ? this._clipAidCSGs = {

        csgs: this._createObstacleClipAidCSGs()
    } : this._clipAidCSGs = this._createClipAidCSGs()),
this._clipAidCSGs
}
_createClipAidCSGs() {

    const e = this.entity,
    t = {

        amount: 2,
        bevelEnabled: !1
    },
o = new THREE.MeshBasicMaterial({

    color: 65280,
    transparent: !0,
    opacity: .25
}),
i = r.ContentUtil.getCoWall(e);
if (!i  ||  !i.coWall) return;
const n = i.coWall,
a = l.Util.getVerticalToWall(n),
s = HSCore.Doc.getDocManager().geometryManager.getGeometry(n);
if (!s  ||  !s.geometry) return;
const c = s.geometry[s.indices[0]],
d = s.geometry[s.indices[1]],
h = (new THREE.Vector3).subVectors(d, c).normalize(),
u = e.getPathsCoplanarWithWall(n);
if (!u  ||  0   == =  u.length) return;
const g = [];
let p;
return u.forEach((i => {

    const n = i[0],
    r = GeLib.PolygonUtils.getPlaneFromPolygon(n);
    r.xRay = h.clone().negate(), r.normal = a;
    let s = GeLib.PlaneUtils.getProjected2DPath(r, n);
    const c = GeLib.PolygonUtils.getPolygonBoundingBox3d(n),
    d = GeLib.PolygonUtils.getPolygonBoundingBox(s);
    s = s.map((e => e.clone().sub(d.center)));
    const u = new THREE.Object3D;
    u.position.x = c.center.x, u.position.y = c.center.z, u.position.z = -c.center.y, u.rotation.y = THREE.Math.degToRad(-e.rotation), u.scale.set(e.XScale, e.ZScale, e.YScale);
    const f = l.Util.constructExtrudeMesh(s, t, o, []);
    u.add(f), u.updateMatrixWorld(!1);
    const m = f,
    y = new THREE.Box3;
    y.setFromObject(u), g.push({

        csg: m,
        box: y
    }), p = u
})),
{

    csgs: g,
    node: p
}
}
_createObstacleClipAidCSGs() {

    const e = new THREE.MeshBasicMaterial({

        color: 65280,
        transparent: !0,
        opacity: .25
    }),
t = this.entity,
o = l.Util.getContentNode(t),
i = new THREE.BoxGeometry(t.XSize, t.ZSize, t.YSize),
n = new THREE.Mesh(i, e);
o.position.y  +=  t.ZSize / 2,
o.add(n),
o.updateMatrixWorld(!1);
const r = n,
a = new THREE.Box3;
return a.setFromObject(o),
[{

        csg: r,
        box: a
    }]
}
onCleanup() {

    const e = this.entity.getHost();
    if (e) {

        let t = [];
        e instanceof HSCore.Model.Floor ? (t.push(e.id), t = t.concat(Object.values(e.children).filter((e => e instanceof HSCore.Model.Wall)).map((e => e.id)))) : e instanceof HSCore.Model.Wall  &&  t.push(e.id);
        const o = HSCore.Doc.getDocManager().geometryManager;
        t.forEach((e => {

            const t = o.getGeometryObjectWithoutUpdate(e);
            t  &&  (t.geometryDirty = !0)
        }))
}
this._cacheLightBandData = void 0,
super.onCleanup()
}
onUpdatePosition() {

    const e = this.entity;
    if (!e) return;
    const t = e => (-e  ||  0) % 360 * Math.PI / 180,
    o = e.x  ||  0,
    i = e.y  ||  0,
    n = e.z  ||  0,
    r = t(e.XRotation),
    a = t(e.YRotation),
    s = t(e.ZRotation),
    l = e.XScale  ||  1,
    d = e.YScale  ||  1,
    h = e.ZScale  ||  1,
    u = new THREE.Euler(r, a, s, "ZYX"),
    g = (new THREE.Matrix4).makeScale(l, d, h),
    p = (new THREE.Matrix4).makeRotationFromEuler(u),
    f = g.clone();
    f.premultiply(p),
    f.setPosition(new THREE.Vector3(o, i, n)),
    this._matrixLocal = f,
    c.TransUtil.convertMatrixUnit(this._matrixLocal, void 0)
}
}
t.CustomizedModel = S
}

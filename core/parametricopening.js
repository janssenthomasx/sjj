/**
 * Module: ParametricOpening
 * Original ID: 78453
 * Exports: ParametricOpening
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
t.ParametricOpening = void 0;
const n = o(81634),
r = o(9318),
a = o(87861),
s = o(30522),
l = o(63417),
c = o(55256),
d = o(89527),
h = o(62266),
u = o(36455),
g = o(93932);
class p extends n.CustomizedModel {

    constructor(e, t, o) {

        super(e, t, o)
    }
toGraphicsData() {

    const e = {

        objects: [],
        meshDefs: []
    };
if (this.entity.isFlagOn(HSCore.Model.EntityFlagEnum.hidden)  ||  this.entity.isFlagOn(HSCore.Model.EntityFlagEnum.removed)) return e;
const t = this.entity.getGraphicsData(),
o = Object.values(this.entity.children);
for (const e of o)
if (e instanceof HSCore.Model.NCustomizedModelLightSlot  ||  e instanceof HSCore.Model.NCustomizedModelMolding  ||  e instanceof HSCore.Model.NCustomizedModelLightBand) {

    const o = e.getGraphicsData();
    for (const [e, i] of o.faces) t.faces.set(e, i);
    if (e instanceof HSCore.Model.NCustomizedModelLightSlot)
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
    const o = e ? yield this.entity.getHighResolutionGraphicsDataAsync() : yield this.entity.getGraphicsDataAsync(), i = Object.values(this.entity.children);
    for (const e of i)
    if (e instanceof HSCore.Model.NCustomizedModelLightSlot  ||  e instanceof HSCore.Model.NCustomizedModelMolding  ||  e instanceof HSCore.Model.NCustomizedModelLightBand) {

        const t = e.getGraphicsData();
        for (const [e, i] of t.faces) o.faces.set(e, i);
        if (e instanceof HSCore.Model.NCustomizedModelLightSlot)
        for (const [e, i] of t.edges) o.edges.set(e, i)
    }
return this._dealGraphicsData(o, t)
}))
}
isMoldingData(e) {

    return "MOLDING"  ==  e.sketchModelData.type
}
_dealGraphicsData(e, t) {

    const o = this._toGraphicsObject(),
    i = (e, t) => {

        const o = a.Util.getSeekIdSortByArea(t);
        o  &&  (e.customAttrs = new Object, e.customAttrs.seekIds = o)
    },
n = new Map;
e.faces.forEach(((e, t) => {

    e.sketchModelData  &&  "LIGHTBAND"  ! ==   e.sketchModelData.type  &&  n.set(t, e)
}));
const s = this.entity.getDefaultMaterialData(),
{

    appendArray: l
} = HSCore.Util.Array,
c = this._getModelType(o);
if (n.forEach(((e, n) => {

    const d = this.entity.getFaceTagByMeshKey(n);
    if (this.entity.hasFaceMaterialByFaceTag(d)) {

        const e = this.getCustomizedFaceGeometry(n, !1, this.entity);
        return l(t.objects, e.objects), void l(t.meshDefs, e.meshDefs)
    }
const h = Object.values(this.entity.children).filter((e => e instanceof HSCore.Model.NCustomizedModelLightSlot)).map((e => e));
for (const e of h)
if (e.hasFaceMaterialByFaceTag(d)) {

    const o = this.getCustomizedFaceGeometry(n, !1, e);
    return l(t.objects, o.objects), void l(t.meshDefs, o.meshDefs)
}
const u = e.customData.fpMaterialData;
let g;
u ? (u.textureURI  ||  u.textureURIDefault  ||  null  ==  u.color ? u.colorMode  ||  (u.textureURI  ||  u.textureURIDefault ? u.colorMode = HSCore.Material.ColorModeEnum.texture : u.colorMode = HSCore.Material.ColorModeEnum.color) : u.colorMode = HSCore.Material.ColorModeEnum.color, g = a.Util.getMaterialObject(u)) : g = a.Util.getMaterialObject(s), g = g  ||  {
};
const p = Object.assign(Object.assign({
}, o), {

graphicsPath: this.entity.id + "/" + e.meshKey,
mesh: this.entity.id + e.meshKey,
material: g,
customAttrs: {

    roomType: "none",
    type: e.sketchModelData  &&  "LIGHTBAND"   == =  e.sketchModelData.type ? "LightBand" : c,
    lightBandIndex: e.sketchModelData  &&  "LIGHTBAND"   == =  e.sketchModelData.type ? (e.sketchModelData.documentId, -1) : -1,
    needGroup: !!this.entity.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)
}
}),
f = HSCore.Util.Object.JSONParse(HSCore.Util.Object.JSONStringify(e));
if (f.indices = new Uint32Array(Object.values(f.indices)), f.vertexNormals = new Float32Array(Object.values(f.vertexNormals)), f.vertexPositions = new Float32Array(Object.values(f.vertexPositions)), f.vertexUVs = new Float32Array(Object.values(f.vertexUVs)), this.isMoldingData(f)) {

    const e = f.customData.fpMaterialData  ||  {

        rotation: 0
    };
e.tileSize_x = e.tileSize_x  ||  1, e.tileSize_y = e.tileSize_y  ||  1;
const o = e.tileSize_y / e.tileSize_x;
i(p, e), p.material.moldingMaterialRotation = e ? e.rotation : 0, p.material.override = {
}, p.material.override.normalTileSizeX = e.tileSize_x, p.material.override.normalTileSizeY = e.tileSize_y, p.material.override.tileSize_x = e.tileSize_x, p.material.override.tileSize_y = e.tileSize_y;
const n = f.sketchModelData.profileData;
if (n) {

    const e = HSCore.Util.ProfileParser.parse(n.profile),
    t = r.Util.getProfileDistance(e, n.profileWidth, n.profileHeight);
    p.material.override.normalTileSizeX = t * o, p.material.override.normalTileSizeY = t, p.material.normalTexture = p.material.normalTexture  ||  n.normalTexture
}
const s = a.Util.getFgiMeshDef(f),
l = a.Util.getMoldingUvTransform(e);
l  &&  (p.material.diffuseMapUvTransform = l.diffuseMapUvTransform, p.material.normalMapUvTransform = l.diffuseMapUvTransform), p.customAttrs  &&  (p.customAttrs.realType = `${
    p.customAttrs.type
}Cornice`), s  &&  (s.meshKey = p.mesh), t.meshDefs.push(s)
} else {

i(p, f.customData.fpMaterialData);
const e = a.Util.getFgiMeshDef(f),
o = this._getNParametricOpeningUvTransform(this.entity, d, f, f.customData.fpMaterialData);
p.material.diffuseMapUvTransform = new THREE.Matrix3, p.material.normalMapUvTransform = new THREE.Matrix3, o  &&  (p.material.diffuseMapUvTransform = o.diffuseMapUvTransform, p.material.normalMapUvTransform = o.normalMapUvTransform), p.material.normalTexture  &&  (p.material.normalTexture = ""), e  &&  (e.meshKey = p.mesh), t.meshDefs.push(e)
}
t.objects.push(p)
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

    if (e) return super.createViewModel(e)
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
    t.type   == =  s.EntityEventType.Material ? t.options  &&  t.options.faceIds ? t.options.faceIds.forEach((e => {

        this._cacheFaceMaterialFGI.delete(e)
    })) : this._cacheFaceMaterialFGI.clear() : t.type   == =  s.EntityEventType.Geometry  &&  (this._cacheLightBandData = void 0)
}
getCustomizedFaceGeometry(e, t = !1, o) {

    this._cacheFaceMaterialFGI.has(e)  ||  this._cacheFaceMaterialFGI.set(e, new l.NCustomizedModelFace(o  ||  this.entity, e).toGraphicsData());
    const i = _.cloneDeep(this._cacheFaceMaterialFGI.get(e));
    return t  &&  this.context.convertUnit(i.objects, i.meshDefs),
    i
}
_getNParametricOpeningUvTransform(e, t, o, i) {

    if (!o  ||  !i) return;
    if (d.NCParametricModelMaterialUtil.isOldVersionByFaceTag(e, t)) return a.Util.getCustomizedModelUvTransform(o, i);
    this._fgiDecorator  ||  (this._fgiDecorator = new h.NParametricOpeningFGIDecorator(e));
    const n = this._fgiDecorator.getUvTransform(o, i);
    return {

        diffuseMapUvTransform: (new THREE.Matrix3).fromArray(n.toArray()),
        normalMapUvTransform: new THREE.Matrix3
    }
}
getOpeningLoop(e) {

    if (!e) return;
    const t = this.getOpeningOuter(e);
    if (!t) return;
    const {

        points: o
    } = t,
i = e.surfaceObj.surface.getCoord();
return o.map((e => i.getLocalPtAt(e)))
}
getOpeningOuterBySurfaceObj(e, t) {

    const o = this.entity,
    i = e.surface,
    n = e.getNormal(),
    r = new c.Vector3(0, 1, 0).transform(c.Matrix4.makeRotateZ(-c.MathUtil.degreeToRadius(o.rotation)));
    if (!n  ||  !i  ||  !r) return;
    const a = o.contentType,
    s = o.getPocketSize(),
    l = o instanceof h.ParametricOpening ? o.getSill() : {

        aSill: !1,
        bSill: !1
    };
let d = 0,
u = !1;
if (a.isTypeOf("corner bay window")  ||  a.isTypeOf("bay window")  ||  a.isTypeOf("corner window")) d = ((null  ==  s ? void 0 : s.size)  ||  0) + HSConstants.Constants.TOLERANCE,
u = l.aSill;
else if (a.isTypeOf("param door")) {

    const e = Math.max((null  ==  s ? void 0 : s.aSize)  ||  0, (null  ==  s ? void 0 : s.bSize)  ||  0);
    n.equals(r) ? (d = -e + ((null  ==  s ? void 0 : s.bSize)  ||  0), u = l.bSill) : (d = -e + ((null  ==  s ? void 0 : s.aSize)  ||  0), u = l.aSill)
} else n.equals(r) ? (d = (null  ==  s ? void 0 : s.bSize)  ||  0, u = l.bSill) : (d = (null  ==  s ? void 0 : s.aSize)  ||  0, u = l.aSill);
const g = [];
let p,
f = HSConstants.Constants.EXTRUDER_DEAULT_HEIGHT;
if (a.isTypeOf("param door")) {

    const e = o.getBoundingBox3D().getCornerPts(),
    t = e.filter((t => t.y   == =  e[0].y));
    if (4  ! ==   t.length) return;
    const i = (new c.Matrix4).fromArray(o.get3DMatrix().toArray()),
    n = t.map((e => e.transformed(i)));
    p = [new c.Line3d(n[0], n[1]),
        new c.Line3d(n[1], n[3]),
        new c.Line3d(n[3], n[2]),
        new c.Line3d(n[2], n[0])]
} else if (a.isTypeOf("door window")) {

const t = o.getDiffShellInfos().flatMap((e => e.topoFaces)).filter((e => {

    const t = e.brepFace;
    if (t.getSurface().getType()  ! ==   c.EN_GEO_ELEMENT_TYPE.EN_PLANE) return;
    const o = t.getSameDirWithSurface() ? t.getSurface().getNorm() : t.getSurface().getNorm().reversed(),
    r = [];
    e.path.outer.forEach((e => {

        r.push(e.getStartPt(), e.getEndPt())
    }));
const a = c.Plane.makePlaneByPoints(r);
return o.equals(n)  &&  (null  ==  a ? void 0 : a.isCoplanar(i))
}));
if (!t.length) return;
const r = t.map((t => new c.Loop(e.getCurve2ds(t.path.outer)))),
a = c.MathAlg.BoolOperate2d.union(r).getLoops();
if (!r.length) return;
p = e.getCurve3ds(a[0].getAllCurves())
} else {

const e = o.getDiffShellInfos();
if (!e  ||  !e.length) return;
const r = e[0].topoFaces.find((e => {

    const t = e.brepFace;
    if (t.getSurface().getType()  ! ==   c.EN_GEO_ELEMENT_TYPE.EN_PLANE) return;
    const r = t.getSameDirWithSurface() ? t.getSurface().getNorm() : t.getSurface().getNorm().reversed(),
    a = [];
    e.path.outer.forEach((e => {

        a.push(e.getStartPt(), e.getEndPt())
    }));
const s = c.Plane.makePlaneByPoints(a);
return o.getHost() instanceof h.Wall ? r.equals(n)  &&  (null  ==  s ? void 0 : s.isCoplanar(i)) : r.equals(n)
}));
if (!r) return;
if (p = r.path.outer, a.isTypeOf("corner bay window")  ||  a.isTypeOf("corner window")) {

    const {

        nextWallFace: e,
        prevWallFace: i
    } = t,
n = o.linkFaces;
e  &&  n.includes(e) ? f = (o.properties.get("W1")  ||  0) / 1e3 : i  &&  n.includes(i)  &&  (f = (o.properties.get("W2")  ||  0) / 1e3)
}
} (t.onlySelf ? p : c.MathAlg.CalculateOffset.curve3dsByOffsets(p, d, 0).loops[0]).forEach((e => {

e.getType()   == =  c.EN_GEO_ELEMENT_TYPE.EN_LINE_3D ? (g.find((t => t.equals(e.getStartPt())))  ||  g.push(e.getStartPt()), g.find((t => t.equals(e.getEndPt())))  ||  g.push(e.getEndPt())) : e.discrete().forEach((e => {

    g.find((t => t.equals(e)))  ||  g.push(e)
}))
}));
const m = Math.min(...p.map((e => e.getStartPt().z))),
y = Math.min(...g.map((e => e.z)));
return (u  ||  a.isTypeOf("param door"))  &&  g.forEach((e => {

    HSCore.Util.Math.nearlyEquals(e.z, y)  &&  (e.z = m)
})),
g.forEach((e => {

    HSCore.Util.Math.nearlyEquals(e.z, m)  &&  (e.z = m - HSConstants.Constants.TOLERANCE)
})),
{

    points: g,
    extruderHeight: f
}
}
getOpeningOuterByBrepFace(e, t) {

    const o = g.TgUtil.getFaceBaseInfo(e),
    i = u.SurfaceObj.create(o.outerPath, o.surface, o.sameDirWithSurface);
    return this.getOpeningOuterBySurfaceObj(i, t)
}
getOpeningOuter(e) {

    var t,
    o;
    if (!e) return;
    const i = null   == =  (t = e.faceInfo)  ||  void 0   == =  t ? void 0 : t.next,
    n = null   == =  (o = e.faceInfo)  ||  void 0   == =  o ? void 0 : o.prev;
    return this.getOpeningOuterBySurfaceObj(e.surfaceObj, {

        nextWallFace: i,
        prevWallFace: n
    })
}
}
t.ParametricOpening = p
}

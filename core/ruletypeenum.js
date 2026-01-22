/**
 * Module: RuleTypeEnum
 * Original ID: 746362
 * Exports: LightContentGroup, LightContent, FgiParser, CommonOptions, RuleConfig, LightSetLibrary, LightRoomIdVisitor, VrayLightFactory, VrayLightSphere, VrayLightDome, VrayLightEllipse, VrayLightRectangle, VrayLightVirtualArea, FurnitureSpotLight, FurnitureLight, VrayLightAceray, VrayLightIESMax, VraySunLight, VrayLightMesh, VrayLight, VrayTypeNameEnum, VrayTypeEnum, SlabFaceType, SunlightOption, Content, RoomTypeEnum, Floorplan, LightTypeEnum, Light, LightGroup, LightGroupTemplateEnum, LightGroupEmptyTemplateEnum, VrayLightExporter, IntelligentLightsUtil, LightSetConfig, SunlightUtil, DefaultSunlightOptions, ChangeableDefaultSunlightParams, ExportLights, IParsedFgiResult, Util, ExportSceneData, ParametricModelFgiParseUtil, LightingRuleManager, RuleTypeEnum
 */

(e, t, o) => {

    var i;
    o.g,
    i = e => (() => {

        "use strict";
        var t = {

            3442: (e, t) => {

                Object.defineProperty(t, "__esModule", {

                    value: !0
                }), t.LightContentGroup = t.LightContent = void 0;
            var o = HSCore.Logger;
            class i {

                constructor(e, t) {

                    this._contentType = t  ||  e.contentType, this._content = e, this._position = void 0, this._rotation = void 0, this._size = void 0, this._outline = void 0, e.metadata  &&  e.metadata.categories  &&  Array.isArray(e.metadata.categories)  &&  0  ! ==   e.metadata.categories.length  &&  (this._categories = e.metadata.categories.slice()), this._calculateOutline()
                }
            contentType() {

                return this._contentType
            }
        getContents() {

            return [this._content]
        }
    getCategories() {

        return this._categories
    }
getHost() {

    return this._content.getHost()
}
get frontForwardVec() {

    const e = new THREE.Vector2(0, -1),
    t = new THREE.Vector2(0, 0);
    return e.rotateAround(t, THREE.Math.degToRad(-this._rotation)).normalize()
}
get leftForwardVec() {

    const e = new THREE.Vector2(0, 0);
    return this.frontForwardVec.rotateAround(e, THREE.Math.degToRad(-90)).normalize()
}
get rightForwardVec() {

    const e = new THREE.Vector2(0, 0);
    return this.frontForwardVec.rotateAround(e, THREE.Math.degToRad(90)).normalize()
}
get backForwardVec() {

    const e = new THREE.Vector2(0, 0);
    return this.frontForwardVec.rotateAround(e, THREE.Math.degToRad(180)).normalize()
}
accept(e, t, i) {

    const n = e.length;
    let r;
    try {

        for (let o = 0; o < n  &&  !r; o++) r = e[o].visit(this, t, i)
    } catch (e) {

    o.console.log(e)
}
return r ? {

    content: this,
    lights: r
} : null
}
getPosition() {

    return this._position
}
getOutline() {

    return this._outline
}
getRotation() {

    return this._rotation
}
getSize() {

    return this._size
}
_calculateOutline() {

    const e = this._content;
    this._position = {

        x: e.x,
        y: e.y,
        z: e.z
    };
const t = {

    x: e.XSize,
    y: e.YSize,
    z: e.ZSize
};
this._rotation = e.rotation  ||  0, this._size = t, this._outline = HSCore.Util.Math.computeOutline(this._position, t.x, t.y, this._rotation)
}
}
t.LightContent = i, t.LightContentGroup = class extends i {

    constructor(e, t, o) {

        super(e, o), this._children = t  ||  [], this._calculateOutlineForVirtualGroup()
    }
getContents() {

    return this._children.reduce(((e, t) => (e.push(...t.getContents()), e)), [this._content])
}
getChildren() {

    return this._children
}
_calculateOutlineForVirtualGroup() {

    if (this._content  &&  this._content instanceof HSCore.Model.Group) return;
    if (!this._children  ||  0   == =  this._children.length) return;
    const e = this._content,
    t = this._children.map((e => e.getOutline()));
    this._rotation = e.rotation  ||  0;
    const o = new THREE.Vector2(e.x, e.y),
    i = Math.abs(this._rotation % 180) > 2 ? THREE.Math.degToRad(this._rotation) : void 0,
    n = t.flat().map((e => {

        const t = new THREE.Vector2(e.x, e.y);
        return i  &&  t.rotateAround({

            x: o.x,
            y: o.y
        }, i), t
})),
r = new THREE.Box2;
r.setFromPoints(n);
const a = r.getSize();
this._size = a, this._position = {

    x: o.x,
    y: o.y,
    z: e.z
}, this._outline = HSCore.Util.Math.computeOutline(o, a.x, a.y, this._rotation)
}
}
},
4464: (e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }), t.FgiParser = void 0;
const i = o(55256),
n = o(92674),
r = o(62615);
var a = HSCore.Util.Array.appendArray,
s = HSCore.Logger;
const l = /\b[a-f0-9]{
    8
}(?:-[a-f0-9]{
4
}){
3
}-[a-f0-9]{
12
}\b/i,
c = e => {

    if (!e) return;
    const t = l.exec(e);
    return t  &&  t[0]
},
d = [r.RoomTypeEnum.Balcony, r.RoomTypeEnum.Kitchen, r.RoomTypeEnum.Bathroom, r.RoomTypeEnum.MasterBathroom, r.RoomTypeEnum.SecondBathroom, r.RoomTypeEnum.Bedroom, r.RoomTypeEnum.MasterBedroom, r.RoomTypeEnum.SecondBedroom, r.RoomTypeEnum.KidsRoom, r.RoomTypeEnum.ElderlyRoom, r.RoomTypeEnum.Library, r.RoomTypeEnum.StorageRoom, r.RoomTypeEnum.CloakRoom, r.RoomTypeEnum.NannyRoom, r.RoomTypeEnum.LaundryRoom, r.RoomTypeEnum.Lounge, r.RoomTypeEnum.Aisle, r.RoomTypeEnum.Corridor, r.RoomTypeEnum.Office, r.RoomTypeEnum.PublicInterior, r.RoomTypeEnum.Studio, r.RoomTypeEnum.Basement, r.RoomTypeEnum.HomeCinema, r.RoomTypeEnum.Den, r.RoomTypeEnum.PorchBalcony, r.RoomTypeEnum.EquipmentRoom, r.RoomTypeEnum.Garage, r.RoomTypeEnum.Terrace, r.RoomTypeEnum.none];

function h(e) {

    return Math.round(1e5 * e) / 1e5
}

function u(e, t, o = !1) {

    if (!e  ||  0   == =  e.length) return [];
    const i = [];
    i.length = e.length;
    for (let n = 0, r = e.length; n < r; n  +=  3) {

        const r = new THREE.Vector3(e[n], e[n + 1], e[n + 2]);
        t  &&  (o ? r.applyMatrix3(t) : r.applyMatrix4(t));
        const a = r.y;
        r.y = r.z, r.z = -a, i[n] = r.x, i[n + 1] = r.y, i[n + 2] = r.z
    }
return i
}

function g(e, t, o) {

    return {

        xyz: e.vertexPositions  &&  u(e.vertexPositions, t).map(h),
        uv: e.vertexUVs  &&  function (e) {

            const t = [];
            t.length = e.length;
            for (let o = 0; o < e.length; o++) t[o] = h(e[o]);
            return t
        }(e.vertexUVs),
    normal: e.vertexNormals  &&  u(e.vertexNormals, o  ||  t, !!o).map(h),
    faces: e.faceIndices  &&  Object.values(e.faceIndices)
}
}

function p(e) {

    let t = e.material.seekId  ||  "";
    t.includes("customized")  &&  e.customAttrs  &&  e.customAttrs.seekIds  &&  e.customAttrs.seekIds.length  &&  (t = e.customAttrs.seekIds[0]);
    let o = e.material.normalTexture  ||  "";
    if (e.material.normalTexture  &&  e.material.normalTexture.indexOf("normal-map.png") > 0) {

        const t = e.material.normalTexture.split("/");
        t  &&  t.length > 2  &&  (o = {

            type: "tid",
            value: t[t.length - 2]
        })
}
let i = e.material.colorMode;
i  ||  (i = e.material.texture ? HSCore.Material.ColorModeEnum.texture : HSCore.Material.ColorModeEnum.color);
const n = {

    jid: t  ||  "",
    texture: e.material.texture ? e.material.texture.includes("model-fc") ? e.material.texture.slice(0, e.material.texture.indexOf("model-fc")) + "model.png" : e.material.texture : "",
    normaltexture: o,
    color: void 0  ! ==   e.material.color ? f(e.material.color) : [255, 255, 255, 255],
    seamWidth: e.material.seamWidth,
    colorMode: i
};
if (t.includes(HSCore.Material.MaterialIdEnum.modelMaterial)) {

    let e, o;
    if (t.length > 38 + HSCore.Material.MaterialIdEnum.modelMaterial.length) e = t.substring(0, 36), o = t.substring(37, t.length - HSCore.Material.MaterialIdEnum.modelMaterial.length - 1);
    else {

        const i = t.indexOf("-");
        e = t.substring(0, i), o = t.substring(i + 1, t.length - HSCore.Material.MaterialIdEnum.modelMaterial.length - 1)
    }
n.type = HSCore.Material.MaterialIdEnum.modelMaterial, n.modelComponent = o, n.modelJid = e, n.colorMode = "", n.jid = t
}
return e.material.opacityMask  &&  (n.opacityMask = {

    type: "tid",
    value: e.material.opacityMask.textureId
}), e.material.diffuseMapUvTransform  &&  function (e) {

if (!e) return !1;
let t = e;
if (Array.isArray(t)  ||  (t = e.elements), !t  ||  !t.length) return !1;
if (t.some((e => {

    return !("number"  ==  typeof (t = e)  &&  isFinite(t));
    var t
}))) return !1;
const o = GeLib.MathUtils.nearlyEqual.bind(GeLib.MathUtils);
if (!o(t[0], 1)  ||  !o(t[4], 1)  ||  !o(t[8], 1)) return !0;
const i = GeLib.MathUtils.isZero.bind(GeLib.MathUtils);
return !(i(t[1])  &&  i(t[2])  &&  i(t[3])  &&  i(t[5])  &&  i(t[6])  &&  i(t[7]))
}(e.material.diffuseMapUvTransform.elements)  &&  (n.UVTransform = e.material.diffuseMapUvTransform.elements), e.material.normalMapUvTransform  &&  (n.normalUVTransform = e.material.normalMapUvTransform.elements), e.material.parentSeekId  &&  (n.parentJid = e.material.parentSeekId), n
}

function f(e) {

    const t = new THREE.Color(e);
    return [!isNaN(t.r)  &&  t.r  <=  1 ? Math.round(255 * t.r) : 255, !isNaN(t.g)  &&  t.g  <=  1 ? Math.round(255 * t.g) : 255, !isNaN(t.b)  &&  t.b  <=  1 ? Math.round(255 * t.b) : 255, 255]
}
class m {

    constructor(e) {

        this.fgiData = e, this.context = {

            _IDMapMeshes: new Map,
            _MaterialJidToRef: new Map,
            _seekIdToGraphicsPath: new Map,
            _roomArea: new Map,
            _refMapTrans: new Map,
            _duplicateInstanceIdMap: new Map,
            _smoothMeshes: new Map,
            materialList: new Set,
            pocketMaterialMap: {
            },
        pocketMaterialUidMap: {
        }
}
}
static parseFgiData(e) {

    const t = new m(e);
    let o = {
    };
try {

    if (o = t.parse(), !o) throw new Error("unexpected fgi parse result!");
    o.err = 0
} catch (e) {

throw s.console.error(e), o = {

    err: 1,
    errMsg: e instanceof Error ? e.message : "failed"
}, e
}
return o
}
parse() {

    return this.fgiData = function (e, t) {

        function o(e) {

            return e.map((e => e / 100))
        }
    return e = e.map((e => Object.assign({
    }, e))), t = t.map((e => Object.assign({
}, e))), {

objects: e = e.map((e => (e.bounding  &&  (e.bounding = o(e.bounding)), e.position  &&  (e.position = o(e.position)), e.localPosition  &&  (e.localPosition = o(e.localPosition)), e.matrixWorld  &&  (e.matrixWorld = function (e) {

    const t = (new THREE.Vector3).setFromMatrixPosition(e),
    o = t.x / 100,
    i = t.y / 100,
    n = t.z / 100;
    return e.clone().setPosition(new THREE.Vector3(o, i, n))
}(e.matrixWorld)), e))),
meshDefs: t = t.map((e => (e.vertexPositions  &&  (e.vertexPositions = o(e.vertexPositions)), e.clipInfo  &&  (e.clipInfo = {

    fillClip: e.clipInfo.fillClip,
    extrudeClip: e.clipInfo.extrudeClip,
    coordinate: HSCore.Util.Transform.revertCoordUnit(e.clipInfo.coordinate),
    loop: e.clipInfo.loop
}), e)))
}
}(this.fgiData.objects, this.fgiData.meshDefs), this._parse(this.fgiData)
}
_fixClipBoxMesh(e, t, o) {

    var n, r;
    if ((null   == =  (n = t.clipInfo)  ||  void 0   == =  n ? void 0 : n.extrudeClip)  &&  (null   == =  (r = t.clipInfo)  ||  void 0   == =  r ? void 0 : r.loop)  &&  o) {

        const n = new i.Loop(t.clipInfo.loop.map((e => new i.Vector2(e)))),
        r = new i.MathAlg.Extruder(o, n, 200),
        a = i.MathAlg.MeshUtil.createFlatMeshByBox3(r.worldBoundingBox3),
        s = {

            vertexPositions: a.vertices,
            vertexUVs: a.uvs,
            vertexNormals: a.normals,
            faceIndices: a.faces
        };
    e.clipBoxMesh = g(s)
}
}
_parse(e) {

    const t = [],
    o = [],
    n = [],
    a = new Map;
    let s = [];
    const l = [],
    u = [];
    let f = new Map;
    const m = [],
    y = new Map;
    e.meshDefs.forEach((e => {

        e  &&  a.set(e.meshKey, e)
    }));
const _ = this._computeObjectIndices(e.objects);
e.objects.forEach(((e, r) => {

    let s;
    const {

        modelTrans: d,
        localTrans: C,
        cntGlobalTrans: S,
        globalTrans: P,
        transformMatrix4: E,
        normalTransformMatrix3: M
    } = function (e) {

    const {

        unitPos: t,
        unitQuat: o,
        unitScale: i
    } = HSCore.Util.Transform.getUnitTransData();
let n, r = t,
a = i,
s = o;
e.matrixLocal  &&  e.matrixLocal instanceof THREE.Matrix4 ? (e.matrixLocal.decompose(r, s, a), r = new THREE.Vector3(r.x, r.z, -r.y), a = new THREE.Vector3(a.x, a.z, a.y), s = new THREE.Quaternion(s.x, s.z, -s.y, s.w), n = e.matrixLocal.clone()) : (r = e.localPosition ? new THREE.Vector3(e.localPosition[0], e.localPosition[2], -e.localPosition[1]) : t, a = e.localScale ? new THREE.Vector3(e.localScale[0], e.localScale[2], e.localScale[1]) : i, s = e.localRotation ? new THREE.Quaternion(e.localRotation[0], e.localRotation[2], -e.localRotation[1], e.localRotation[3]) : o, n = (new THREE.Matrix4).compose(r, s, a));
const l = (new THREE.Matrix4).compose(r, s, a),
c = Object.values(r).map(h),
d = Object.values(s).map(h),
u = Object.values(a).map(h);
let g, p = t,
f = i,
m = o;
e.matrixWorld  &&  e.matrixWorld instanceof THREE.Matrix4 ? (e.matrixWorld.decompose(p, m, f), p = new THREE.Vector3(p.x, p.z, -p.y), f = new THREE.Vector3(f.x, f.z, f.y), m = new THREE.Quaternion(m.x, m.z, -m.y, m.w), g = e.matrixWorld.clone()) : (p = e.position ? new THREE.Vector3(e.position[0], e.position[2], -e.position[1]) : t, f = e.scale ? new THREE.Vector3(e.scale[0], e.scale[2], e.scale[1]) : i, m = e.rotation ? new THREE.Quaternion(e.rotation[0], e.rotation[2], -e.rotation[1], e.rotation[3]) : o, g = (new THREE.Matrix4).compose(p, m, f));
const y = (new THREE.Matrix4).compose(p, m, f),
_ = Object.values(p).map(h),
C = Object.values(m).map(h),
S = Object.values(f).map(h),
P = new THREE.Vector3,
E = new THREE.Quaternion,
M = new THREE.Vector3,
v = new THREE.Vector3,
b = new THREE.Quaternion,
T = new THREE.Vector3;
let x = g.multiply(n);
x.decompose(P, E, M);
let I = (new THREE.Matrix3).getNormalMatrix(x);
const w = Object.values(P).map(h),
D = Object.values(E).map(h),
H = Object.values(M).map(h);
y.multiply(l).decompose(v, b, T);
const O = {

    position: _,
    quaternion: C,
    scale: S
},
L = {

    position: c,
    quaternion: d,
    scale: u
},
F = {

    position: w,
    quaternion: D,
    scale: H
},
R = {

    position: Object.values(v).map(h),
    quaternion: Object.values(b).map(h),
    scale: Object.values(T).map(h)
};
return e.instancedArraysEnabled  &&  (x = void 0, I = void 0), {

    modelTrans: O,
    localTrans: L,
    globalTrans: F,
    cntGlobalTrans: R,
    transformMatrix4: x,
    normalTransformMatrix3: I
}
}(e), v = p(e);
if (e.type   == =  HSConstants.GraphicsObjectType.Mesh  &&  e.mesh) {

    e.refPocketMaterial  &&  (v.refPocketMaterial = e.refPocketMaterial);
    const o = _.get(e),
    i = void 0  ! ==   o ? o : r;
    this._meshDeal(e.mesh, e, a, t, v, E, M, i, P)
} else if (e.type   == =  HSConstants.GraphicsObjectType.Model) {

const r = e.contentType  &&  e.contentType.includes(HSCatalog.ContentTypeEnum.ArchWallOpening);
if (e.contentType  &&  !r  &&  e.contentType.includes("wall opening")  &&  (!e.material  ||  !e.material.texture  ||  ""   == =  e.material.texture)) return;
let f = !1;
if (e.contentType  &&  (e.contentType.includes("door")  ||  r)  &&  !e.contentType.includes("cabinet")) {

    f = !0;
    const t = {

        type: e.customAttrs.doorType,
        roomId: e.customAttrs.roomType,
        dir: e.customAttrs.dir,
        ref: [e.graphicsPath]
    };
"interiorDoor"   == =  e.customAttrs.doorType ? u.push(t) : l.push(Object.assign(t, {

    roomArea: e.customAttrs.roomArea
}))
}
e.seekId.includes("cabinetbody")  &&  (e.seekId = e.seekId.slice(12));
let _ = "standard";
const P = [];
let E;
e.clipMeshes  &&  e.clipMeshes.length  &&  (_ = "boolean operation", e.clipMeshes.forEach((e => {

    var t, o, n;
    const r = a.get(e);
    if (!r) return;
    const s = r.entityId;
    let l;
    if (r.clipInfo) {

        const e = r.clipInfo.coordinate.getOrigin().data.map(h),
        t = r.clipInfo.coordinate.getDz();
        l = r.clipInfo.extrudeClip ? r.clipInfo.coordinate : new i.Coordinate3(new i.Vector3(e[0], e[2], -e[1]), new i.Vector3(t.x, t.z, -t.y))
    }
const c = (null   == =  (t = r.clipInfo)  ||  void 0   == =  t ? void 0 : t.extrudeClip) ? {

    op: "clip",
    uid: e,
    extrudeClip: !0,
    coordinate: null  ==  l ? void 0 : l.dump(),
    loop: null   == =  (o = r.clipInfo)  ||  void 0   == =  o ? void 0 : o.loop
} : {

op: "clip",
uid: e,
pos: [0, 0, 0],
rot: [0, 0, 0, 1],
scale: [1, 1, 1],
fillClip: null   == =  (n = r.clipInfo)  ||  void 0   == =  n ? void 0 : n.fillClip,
coordinate: null  ==  l ? void 0 : l.dump()
};
let d;
if (s)
if (y.has(s)) d = y.get(s), c.uid = d.uid;
else {

    const {

        xyz: t,
        uv: o,
        normal: i,
        faces: n
    } = g(r);
d = {

    uid: e,
    aid: [],
    jid: "",
    xyz: t,
    uv: o,
    normal: i,
    faces: n,
    type: "clipMesh"
}, this._fixClipBoxMesh(d, r, l), y.set(s, d)
}
else {

    const {

        xyz: t,
        uv: o,
        normal: i,
        faces: n
    } = g(r);
d = {

    uid: e,
    aid: [],
    jid: "",
    xyz: t,
    uv: o,
    normal: i,
    faces: n,
    type: "clipMesh"
}, this._fixClipBoxMesh(d, r, l), m.push(d)
}
P.push(c)
}))), e.contentType  &&  new HSCatalog.ContentType(e.contentType).isTypeOf(HSCatalog.ContentTypeEnum.ext_SoftCloth) ? (_ = "simulated-cloth", E = {

uid: e.graphicsPath,
jid: e.simulatedContentId,
parentJid: e.seekId,
aid: [],
title: e.contentType,
type: _
}) : E = {

uid: e.graphicsPath,
jid: e.seekId,
aid: [],
title: e.contentType,
type: _
}, "boolean operation"   == =  _  &&  (E.components = P);
const M = this._getSkeletonKey(E);
let b, T;
if (e.poseData  &&  n.push({

    uid: M,
    type: "override",
    pose: e.poseData
}), e.component  ||  e.material  &&  e.material.seekId) {

let o = e.material.seekId ? e.material.seekId : e.seekId;
if (o  &&  o.includes(HSCore.Material.MaterialIdEnum.modelMaterial))
if (o.length > 38 + HSCore.Material.MaterialIdEnum.modelMaterial.length) o = o.substring(0, 36);
else {

    const e = o.indexOf("-");
    o = o.substring(0, e)
}
let i = o + "/" + e.entityId;
e.component  &&  (i  +=  "/" + e.component);
const n = p(e);
n.modelComponent  &&  (i  +=  "/" + n.modelComponent), b = i, T = Object.assign({

    uid: i,
    aid: []
}, n), T.UVTransform  ||  T.normalUVTransform  ||  delete T.uv_override;
let r = T.normaltexture;
r  &&  r.value  &&  (r = r.value);
let a = `${
    T.texture
}${
T.jid
}${
r
}`;
T.color  &&  (a  +=  T.color.toString()), T.colorMode  &&  (a  +=  T.colorMode), n.modelComponent  &&  (a  +=  "-" + n.modelComponent + "-"), T.UVTransform  &&  (a  +=  T.UVTransform.toString()), T.normalUVTransform  &&  (a  +=  T.normalUVTransform.toString()), v.uv_override  &&  (a  +=  JSON.stringify(v.uv_override)), this.context._MaterialJidToRef.has(a) ? b = this.context._MaterialJidToRef.get(a) : (t.push(T), this.context._MaterialJidToRef.set(a, T.uid), T  &&  T.jid  &&  ""  ! ==   T.jid  &&  !T.jid.includes("local")  &&  !T.jid.includes("generated")  &&  !T.jid.includes("custom")  &&  c(T.jid)  &&  this.context.materialList.add(T.jid))
}
s = {

    ref: e.poseData ? M : e.graphicsPath,
    instanceid: e.entityId,
    isDoor: f,
    pos: e.component  &&  !f ? d.position : S.position,
    rot: e.component  &&  !f ? d.quaternion : S.quaternion,
    scale: e.component  &&  !f ? d.scale : S.scale,
    component: e.component,
    localpos: e.component ? C.position : void 0,
    localrot: e.component ? C.quaternion : void 0,
    localscale: e.component ? C.scale : void 0,
    uv_override: e.material  &&  e.material.override ? {

        offset_x: e.material.override.offsetX,
        offset_y: e.material.override.offsetY,
        tile_x: e.material.override.tileSize_x,
        tile_y: e.material.override.tileSize_y
    } : void 0,
isMaterialRep: !(!e.customAttrs.isMaterialRep  &&  !e.isMaterialRep),
material: b
}, e.parentSeekId  &&  (s.parentJid = e.parentSeekId), this._furnitureDuplicateRm(s, o, E, e, e.poseData ? M : void 0), e.pocketMaterial  &&  (this.context.pocketMaterialUidMap[e.pocketMaterial] = e.seekId);
const x = e.customAttrs  &&  e.customAttrs.roomType ? e.customAttrs.roomType : "none";
if (this.context._roomArea.has(x)) {

    let t = this.context._roomArea.get(e.customAttrs.roomType);
    t = e.customAttrs  &&  e.customAttrs.roomArea ? e.customAttrs.roomArea : t, this.context._roomArea.set(x, t)
} else this.context._roomArea.set(x, e.customAttrs  &&  e.customAttrs.roomArea ? e.customAttrs.roomArea : 0)
}
if (s) {

    const t = e.customAttrs  &&  e.customAttrs.roomType ? e.customAttrs.roomType : "none";
    f.has(t) ? f.get(t).push(s) : f.set(t, [s])
}
})), f = this._groupComponentModel(f), s = function (e, t) {

if (!e  ||  !e.length) return t;
const o = [];
let i, n = [];
e.forEach((e => {

    i = e.roomId.slice(0, e.roomId.indexOf("-")), d.includes(i) ? n.push(e) : o.push(e)
}));
let a, s, l = -1 / 0;
if (!o.length) {

    for (let e = 0, t = n.length; e < t; e++) {

        const t = n[e];
        if (!t.roomId.includes(r.RoomTypeEnum.none)) {

            o.push(t), s = e;
            break
        }
    t.roomArea > l  &&  (l = t.roomArea, a = t, s = e)
} !o.length  &&  a  &&  o.push(a)
}
return s  &&  n.xRemove(s), n = n.map((e => ({

    type: "interiorDoor",
    roomId: e.roomId,
    dir: e.dir,
    ref: e.ref
}))), o.map((e => ({

type: e.type,
roomId: e.roomId,
dir: e.dir,
ref: e.ref
}))).concat(n).concat(t)
}(l, u), this._correctSmoothMeshNormal();
const C = this._unionMesh(s),
S = [];
this._setRoomFurniture(f, S);
const {

    mesh: P,
    meshToRoomIdMap: E
} = this._setRoomMeshData(C, S);
return y.forEach((e => {

    P.push(e)
})), m.forEach((e => {

P.push(e)
})), {

doors: s,
furniture: o,
materialList: this.context.materialList,
material: t,
sceneRoom: S,
mesh: P,
meshToRoomIdMap: E,
skeletons: n
}
}
_computeObjectIndices(e) {

    const t = new Map,
    o = new Map;
    return e.forEach((e => {

        if (e.entityId) {

            let i = 0;
            o.has(e.entityId)  &&  (i = o.get(e.entityId) + 1), o.set(e.entityId, i), t.set(e, i)
        }
})), t
}
_materialDuplicateRm(e, t, o, i, n) {

    if (this.context._MaterialJidToRef.has(i)) {

        const e = this.context._MaterialJidToRef.get(i);
        t.material = e
    } else this.context._MaterialJidToRef.set(i, n), this.context.pocketMaterialMap  &&  o.refPocketMaterial  &&  (this.context.pocketMaterialMap[o.refPocketMaterial] = o), e.push(o), o  &&  o.jid  &&  ""  ! ==   o.jid  &&  !o.jid.includes("local")  &&  !o.jid.includes("generated")  &&  !o.jid.includes("custom")  &&  c(o.jid)  &&  this.context.materialList.add(o.jid)
}
_groupMesh(e, t, o, i, n) {

    const r = this.context._IDMapMeshes.get(e);
    r ? r.push({

        meshUnit: t,
        roomType: o,
        entityId: i
    }) : this.context._IDMapMeshes.set(e, [{

        meshUnit: t,
        roomType: o,
        entityId: i,
        instancedArraysEnabled: n
    }])
}
_meshDeal(e, t, o, i, r, a, l, c, d) {

    const h = t.customAttrs  &&  t.customAttrs.parentId ? t.customAttrs.parentId : t.entityId,
    u = o.get(e);
    if (!u) return;
    const {

        xyz: p,
        uv: f,
        normal: m,
        faces: y
    } = g(u, a, l), _ = e + t.entityId, C = t.customAttrs, S = C  &&  C.type ? C.type : "", P = C  &&  C.realType ? C.realType : S;
(P.includes("CustomizedCeiling")  ||  P.includes("CustomizedPlatform")  ||  P.includes("CustomizedFeatureWall")  ||  P.includes("CustomizedPersonalizedModel")  ||  P.includes("CustomizedBackgroundWall"))  &&  !P.includes("Cornice")  &&  p  &&  y  &&  m  &&  function (e, t, o) {

    const i = [],
    n = [],
    r = [];
    for (let t = 0; t + 2 < e.length; t  +=  3) i.push(new THREE.Vector3(e[t], e[t + 1], e[t + 2])), n.push(new THREE.Vector3(o[t], o[t + 1], o[t + 2]));
    for (let e = 0; e + 2 < t.length; e  +=  3) r.push({

        v0: t[e],
        v1: t[e + 1],
        v2: t[e + 2]
    });
const a = new Array(r.length),
l = new Array(r.length),
c = new Array(i.length);
for (let e = 0; e < i.length; e++) c[e] = [];
for (let e = 0; e < r.length; e++) {

    const t = r[e].v0,
    o = r[e].v1,
    n = r[e].v2,
    s = i[t],
    d = i[o],
    h = i[n],
    u = (new THREE.Vector3).subVectors(d, s),
    g = (new THREE.Vector3).subVectors(h, s);
    a[e] = (new THREE.Vector3).crossVectors(u, g);
    const p = a[e].length();
    l[e] = p, 0  ! ==   p ? (a[e].normalize(), c[t].push(e), c[o].push(e), c[n].push(e)) : a[e] = new THREE.Vector3(0, 0, 0)
}
for (let e = 0; e < i.length; e++) {

    const t = c[e];
    if (0   == =  t.length) continue;
    let o = new THREE.Vector3(0, 0, 0);
    for (let e = 0; e < t.length; e++) {

        const i = a[t[e]];
        o = (new THREE.Vector3).addVectors(o, i.multiplyScalar(l[t[e]]))
    }
0  ! ==   o.lengthSq()  &&  o.normalize(), n[e] = o
}
let d = 0;
for (let e = 0; e < n.length; e++) {

    const t = n[e];
    Number.isNaN(t.x)  ||  Number.isNaN(t.y)  ||  Number.isNaN(t.z) ? (d  +=  3, DEBUG  &&  s.console.warn("illegal normal")) : (o[d] = t.x, o[d + 1] = t.y, o[d + 2] = t.z, d  +=  3)
}
}(p, y, m);
const E = {

    uid: e,
    aid: [],
    jid: "",
    xyz: p,
    uv: f,
    normal: m,
    faces: y,
    material: _,
    type: S,
    constructid: h,
    instanceid: t.entityId,
    lightBandIndex: C.lightBandIndex
};
S.includes("LightBand")  &&  (E.instanceid = `${
    E.instanceid
}/${
c
}`);
const M = Object.assign({

    uid: _,
    aid: []
}, r);
let v = r.normaltexture;
v  &&  v.value  &&  (v = v.value);
let b = `${
    r.jid
}${
r.texture
}${
v
}`;
r.color  &&  (b  +=  r.color.toString()), r.modelComponent  &&  (b  +=  "-" + r.modelComponent + "-"), (P.includes("Baseboard")  ||  P.includes("Cornice")  ||  P.includes("Pocket"))  &&  r.normaltexture  &&  (M.normaltexture = "", b = `${
    r.jid
}${
r.texture
}${
M.normaltexture
}`, r.color  &&  (b  +=  r.color.toString())), r.UVTransform  &&  (b  +=  r.UVTransform.toString()), r.normalUVTransform  &&  (b  +=  r.normalUVTransform.toString()), !r.uv_override  ||  r.texture  &&  r.UVTransform  ||  r.normaltexture  &&  r.normalUVTransform  ||  (delete r.uv_override, delete M.uv_override), r.uv_override  &&  (b  +=  JSON.stringify(r.uv_override));
let T = h + b + S;
(null  ==  C ? void 0 : C.groupKey)  &&  (T  +=  "-" + C.groupKey), this.context._duplicateInstanceIdMap.has(E.instanceid) ? (E.instanceid = `${
    E.instanceid
}/${
c
}`, this.context._duplicateInstanceIdMap.set(E.instanceid, !0)) : this.context._duplicateInstanceIdMap.set(E.instanceid, !0), (S.includes("WallInner")  ||  S.includes("WallOuter")  ||  S.includes("WallTop")  ||  S.includes("WallBottom")  ||  S.includes("Front")  ||  S.includes("Back")  ||  S.includes("CustomizedStructure")  ||  S.includes("ParametricOpening")  ||  S.includes("Slab")  ||  S.includes("Ceiling")  ||  S.includes("Floor")  ||  S.includes("Hole")  ||  S.includes("Door")  ||  S.includes("Window")  ||  S.includes("LightBand")  ||  S.includes("Cabinet/LightBand"))  &&  (T = t.entityId + "-" + T + "-" + (t.customAttrs ? t.customAttrs.lightBandIndex : "")), T = n.ParametricModelFgiParseUtil.getFgiParserMeshKey(T, t.entityId, e), t.instancedArraysEnabled  &&  this.updateInstanceTrans(E, d);
const x = C  &&  C.roomType ? C.roomType : "none";
if (this.context._roomArea.has(x)) {

    let e = this.context._roomArea.get(x);
    e = C  &&  C.roomArea ? C.roomArea : e, this.context._roomArea.set(x, e)
} else this.context._roomArea.set(x, C  &&  C.roomArea ? C.roomArea : 0);
if (this._materialDuplicateRm(i, E, M, b, _), S.includes("Hole")  ||  "Door"   == =  S  ||  "Window"   == =  S  ||  (P.includes("Baseboard")  ||  P.includes("Cornice")  ||  P.includes("Pocket"))  &&  r.normaltexture) {

    const e = T.slice();
    this.context._smoothMeshes.has(e) ? this.context._smoothMeshes.get(e).push({

        meshUnit: E,
        roomType: x,
        constructid: h
    }) : this.context._smoothMeshes.set(e, [{

        meshUnit: E,
        roomType: x,
        constructid: h
    }])
} else this._groupMesh(T, E, x, h, t.instancedArraysEnabled)
}
updateInstanceTrans(e, t) {

    const {

        position: o,
        quaternion: i,
        scale: n
    } = t, r = [o[0], o[2], -o[1]], a = [i[0], i[2], -i[1], i[3]], s = [n[0], n[2], n[1]];
this.context._refMapTrans.set(e.instanceid, [{

        pos: r,
        rot: a,
        scale: s
    }])
}
_getSkeletonKey(e) {

    return `${
        e.uid
    }/skeleton`
}
_furnitureDuplicateRm(e, t, o, i, n) {

    const r = n ? Object.assign(Object.assign({

        skeleton: n
    }, o), {

    uid: n
}) : void 0;
if (r  &&  t.push(r), "boolean operation"   == =  o.type) return e.ref = n  ||  i.graphicsPath, void t.push(o);
if (this.context._seekIdToGraphicsPath.has(i.seekId)  &&  (e => !e.contentType  ||  !new HSCatalog.ContentType(e.contentType).isTypeOf(HSCatalog.ContentTypeEnum.ext_SoftCloth)  ||  !e.simulatedContentId)(i)) {

    const t = this.context._seekIdToGraphicsPath.get(i.seekId);
    e.ref = n  ||  t
} else t.push(o), this.context._seekIdToGraphicsPath.set(i.seekId, i.graphicsPath)
}
_groupComponentModel(e) {

    const t = new Map;
    return e.forEach(((e, o) => {

        const i = new Map,
        n = [];
        for (let t = 0, o = e.length; t < o; t++) {

            const o = e[t],
            r = {

                meshName: o.component,
                pos: o.localpos  ||  [0, 0, 0],
                rot: o.localrot  ||  [0, 0, 0, 1],
                scale: o.localscale  ||  [1, 1, 1],
                uv_override: o.uv_override,
                material: o.material
            };
        if (o.isDoor  &&  (delete r.pos, delete r.rot, delete r.scale), o.component)
        if (o.isDoor)
        if (i.has(o.instanceid)) {

            const e = i.get(o.instanceid);
            o.isMaterialRep ? e.componentModifiers.push(r) : e.components.push(r)
        } else {

        const e = {

            ref: o.ref,
            instanceid: o.instanceid,
            pos: o.pos  ||  [0, 0, 0],
            rot: o.rot  ||  [0, 0, 0, 1],
            scale: o.scale  ||  [1, 1, 1, 1]
        };
    o.isMaterialRep ? e.componentModifiers = [r] : e.components = [r], i.set(o.instanceid, e)
}
else if (i.has(o.instanceid)) {

    const e = i.get(o.instanceid);
    o.isMaterialRep ? (delete r.pos, delete r.rot, delete r.scale, e.componentModifiers.push(r)) : e.components.push(r)
} else o.isMaterialRep ? (delete r.pos, delete r.rot, delete r.scale, i.set(o.instanceid, {

ref: o.ref,
instanceid: o.instanceid,
pos: o.pos  ||  [0, 0, 0],
rot: o.rot  ||  [0, 0, 0, 1],
scale: o.scale  ||  [1, 1, 1, 1],
componentModifiers: [r]
})) : i.set(o.instanceid, {

ref: o.ref,
instanceid: o.instanceid,
pos: o.pos  ||  [0, 0, 0],
rot: o.rot  ||  [0, 0, 0, 1],
scale: o.scale  ||  [1, 1, 1, 1],
components: [r]
});
else delete o.isDoor, delete o.isMaterialRep, n.push(o)
}
const r = [];
i.forEach((e => {

    r.push(e)
})), n.forEach((e => {

r.push(e)
})), t.set(o, r)
})), t
}
_correctSmoothMeshNormal() {

    if (!this.context._smoothMeshes) return;
    const e = GeLib.MathUtils.isZero,
    t = new Map,
    o = (e, o, i, n) => {

        const r = t.get(e);
        r ? r.push({

            objectIndex: o,
            vertexIndex: i,
            normal: n
        }) : t.set(e, [{

            objectIndex: o,
            vertexIndex: i,
            normal: n
        }])
},
i = (t, o) => {

    const i = [];
    let n = new THREE.Vector3,
    r = !1;
    if (t.forEach(((t, a) => {

        if (i.includes(t.objectIndex)) return;
        if (i.push(t.objectIndex), 0   == =  a) return void n.add(t.normal);
        const s = o[t.objectIndex].meshUnit.type;
        if (s  &&  (s.includes("Hole")  ||  s.includes("Door")  ||  s.includes("Window"))) {

            const o = n.dot(t.normal);
            e(o)  ||  (n.add(t.normal), r = !0)
        } else {

        const e = n.angleTo(t.normal);
        let o = Math.abs(180 * e / Math.PI);
        o = o > 180 ? 360 - o : o, o  <=  45  &&  (n.add(t.normal), r = !0)
    }
})), r) {

n = n.normalize();
for (const e of t) {

    const {

        objectIndex: t,
        vertexIndex: i
    } = e, r = o[t].meshUnit.normal;
r[3 * i] = n.x, r[3 * i + 1] = n.y, r[3 * i + 2] = n.z
}
}
};
this.context._smoothMeshes.forEach((e => {

    if (e.length < 2) return;
    const n = (e => {

        const t = new Map;
        return e.forEach(((e, o) => {

            const {

                xyz: i,
                normal: n,
                uid: r
            } = e.meshUnit, a = [], s = [];
        for (let e = 0, t = i.length - 2; e < t; e  +=  3) {

            const t = `${
                i[e]
            }/${
            i[e + 1]
        }/${
        i[e + 2]
    }`;
a.push(t), s.push(new THREE.Vector3(n[e], n[e + 1], n[e + 2]))
}
const l = {

    vertices: a,
    normals: s,
    objectIndex: o
},
c = (e => {

    let t = "0";
    if (!e) return t;
    const o = e.lastIndexOf("/");
    if (o < 0) return t;
    let i = e.indexOf(".", o);
    return i < 0  &&  (i = void 0), t = e.substring(o + 1, i), t
})(r),
d = t.get(c);
d ? d.push(l) : t.set(c, [l])
})), t
})(e);
n.forEach((n => {

    t.clear();
    for (const e of n)
    for (let t = 0; t < e.vertices.length; t++) o(e.vertices[t], e.objectIndex, t, e.normals[t]);
    for (const [, o] of t) i(o, e)
}))
})), this.context._smoothMeshes.forEach(((e, t) => {

const o = this.context._IDMapMeshes.get(t);
o ? a(o, e) : this.context._IDMapMeshes.set(t, e)
}))
}
_unionMesh(e) {

    const t = (e, t) => {

        for (let o = 0, i = t.length; o < i; o  +=  3) e.push(t[o], t[o + 1], t[o + 2])
    },
o = (e, t) => {

    for (let o = 0, i = t.length; o < i; o  +=  2) e.push(t[o], t[o + 1])
},
i = [];
return this.context._IDMapMeshes ? (this.context._IDMapMeshes.forEach((n => {

    const r = [],
    s = [],
    l = [],
    c = [];
    for (const e of n) {

        const i = r.length / 3;
        t(r, e.meshUnit.xyz), t(s, e.meshUnit.normal), o(l, e.meshUnit.uv);
        const n = e.meshUnit.faces.map((e => e + i));
        a(c, n)
    }
const {

    aid: d,
    jid: h,
    uid: u,
    material: g,
    type: p,
    constructid: f,
    lightBandIndex: m,
    instanceid: y
} = n[0].meshUnit, _ = n[0].instancedArraysEnabled, C = {

aid: d,
jid: h,
uid: u,
material: g,
type: p,
constructid: f,
lightBandIndex: m,
instanceid: y,
xyz: r,
normal: s,
uv: l,
faces: c
};
if ("Door"   == =  C.type) {

    const t = n[0].entityId;
    e.forEach((e => {

        e.ref[0].slice(0, e.ref[0].indexOf("/"))  ! ==   t  ||  e.ref.push(C.uid)
    }))
}
i.push({

    meshdef: C,
    instancedArraysEnabled: _,
    roomType: n[0].roomType
})
})), i) : []
}
_setRoomFurniture(e, t) {

    const {

        unitPos: o,
        unitQuat: i,
        unitScale: n
    } = HSCore.Util.Transform.getUnitTransData();
e.forEach(((e, r) => {

    e.length > 0  &&  t.push({

        type: r.slice(0, r.indexOf("-")),
        instanceid: r,
        size: this.context._roomArea.get(r),
        pos: Object.values(o),
        rot: Object.values(i),
        scale: Object.values(n),
        children: [...e]
    })
}))
}
_setRoomMeshData(e, t) {

    const o = [],
    i = new Set,
    n = new Map,
    {

        unitPos: r,
        unitQuat: a,
        unitScale: s
    } = HSCore.Util.Transform.getUnitTransData(),
l = Object.values(r),
c = Object.values(a),
d = Object.values(s),
h = new Map;
let u = 0;
return e.forEach((e => {

    h.has(e.meshdef.constructid) ? (u = h.get(e.meshdef.constructid), u++, h.set(e.meshdef.constructid, u)) : (u = 0, h.set(e.meshdef.constructid, u));
    let r = !1,
    a = this.context._refMapTrans.get(e.meshdef.instanceid);
    a  &&  a.length  ||  (a = [{

            pos: l,
            rot: c,
            scale: d
        }]);
for (const o of t)
if (o.instanceid   == =  e.roomType) {

    a.forEach((t => {

        o.children.push({

            ref: e.meshdef.uid,
            pos: t.pos  ||  l,
            rot: t.rot  ||  c,
            scale: t.scale  ||  d,
            instanceid: e.meshdef.instanceid
        })
})), n.set(e.meshdef.uid, o.instanceid), r = !0;
break
}
if (!r) {

    const o = {

        type: e.roomType ? e.roomType.slice(0, e.roomType.indexOf("-")) : "none",
        instanceid: e.roomType ? e.roomType : "none",
        size: e.roomType ? this.context._roomArea.get(e.roomType) : 0,
        pos: l,
        rot: c,
        scale: d,
        children: []
    };
a.forEach((t => {

    o.children.push({

        ref: e.meshdef.uid,
        pos: t.pos  ||  l,
        rot: t.rot  ||  c,
        scale: t.scale  ||  d,
        instanceid: e.meshdef.instanceid
    })
})), t.push(o), n.set(e.meshdef.uid, o.instanceid)
}
delete e.meshdef.instanceid, e.instancedArraysEnabled ? i.has(e.meshdef.uid)  ||  (i.add(e.meshdef.uid), o.push(e.meshdef)) : o.push(e.meshdef)
})), {

mesh: o,
meshToRoomIdMap: n
}
}
}
t.FgiParser = m
},
8130: (e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }), t.nearestTemperature = void 0;
const o = {

    2e3: [255, 67, 2, 255],
    2100: [255, 73, 4, 255],
    2200: [255, 79, 7, 255],
    2300: [255, 85, 10, 255],
    2400: [255, 91, 13, 255],
    2500: [255, 97, 16, 255],
    2600: [255, 102, 20, 255],
    2700: [255, 108, 24, 255],
    2800: [255, 113, 29, 255],
    2900: [255, 118, 33, 255],
    3e3: [255, 124, 38, 255],
    3100: [255, 129, 43, 255],
    3200: [255, 134, 48, 255],
    3300: [255, 139, 54, 255],
    3400: [255, 144, 59, 255],
    3500: [255, 149, 65, 255],
    3600: [255, 153, 71, 255],
    3700: [255, 158, 77, 255],
    3800: [255, 163, 83, 255],
    3900: [255, 167, 89, 255],
    4e3: [255, 171, 95, 255],
    4100: [255, 176, 101, 255],
    4200: [255, 180, 108, 255],
    4300: [255, 184, 114, 255],
    4400: [255, 188, 121, 255],
    4500: [255, 192, 127, 255],
    4600: [255, 196, 134, 255],
    4700: [255, 199, 140, 255],
    4800: [255, 203, 147, 255],
    4900: [255, 207, 153, 255],
    5e3: [255, 210, 160, 255],
    5100: [255, 214, 166, 255],
    5200: [255, 217, 173, 255],
    5300: [255, 220, 179, 255],
    5400: [255, 224, 186, 255],
    5500: [255, 227, 192, 255],
    5600: [255, 230, 199, 255],
    5700: [255, 233, 205, 255],
    5800: [255, 236, 212, 255],
    5900: [255, 239, 218, 255],
    6e3: [255, 242, 224, 255],
    6100: [255, 244, 230, 255],
    6200: [255, 247, 237, 255],
    6300: [255, 250, 243, 255],
    6400: [255, 252, 249, 255],
    6500: [255, 255, 255, 255]
},
i = Object.keys(o).map((e => parseInt(e, 10)));
i.push(1 / 0), t.nearestTemperature = function (e) {

    try {

        let t = Number.parseInt(e, 10) - i[0],
        n = i[0];
        for (let o = 0; o < i.length; o++) {

            const r = i[o];
            if (!(r  <=  e)) {

                if (r - e < t) {

                    n = r;
                    break
                }
            n = e - t;
            break
        }
    t = e - r
}
return o[`${
        n
    }`]
} catch (e) {

return o[Object.keys(o)[0]]
}
}
},
10973: (e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    });
const i = o(42288);
class n extends i.default {

    _compute(e, t, o, i) {

        if (t.isCeilingFaceHidden()) return [];
        const {

            x: n,
            y: r
        } = e.getSize(), {

        intensity: a,
        temperature: s,
        ies: l
    } = super.getDefaultLight(e, t, o);
if (o.templateKey   == =  HSConstants.Render.TEMPLATE_NAME_V3.REALISTIC  ||  o.templateKey   == =  HSConstants.Render.TEMPLATE_NAME_V3.GENERAL) return [];
const c = e.getSize();
return (o.templateKey   == =  HSConstants.Render.TEMPLATE_NAME_V3.CHILLY_3  ||  o.templateKey   == =  HSConstants.Render.TEMPLATE_NAME_V3.NATURE_3  ||  o.templateKey   == =  HSConstants.Render.TEMPLATE_NAME_V3.NIGHT)  &&  c.z > t.getCeilingHeight() * HSConstants.RenderLight.SAFE_HEIGHT_SCALE ? [] : n > 1  &&  n  <=  1.2  &&  r > 1  &&  r  <=  1.2 ? this._oneLight4SmallL(e, t, o, a, s, l) : r > 1 ? r  <=  1.5 ? this._oneLight4L(e, t, o, a, s, l) : this._manyLights4L(e, t, o, a, s, l) : n < 2 ? this._oneLightCase(e, t, o, a, s, l) : n  >=  2  &&  n  <=  2.5 ? this._twoLights2to2Point5(e, t, o, a, s, l) : n > 2.5  &&  n < 3 ? this._twoLights2Point5to3(e, t, o, a, s, l) : this._manyLightsLargerThan3(e, t, o, a, s, l)
}
_oneLightCase(e, t, o, i, r, a) {

    const s = e.getPosition(),
    l = e.getSize().y / 2 + n.offset,
    c = new THREE.Vector2(s.x, s.y),
    d = new THREE.Vector2;
    d.addVectors(c, e.frontForwardVec.multiplyScalar(l));
    const h = super.getDefaultLight(e, t, o);
    return h.position = {

        x: d.x,
        y: d.y,
        z: s.z
    }, h.intensity = i, h.temperature = r, h.ies = a, [h]
}
_twoLights2to2Point5(e, t, o, i, r, a) {

    const s = e.getSize().x / 2 - .5,
    l = e.getSize().y / 2 + n.offset;
    return this._twoSymmetricLights(e, t, o, s, l, i, r, a)
}
_twoLights2Point5to3(e, t, o, i, r, a) {

    const s = e.getSize().y / 2 + n.offset;
    return this._twoSymmetricLights(e, t, o, .75, s, i, r, a)
}
_manyLightsLargerThan3(e, t, o, i, r, a) {

    const s = this._twoLights2to2Point5(e, t, o, i, r, a),
    l = e.getSize().x / 2 - .5,
    c = e.getSize().y / 2 + n.offset,
    d = e.getPosition(),
    h = new THREE.Vector2(d.x, d.y);
    (new THREE.Vector2).addVectors(h, e.frontForwardVec.multiplyScalar(c));
    const u = parseInt(String(l), 10),
    g = new THREE.Vector2(s[0].position.x, s[0].position.y),
    p = new THREE.Vector2(s[1].position.x, s[1].position.y);
    return this._manySymmetricLights(e, t, o, {

        pos: g,
        direction: "rightForwardVec"
    }, {

    pos: p,
    direction: "leftForwardVec"
}, u, i, r, a).concat(s)
}
_oneLight4L(e, t, o, i, r, a) {

    const s = e.getPosition(),
    l = new THREE.Vector2(s.x, s.y),
    c = new THREE.Vector2;
    c.addVectors(l, e.frontForwardVec.multiplyScalar(n.offset));
    const d = super.getDefaultLight(e, t, o);
    return d.position = {

        x: c.x,
        y: c.y,
        z: s.z
    }, d.intensity = i, d.temperature = r, d.ies = a, [d]
}
_oneLight4SmallL(e, t, o, i, n, r) {

    const a = e.getPosition(),
    s = new THREE.Vector2(a.x, a.y),
    l = new THREE.Vector2;
    l.addVectors(s, e.frontForwardVec.multiplyScalar(.32)), l.addVectors(l, e.rightForwardVec.multiplyScalar(.32));
    const c = super.getDefaultLight(e, t, o);
    return c.position = {

        x: l.x,
        y: l.y,
        z: a.z
    }, c.intensity = i, c.temperature = n, c.ies = r, [c]
}
_manyLights4L(e, t, o, i, r, a) {

    const s = e.getPosition(),
    {

        x: l
    } = e.getSize(),
c = e.getSize().y / 2 - n.lwidth,
d = new THREE.Vector2(s.x, s.y),
h = new THREE.Vector2;
h.addVectors(d, e.backForwardVec.multiplyScalar(c));
const u = [Object.assign(Object.assign({
    }, super.getDefaultLight(e, t, o)), {

    position: {

        x: h.x,
        y: h.y,
        z: s.z
    }
})];
let g = [];
if (l / 2 - 1 > n.lwidth) {

    const s = parseInt(String(l / 2 - n.lwidth), 10),
    c = h.clone(),
    d = h.clone();
    g = this._manySymmetricLights(e, t, o, {

        pos: c,
        direction: "leftForwardVec"
    }, {

    pos: d,
    direction: "rightForwardVec"
}, s, i, r, a)
}
return u.concat(g)
}
_twoSymmetricLights(e, t, o, i, n, r, a, s) {

    const l = e.getPosition(),
    c = new THREE.Vector2(l.x, l.y),
    d = new THREE.Vector2;
    d.addVectors(c, e.frontForwardVec.multiplyScalar(n));
    const h = new THREE.Vector2;
    h.addVectors(d, e.leftForwardVec.multiplyScalar(i));
    const u = new THREE.Vector2;
    return u.addVectors(d, e.rightForwardVec.multiplyScalar(i)), [Object.assign(Object.assign({
        }, super.getDefaultLight(e, t, o)), {

        position: {

            x: h.x,
            y: h.y,
            z: l.z
        },
    intensity: r,
    temperature: a,
    ies: s
}), Object.assign(Object.assign({
}, super.getDefaultLight(e, t, o)), {

position: {

    x: u.x,
    y: u.y,
    z: l.z
},
intensity: r,
temperature: a,
ies: s
})]
}
_manySymmetricLights(e, t, o, i, n, r, a, s, l) {

    const c = [],
    d = e.getPosition();
    for (let h = 0; h < r; h++) i.pos.addVectors(i.pos, e[`${
            i.direction
        }`].multiplyScalar(1)), n.pos.addVectors(n.pos, e[`${
        n.direction
    }`].multiplyScalar(1)), c.push(Object.assign(Object.assign({
}, super.getDefaultLight(e, t, o)), {

position: {

    x: i.pos.x,
    y: i.pos.y,
    z: d.z
},
intensity: a,
temperature: s,
ies: l
})), c.push(Object.assign(Object.assign({
}, super.getDefaultLight(e, t, o)), {

position: {

    x: n.pos.x,
    y: n.pos.y,
    z: d.z
},
intensity: a,
temperature: s,
ies: l
}));
return c
}
}
t.default = n, n.offset = .2, n.lShape = "armoire - L shaped", n.lwidth = .8
},
13113: (e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    });
const i = o(42288),
n = o(3442);
class r extends i.default {

    _compute(e, t, o, i) {

        if (t.isCeilingFaceHidden()) return [];
        const r = e.getPosition(),
        a = this._adjustPosition(r, t, -.75)  ||  r,
        s = Object.assign(Object.assign({
        }, r), a),
    l = this.getDefaultHeight(t),
    {

        intensity: c,
        temperature: d,
        ies: h
    } = super.getDefaultLight(e, t, o),
u = e.getSize();
if (o.templateKey  ==  HSConstants.Render.TEMPLATE_NAME_V3.NIGHT  &&  u.z > t.getCeilingHeight() * HSConstants.RenderLight.SAFE_HEIGHT_SCALE) return [];
if (o.templateKey  ==  HSConstants.Render.TEMPLATE_NAME_V3.CHILLY_3  &&  u.z > t.getCeilingHeight() * HSConstants.RenderLight.SAFE_HEIGHT_SCALE) return [];
const g = [{

        type: HSCore.Model.LightTypeEnum.SpotLight,
        temperature: d,
        intensity: c,
        position: s,
        height: l,
        ies: h
    }],
p = Math.max(u.x, u.y);
if (p > 1.5) {

    let o, i = p / 2;
    const a = e.getRotation(),
    s = Math.abs(a % 180) > 2 ? THREE.Math.degToRad(a) : void 0;
    if (Math.abs(u.x - u.y) < .4  &&  e instanceof n.LightContentGroup) {

        const t = e.getOutline(),
        n = e.getChildren()[0].getOutline(),
        a = new THREE.Box2,
        l = new THREE.Box2;
        if (s) {

            let e = t.map((e => new THREE.Vector2(e.x, e.y).rotateAround(r, s)));
            a.setFromPoints(e), e = n.map((e => new THREE.Vector2(e.x, e.y).rotateAround(r, s))), l.setFromPoints(e)
        } else a.setFromPoints(t), l.setFromPoints(n);
    const c = a.getSize(),
    d = l.getSize();
    c.x > d.x + .2  &&  c.y > d.y + .2 ? c.x > c.y ? (o = new THREE.Vector2(1, 0), i = u.x / 2) : (o = new THREE.Vector2(0, 1), i = u.y / 2) : c.x > d.x + .2 ? (o = new THREE.Vector2(1, 0), i = u.x / 2) : (o = new THREE.Vector2(0, 1), i = u.y / 2)
} else o = u.x > u.y ? new THREE.Vector2(1, 0) : new THREE.Vector2(0, 1);
s  &&  o.rotateAround(new THREE.Vector2(0, 0), -s);
const f = new THREE.Vector2(r.x, r.y),
{

    distance: m
} = this.getClosestEdge(t, f, o);
void 0  ! ==   m  &&  m < .5 + i  &&  (i = m - .5);
const y = f.clone().add(o.clone().multiplyScalar(i));
let _ = this._adjustPosition(y, t, .75)  ||  y;
const C = Object.assign(Object.assign({
}, r), _),
S = f.clone().sub(o.clone().multiplyScalar(i));
_ = this._adjustPosition(S, t, .75)  ||  S;
const P = Object.assign(Object.assign({
}, r), _),
E = {

    type: HSCore.Model.LightTypeEnum.SpotLight,
    temperature: d,
    intensity: c,
    position: C,
    height: l,
    ies: h
},
M = {

    type: HSCore.Model.LightTypeEnum.SpotLight,
    temperature: d,
    intensity: c,
    position: P,
    height: l,
    ies: h
};
g.push(E), g.push(M)
}
return g
}
}
t.default = r
},
17113: (e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    });
const i = o(49327),
n = o(92141),
r = o(96366),
a = o(34991);
var s = HSCore.Logger;
class l {

    constructor() {

        this._roomInfo = void 0, this._parameter = void 0
    }
init(e, t) {

    this._roomInfo = e, this._parameter = Object.assign({

        temperature: 4e3
    }, t)
}
layout(e, t, o) {

    if (!this._roomInfo) return null;
    let a = [];
    const l = new i.default(void 0, r.RuleTypeEnum.HeadLightRule).visit(void 0, this._roomInfo, this._parameter, t);
    l  &&  a.push(...l);
    const c = new n.default(void 0, r.RuleTypeEnum.WindowLightRule).visit(void 0, this._roomInfo, this._parameter, t);
    c  &&  a.push(...c), this._roomInfo.getLightContents().forEach((t => {

        const o = t.accept(e, this._roomInfo, this._parameter);
        o  &&  a.push(...o.lights)
    }));
try {

    let e = this._postProcess1(a);
    e  &&  Array.isArray(e)  &&  (a = e), e = this._postProcess2(a), e  &&  Array.isArray(e)  &&  (a = e), this._parameter.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.REALISTIC  &&  this._parameter.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.GENERAL  ||  (e = this._postProcess3(a), e  &&  Array.isArray(e)  &&  (a = e))
} catch (e) {

s.console.log(`Post process light data failed.\n${
    e instanceof Error ? e.stack : e
}`)
}
return a
}
_postProcess1(e) {

    const t = [],
    o = this._roomInfo.getGeometry();
    return e.forEach((e => {

        const {

            position: i,
            type: n,
            ies: a,
            ruleType: s
        } = e;
    if (i) {

        if (n   == =  HSCore.Model.LightTypeEnum.SpotLight  &&  s  ! ==   r.RuleTypeEnum.DecorativePictureRule) {

            const t = new THREE.Vector2(i.x, i.y),
            n = HSCore.Util.Math.closestDistanceToPolygon(t, o);
            if (n < .29) return;
            n < .49  &&  a   == =  HSConstants.RenderLight.SPOT_LIGHT_NUM_5  &&  (e.ies = HSConstants.RenderLight.SPOT_LIGHT_NUM_7)
        }
    t.push(e)
}
})), t
}
_postProcess2(e) {

    const t = e => {

        switch (e) {

            case HSConstants.RenderLight.SPOT_LIGHT_NUM_5:
            return 5;
            case HSConstants.RenderLight.SPOT_LIGHT_NUM_7:
            return 7;
            default:
            return 0
        }
},
o = e.filter((e => e.type   == =  HSCore.Model.LightTypeEnum.SpotLight)),
i = e.filter((e => !o.includes(e))),
n = [],
r = [];
if (o.forEach(((e, t, o) => {

    const i = new THREE.Vector2(e.position.x, e.position.y),
    a = o.filter(((e, o) => t  ! ==   o  &&  new THREE.Vector2(e.position.x, e.position.y).sub(i).length() < .4));
    0  ! ==   a.length ? n.push({

        light: e,
        neighbors: a
    }) : r.push(e)
})), 0  ! ==   n.length) {

n.sort(((e, t) => t.neighbors.length - e.neighbors.length)), n.sort(((e, o) => t(e.light.ies) - t(o.light.ies)));
const e = [];
n.forEach((t => {

    e.includes(t.light)  ||  (i.push(t.light), e.push(...t.neighbors))
})), i.push(...r)
} else i.push(...o);
return i
}
_postProcess3(e) {

    const t = e.filter((e => e.type   == =  HSCore.Model.LightTypeEnum.SpotLight)),
    o = e.filter((e => e.ruleType  ==  r.RuleTypeEnum.HeadLightRule)),
    i = e.filter((e => !o.includes(e))),
    n = o.filter((e => !t.some((t => {

        const o = new THREE.Vector2(t.position.x, t.position.y);
        return new THREE.Vector2(e.position.x, e.position.y).sub(o).length() < .5
    }))));
return i.push(...n), i
}
}
class c extends l {

}
class d extends l {

}
class h extends l {

}
class u extends l {

}
class g extends l {

}
class p extends l {

}
class f extends l {

    layout(e, t, o) {

        if (o  &&  (0, a.isTemplateV3)(o.templateKey)) return super.layout(e, t, o);
        if (!this._roomInfo) return null;
        const n = [],
        s = new i.default(void 0, r.RuleTypeEnum.HeadLightRule).visit(void 0, this._roomInfo, this._parameter, void 0);
        return s  &&  n.push(...s), n
    }
}
t.default = class {

    static createLayoutByType(e) {

        switch (e) {

            case HSCore.Model.RoomTypeEnum.Bedroom:
            case HSCore.Model.RoomTypeEnum.MasterBedroom:
            case HSCore.Model.RoomTypeEnum.SecondBedroom:
            case HSCore.Model.RoomTypeEnum.KidsRoom:
            case HSCore.Model.RoomTypeEnum.ElderlyRoom:
            case HSCore.Model.RoomTypeEnum.NannyRoom:
            return new d;
            case HSCore.Model.RoomTypeEnum.LivingRoom:
            return new h;
            case HSCore.Model.RoomTypeEnum.DiningRoom:
            return new u;
            case HSCore.Model.RoomTypeEnum.LivingDiningRoom:
            return new g;
            case HSCore.Model.RoomTypeEnum.Kitchen:
            return new f;
            case HSCore.Model.RoomTypeEnum.Bathroom:
            case HSCore.Model.RoomTypeEnum.MasterBathroom:
            case HSCore.Model.RoomTypeEnum.SecondBathroom:
            return new p;
            default:
            return new c
        }
}
}
},
22777: (e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }), t.CommonOptions = t.RuleConfig = void 0, t.RuleConfig = {

    singleSeat: {

        contentTypes: [HSCatalog.ContentTypeEnum.Chair, HSCatalog.ContentTypeEnum.CoffeTable, "console table", "side table", "freestanding bath"],
        categories: []
    },
multipleSeat: {

    contentTypes: [HSCatalog.ContentTypeEnum.SingleSeatSofa, HSCatalog.ContentTypeEnum.DoubleSeatSofa, HSCatalog.ContentTypeEnum.MultiSeatSofa, HSCatalog.ContentTypeEnum.Sofa],
    categories: []
},
cornerSofa: {

    contentTypes: [HSCatalog.ContentTypeEnum.LeftCornerSofa, HSCatalog.ContentTypeEnum.RightCornerSofa, HSCatalog.ContentTypeEnum.Sofa],
    categories: ["58b818d4-2750-4ed9-bcde-59fb7c351769"]
},
diningTable: {

    contentTypes: [HSCatalog.ContentTypeEnum.DiningTable, HSCatalog.ContentTypeEnum.DiningTableRound, HSCatalog.ContentTypeEnum.DiningTableSet, HSCatalog.ContentTypeEnum.DiningTableSquare, HSCatalog.ContentTypeEnum.Table, HSCatalog.ContentTypeEnum.DiningTableRound],
    categories: []
},
bed: {

    contentTypes: [HSCatalog.ContentTypeEnum.Bed],
    categories: []
},
bathroomCabinet: {

    contentTypes: [HSCatalog.ContentTypeEnum.FloorBasedCabinet, HSCatalog.ContentTypeEnum.FloorBasedSingleBasinWithCabinet, HSCatalog.ContentTypeEnum.FloorBasedDoubleBasinWithCabinet, HSCatalog.ContentTypeEnum.SingleVanityWallAttached],
    categories: ["64880d8a-9a44-4d0e-b704-e29903b718da", "87de0e2d-8542-4f5d-bb37-5726dbee695b"]
},
cabinet: {

    contentTypes: [HSCatalog.ContentTypeEnum.Cabinet, HSCatalog.ContentTypeEnum.StorageUnit, HSCatalog.ContentTypeEnum.FloorBasedStorageUnit, HSCatalog.ContentTypeEnum.Table, HSCatalog.ContentTypeEnum.Armoire, HSCatalog.ContentTypeEnum.CorneredBath, "armoire - L shaped"],
    categories: ["2dd2368f-a3eb-43c2-8a6b-d585cd19d9a6", "0b71b677-e56e-4f5e-8e71-e675ea9a786b", "9e33036f-777c-4ef2-b7ea-e4189f1bf107", "14d0d6c8-6857-4bbf-8c4a-26bf6c25c968", "469c4481-d969-416f-8796-988cc28ca9c3", "41115241-95b4-4805-8c82-b1651990407b", "ca571dee-a41f-4289-a191-25007d4d5c37", "f82c8374-c11d-4b50-b812-f636840ae94c"]
},
decorativePicture: {

    contentTypes: [HSCatalog.ContentTypeEnum.ArtWallAttached, "300 - on top of others"],
    categories: ["85278e9e-3e38-4070-a0a3-6a798ae51b7a", "8b070666-d82f-4aba-ac88-a4be3f28d619"]
},
tvCabinet: {

    contentTypes: [HSCatalog.ContentTypeEnum.FloorBasedMediaUnit, HSCatalog.ContentTypeEnum.FloorBasedCabinet, HSCatalog.ContentTypeEnum.WallAttachedMediaUnit],
    categories: ["a1804c08-fbdc-4696-9c38-3d3b143c1b02", "9f0da783-f057-4d87-aba8-7b738d2dbcd0"]
},
toilet: {

    contentTypes: [HSCatalog.ContentTypeEnum.FloorBasedToilet],
    categories: []
},
downLight: {

    contentTypes: [HSCatalog.ContentTypeEnum.Downlight, HSCatalog.ContentTypeEnum.CeilingLight, HSCatalog.ContentTypeEnum.PendantLight, HSCatalog.ContentTypeEnum.Chandelier, HSCatalog.ContentTypeEnum.BathroomHeaterWithLight],
    categories: ["2374eec6-a564-4f13-ba49-df54fe5b01f5", "e7a0801e-7abd-4634-b3bc-8777342d124e", "07df1dad-f651-457d-9595-130131ac3906"]
}
}, t.CommonOptions = {

defaultHeight: 2.5,
defaultGapToCeiling: .1
}
},
30599: (e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    });
const i = o(42288);
class n extends i.default {

    _compute(e, t, o, i) {

        if (t.isCeilingFaceHidden()) return [];
        const r = e.getPosition(),
        a = e.getSize().y / 2 + n.offset,
        {

            intensity: s,
            temperature: l,
            ies: c
        } = super.getDefaultLight(e, t, o),
    d = new THREE.Vector2(r.x, r.y),
    h = new THREE.Vector2;
    return h.addVectors(d, e.frontForwardVec.multiplyScalar(a)), [Object.assign(Object.assign({
        }, super.getDefaultLight(e, t, o)), {

        position: {

            x: h.x,
            y: h.y,
            z: r.z
        },
    ies: c,
    intensity: s,
    temperature: l
})]
}
}
t.default = n, n.offset = .16
},
34991: (e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }), t.syncLightGroup = t.getDefaultSunlightForTemplate = t.getTemplateV3Property = t.isAppliedTemplateV3 = t.isTemplateV3 = t.isAppliedEmptyTemplate = t.isEmptyTemplate = t.getLightInfo = void 0;
const i = o(62615),
n = o(95810);

function r(e) {

    return !!(e  &&  e.objInfo  &&  e.objInfo.lights  &&  e.objInfo.lights.length > 0)  &&  function (e) {

        let t = 0,
        o = 0,
        i = 0,
        n = 0,
        r = 0,
        a = 0;
        const s = [],
        l = e.length;
        return e.forEach((e => {

            e.multiplier  &&  (a  +=  e.multiplier), e.temperature  &&  (r  +=  e.temperature), s.push(e.name), e.targetDir  &&  (t++, o  +=  e.targetDir.x, i  +=  e.targetDir.y, n  +=  e.targetDir.z)
        })), t > 0 ? {

        dirX: o / t,
        dirY: i / t,
        dirZ: n / t,
        temperature: r / l,
        intensity: a / l,
        name: s,
        spotLight: !0
    } : {

    temperature: r / l,
    intensity: a / l,
    name: s
}
}(e.objInfo.lights)
}

function a(e) {

    return HSConstants.Render.TEMPLATE_EMPTY_SET.has(e)
}

function s(e) {

    return HSCore.Model.LightGroupEmptyTemplateSet.has(e)
}

function l(e, t = !1) {

    return HSCore.Model.LightGroupTemplateV3Set.has(e)  &&  (!!t  ||  !s(e))
}

function c(e, t, o, i = !1) {

    const n = t.create(o);
    n.intensity = i ? HSCore.Model.MeshLight.defaultIntensity : 1500, n.contentID = e.ID;
    const r = HSCore.Util.Matrix3DHandler.getGlobalMatrix4(e),
    a = new THREE.Vector3,
    s = new THREE.Quaternion,
    l = new THREE.Vector3(1, 1, 1);
    r.decompose(a, s, l);
    const {

        x: c,
        y: d,
        z: h
    } = a;
n.x = c, n.y = d, n.z = h, n.content = e;
let u = HSCore.Util.Layer.getEntityLayer(e);
if (e instanceof HSCore.Model.CustomizedPMInstanceModel) {

    const t = e.getHostLayer();
    u = t.length ? t[0] : HSCore.Util.Layer.getActiveLayer(), n.z  -=  HSCore.Util.Layer.getAltitude(u)
}
return u  &&  u.addChild(n), o  &&  Object.keys(o).forEach((e => {

    n[e] = o[e]
})), n
}
t.getLightInfo = r, t.isEmptyTemplate = a, t.isAppliedEmptyTemplate = s, t.isTemplateV3 = function (e, t = !1) {

    return HSConstants.Render.TEMPLATE_V3_SET.has(e)  &&  (!!t  ||  !a(e))
}, t.isAppliedTemplateV3 = l, t.getTemplateV3Property = function (e) {

const t = {

    isIntelligent: !1,
    appliedName: e
};
if (HSConstants.Render.TEMPLATE_V3_SET.has(e)) {

    const o = "intelligent-" + e;
    HSCore.Model.LightGroupTemplateV3Set.has(o)  &&  (t.isIntelligent = !0, t.appliedName = o);
    const i = "normal-" + e;
    HSCore.Model.LightGroupTemplateV3Set.has(i)  &&  (t.isIntelligent = !1, t.appliedName = i)
}
return t
}, t.getDefaultSunlightForTemplate = function (e, t) {

return n.SunlightUtil.getDefaultSunlight(e, t)
}, t.syncLightGroup = function (e, t) {

const o = new Map,
n = [],
a = [],
s = [],
d = [],
h = [];
e.forEachContent((e => {

    let t = [e];
    const i = HSCore.Util.Entity.getChildLights(e);
    t = i.length > 0 ? i : t, t.forEach((e => {

        if (e.isFlagOn(HSCore.Model.EntityFlagEnum.removed)) return;
        if (e instanceof HSCore.Model.DAssembly) return void h.push(e);
        if (!e.metadata) return;
        const t = e.metadata.extension;
        (e instanceof HSCore.Model.CustomizedModel  ||  e instanceof HSCore.Model.NCustomizedFeatureModel  ||  t  &&  t.objInfo  &&  t.objInfo.lights  &&  t.objInfo.lights.length > 0)  &&  o.set(e.ID, e)
    }))
}));
const u = new Map,
g = new Map,
p = (e, t, i) => {

    if (e.isFlagOn(HSCore.Model.EntityFlagEnum.removed)) return;
    const n = e;
    if (n.metadata  &&  n.metadata.extension) {

        const e = n.metadata.extension;
        e  &&  e.objInfo  &&  e.objInfo.lights  &&  e.objInfo.lights.length > 0  &&  (o.set(n.ID, n), t.push(n.ID), g.set(n.ID, i))
    }
Object.values(n.children).forEach((e => {

    p(e, t, i)
}))
};
return h.forEach((e => {

    const t = [];
    u.set(e.ID, t), p(e, t, e.ID)
})), e.scene.getCustomizedPms().forEach((e => {

e.isFlagOn(HSCore.Model.EntityFlagEnum.removed)  ||  e.getAllChildren().forEach((e => {

    o.set(e.ID, e)
}))
})), e.scene.getNCustomizedFeatureModels().forEach((e => {

if (e.isFlagOn(HSCore.Model.EntityFlagEnum.removed)) return;
o.set(e.ID, e);
const t = e => {

    e  &&  e.forEachChild((e => {

        (e instanceof HSCore.Model.NCPBackgroundWallSubpart  ||  e instanceof HSCore.Model.ParametricContentSubpart)  &&  e.isFlagOff(HSCore.Model.EntityFlagEnum.removed)  &&  (o.set(e.ID, e), t(e))
    }))
};
t(e)
})), t.members = t.members.filter((e => {

if (e instanceof HSCore.Model.MeshLight  ||  e instanceof HSCore.Model.PhysicalLight  ||  e instanceof HSCore.Model.SpotPhysicalLight) {

    if (e.isFlagOn(HSCore.Model.EntityFlagEnum.removed)) return !1;
    if (!o.has(e.contentID)) return e.setFlagOn(HSCore.Model.EntityFlagEnum.removed), !1
}
return !0
})), o.forEach((e => {

const o = t.members.find((t => t.contentID   == =  e.ID  &&  (t.content  ||  (t.content = e), !0)));
if (o  &&  !(o instanceof HSCore.Model.MeshLight)) return o.x = e.x, o.y = e.y, void (o.z = e.z);
if (e instanceof HSCore.Model.CustomizedModel  ||  e instanceof HSCore.Model.CustomizedPMInstanceModel  ||  e instanceof HSCore.Model.NCustomizedFeatureModel) {

    const o = e.getLightBandBottomProjection();
    if (o  &&  0  ! ==   o.length) {

        const i = t.members.filter((t => t.contentID   == =  e.ID  &&  (t.content  ||  (t.content = e), !0))),
        r = [];
        if (e instanceof HSCore.Model.NCustomizedParametricStairs) {

            const n = Math.max.call(null, o.length, i.length);
            for (let a = 0; a < n; a++) {

                const n = a  >=  o.length,
                s = a  >=  i.length;
                if (s) {

                    const i = o[a],
                    n = c(e, HSCore.Model.MeshLight, void 0, !0);
                    n.paths = [i], n.bandIndex = a, n.temperature = t.temperature, void 0  ! ==   i.defaultIntensity  &&  (n.intensity = i.defaultIntensity), n.setFlagOn(HSCore.Model.EntityFlagEnum.hidden), t.addMember(n), n.setHostId(n.contentID, !0), r.push(n)
                } else n ? i[a].setRemoved() : s  ||  n  ||  (i[a].paths = [o[a]], r.push(i[a]))
        }
} else if (1   == =  o.length)
if (0  ! ==   i.length) i[0].paths = o, i[0].bandIndex = o[0].eleId  ||  0, i.slice(1).forEach((e => e.setRemoved())), r.push(i[0]);
else {

    const i = c(e, HSCore.Model.MeshLight, void 0, !0);
    i.paths = o, i.bandIndex = o[0].eleId  ||  0, i.temperature = t.temperature, i.setFlagOn(HSCore.Model.EntityFlagEnum.hidden), t.addMember(i), i.setHostId(i.contentID, !0), r.push(i)
}
else {

    const n = [];
    if (0  ! ==   i.length) {

        i.filter((e => e.paths  &&  1   == =  e.paths.length)).forEach((e => {

            void 0  ! ==   e.bandIndex  &&  n.findIndex((t => t   == =  e.bandIndex)) > -1 ? e.setRemoved() : (e.updateByPaths(o), -1  ! ==   e.bandIndex  &&  (n.push(e.bandIndex), r.push(e)))
        }));
    const a = i.filter((e => !e.paths  ||  1  ! ==   e.paths.length));
    if (0  ! ==   a.length) {

        const {

            intensity: i,
            temperature: s,
            IES: l
        } = a[0];
    o.forEach(((e, t) => {

        if (n.includes(t)) return;
        const o = a.find((e => !e.paths  ||  1  ! ==   e.paths.length));
        o  &&  (o.paths = [e], o.bandIndex = void 0  ! ==   e.eleId ? e.eleId : t, r.push(o), n.push(t))
    })), n.length < o.length  &&  o.forEach(((o, a) => {

    if (n.includes(a)) return;
    const d = c(e, HSCore.Model.MeshLight, void 0, !0);
    d.paths = [o], d.bandIndex = void 0  ! ==   o.eleId ? o.eleId : a, d.intensity = i, d.temperature = t.temperature  ||  s, d.setFlagOn(HSCore.Model.EntityFlagEnum.hidden), d.IES = l, t.addMember(d), d.setHostId(d.contentID, !0), r.push(d), n.push(a)
}))
}
n.length < o.length  &&  o.forEach(((o, i) => {

    const a = void 0  ! ==   o.eleId ? o.eleId : i;
    if (n.includes(a)) return;
    const s = c(e, HSCore.Model.MeshLight, void 0, !0);
    s.paths = [o], s.bandIndex = a, s.temperature = t.temperature, s.setFlagOn(HSCore.Model.EntityFlagEnum.hidden), t.addMember(s), s.setHostId(s.contentID, !0), r.push(s), n.push(a)
}))
} else o.forEach(((o, i) => {

const n = c(e, HSCore.Model.MeshLight, void 0, !0);
n.paths = [o], n.bandIndex = void 0  ! ==   o.eleId ? o.eleId : i, n.temperature = t.temperature, n.setFlagOn(HSCore.Model.EntityFlagEnum.hidden), t.addMember(n), n.setHostId(n.contentID, !0), r.push(n)
}))
}
r.forEach((e => e.dirtyGeometry())), HSCore.Util.Content.isCeiling(e) ? n.push(...r) : a.push(...r)
}
} else {

const o = r(e.metadata.extension);
if (o) {

    l(t.appliedTemplate, !0)  &&  o.temperature  &&  o.temperature > 0  ||  (o.temperature = t.temperature);
    const i = e.getHost();
    let n = !o.spotLight  ||  i  &&  i instanceof HSCore.Model.PAssembly ? HSCore.Model.PhysicalLight : HSCore.Model.SpotPhysicalLight;
    g.has(e.ID)  &&  (n = HSCore.Model.AsmPhysicalLight);
    const r = c(e, n, o, !1);
    r.topView = e.topView, r.setDataInitStatus(), r.XRotation = e.XRotation, r.YRotation = e.YRotation, r.ZRotation = e.ZRotation, r.setFlagOn(HSCore.Model.EntityFlagEnum.hidden), l(t.appliedTemplate, !0)  &&  (r.affectSpecular = !0), t.addMember(r)
}
}
})), t.members.forEach((e => {

if (e.type   == =  i.LightTypeEnum.PhysicalLight  &&  e.contentID  &&  g.has(e.contentID)) {

    const o = HSCore.Model.AsmPhysicalLight.createFromPhysicalLight(e);
    t.addMember(o, e.getUniqueParent()), e.group  &&  e.group.removeMember(e), t.removeMember(e), e.setFlagOn(HSCore.Model.EntityFlagEnum.hidden | HSCore.Model.EntityFlagEnum.removed)
}
})), t.members = t.members.filter((e => !e.isFlagOn(HSCore.Model.EntityFlagEnum.removed)  &&  (!(e instanceof HSCore.Model.LightSubGroup)  ||  e.verify()))), t.members.filter((e => e instanceof HSCore.Model.AsmLightSubGroup)).forEach((e => {

const o = u.get(e.contentID);
null  ==  o  ||  o.forEach((o => {

    const i = t.members.find((e => e.contentID   == =  o));
    i.isGroupChildOf(e)  ||  (i.group  &&  i.group.removeMember(i), e.addMember(i))
})), u.delete(e.contentID)
})), u.forEach(((e, o) => {

if (e.length > 0) {

    const i = e.map((e => t.members.find((t => t.contentID   == =  e))));
    i.forEach((e => {

        e.group  &&  e.group.removeMember(e)
    }));
const n = HSCore.Model.AsmLightSubGroup.createByAssembly(o, i);
t.addMember(n, n.memberProxy.getUniqueParent())
}
})), t.members.forEach((t => {

t instanceof HSCore.Model.MeshLight  ||  !HSCore.Model.Light.isPhysicalLight(t)  ||  ((t => {

    let o = !1;
    return e.forEachContent((e => {

        if (e.ID   == =  t.contentID) {

            const t = e.contentType  ||  e.metadata.contentType;
            (t.isTypeOf(HSCatalog.ContentTypeEnum.ext_CeilingAttachedLighting)  ||  t.isTypeOf(HSCatalog.ContentTypeEnum.ext_CeilingAttached))  &&  (o = !0)
        }
})), o
})(t) ? s.push(t) : d.push(t))
})), {

ceilingLightBands: n,
notCeilingLightBands: a,
ceilingSnappedPhyLights: s,
notCeilingSnappedPhyLights: d
}
}
},
38222: (e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }), t.LightSetLibrary = void 0;
const i = o(62615);
class n {

    static loadDefault() {

        [HSConstants.RenderLight.SPOT_LIGHT_NUM_1, HSConstants.RenderLight.SPOT_LIGHT_NUM_2, HSConstants.RenderLight.SPOT_LIGHT_NUM_3, HSConstants.RenderLight.SPOT_LIGHT_NUM_4, HSConstants.RenderLight.SPOT_LIGHT_NUM_5, HSConstants.RenderLight.SPOT_LIGHT_NUM_6, HSConstants.RenderLight.SPOT_LIGHT_NUM_7, HSConstants.RenderLight.SPOT_LIGHT_NUM_8, HSConstants.RenderLight.SPOT_LIGHT_NUM_9, HSConstants.RenderLight.SPOT_LIGHT_NUM_10, HSConstants.RenderLight.SPOT_LIGHT_NUM_11, HSConstants.RenderLight.SPOT_LIGHT_NUM_12, HSConstants.RenderLight.SPOT_LIGHT_NUM_13, HSConstants.RenderLight.SPOT_LIGHT_NUM_14, HSConstants.RenderLight.SPOT_LIGHT_NUM_15, HSConstants.RenderLight.FILL_LIGHT_NUM_1, HSConstants.RenderLight.FILL_LIGHT_NUM_2, HSConstants.RenderLight.FILL_LIGHT_NUM_3, HSConstants.RenderLight.FILL_LIGHT_NUM_4, HSConstants.RenderLight.FILL_LIGHT_NUM_5, HSConstants.RenderLight.FILL_LIGHT_NUM_6, HSConstants.RenderLight.FILL_LIGHT_NUM_7].forEach((e => {

            n.add({

                key: e,
                label: e
            })
    })), Object.values(i.LightTypeEnum).forEach((e => {

    n.add({

        key: e,
        label: e
    })
}))
}
static getLightSetData() {

    return this._lightData
}
static get(e) {

    return n._lightData.get(e)
}
static add(e) {

    n._lightData.set(e.key, e)
}
static delete(e) {

    n._lightData.delete(e)
}
}
t.LightSetLibrary = n, n._lightData = new Map
},
42288: (e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    });
const i = o(22777);
t.default = class {

    constructor(e, t, o = 10) {

        this._contentTypes = [], this._categories = [], this._contentTypes = [], this._priority = o, this._categories = [], this._config = e, this._ruleType = t, this.init()
    }
visit(e, t, o, i) {

    if (!this._interested(e)) return null;
    let n = this._compute(e, t, o, i);
    if (!n  ||  !Array.isArray(n)  ||  0   == =  n.length) return [];
    if (n = n.filter((e => this._isValid(e, t, o))), n.forEach((e => {

        e.ruleType = this._ruleType
    })), e) {

    const t = e.contentType();
    n.forEach((e => {

        e.sourceContentType = t
    }))
}
return n
}
priority() {

    return this._priority
}
getRuleType() {

    return this._ruleType
}
setContentTypes(e) {

    e  &&  Array.isArray(e)  &&  (this._contentTypes = e)
}
setCategories(e) {

    e  &&  Array.isArray(e)  &&  (this._categories = e)
}
init() {

    this._config  &&  (this.setContentTypes(this._config.contentTypes), this.setCategories(this._config.categories))
}
_interested(e) {

    const t = e.contentType();
    if (!t  ||  !t.isTypeOf(this._contentTypes)) return !1;
    const o = e.getCategories();
    return !this._categories  ||  0   == =  this._categories.length  ||  !o  ||  0   == =  o.length  ||  void 0  ! ==   this._categories.find((e => o.includes(e)))
}
_isInCategory(e, t) {

    const o = t.getCategories();
    return !(!o  ||  0   == =  o.length)  &&  void 0  ! ==   e.find((e => o.includes(e)))
}
_compute(e, t, o, i) {

    return null
}
_adjustPosition(e, t, o) {

    const i = t.getGeometry(),
    n = HSCore.Util.Collision.OffsetPolygon([i], o)[0];
    if (!n) return null;
    if (HSCore.Util.Math.isPointInPolygon(e, n, !0, .01)) return null;
    const r = HSCore.Util.Math.closestPointToPolygon(e, n);
    return r ? Object.assign(Object.assign({
    }, e), r) : null
}
_isValid(e, t, o) {

    if (o.templateKey   == =  HSConstants.Render.TEMPLATE_NAME_V3.NIGHT) {

        const o = t.getPhysicalLights().filter((e => e.contentType()  &&  (e.contentType().isTypeOf(HSConstants.RenderLight.CELLING_LIGHTING_CONTENT_TYPES)  ||  e.contentType().isTypeOf(HSConstants.RenderLight.DESK_LIGHTING_CONTENT_TYPES))));
        if (0   == =  o.length) return !0;
        let i = !0;
        const {

            position: n
        } = e;
    if (n) {

        const e = new THREE.Vector2(n.x, n.y);
        i = !o.some((t => {

            const o = t.getPosition(),
            i = t.getSize();
            return new THREE.Vector2(o.x, o.y).sub(e).length() < Math.max(i.x, i.y) / 2
        }))
}
return i
}
if (o.templateKey   == =  HSConstants.Render.TEMPLATE_NAME_V3.REALISTIC  ||  o.templateKey   == =  HSConstants.Render.TEMPLATE_NAME_V3.GENERAL) {

    const o = t.getPhysicalLights();
    if (0   == =  o.length) return !0;
    let i = !0;
    const {

        position: n,
        height: r
    } = e;
if (n  &&  r) {

    let t = 0;
    t = e.type   == =  HSCore.Model.LightTypeEnum.FlatLight ? Math.max(e.size.length, e.size.width) / 2 : .3;
    const r = new THREE.Vector2(n.x, n.y);
    i = !o.some((e => {

        const o = e.getOutline(),
        i = HSCore.Util.Collision.OffsetPolygon([o], t);
        return !!HSCore.Util.Math.isPointInPolygon(r, i[0], !0, .1)
    }))
}
return i
} {

const o = t.getPhysicalLights();
if (0   == =  o.length) return !0;
const i = .4;
let n = !0;
const {

    position: r,
    height: a
} = e;
if (r  &&  a) {

    let t, a = i / 2;
    t = e.type   == =  HSCore.Model.LightTypeEnum.FlatLight ? Math.max(e.size.length, e.size.width) / 2 : .3, a  +=  t;
    const s = new THREE.Vector2(r.x, r.y);
    n = !o.some((e => {

        const t = e.getPosition(),
        o = new THREE.Vector2(t.x, t.y).sub(s).length();
        if (o < i) return !0;
        const n = e.getSize();
        return o < a + Math.max(n.x, n.y) / 2
    }))
}
return n
}
}
getDefaultHeight(e) {

    const t = e.getCeilingHeight();
    return t - i.CommonOptions.defaultGapToCeiling > i.CommonOptions.defaultHeight ? i.CommonOptions.defaultHeight : t - i.CommonOptions.defaultGapToCeiling
}
getDefaultLight(e, t, o) {

    const i = e.getPosition(),
    n = this.getDefaultHeight(t);
    let r = 1300,
    a = 6500,
    s = HSConstants.RenderLight.SPOT_LIGHT_NUM_5;
    return o.templateKey   == =  HSConstants.Render.TEMPLATE_NAME_V3.NATURE_3  &&  (r = HSConstants.RenderLight.NATURE_3_SPOT_INTENSITY, a = HSConstants.RenderLight.NATURE_3_SPOT_TEMPERATURE, s = HSConstants.RenderLight.FILL_LIGHT_NUM_2), o.templateKey   == =  HSConstants.Render.TEMPLATE_NAME_V3.NIGHT  &&  (r = HSConstants.RenderLight.NIGHT_SPOT_INTENSITY, a = HSConstants.RenderLight.NIGHT_SPOT_TEMPERATURE, s = HSConstants.RenderLight.FILL_LIGHT_NUM_1), o.templateKey   == =  HSConstants.Render.TEMPLATE_NAME_V3.CHILLY_3  &&  (r = HSConstants.RenderLight.CHILLY_3_SPOT_INTENSITY, a = HSConstants.RenderLight.CHILLY_3_SPOT_TEMPERATURE, s = HSConstants.RenderLight.FILL_LIGHT_NUM_2), o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.REALISTIC  &&  o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.GENERAL  ||  (r = HSConstants.RenderLight.REALISTIC_SPOT_INTENSITY, a = HSConstants.RenderLight.REALISTIC_SPOT_TEMPERATURE, s = HSConstants.RenderLight.FILL_LIGHT_NUM_2), {

        type: HSCore.Model.LightTypeEnum.SpotLight,
        temperature: a,
        intensity: r,
        position: i,
        height: n,
        ies: s
    }
}
getClosestEdge(e, t, o) {

    const i = e.getEdges().filter((e => {

        const t = e.p1.clone().sub(e.p0).normalize();
        return Math.abs(t.dot(o)) < .1
    }));
let n, r = 0;
return i.forEach((e => {

    const o = HSCore.Util.Math.closestDistanceToSegment(t, e.p0, e.p1);
    (void 0   == =  r  ||  o < r)  &&  (r = o, n = e)
})), {

closestEdge: n,
distance: r
}
}
}
},
43988: (e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }), t.getAutoSunLightAngles = t.getFocusContentAndOpening = void 0;
const i = o(53557),
n = o(55256);

function r(e) {

    const t = e.XSize / 2,
    o = e.YSize / 2,
    i = e.ZRotation,
    n = {

        x: 0,
        y: 0
    },
r = [{

        x: -t,
        y: -o
    }, {

    x: t,
    y: -o
}, {

x: t,
y: o
}, {

x: -t,
y: o
}].map((t => {

const o = HSCore.Util.Math.rotatePointCW(n, {

    x: t.x,
    y: t.y
}, i);
return o.x  +=  e.x, o.y  +=  e.y, o
})),
a = [];
for (const t of r) a.push(new THREE.Vector3(t.x, t.y, e.z)), a.push(new THREE.Vector3(t.x, t.y, e.z + e.ZLength));
return a
}

function a(e) {

    const t = e.XSize / 2,
    o = e.YSize / 2,
    i = e.ZRotation,
    n = {

        x: 0,
        y: 0
    },
r = [];
for (let e = 0; e  <=  1; e  +=  .2)
for (let i = 0; i  <=  1; i  +=  .2) {

    const n = HSCore.Util.Math.lerp(-t, t, e),
    a = HSCore.Util.Math.lerp(-o, o, i);
    r.push({

        x: n,
        y: a
    })
}
const a = r.map((t => {

    const o = HSCore.Util.Math.rotatePointCW(n, {

        x: t.x,
        y: t.y
    }, i);
return o.x  +=  e.x, o.y  +=  e.y, o
})),
s = [];
for (const t of a) {

    const o = e.z,
    i = e.z + e.ZSize;
    for (let e = 0; e  <=  1; e  +=  .2) {

        const n = HSCore.Util.Math.lerp(o, i, e);
        s.push(new THREE.Vector3(t.x, t.y, n))
    }
}
return s
}

function s(e, t, o) {

    return e > t  &&  e < o
}

function l(e) {

    let t = 0,
    o = 0;
    for (const i of e) t  +=  i.x, o  +=  i.y;
    return t  /=  e.length, o  /=  e.length, new THREE.Vector2(t, o)
}

function c(e) {

    return new THREE.Vector2(Math.cos(e), Math.sin(e)).angle()
}

function d(e, t, o) {

    const i = (new THREE.Vector2).subVectors(e, t),
    n = (new THREE.Vector2).subVectors(e, o);
    return i.dot(n) < 0
}
class h {

    constructor(e, t) {

        this.min = e, this.max = t
    }
lerp(e) {

    return this.min * (1 - e) + this.max * e
}
}

function u(e, t) {

    if (!(0, i.getOpeningLine)(t)) return null;
    const o = (0, i.getOpeningLine)(t);
    if (!o) return null;
    const {

        from: n,
        to: a
    } = o;
let s, l;
for (const t of e) {

    const e = r(t);
    for (const t of e) {

        const e = HSCore.Util.Math.closestDistanceToSegment(t, n, a);
        s = void 0   == =  s ? e : Math.max(e, s), l = void 0   == =  l ? e : Math.min(e, l)
    }
}
return new h(l, s)
}
const g = {

    singleSeat: {

        contentTypes: [HSCatalog.ContentTypeEnum.Chair, HSCatalog.ContentTypeEnum.CoffeTable, "console table", "side table", "freestanding bath"],
        categories: [],
        sunLightSetting: {

            windowPos: 1,
            contentPos: 1,
            windowZPos: 1,
            contentZPos: 1
        }
},
multipleSeat: {

    contentTypes: [HSCatalog.ContentTypeEnum.SingleSeatSofa, HSCatalog.ContentTypeEnum.DoubleSeatSofa, HSCatalog.ContentTypeEnum.MultiSeatSofa, HSCatalog.ContentTypeEnum.Sofa],
    categories: [],
    sunLightSetting: {

        windowPos: 1,
        contentPos: 1,
        windowZPos: 1,
        contentZPos: 1
    }
},
cornerSofa: {

    contentTypes: [HSCatalog.ContentTypeEnum.LeftCornerSofa, HSCatalog.ContentTypeEnum.RightCornerSofa, HSCatalog.ContentTypeEnum.Sofa],
    categories: [],
    sunLightSetting: {

        windowPos: 1,
        contentPos: 1,
        windowZPos: 1,
        contentZPos: 1
    }
},
furiniture: {

    contentType: [HSCatalog.ContentTypeEnum.CustomizedFurniture, HSCatalog.ContentTypeEnum.CustomizedFixedFurniture],
    categories: [],
    sunLightSetting: {

        windowPos: 1,
        contentPos: 1,
        windowZPos: 1,
        contentZPos: 1
    }
},
diningTable: {

    contentTypes: [HSCatalog.ContentTypeEnum.DiningTable, HSCatalog.ContentTypeEnum.DiningTableRound, HSCatalog.ContentTypeEnum.DiningTableSet, HSCatalog.ContentTypeEnum.DiningTableSquare, HSCatalog.ContentTypeEnum.DiningTableRound],
    categories: [],
    sunLightSetting: {

        windowPos: 1,
        contentPos: 1,
        windowZPos: 1,
        contentZPos: 1
    }
},
bed: {

    contentTypes: [HSCatalog.ContentTypeEnum.Bed, "beding"],
    categories: [],
    sunLightSetting: {

        windowPos: 1,
        contentPos: 1,
        windowZPos: 1,
        contentZPos: .6
    }
},
bathroomCabinet: {

    contentTypes: [HSCatalog.ContentTypeEnum.FloorBasedCabinet, HSCatalog.ContentTypeEnum.FloorBasedSingleBasinWithCabinet, HSCatalog.ContentTypeEnum.FloorBasedDoubleBasinWithCabinet, HSCatalog.ContentTypeEnum.SingleVanityWallAttached],
    categories: [],
    sunLightSetting: {

        windowPos: 1,
        contentPos: 1,
        windowZPos: 1,
        contentZPos: 1
    }
},
cabinet: {

    contentTypes: [HSCatalog.ContentTypeEnum.Cabinet, HSCatalog.ContentTypeEnum.StorageUnit, HSCatalog.ContentTypeEnum.FloorBasedStorageUnit, HSCatalog.ContentTypeEnum.Table, HSCatalog.ContentTypeEnum.Armoire, HSCatalog.ContentTypeEnum.CorneredBath, "armoire - L shaped"],
    categories: [],
    sunLightSetting: {

        windowPos: 1,
        contentPos: 1,
        windowZPos: 1,
        contentZPos: 1
    }
},
tvCabinet: {

    contentTypes: [HSCatalog.ContentTypeEnum.FloorBasedMediaUnit, HSCatalog.ContentTypeEnum.FloorBasedCabinet, HSCatalog.ContentTypeEnum.WallAttachedMediaUnit],
    categories: [],
    sunLightSetting: {

        windowPos: 1,
        contentPos: 1,
        windowZPos: 1,
        contentZPos: 1
    }
},
toilet: {

    contentTypes: [HSCatalog.ContentTypeEnum.FloorBasedToilet],
    categories: [],
    sunLightSetting: {

        windowPos: 1,
        contentPos: 1,
        windowZPos: 1,
        contentZPos: 1
    }
}
};

function p(e) {

    return new THREE.Vector3(e.x, e.y, e.z + e.ZSize / 2)
}

function f(e, t, o, n) {

    const r = new Map;

    function a(e, t) {

        const o = HSCore.Util.Math.getDistance(e, t),
        i = e.XSize * e.YSize;
        return 10 - o + Math.sqrt(i)
    }

function s(t) {

    let o, i = 0;
    for (const n of t) {

        const t = a(n, e);
        (!o  ||  i < t)  &&  (o = n, i = t)
    }
return o
}
t.forEach((t => {

    let a;
    a = function (e) {

        const t = e  &&  e.getHost  &&  e.getHost();
        return HSCore.Util.Wall.isOutsideWall(t)
    }(t) ? t : function (e, t, o, n) {

    const r = function (e, t, o) {

        if (assert(e  &&  t, "undefined args", "HSCore.Render"), !e  ||  !t) return [];
        const i = [],
        n = o.geometryManager.getWallRoomsInfo(t).filter((t => t.floor  !=  e)).map((e => e.floor));
        for (const e of n) {

            const t = HSCore.Util.Room.getRoomWalls(e);
            for (const e of t) HSCore.Util.Wall.isOutsideWall(e)  &&  i.push(e)
        }
    return i
}(o, t.getHost(), n),
a = HSCore.Util.Wall.getWallsTransparentOpenings(r),
s = (0, i.getOpeningLine)(t);
if (!s) return null;
const l = (new THREE.Vector2).subVectors(new THREE.Vector2(s.from.x, s.from.y), e).normalize(),
c = (new THREE.Vector2).subVectors(new THREE.Vector2(s.to.x, s.to.y), e).normalize(),
h = [];
for (const t of a) d((new THREE.Vector2).subVectors(t, e).normalize(), l, c)  &&  h.push(t);
return function (e) {

    let t, o = 0;
    for (const i of e) {

        const e = i.XSize * i.ZSize;
        (!t  ||  o < e)  &&  (t = i, o = e)
    }
return t
}(h)
}(e, t, o, n), a  &&  r.set(t, a)
}));
const l = Array.from(r.keys()).filter((e => {

    const t = r.get(e);
    if (t  &&  (new THREE.Vector2).subVectors(t, e).length() < 3) return e
}));
if (!(l.length > 0)) return s(t);
{

    const e = s(l);
    if (e) return r.get(e)
}
}

function m(e) {

    const t = new THREE.Vector3(.2, .2, .2);
    return function (e) {

        const t = [];
        for (const o of e) o instanceof HSCore.Model.Group ? t.push(...o.toFlatMemberList()) : t.push(o);
        return t
    }(HSCore.Util.Content.getContentsInRoom(e)  ||  []).filter((e => !(e.isFlagOn(HSCore.Model.EntityFlagEnum.hidden)  ||  e.isFlagOn(HSCore.Model.EntityFlagEnum.removed)  ||  e.XSize < t.x  &&  e.YSize < t.y  &&  e.ZSize < t.z)))
}
const y = {

    canvas: {

        w: 800,
        h: 600
    },
cropping: {

    h: 600,
    l: 0,
    t: 0,
    w: 800
}
};

function _(e, t, o) {

    if (!e) return null;
    const i = HSCore.Model.RoomTypeEnum,
    n = [i.Bedroom, i.MasterBedroom, i.SecondBedroom, i.KidsRoom, i.ElderlyRoom, i.Library, i.CloakRoom, i.StorageRoom, i.NannyRoom, i.LaundryRoom],
    r = [i.Kitchen],
    a = [i.LivingRoom],
    s = [i.LivingDiningRoom],
    l = e.roomType  ||  function (e) {

        const t = [{

                roomType: HSCore.Model.RoomTypeEnum.Bedroom,
                contentTypes: [HSCatalog.ContentTypeEnum.Bed, "bedding"]
            }];
    for (const o of t)
    for (const t of e)
    if (t.contentType.isTypeOf(o.contentTypes)) return o.roomType
}(t);
return n.includes(l) ? new E(e, t, o) : r.includes(l) ? new M(e, t, o) : a.includes(l) ? new v(e, t, o) : s.includes(l) ? new b(e, t, o) : new P(e, t, o)
}

function C(e, t) {

    return s(e.x, t.left, t.left + t.width)  &&  s(e.y, t.top, t.top + t.height)
}
t.getFocusContentAndOpening = function (e, t, o = y) {

    const n = (0, i.findRoomByCamera)(e, t);
    if (!n) return;
    const r = new S(e, o),
    a = _(n, m(n), r);
    return a ? a.getContentsOpening(t) : void 0
}, t.getAutoSunLightAngles = function (e, t, o, n = y) {

const r = (0, i.findRoomByCamera)(e, t);
if (!r) return;
const a = new S(e, n),
s = _(r, m(r), a);
if (s) switch (o) {

    case HSConstants.Render.TEMPLATE_NAME_V3.VIFA:
    return s.getVifaSunlightAngles(e, t);
    case HSConstants.Render.TEMPLATE_NAME_V3.VIFA_DUSK:
    return s.getDuskSunlightAngles(e, t);
    default:
    return s.getSunlightAngles(e, t)
}
};
class S {

    constructor(e, t) {

        const {

            canvas: o,
            cropping: i
        } = t;
    this.camera = e, this.canvasSize = o;
    const n = o.w / o.h;
    this.threeCamera = function (e, t) {

        const o = new THREE.PerspectiveCamera(e.horizontal_fov, t),
        i = new THREE.Vector2,
        n = new THREE.Vector3;
        o.position.set(e.x, e.z, -e.y), i.subVectors(new THREE.Vector2(e.target_x, e.target_y), new THREE.Vector2(e.x, e.y));
        const r = i.length(),
        a = Math.tan(THREE.Math.degToRad(e.pitch)) * r,
        s = e.type   == =  HSCore.Model.CameraTypeEnum.OrbitView ? e.target_z : e.z + a;
        return o.lookAt(n.set(e.target_x, s, -e.target_y)), o.target = n, o.updateMatrixWorld(!1), e.clip  &&  o.near  ! ==   .001 + e.near ? o.near = .001 + e.near : o.clip  ||  e.near  ==  e.near  ||  (o.near = e.near), o.far = 200, o.updateProjectionMatrix(), o
    }(e, n);
const r = i.l + i.w / 2,
a = i.t + i.h / 2,
s = .8 * Math.min(i.w, i.h);
this.focusBox = new HSCore.Util.BrepBound(r - s / 2, a - s / 2, s, s), this.viewBox = new HSCore.Util.BrepBound(i.l, i.t, i.w, i.h)
}
_getScreenPt(e) {

    const t = (o = e, new THREE.Vector3(o.x, o.z, -o.y)).project(this.threeCamera);
    var o;
    const i = (t.x + 1) / 2,
    n = (1 - t.y) / 2;
    return s(t.z, -1, 1) ? new THREE.Vector2(i * this.canvasSize.w, n * this.canvasSize.h) : null
}
isPointInFocus(e) {

    const t = this._getScreenPt(e);
    return t  &&  C(t, this.focusBox)
}
isPointInView(e) {

    const t = this._getScreenPt(e);
    return t  &&  C(t, this.viewBox)
}
getContentProjectRectInFocus(e) {

    return this._getContentProjectBound(e, this.focusBox)
}
getContentPercentInView(e) {

    const t = a(e);
    return t.filter(this.isPointInView.bind(this)).length / t.length
}
isContentInViewBox(e) {

    const t = p(e);
    return this.isPointInView(t)
}
_getContentProjectBound(e, t) {

    const o = a(e),
    i = new HSCore.Util.BrepBound;
    for (const e of o) {

        const o = this._getScreenPt(e);
        o  &&  C(o, t)  &&  i.appendPoint(o)
    }
return i
}
findLargestContentInFocus(e) {

    let t, o = 0;
    for (const i of e) {

        const e = this.getContentProjectRectInFocus(i);
        if (!e) continue;
        const n = e.width * e.height;
        (!t  ||  o < n)  &&  (t = i, o = n)
    }
return t
}
}
class P {

    constructor(e, t, o) {

        this.room = e, this.contents = t.filter(this._isValidContent, this), this.viewbox = o
    }
_isValidContent(e) {

    const t = [HSCatalog.ContentTypeEnum.Curtain, HSCatalog.ContentTypeEnum.BackgroundWall, HSCatalog.ContentTypeEnum.TelevisionWallAttached, HSCatalog.ContentTypeEnum.DropInSingleKitchenSink, HSCatalog.ContentTypeEnum.DropInDoubleKitchenSink, HSCatalog.ContentTypeEnum.CustomizedFeaturewall, HSCatalog.ContentTypeEnum.Rug, HSCatalog.ContentTypeEnum.Accessory, HSCatalog.ContentTypeEnum.AccessoryOnTopOfOthers, HSCatalog.ContentTypeEnum.Plants, HSCatalog.ContentTypeEnum.Art, HSCatalog.ContentTypeEnum.DeskLamp, HSCatalog.ContentTypeEnum.Wainscot, HSCatalog.ContentTypeEnum.CustomizedWainscot, "computer"];
    return !(e.contentType.isTypeOf(t)  ||  e.z > 1)
}
_getContentsInCamera() {

    const {

        viewbox: e
    } = this;
return this.contents.filter((t => e.isPointInView(p(t))))
}
_getContentsInFocus() {

    const {

        viewbox: e
    } = this;
return this.contents.filter((t => e.isPointInFocus(p(t))))
}
_isPriorityContent(e) {

    const t = [g.bed.contentTypes, g.diningTable.contentTypes, g.multipleSeat.contentTypes];
    for (const o of t)
    if (e.contentType.isTypeOf(o)) return !0;
    return !1
}
_getFocusContents() {

    const e = this._getContentsInCamera(),
    t = e.filter(this._isPriorityContent.bind(this)),
    o = e.filter((e => !t.includes(e))),
    i = this.viewbox.findLargestContentInFocus(t)  ||  this.viewbox.findLargestContentInFocus(o);
    return i ? [i] : []
}
getContentsOpening(e) {

    const t = this._getFocusContents(),
    o = this.room,
    i = this.viewbox.camera,
    n = HSCore.Util.Room.getRoomTransparentOpenings(o);
    let r = t  &&  t.length  &&  new THREE.Vector2(t[0].x, t[0].y);
    return r  ||  (r = new THREE.Vector2(i.target_x, i.target_y)), {

        focusContents: t,
        sunlightOpening: f(r, n, o, e)
    }
}
getContentLightSetting(e) {

    let t;
    for (const o of Object.values(g))
    if (e.contentType.isTypeOf(o.contentTypes)) {

        t = o.sunLightSetting;
        break
    }
return t  ||  {

    windowPos: 1,
    contentPos: 1,
    windowZPos: 1,
    contentZPos: 1
}
}
getSunPos(e, t, o, i) {

    const r = (o.x - t.x) * (e.x - t.x) + (o.y - t.y) * (e.y - t.y),
    a = i.clone().subtract(t).getLength() > i.clone().subtract(o).getLength(),
    s = r / ((o.x - t.x) * (o.x - t.x) + (o.y - t.y) * (o.y - t.y)),
    l = t.x + (o.x - t.x) * s,
    c = t.y + (o.y - t.y) * s;
    let d = new n.Vector2(l, c);
    if (a) {

        const t = o.clone().subtract(d),
        i = e.clone().subtract(d).getLength() / t.getLength(),
        n = t.clone().multiplied(i);
        d = d.clone().add(n)
    } else {

    const o = t.clone().subtract(d),
    i = e.clone().subtract(d).getLength() / o.getLength(),
    n = o.clone().multiplied(i);
    d = d.clone().add(n)
}
return d
}
getVifaSunlightAngles(e, t) {

    const {

        focusContents: o,
        sunlightOpening: r
    } = this.getContentsOpening(t);
if (!r) return {
};
const a = (0, i.getOpeningLine)(r);
if (!a) return {
};
const d = new THREE.Vector2(e.target_x - e.x, e.target_y - e.y),
g = new THREE.Vector2(e.x - r.x, e.y - r.y);
let p = a.pdir,
f = a.from,
m = a.to;
p.dot(g) < 0  &&  (p = a.pdir.clone().negate(), f = a.to, m = a.from);
const y = p.angle(),
_ = d.angle();
let C, S;
if (o  &&  o.length > 0) {

    const t = this.getContentLightSetting(o[0]),
    i = l(o),
    a = u(o, r);
    if (!a) return {
    };
const s = this.getSunPos(new n.Vector2(i.x, i.y), m, f, new n.Vector2(e.x, e.y)),
c = ((a.max < 3 ? 3 : a.max) - a.min) * t.contentPos / 2,
d = (new THREE.Vector2).addVectors(i, p.clone().setLength(c)),
g = (new THREE.Vector2).subVectors(d, s);
C = Math.PI - g.angle();
const y = new h(o[0].z, o[0].z + o[0].ZSize),
_ = new h(r.z, r.z + r.ZSize);
let P = y.lerp(t.contentZPos);
const E = _.lerp(t.windowZPos);
P = Math.min(P, .5 * _.max), S = Math.atan2(E - P, g.length()), S = Math.min(Math.PI / 2, S), S = Math.max(25 * Math.PI / 180, S)
} else {

let e = 0;
const t = THREE.Math.radToDeg(c(_ - y));
e = s(t, 190, 350) ? -1 : s(t, 10, 170) ? 1 : 0, C = -1   == =  e ? Math.PI - y + 30 * Math.PI / 180 : 1   == =  e ? Math.PI - y - 30 * Math.PI / 180 : Math.PI - y, S = 25 * Math.PI / 180
}
return void 0  ! ==   C  &&  void 0  ! ==   S ? {

    horizontalAngle: C,
    heightAngle: S
} : void 0  ! ==   C ? {

horizontalAngle: C
} : void 0  ! ==   S ? {

heightAngle: S
} : {
}
}
getDuskSunlightAngles(e, t) {

    const o = this.room,
    n = HSCore.Util.Room.getRoomTransparentOpenings(o),
    r = f(new THREE.Vector2(this.viewbox.camera.target_x, this.viewbox.camera.target_y), n, o, t);
    if (!r) return {
    };
const a = (0, i.getOpeningLine)(r);
if (!a) return {
};
const l = new THREE.Vector2(e.target_x - e.x, e.target_y - e.y),
d = new THREE.Vector2(e.x - r.x, e.y - r.y);
let h = a.pdir;
h.dot(d) < 0  &&  (h = a.pdir.clone().negate());
const u = h.angle(),
g = l.angle();
let p;
const m = 18 * Math.PI / 180;
let y = 0;
const _ = THREE.Math.radToDeg(c(g - u));
return y = s(_, 190, 350) ? -1 : s(_, 10, 170) ? 1 : 0, p = -1   == =  y ? Math.PI - u + 30 * Math.PI / 180 : 1   == =  y ? Math.PI - u - 30 * Math.PI / 180 : Math.PI - u, void 0  ! ==   p  &&  void 0  ! ==   m ? {

    horizontalAngle: p,
    heightAngle: m
} : void 0  ! ==   p ? {

horizontalAngle: p
} : void 0  ! ==   m ? {

heightAngle: m
} : {
}
}
getSunlightAngles(e, t) {

    const {

        focusContents: o,
        sunlightOpening: n
    } = this.getContentsOpening(t);
if (!n) return {
};
const r = (0, i.getOpeningLine)(n);
if (!r) return {
};
const a = new THREE.Vector2(e.target_x - e.x, e.target_y - e.y),
d = new THREE.Vector2(e.x - n.x, e.y - n.y);
let g = r.pdir,
p = r.from,
f = r.to;
g.dot(d) < 0  &&  (g = r.pdir.clone().negate(), p = r.to, f = r.from);
const m = g.angle(),
y = a.angle();
let _ = 0;
const C = THREE.Math.radToDeg(c(y - m));
let S, P;
if (_ = s(C, 190, 350) ? -1 : s(C, 10, 170) ? 1 : 0, o  &&  o.length > 0) {

    const e = this.getContentLightSetting(o[0]),
    t = l(o),
    i = u(o, n);
    if (!i) return {
    };
0   == =  _  &&  (_ = HSCore.Util.Math.isPoint2dLeft(t, n, new THREE.Vector2(n.x + g.x, n.y + g.y)) ? 1 : -1);
const r = HSCore.Util.Math.getLerpPoint(f, p, (e.windowPos * _ + 1) / 2),
a = (i.max - i.min) * e.contentPos / 2,
s = (new THREE.Vector2).addVectors(t, g.clone().setLength(a)),
c = (new THREE.Vector2).subVectors(s, r);
S = Math.PI - c.angle();
const d = new h(o[0].z, o[0].z + o[0].ZSize),
m = new h(n.z, n.z + n.ZSize);
let y = d.lerp(e.contentZPos);
const C = m.lerp(e.windowZPos);
y = Math.min(y, .5 * m.max), P = Math.atan2(C - y, c.length()), P = Math.min(Math.PI / 2, P), P = Math.max(25 * Math.PI / 180, P)
} else S = -1   == =  _ ? Math.PI - m + 30 * Math.PI / 180 : 1   == =  _ ? Math.PI - m - 30 * Math.PI / 180 : Math.PI - m, P = 25 * Math.PI / 180;
return void 0  ! ==   S  &&  void 0  ! ==   P ? {

    horizontalAngle: S,
    heightAngle: P
} : void 0  ! ==   S ? {

horizontalAngle: S
} : void 0  ! ==   P ? {

heightAngle: P
} : {
}
}
}
class E extends P {

    _getFocusContents() {

        const e = [HSCatalog.ContentTypeEnum.Bed, "bedding"],
        t = [];
        for (const o of this.contents) o.contentType.isTypeOf(e)  &&  this.viewbox.getContentPercentInView(o) > .5  &&  t.push(o);
        const o = this.viewbox.findLargestContentInFocus(t);
        return o ? [o] : super._getFocusContents()
    }
}
class M extends P {

    _getFocusContents() {

        const e = this._getContentsInCamera(),
        t = this.viewbox.findLargestContentInFocus(e);
        if (t) {

            const o = [];
            o.push(t);
            for (const i of e) i.contentType.isTypeOf(t.contentType._types)  &&  t  ! ==   i  &&  o.push(i);
            return o
        }
    return []
}
}
class v extends P {

}
class b extends P {

}
},
48230: (e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    });
const i = o(42288);
class n extends i.default {

    _compute(e, t, o, i) {

        if (t.isCeilingFaceHidden()) return [];
        const n = e.getPosition(),
        r = this.getDefaultHeight(t),
        a = [],
        s = e.frontForwardVec,
        l = s.clone().rotateAround({

            x: 0,
            y: 0
        }, THREE.Math.degToRad(90)),
    c = e.getSize(),
    d = 1.5,
    {

        intensity: h,
        temperature: u,
        ies: g
    } = super.getDefaultLight(e, t, o);
if (this._isInCategory(["4909c460-b0f0-4cd1-af59-4898c310f3f5"], e)) {

    const e = new THREE.Vector2(n.x, n.y);
    let i = e.clone().add(l.clone().multiplyScalar(c.x / 2)),
    d = e.clone().sub(l.clone().multiplyScalar(c.x / 2));
    const p = e.clone().add(s.clone().multiplyScalar(c.y / 2)),
    {

        closestEdge: f,
        distance: m
    } = this.getClosestEdge(t, i, l);
if (f  &&  m < .6) {

    const e = .65 - m;
    i = i.sub(l.clone().multiplyScalar(e))
}
if ((o.templateKey   == =  HSConstants.Render.TEMPLATE_NAME_V3.REALISTIC  ||  o.templateKey   == =  HSConstants.Render.TEMPLATE_NAME_V3.GENERAL)  &&  f  &&  m < .9) {

    const e = .65 - m;
    i = i.sub(l.clone().multiplyScalar(e))
}
const y = this.getClosestEdge(t, d, l);
if (y.closestEdge  &&  y.distance < .6) {

    const e = .65 - y.distance;
    d = d.add(l.clone().multiplyScalar(e))
}
if ((o.templateKey   == =  HSConstants.Render.TEMPLATE_NAME_V3.REALISTIC  ||  o.templateKey   == =  HSConstants.Render.TEMPLATE_NAME_V3.GENERAL)  &&  y.closestEdge  &&  y.distance < .9) {

    const e = .65 - y.distance;
    d = d.add(l.clone().multiplyScalar(e))
} [i, d, p].forEach((e => {

const t = {

    type: HSCore.Model.LightTypeEnum.SpotLight,
    temperature: u,
    intensity: h,
    position: e,
    height: r,
    ies: g
};
a.push(t)
}))
} else if (this._isInCategory(["41ac92b5-5f88-46d0-a59a-e1ed31739154"], e)  ||  c.x  >=  d  &&  c.y  >=  d) {

const e = new THREE.Vector2(n.x, n.y);
let t = e.clone().sub(s.clone().multiplyScalar(c.y / 2 - .6));
o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.REALISTIC  &&  o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.GENERAL  ||  (t = e.clone().sub(s.clone().multiplyScalar(c.y / 2 - .9))), [t.clone().add(l.clone().multiplyScalar(c.x / 4)), t.clone().sub(l.clone().multiplyScalar(c.x / 4)), e.clone().add(s.clone().multiplyScalar(c.y / 2))].forEach((e => {

    const t = {

        type: HSCore.Model.LightTypeEnum.SpotLight,
        temperature: u,
        intensity: h,
        position: e,
        height: r,
        ies: g
    };
a.push(t)
}))
} else if (c.x  >=  d  ||  c.y  >=  d) {

const e = new THREE.Vector2(n.x, n.y);
let t, i;
c.x - c.y > .4 ? (t = e.clone().add(l.clone().multiplyScalar(c.x / 2 - .6)), o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.REALISTIC  &&  o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.GENERAL  ||  (t = e.clone().add(l.clone().multiplyScalar(c.x / 2 - .9))), i = e.clone().sub(l.clone().multiplyScalar(c.x / 2))) : (t = e.clone().sub(s.clone().multiplyScalar(c.y / 2 - .6)), o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.REALISTIC  &&  o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.GENERAL  ||  (t = e.clone().sub(s.clone().multiplyScalar(c.y / 2 - .9))), i = e.clone().add(s.clone().multiplyScalar(c.y / 2)));
const d = {

    type: HSCore.Model.LightTypeEnum.SpotLight,
    temperature: u,
    intensity: h,
    position: t,
    height: r,
    ies: g
},
p = {

    type: HSCore.Model.LightTypeEnum.SpotLight,
    temperature: u,
    intensity: h,
    position: i,
    height: r,
    ies: g
};
a.push(d), a.push(p)
} else a.push({

type: HSCore.Model.LightTypeEnum.SpotLight,
temperature: u,
intensity: h,
position: n,
height: r,
ies: g
});
return a
}
}
t.default = n
},
49327: (e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    });
const i = o(42288),
n = o(22777);
class r extends i.default {

    init() {

    }
_interested(e) {

    return !0
}
_compute(e, t, o, i) {

    if (o.templateKey   == =  HSConstants.Render.TEMPLATE_NAME_V3.NIGHT) return [];
    if (t.isCeilingFaceHidden()) return [];
    if (o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.NATURE_3  &&  o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.CHILLY_3  &&  o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.REALISTIC  &&  o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.GENERAL) {

        const e = t.getSubPolygons();
        if (!e  ||  0   == =  e.length) return [];
        const i = t.getCeilingHeight() - n.CommonOptions.defaultGapToCeiling,
        r = [];
        return e.forEach((e => {

            const t = Math.abs(GeLib.PolygonUtils.getArea(e)),
            n = HSCore.Util.Room.getProperCenterPosition(e),
            a = 100 * Math.round(4 * t),
            s = this._buildLineSegments(e);
            let l = 0,
            c = 0;
            s[0].lines.forEach((e => {

                l  +=  Math.abs(e.p1.x - e.p0.x), c  +=  Math.abs(e.p1.y - e.p0.y)
            }));
        const d = new THREE.Vector2(l, c).normalize().angle(),
        h = e.map((e => e.clone().rotateAround({

            x: 0,
            y: 0
        }, d))),
    u = HSCore.Util.Math.getBounds(h),
    g = {

        type: HSCore.Model.LightTypeEnum.FlatLight,
        temperature: o.temperature,
        intensity: a,
        position: n,
        height: i,
        size: {

            width: .15 * u[2],
            length: .15 * u[3]
        },
    ies: void 0,
    XRotation: 0,
    YRotation: 0,
    ZRotation: d
};
r.push(g)
})), r
} {

const e = t.getSubPolygons();
if (!e  ||  0   == =  e.length) return [];
const i = t.getCeilingHeight() - n.CommonOptions.defaultGapToCeiling,
r = [],
a = 6500;
return e.forEach((e => {

    let t = 2e3;
    const n = HSCore.Util.Math.getBounds(e),
    s = n[0],
    l = n[1],
    c = n[2],
    d = n[3];
    let h = .6 < c  &&  c < 1.5  &&  d > 1.5 ? 1 : Math.floor(c / 1.5),
    u = .6 < d  &&  d < 1.5  &&  c > 1.5 ? 1 : Math.floor(d / 1.5),
    g = .5;
    o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.REALISTIC  &&  o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.GENERAL  ||  (t = 15e3, g = .3, h = .7 < c  &&  c < 1.5 ? 1 : Math.floor(c / 1.5), u = .7 < d  &&  d < 1.5 ? 1 : Math.floor(d / 1.5));
    const p = c / h,
    f = d / u,
    m = {

        type: HSCore.Model.LightTypeEnum.FlatLight,
        temperature: a,
        intensity: t,
        position: {

            x: 0,
            y: 0
        },
    height: i,
    size: {

        width: g,
        length: g
    },
ies: void 0,
XRotation: 0,
YRotation: 0,
ZRotation: 0
};
let y = 0;
for (; y < u;) {

    let t = _.cloneDeep(m);
    t.position.y = l + f * (y + .5);
    let o = 0;
    for (; o < h;) {

        t = _.cloneDeep(t), t.position.x = s + p * (o + .5);
        const i = [{

                x: t.position.x - g / 2,
                y: t.position.y - g / 2
            }, {

            x: t.position.x + g / 2,
            y: t.position.y - g / 2
        }, {

        x: t.position.x + g / 2,
        y: t.position.y + g / 2
    }, {

    x: t.position.x - g / 2,
    y: t.position.y + g / 2
}];
HSCore.Util.Math.isPolygonInSidePolygon(i, e, !0)  &&  r.push(t), o  +=  1
}
y  +=  1
}
})), r
}
}
_buildLineSegments(e) {

    const t = [],
    o = e.slice();
    HSCore.Util.Math.isSamePoint(o[0], o[o.length - 1], .01)  ||  o.push(o[0]);
    for (let e = 0; e < o.length - 1; ++e) {

        const i = o[e],
        n = o[e + 1],
        r = new THREE.Vector2(n.x - i.x, n.y - i.y).length();
        r < .01  ||  t.push({

            p0: i,
            p1: n,
            length: r
        })
}
const i = new Map;
t.forEach((e => {

    const t = new THREE.Vector2(e.p1.x - e.p0.x, e.p1.y - e.p0.y);
    t.normalize();
    const o = Array.from(i.keys()).find((e => Math.abs(1 - Math.abs(e.dot(t))) < .01));
    if (o) {

        const n = i.get(o);
        n ? n.lines.push(e) : i.set(t, {

            lines: [e],
            totalLength: 0
        })
} else i.set(t, {

lines: [e],
totalLength: 0
})
}));
const n = Array.from(i.values());
return n.forEach((e => {

    e.totalLength = e.lines.reduce(((e, t) => e + t.length), 0)
})), n.sort(((e, t) => t.totalLength - e.totalLength)), n
}
_isValid(e, t, o) {

    if (o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.NATURE_3  &&  o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.CHILLY_3  &&  o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.REALISTIC  &&  o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.GENERAL) return super._isValid(e, t, o);
    let i = [];
    if (i = t.getPhysicalLights().filter((e => e.contentType()  &&  e.contentType().isTypeOf(HSConstants.RenderLight.CELLING_LIGHTING_CONTENT_TYPES))), o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.REALISTIC  &&  o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.GENERAL  ||  (i = t.getPhysicalLights().filter((e => e.contentType()  &&  e.contentType().isTypeOf(HSConstants.RenderLight.CELLING_LIGHTING_WITHOUT_DOWNLIGHT_CONTENT_TYPES)))), 0   == =  i.length) return !0;
    let n = !0;
    const {

        position: r
    } = e;
if (r) {

    const t = new THREE.Vector2(r.x, r.y);
    n = !i.some((o => {

        const i = o.getPosition(),
        n = o.getSize();
        return new THREE.Vector2(i.x, i.y).sub(t).length() < e.size.length / 2 + Math.max(n.x, n.y) / 2
    }))
}
return n
}
}
t.default = r
},
51455: function (e, t, o) {

    var i = this  &&  this.__createBinding  ||  (Object.create ? function (e, t, o, i) {

        void 0   == =  i  &&  (i = o);
        var n = Object.getOwnPropertyDescriptor(t, o);
        n  &&  !("get" in n ? !t.__esModule : n.writable  ||  n.configurable)  ||  (n = {

            enumerable: !0,
            get: function () {

                return t[o]
            }
    }), Object.defineProperty(e, i, n)
} : function (e, t, o, i) {

void 0   == =  i  &&  (i = o), e[i] = t[o]
}),
n = this  &&  this.__exportStar  ||  function (e, t) {

    for (var o in e) "default"   == =  o  ||  Object.prototype.hasOwnProperty.call(t, o)  ||  i(t, e, o)
};
Object.defineProperty(t, "__esModule", {

    value: !0
}), n(o(71373), t)
},
53557: (e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }), t.findRoomByCamera = t.roomPolygon = t.getOpeningLine = void 0;
const i = o(62615);

function n(e, t) {

    const o = t.geometryManager.getGeometryObject(e.id);
    if (o) return o.provider.getFacePath(e)
}
t.getOpeningLine = function (e) {

    const t = e.getHost();
    if (!(t instanceof HSCore.Model.Wall  &&  t.verify())) return null;
    const o = HSCore.Doc.getDocManager().geometryManager.getWallInfo(t),
    i = t.getTangent(.5);
    o  &&  o.reversed  &&  i.reverse();
    const n = i.normalized().multiply(e.XSize / 2);
    return {

        from: n.added(e),
        to: n.reversed().added(e),
        pdir: new THREE.Vector2(-i.y, i.x)
    }
}, t.roomPolygon = n, t.findRoomByCamera = function (e, t, o) {

let r;
const a = o => {

    if (r) return;
    const i = new THREE.Vector3(e.x, e.y, e.z);
    if (e) {

        const t = new THREE.Vector3(e.target_x - e.x, e.target_y - e.y, e.target_z  ||  e.z - e.z);
        t.setLength(e.near  ||  .1), i.add(t)
    }
const a = n(o, t);
a  &&  HSCore.Util.Math.isPointInPolygon(i, a)  &&  (r = o)
},
s = (e, o) => {

    if (r) return;
    const i = n(e, t);
    HSCore.Util.Math.isPointInPolygon(o, i)  &&  (r = e)
};
if (o ? o.forEachFloorSlab((e => {

    const t = e.getFaces(i.SlabFaceType.top);
    Object.values(t).filter((e => e instanceof HSCore.Model.Floor)).forEach((e => {

        a(e)
    }))
})) : t.forEachRoom((e => {

a(e)
})), !r  &&  void 0  ! ==   e.target_x  &&  void 0  ! ==   e.target_y) {

const n = new THREE.Vector3(e.target_x, e.target_y, 0);
o ? o.forEachFloorSlab((e => {

    const t = e.getFaces(i.SlabFaceType.top);
    Object.values(t).filter((e => e instanceof HSCore.Model.Floor)).forEach((e => {

        s(e, n)
    }))
})) : t.forEachRoom((e => {

s(e, n)
}))
}
return r
}
},
54006: (e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }), t.getContentRelateLight = t.LightRoomIdVisitor = t.VrayLightFactory = t.VrayLightSphere = t.VrayLightDome = t.VrayLightEllipse = t.VrayLightRectangle = t.VrayLightVirtualArea = t.FurnitureSpotLight = t.FurnitureLight = t.VrayLightAceray = t.VrayLightIESMax = t.VraySunLight = t.VrayLightMesh = t.VrayLight = t.VrayTypeNameEnum = t.VrayTypeEnum = void 0;
const i = o(53557);
var n, r, a;
! function (e) {

    e.VrayLightIESMax = "VrayLightIESMax", e.VraySunLight = "VraySunLight", e.VrayLightAceray = "VrayLightAceray", e.VrayLightRectangle = "VrayLightRectangle", e.VrayLightEllipse = "VrayLightEllipse", e.VrayLightSphere = "VrayLightSphere", e.VrayLightMesh = "VrayLightMesh", e.VrayLightDome = "VrayLightDome", e.FurnitureLight = "FurnitureLight", e.FurnitureSpotLight = "FurnitureSpotLight"
}(n = t.VrayTypeEnum  ||  (t.VrayTypeEnum = {
})),
function (e) {

    e.VrayLightIESMax = "VRayIES", e.VrayLightAceray = "AceraySpotLight", e.VraySunLight = "VraySun", e.VrayLightDome = "VrayLightDome", e.FurnitureLight = "FurnitureLight", e.FurnitureSpotLight = "FurnitureSpotLight", e.VrayLightRectangle = "VRayLight", e.VrayLightSphere = "VRayLight", e.VrayLightMesh = "VRayLight", e.VrayLightEllipse = "VRayLight"
}(r = t.VrayTypeNameEnum  ||  (t.VrayTypeNameEnum = {
})),
function (e) {

    e[e.AreaFlat = 0] = "AreaFlat", e[e.FORBID_FLAG = 1] = "FORBID_FLAG", e[e.Sphere = 2] = "Sphere", e[e.Mesh = 3] = "Mesh", e[e.AreaEllipse = 4] = "AreaEllipse"
}(a  ||  (a = {
}));
const s = "light type error",
l = e => [e[0], e[2], -e[1]],
c = [255, 255, 255, 255],
d = [0, 0, 0],
h = [4330.105591, 8660.266281, 2499.994698],
u = [0, 0, 0],
g = [0, 0, 0, 1],
p = [1, 1, 1],
f = "none";
class m {

    constructor(e, t, o) {

        this.nodeType = t, this.uid = `${
            e
        }/${
        m.DefaultLightIdType
    }`, this.roomId = f, this.volumeLight = !!o.volumeLight
}
getIndex() {

    return this.uid.split("/")[0]
}
toLightJson() {

    return {

        uid: this.uid,
        nodeType: this.nodeType,
        roomId: this.roomId,
        volumeLight: this.volumeLight
    }
}
}
t.VrayLight = m, m.DefaultLightIdType = "light";
class y extends m {

    constructor(e, t) {

        super(e, r.VrayLightMesh, t);
        let o = Number.parseInt(t.temperature, 10);
        o = isNaN(o) ? 3500 : o;
        let i = Number.parseInt(t.intensity, 10);
        i = isNaN(i) ? 4e4 : i, this.color = o, this.intensity = i, this.meshRef = t.meshRef  ||  "", this.entityId = t.entityId  ||  "", this.close = t.close  ||  !1, this.rgb = t.rgb
    }
toLightJson() {

    const e = super.toLightJson();
    return Object.assign(e, {

        color_temperature: this.color,
        multiplier: this.intensity,
        ref: this.meshRef,
        entityId: this.entityId,
        pos: u,
        rot: g,
        scale: p,
        DoubleSided: !0,
        invisible: !1,
        type: a.Mesh,
        units: 1,
        enabled: !this.close,
        rgb: this.rgb
    })
}
}
t.VrayLightMesh = y;
class _ extends m {

    constructor(e, t = {
    }) {

    super(e, r.VraySunLight, t), this.filterColor = void 0  ! ==   t.filterColor ? t.filterColor : c;
    const o = Number.parseFloat(t.intensity);
    this.intensity = isNaN(o) ? .1 : o, this.position = l(t.position  ||  h), this.target = t.target  ||  d, this.sizeMultiplier = t.sizeMultiplier  ||  6
}
toLightJson() {

    const e = super.toLightJson();
    return Object.assign(e, {

        src_position: this.position,
        target_position: this.target,
        filter_Color: this.filterColor,
        intensity_multiplier: this.intensity,
        turbidity: 2,
        size_multiplier: this.sizeMultiplier,
        sky_model: 0,
        enabled: !0
    })
}
}
t.VraySunLight = _;
class C extends m {

    constructor(e, t, o = r.VrayLightIESMax) {

        super(e, o, t), this.sourceContentType = void 0, this.position = l([t.x, t.y, t.z]);
        const {

            XRotation: i,
            YRotation: n,
            ZRotation: a
        } = t;
    this.direction = l(t.rotationPoint(0, 0, -1, i, n, a)), this.upVector = l(t.rotationPoint(0, 1, 0, i, n, a)), this.color = Number.parseInt(t.temperature, 10), this.power = Number.parseFloat(t.intensity), this.ies_file = t.IES, this.iesUrl = t.iesUrl, this.isPublicIES = t.isPublicIES, this.rgb = t.rgb, this.affectSpecular = !!t.affectSpecular, this.intensity = Number.parseFloat(t.intensity), this.close = t.close, this.sourceContentType = t.sourceContentType
}
toLightJson() {

    var e;
    const t = super.toLightJson();
    return Object.assign(t, {

        src_position: this.position,
        direction: this.direction,
        up_vector: this.upVector,
        color_temperature: this.color,
        multiplier: this.intensity,
        ies_file: this.ies_file,
        iesUrl: this.iesUrl,
        isPublicIES: this.isPublicIES,
        power: this.power,
        enabled: !this.close,
        rgb: this.rgb,
        affectSpecular: this.affectSpecular,
        sourceContentType: null   == =  (e = this.sourceContentType)  ||  void 0   == =  e ? void 0 : e.getTypeString()
    })
}
}
t.VrayLightIESMax = C;
class S extends C {

    constructor(e, t) {

        super(e, t, r.VrayLightAceray), this.nearAttenuationStart = t.nearAttenuationStart, this.nearAttenuationEnd = t.nearAttenuationEnd, this.farAttenuationStart = t.farAttenuationStart, this.farAttenuationEnd = t.farAttenuationEnd, this.hotspotAngle = t.hotspotAngle, this.falloffAngle = t.falloffAngle
    }
toLightJson() {

    const e = super.toLightJson();
    return delete e.ies_file, delete e.iesUrl, delete e.isPublicIES, Object.assign(e, {

        nearAttenuationStart: this.nearAttenuationStart,
        nearAttenuationEnd: this.nearAttenuationEnd,
        farAttenuationStart: this.farAttenuationStart,
        farAttenuationEnd: this.farAttenuationEnd,
        hotspotAngle: this.hotspotAngle,
        falloffAngle: this.falloffAngle
    })
}
}
t.VrayLightAceray = S;
class P extends m {

    constructor(e, t) {

        super(e, r.FurnitureLight, t), this.temperature = Number.parseInt(t.temperature, 10), this.intensity = Number.parseFloat(t.intensity), this.entityId = t.entityId  ||  "", this.close = !!t.close, this.rgb = t.rgb, this.affectSpecular = !!t.affectSpecular, this.intensityScale = t.intensityScale, this.isAssembly = !!t.isAssembly
    }
toLightJson() {

    const e = super.toLightJson();
    return Object.assign(e, {

        temperature: this.temperature,
        intensity: this.intensity,
        instanceid: this.entityId,
        units: 1,
        rgb: this.rgb,
        enabled: !this.close,
        affectSpecular: this.affectSpecular,
        affectReflections: this.affectSpecular,
        intensityScale: this.intensityScale,
        isAssembly: this.isAssembly
    })
}
}
t.FurnitureLight = P;
class E extends m {

    constructor(e, t) {

        super(e, r.FurnitureSpotLight, t), this.temperature = Number.parseInt(t.temperature, 10), this.intensity = Number.parseFloat(t.intensity), this.entityId = t.entityId  ||  "", this.ies_file = t.IES  ||  "", this.iesUrl = t.iesUrl  ||  "", this.isPublicIES = t.isPublicIES, this.close = !!t.close, this.rgb = t.rgb, this.affectSpecular = !!t.affectSpecular, this.intensityScale = t.intensityScale, this.iesRotations = t.iesRotations
    }
toLightJson() {

    const e = super.toLightJson();
    return Object.assign(e, {

        temperature: this.temperature,
        intensity: this.intensity,
        instanceid: this.entityId,
        ies_file: this.ies_file,
        iesUrl: this.iesUrl,
        isPublicIES: this.isPublicIES,
        units: 1,
        enabled: !this.close,
        rgb: this.rgb,
        affectSpecular: this.affectSpecular,
        affectReflections: this.affectSpecular,
        intensityScale: this.intensityScale,
        direction: this.iesRotations  &&  this.iesRotations.length > 0 ? this.iesRotations[0].targetDir : void 0
    })
}
}
t.FurnitureSpotLight = E;
class M extends m {

    constructor(e, t, o, i) {

        super(e, o, i), this.sourceContentType = void 0, this.vrayType = t;
        const n = Number.parseInt(i.temperature, 10);
        this.color = isNaN(n) ? 8700 : n;
        const r = Number.parseFloat(i.intensity);
        this.intensity = isNaN(r) ? 8e4 : r, this.position = l([i.x, i.y, i.z]);
        const {

            XRotation: a,
            YRotation: s,
            ZRotation: c
        } = i;
    this.direction = l(i.rotationPoint(0, 0, -1, a, s, c)), this.upVector = l(i.rotationPoint(0, 1, 0, a, s, c)), this.doubleSided = i.double_flat  ||  !1, this.u_size = i.width, this.v_size = i.height, this.skylightPortal = !!i.skylightPortal, this.rgb = i.rgb, this.affectSpecular = !!i.affectSpecular, this.close = i.close, this.sourceContentType = i.sourceContentType, this.renderVisible = !!i.renderVisible
}
toLightJson() {

    var e;
    const t = super.toLightJson();
    return Object.assign(t, {

        src_position: this.position,
        direction: this.direction,
        up_vector: this.upVector,
        color_temperature: this.color,
        multiplier: this.intensity,
        DoubleSided: this.doubleSided,
        skylightPortal: this.skylightPortal,
        size0: this.u_size,
        size1: this.v_size,
        type: this.vrayType,
        enabled: !this.close,
        units: 1,
        rgb: this.rgb,
        affectSpecular: this.affectSpecular,
        affectReflections: !1,
        sourceContentType: null   == =  (e = this.sourceContentType)  ||  void 0   == =  e ? void 0 : e.getTypeString(),
        renderVisible: this.renderVisible
    })
}
}
t.VrayLightVirtualArea = M;
class v extends M {

    constructor(e, t) {

        super(e, a.AreaFlat, r.VrayLightRectangle, t)
    }
}
t.VrayLightRectangle = v;
class b extends M {

    constructor(e, t) {

        super(e, a.AreaEllipse, r.VrayLightEllipse, t)
    }
}
t.VrayLightEllipse = b;
class T extends m {

    constructor(e, t) {

        super(e, r.VrayLightDome, t), this.intensity = t.intensity, this.textureTemperature = t.textureTemperature, this.affectSpecular = !!t.affectSpecular, this.affectDiffuse = !!t.affectDiffuse, this.close = t.close, this.textureType = t.textureType, this.castShadow = t.castShadow
    }
toLightJson() {

    const e = super.toLightJson();
    return Object.assign(e, {

        textureTemperature: this.textureTemperature,
        multiplier: this.intensity,
        enabled: !this.close,
        units: 0,
        affectSpecular: this.affectSpecular,
        affectDiffuse: this.affectDiffuse,
        textureType: this.textureType,
        castShadow: this.castShadow
    })
}
}
t.VrayLightDome = T;
class x extends m {

    constructor(e, t) {

        super(e, r.VrayLightSphere, t), this.sourceContentType = void 0, this.position = l([t.x, t.y, t.z]), this.color = Number.parseInt(t.temperature, 10), this.intensity = Number.parseFloat(t.intensity), this.radius = t.radius, this.rgb = t.rgb, this.affectSpecular = !!t.affectSpecular, this.close = t.close, this.sourceContentType = t.sourceContentType
    }
toLightJson() {

    var e;
    const t = super.toLightJson();
    return Object.assign(t, {

        position: this.position,
        color_temperature: this.color,
        multiplier: this.intensity,
        size0: this.radius,
        units: 1,
        type: a.Sphere,
        invisible: !0,
        rgb: this.rgb,
        affectSpecular: this.affectSpecular,
        affectReflections: this.affectSpecular,
        enabled: !this.close,
        sourceContentType: null   == =  (e = this.sourceContentType)  ||  void 0   == =  e ? void 0 : e.getTypeString()
    })
}
}
t.VrayLightSphere = x, t.VrayLightFactory = class {

    constructor() {

        this.index = 1e5
    }
build(e, t) {

    let o = null;
    switch (e) {

        case n.VrayLightRectangle:
        o = new v(this.index, t);
        break;
        case n.VrayLightEllipse:
        o = new b(this.index, t);
        break;
        case n.VraySunLight:
        o = new _(this.index, t);
        break;
        case n.VrayLightMesh:
        o = new y(this.index, t);
        break;
        case n.VrayLightSphere:
        o = new x(this.index, t);
        break;
        case n.VrayLightIESMax:
        o = new C(this.index, t);
        break;
        case n.VrayLightAceray:
        o = new S(this.index, t);
        break;
        case n.FurnitureLight:
        o = new P(this.index, t);
        break;
        case n.FurnitureSpotLight:
        o = new E(this.index, t);
        break;
        case n.VrayLightDome:
        o = new T(this.index, t);
        break;
        default:
        throw new Error(s)
    }
return ++this.index, o
}
resetIndex(e = 1e5) {

    this.index = e
}
};
class I {

    static visit(e, t, o) {

        if (e instanceof _) e.roomId = f;
        else if (e instanceof x) e.roomId = I.getRoomIdOfPoint(new THREE.Vector2(e.position[0], -e.position[2]), o);
        else if (e instanceof y  ||  e instanceof P  ||  e instanceof E) e.roomId = t  ||  f;
        else if (e instanceof C) e.roomId = I.getRoomIdOfPoint(new THREE.Vector2(e.position[0], -e.position[2]), o);
        else {

            if (!(e instanceof M)) throw new Error(s);
            e.skylightPortal ? e.roomId = t ? `${
                t.roomType  ||  f
            }-${
            t.ID
        }` : f : e.roomId = I.getRoomIdOfPoint(new THREE.Vector2(e.position[0], -e.position[2]), o)
}
}
static getRoomIdOfPoint(e, t) {

    let o;
    return t.forEachRoom((n => {

        if (o) return;
        const r = (0, i.roomPolygon)(n, t);
        HSCore.Util.Math.isPointInPolygon(e, r)  &&  (o = `${
            n.roomType  ||  f
        }-${
        n.ID
    }`)
})), o  ||  f
}
}
t.LightRoomIdVisitor = I, t.getContentRelateLight = function (e, t, o) {

    const i = t ? o.lightgroups[t] : void 0;
    return i ? i.members.filter((t => e   == =  t.contentID)) : []
}
},
55256: t => {

    t.exports = e
},
60032: (e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    });
const i = o(42288);
class n extends i.default {

    _compute(e, t, o, i) {

        if (t.isCeilingFaceHidden()) return [];
        const n = e.getPosition(),
        r = this.getDefaultHeight(t),
        {

            intensity: a,
            temperature: s,
            ies: l
        } = super.getDefaultLight(e, t, o),
    c = this._adjustPosition(n, t, -.75)  ||  n;
    return [{

            type: HSCore.Model.LightTypeEnum.SpotLight,
            temperature: s,
            intensity: a,
            position: c,
            height: r,
            ies: l
        }]
}
}
t.default = n
},
62615: (e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }), t.SlabFaceType = t.SunlightOption = t.Content = t.RoomTypeEnum = t.Floorplan = t.LightTypeEnum = t.Light = t.LightGroup = t.LightGroupTemplateEnum = t.LightGroupEmptyTemplateEnum = void 0;
var o = HSCore.Model.LightGroupEmptyTemplateEnum;
t.LightGroupEmptyTemplateEnum = o;
var i = HSCore.Model.LightGroupTemplateEnum;
t.LightGroupTemplateEnum = i;
var n = HSCore.Model.LightGroup;
t.LightGroup = n;
var r = HSCore.Model.Light;
t.Light = r;
var a = HSCore.Model.LightTypeEnum;
t.LightTypeEnum = a;
var s = HSCore.Model.Floorplan;
t.Floorplan = s;
var l = HSCore.Model.RoomTypeEnum;
t.RoomTypeEnum = l;
var c = HSCore.Model.Content;
t.Content = c;
var d = HSCore.Model.SlabFaceType;
t.SlabFaceType = d;
var h = HSCore.Model.SunlightOption;
t.SunlightOption = h
},
65406: (e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }), t.VrayLightExporter = t.VrayTypeNameEnum = t.getDefaultSunlightForTemplate = t.getTemplateV3Property = t.syncLightGroup = t.isAppliedEmptyTemplate = t.isEmptyTemplate = t.isAppliedTemplateV3 = t.isTemplateV3 = t.findRoomByCamera = void 0;
const i = o(53557);
Object.defineProperty(t, "findRoomByCamera", {

    enumerable: !0,
    get: function () {

        return i.findRoomByCamera
    }
});
const n = o(34991);
Object.defineProperty(t, "isTemplateV3", {

    enumerable: !0,
    get: function () {

        return n.isTemplateV3
    }
}), Object.defineProperty(t, "isAppliedTemplateV3", {

enumerable: !0,
get: function () {

    return n.isAppliedTemplateV3
}
}), Object.defineProperty(t, "isEmptyTemplate", {

enumerable: !0,
get: function () {

    return n.isEmptyTemplate
}
}), Object.defineProperty(t, "isAppliedEmptyTemplate", {

enumerable: !0,
get: function () {

    return n.isAppliedEmptyTemplate
}
}), Object.defineProperty(t, "syncLightGroup", {

enumerable: !0,
get: function () {

    return n.syncLightGroup
}
}), Object.defineProperty(t, "getTemplateV3Property", {

enumerable: !0,
get: function () {

    return n.getTemplateV3Property
}
}), Object.defineProperty(t, "getDefaultSunlightForTemplate", {

enumerable: !0,
get: function () {

    return n.getDefaultSunlightForTemplate
}
});
const r = o(54006);
Object.defineProperty(t, "VrayTypeNameEnum", {

    enumerable: !0,
    get: function () {

        return r.VrayTypeNameEnum
    }
});
const a = o(54006);
t.VrayLightExporter = a
},
71373: (e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }), t.IntelligentLightsUtil = t.LightSetConfig = t.SunlightUtil = t.DefaultSunlightOptions = t.ChangeableDefaultSunlightParams = t.ExportLights = t.getAutoSunLightAngles = t.IParsedFgiResult = t.FgiParser = t.Util = t.ExportSceneData = void 0;
const i = o(86587);
Object.defineProperty(t, "ExportSceneData", {

    enumerable: !0,
    get: function () {

        return i.ExportSceneData
    }
});
const n = o(4464);
Object.defineProperty(t, "FgiParser", {

    enumerable: !0,
    get: function () {

        return n.FgiParser
    }
}), Object.defineProperty(t, "IParsedFgiResult", {

enumerable: !0,
get: function () {

    return n.IParsedFgiResult
}
});
const r = o(43988);
Object.defineProperty(t, "getAutoSunLightAngles", {

    enumerable: !0,
    get: function () {

        return r.getAutoSunLightAngles
    }
});
const a = o(86918);
Object.defineProperty(t, "ExportLights", {

    enumerable: !0,
    get: function () {

        return a.ExportLights
    }
});
const s = o(95810);
Object.defineProperty(t, "ChangeableDefaultSunlightParams", {

    enumerable: !0,
    get: function () {

        return s.ChangeableDefaultSunlightParams
    }
}), Object.defineProperty(t, "DefaultSunlightOptions", {

enumerable: !0,
get: function () {

    return s.DefaultSunlightOptions
}
}), Object.defineProperty(t, "SunlightUtil", {

enumerable: !0,
get: function () {

    return s.SunlightUtil
}
});
const l = o(38222);
t.LightSetConfig = l;
const c = o(95223);
Object.defineProperty(t, "IntelligentLightsUtil", {

    enumerable: !0,
    get: function () {

        return c.IntelligentLightsUtil
    }
});
const d = o(65406);
t.Util = d
},
79900: (e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    });
const i = o(42288);
class n extends i.default {

    _compute(e, t, o, i) {

        if (t.isCeilingFaceHidden()) return [];
        const n = e.getPosition(),
        r = this.getDefaultHeight(t),
        a = e.frontForwardVec,
        s = e.getSize(),
        {

            intensity: l,
            temperature: c,
            ies: d
        } = super.getDefaultLight(e, t, o),
    h = new THREE.Vector2(n.x, n.y);
    return h.add(a.clone().multiplyScalar(s.y / 2)), [{

            type: HSCore.Model.LightTypeEnum.SpotLight,
            temperature: c,
            position: h,
            height: r,
            ies: d,
            intensity: l
        }]
}
}
t.default = n
},
79957: (e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    });
const i = o(42288),
n = o(22777),
r = o(3442),
a = o(34991);
class s extends i.default {

    _compute(e, t, o, i) {

        if (t.isCeilingFaceHidden()) return [];
        const r = this._getContents(e),
        s = [];
        return r.forEach((e => {

            const i = e.getPosition(),
            r = e.frontForwardVec,
            l = e.getSize(),
            c = e.getHost();
            if (c  &&  c instanceof HSCore.Model.Wall) {

                const e = {

                    x: c.from.x,
                    y: c.from.y
                },
            t = {

                x: c.to.x,
                y: c.to.y
            },
        o = HSCore.Util.Math.getPerpendicularIntersect(i, e, t);
        new THREE.Vector2(i.x - o.x, i.y - o.y).dot(r) < 0  &&  r.negate()
    }
let d = i.z + l.z + .5;
const h = t.getCeilingHeight();
d > h - n.CommonOptions.defaultGapToCeiling  &&  (d = h - n.CommonOptions.defaultGapToCeiling);
const u = new THREE.Vector2(i.x, i.y);
if (u.add(r.clone().multiplyScalar(.3)), (0, a.isTemplateV3)(o.templateKey)) {

    const e = i.z + l.z / 2;
    if (e < h / 3 * 2) return;
    const t = {

        x: 0,
        y: 0,
        z: 0,
        XRotation: 0,
        YRotation: 0,
        ZRotation: 0
    },
n = THREE.Math.radToDeg(Math.atan(.3 / (d - e)));
HSCore.Util.Content.rotateAroundWorldAxis(t, new THREE.Vector3(1, 0, 0), n);
const a = 90 - THREE.Math.radToDeg(r.angle());
HSCore.Util.Content.rotateAroundWorldAxis(t, new THREE.Vector3(0, 0, 1), a);
let c = 1500;
const g = 5500;
o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.REALISTIC  &&  o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.GENERAL  ||  (c = HSConstants.RenderLight.REALISTIC_DECORATE_SPOT_INTENSITY);
const p = {

    type: HSCore.Model.LightTypeEnum.SpotLight,
    temperature: g,
    intensity: c,
    position: u,
    height: d,
    ies: HSConstants.RenderLight.SPOT_LIGHT_NUM_4,
    XRotation: t.XRotation,
    YRotation: t.YRotation,
    ZRotation: t.ZRotation
};
s.push(p)
} else {

const e = -r.angle(),
t = 2 * Math.PI - THREE.Math.degToRad(10),
i = {

    type: HSCore.Model.LightTypeEnum.SpotLight,
    temperature: o.temperature,
    intensity: 1300,
    position: u,
    height: d,
    ies: HSConstants.RenderLight.SPOT_LIGHT_NUM_5,
    XRotation: 0,
    YRotation: t,
    ZRotation: e
};
s.push(i)
}
})), s
}
_getContents(e) {

    const t = o => {

        const i = [];
        if (o instanceof r.LightContentGroup) {

            const o = e.getChildren();
            if (o  &&  Array.isArray(o)) {

                const e = o.map((e => t(e))).flat(2);
                i.push(...e)
            }
    } else i.push(o);
return i
},
o = t(e);
if (o.length < 2) return o;
o.sort(((e, t) => {

    const o = e.getPosition();
    return t.getPosition().z - o.z
}));
const i = [o.shift()];
return o.forEach((e => {

    const t = e.getSize().x,
    o = e.getPosition(),
    n = new THREE.Vector2(o.x, o.y);
    i.find((e => {

        const o = e.getSize().x,
        {

            x: i,
            y: r
        } = e.getPosition();
    return 2 * new THREE.Vector2(i, r).sub(n).length() + .2 < t + o
}))  ||  i.push(e)
})), i
}
}
t.default = s
},
81455: (e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    });
const i = o(42288);
class n extends i.default {

    _compute(e, t, o, i) {

        if (t.isCeilingFaceHidden()) return [];
        const n = e.getPosition(),
        r = this.getDefaultHeight(t),
        a = e.getSize(),
        s = Math.max(a.x, a.y),
        l = e.getRotation(),
        {

            intensity: c,
            temperature: d,
            ies: h
        } = super.getDefaultLight(e, t, o),
    u = [{

            type: HSCore.Model.LightTypeEnum.SpotLight,
            temperature: d,
            intensity: c,
            position: n,
            height: r,
            ies: h
        }];
if (s  >=  2) {

    let e, o = s / 2 - .35;
    o = s  <=  3.8 ? s / 2 - .35 : (s - .7) / 4, e = a.x > a.y ? new THREE.Vector2(1, 0) : new THREE.Vector2(0, 1), Math.abs(l % 180) > 5  &&  e.rotateAround(new THREE.Vector2(0, 0), Math.PI * (l % 180) / 180);
    const i = new THREE.Vector2(n.x, n.y),
    g = i.clone().add(e.clone().multiplyScalar(o));
    let p = this._adjustPosition(g, t, -.75)  ||  g;
    const f = Object.assign(Object.assign({
    }, n), p),
m = i.clone().sub(e.clone().multiplyScalar(o));
p = this._adjustPosition(m, t, -.75)  ||  m;
const y = Object.assign(Object.assign({
}, n), p),
_ = {

    type: HSCore.Model.LightTypeEnum.SpotLight,
    temperature: d,
    intensity: c,
    position: f,
    height: r,
    ies: h
},
C = {

    type: HSCore.Model.LightTypeEnum.SpotLight,
    temperature: d,
    intensity: c,
    position: y,
    height: r,
    ies: h
};
u.push(_), u.push(C)
}
if (s > 3.8) {

    let e;
    const o = (s - .7) / 2;
    e = a.x > a.y ? new THREE.Vector2(1, 0) : new THREE.Vector2(0, 1), Math.abs(l % 180) > 5  &&  e.rotateAround(new THREE.Vector2(0, 0), Math.PI * (l % 180) / 180);
    const i = new THREE.Vector2(n.x, n.y),
    g = i.clone().add(e.clone().multiplyScalar(o));
    let p = this._adjustPosition(g, t, -.75)  ||  g;
    const f = Object.assign(Object.assign({
    }, n), p),
m = i.clone().sub(e.clone().multiplyScalar(o));
p = this._adjustPosition(m, t, -.75)  ||  m;
const y = Object.assign(Object.assign({
}, n), p),
_ = {

    type: HSCore.Model.LightTypeEnum.SpotLight,
    temperature: d,
    intensity: c,
    position: f,
    height: r,
    ies: h
},
C = {

    type: HSCore.Model.LightTypeEnum.SpotLight,
    temperature: d,
    intensity: c,
    position: y,
    height: r,
    ies: h
};
u.push(_), u.push(C)
}
return u
}
}
t.default = n
},
86587: function (e, t, o) {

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
}), t.ExportSceneData = void 0;
const n = o(43988),
r = o(86918),
a = o(4464);
var s = HSCore.Logger;
class l {

    static getSceneDataAsync(e, t = !1, o = !1) {

        return i(this, void 0, void 0, (function* () {

            let i = yield l.getRenderSceneData(e);
            return i = yield l._fillMaterialDataAsync(i, t), o ? i : JSON.stringify(i)
        }))
}
static _collectGroups(e) {

    const t = new Map;
    return e.forEachGroup((e => {

        if (e instanceof HSCore.Model.Group  &&  e.seekId  &&  "none"  !=  e.seekId) {

            const o = e.members.map((e => e.id));
            t.set(e.id, {

                type: "standardModel",
                jid: e.seekId,
                members: o
            })
    }
})), Array.from(t.values())
}
static _dealPanoConnectInfo(e) {

    e.forEach((e => {

        e.inDoors = e.inDoors.map((e => ({

            ID: e.ID
        }))), e.outDoors = e.outDoors.map((e => ({

        ID: e.ID
    })))
}))
}
static _designOpen(e, t) {

    return i(this, void 0, void 0, (function* () {

        if (t  &&  t.designData  &&  (yield e.openDocument(t.designData, t.designMeta, ""), t.pano)) return HSCore.Util.Pano.getPanosConnectors(t.pano)
    }))
}
static getRenderSceneData(e) {

    return i(this, void 0, void 0, (function* () {

        const t = HSCore.Doc.getDocManager(),
        o = t.activeDocument,
        i = yield l._designOpen(t, e);
        let c = e.parsedFgiResult;
        if (!c) {

            const e = yield t.geometryManager.getAllGraphicsDataAsync(!0, []);
            c = a.FgiParser.parseFgiData(e)
        }
    const {

        materialList: d,
        sceneRoom: h,
        furniture: u,
        mesh: g,
        material: p,
        doors: f,
        meshToRoomIdMap: m,
        skeletons: y
    } = c;
s.console.assert(Boolean(d), "invalid scene data"), i  &&  l._dealPanoConnectInfo(i);
let _ = [];
const {

    unitPos: C,
    unitQuat: S,
    unitScale: P
} = HSCore.Util.Transform.getUnitTransData(), E = o.scene, M = E.activeLayer, v = E.bound, b = v.left, T = v.left + v.width, x = v.top, I = v.top + v.height, w = E.getLayerAltitude(M), D = w + M.getHeight(), H = {

ref: "-1",
pos: Object.values(C),
rot: Object.values(S),
scale: Object.values(P),
room: h  ||  [],
boundingBox: {

    min: [b, w, -x],
    max: [T, D, -I]
}
};
H.room.forEach((e => {

    "non"   == =  e.type  &&  (e.type = "none")
}));
const O = [];
o.snapshots.forEach((e => {

    const t = e.camera,
    i = new THREE.Vector2;
    i.subVectors(new THREE.Vector2(t.target_x, t.target_y), new THREE.Vector2(t.x, t.y));
    const r = Math.tan(THREE.Math.degToRad(t.pitch)) * i.length(),
    a = t.z + r,
    s = new THREE.Vector3(t.target_x - t.x, t.target_y - t.y, a - t.z),
    l = (new THREE.Vector3).crossVectors(s, new THREE.Vector3(0, 0, 1)),
    c = (new THREE.Vector3).crossVectors(l, s);
    c.normalize();
    const d = o.renderOptions.currentTemplate.name,
    h = (0, n.getAutoSunLightAngles)(t, o, d);
    O.push({

        pos: [t.x, t.z, -t.y],
        target: [t.target_x, a, -t.target_y],
        up: [c.x, c.z, -c.y],
        near: t.near  ||  .1,
        far: t.far  ||  200,
        fov: t.horizontal_fov,
        name: "",
        thumbnail: e.thumbnail,
        sunLightAngles: h
    })
}));
const L = r.ExportLights.exportAliRenderParameters(o, e, g, m);
L.allLights  &&  (_ = _.concat(L.allLights));
const F = [];
Object.values(o.contents).forEach((e => {

    e.isFlagOn(HSCore.Model.ContentFlagEnum.uepointflag)  &&  F.push(e.id)
}));
const R = o.skybox,
A = {

    uid: o.designMetadata.get("designId"),
    jobid: "",
    design_version: o.designMetadata.get("designVersion")  ||  "",
    code_version: "0.12",
    north_vector: [0, 1, 0],
    furniture: u,
    mesh: g,
    material: p,
    lights: _,
    extension: {

        door: f,
        outdoor: "",
        pano: [],
        mini_map: {

            svg: void 0
        },
    perspective_view: {
    },
area: [],
panoconnect: i,
snapshots: O,
temperature: o.renderOptions.temperature,
skybox: HSCore.Util.Skybox.getSkyboxData(R),
vrayToUeContents: F
},
scene: H,
skeletons: y,
groups: l._collectGroups(o),
materialList: Array.from(d  ||  [])
};
if (e.isUsePengpai) {

    const e = o.designMetadata.get("pengpaiParams");
    e  &&  (A.extension.pengpaiParams = e)
}
return A
}))
}
static _fillMaterialDataAsync(e, t = !1) {

    return i(this, void 0, void 0, (function* () {

        const o = e.materialList;
        if (!o  ||  !o.length) return e;
        const i = t => {

            const o = new Map;
            for (const e in t) o.set(e, t[e]);
            e.material.forEach((e => {

                if (o.has(e.jid)) {

                    const t = o.get(e.jid);
                    t.renderpara  &&  (e.hsMaterialParameter = t.renderpara), t.contentType  &&  t.contentType._types  &&  (e.contentType = t.contentType._types, t.contentType.isTypeOf(HSCatalog.ContentTypeEnum.Paint)  &&  (e.colorMode = HSCore.Material.ColorModeEnum.color))
                }
            if ("string"  ==  typeof e.texture) {

                const t = e.texture.indexOf("?"); - 1  !=  t  &&  (e.texture = e.texture.substring(0, t))
            }
        if ("string"  ==  typeof e.normaltexture) {

            const t = e.normaltexture.indexOf("?"); - 1  !=  t  &&  (e.normaltexture = e.normaltexture.substring(0, t))
        }
}))
};
let n = {
};
try {

    if (t) {

        const e = [];
        for (let t = 0, i = o.length; t < i; t  +=  10) e.push(o.slice(t, t + 10));
        const t = e.map((e => HSCatalog.Manager.instance().getProductsBySeekIds(e, !0))),
        r = yield Promise.all(t);
        for (const e of r) Object.keys(e).forEach((t => {

            n[t] = e[t]
        }));
    i(n)
} else n = yield HSCatalog.Manager.instance().getProductsBySeekIds(o, !0), i(n)
} catch (e) {

s.console.error(e)
}
return e
}))
}
}
t.ExportSceneData = l
},
86753: (e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    });
const i = o(42288),
n = o(34991);
class r extends i.default {

    _compute(e, t, o, i) {

        if (t.isCeilingFaceHidden()) return [];
        if ((0, n.isTemplateV3)(o.templateKey)) {

            const i = (0, n.getLightInfo)(e.getContents()[0].metadata.extension);
            let r = i ? i.temperature : o.temperature;
            o.templateKey  ==  HSConstants.Render.TEMPLATE_NAME_V3.NIGHT  &&  (r = 5500);
            const a = [],
            s = e.getPosition(),
            l = e.getRotation(),
            c = s.z - .1;
            if (c < t.getCeilingHeight() / 2) return [];
            const d = {

                width: e.getSize().x / 2,
                length: e.getSize().y / 2
            },
        h = 4500,
        u = {

            type: HSCore.Model.LightTypeEnum.FlatLight,
            temperature: r,
            intensity: h,
            position: s,
            height: c,
            size: d,
            ies: void 0,
            XRotation: 0,
            YRotation: 0,
            ZRotation: l
        };
    return a.push(u), a
}
return []
}
_isValid(e, t, o) {

    return !0
}
}
t.default = r
},
86918: (e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }), t.ExportLights = void 0;
const i = o(8130),
n = o(43988),
r = o(54006),
a = o(95223),
s = o(53557),
l = o(34991),
c = o(95810),
d = o(62615);
var h = HSCore.Logger;
const u = "6500",
g = new r.VrayLightFactory;
t.ExportLights = {

    getWindows(e, t, o) {

        const i = [];
        for (let t = 0; t < e.length; ++t) {

            const o = e[t];
            if (o instanceof HSCore.Model.Opening  ||  o instanceof HSCore.Model.Parametrization.WindowHole) {

                if (o instanceof HSCore.Model.Door  &&  !HSCore.Util.Opening.isTransparentDoor(o)) continue;
                i.push(e[t])
            }
    }
let n;
const r = [];
if (!o.active_camera) return i;
for (let e = 0; e < i.length; ++e) {

    let t;
    n = i[e];
    const o = n.getHost();
    o instanceof HSCore.Model.Wall  &&  (t = o), t  &&  r.push(n)
}
return r
},
getAngle(e, t) {

    const o = t.x - e.x,
    i = t.y - e.y;
    if (0   == =  o) return i > 0 ? 90 : 270;
    let n = 180 * Math.atan(i / o) / Math.PI;
    return o < 0  &&  i > 0  ||  o < 0  &&  i < 0 ? n  +=  180 : o > 0  &&  i < 0  &&  (n  +=  360), n
},
isOpening: e => e instanceof HSCore.Model.Window  ||  e instanceof HSCore.Model.Door  ||  e instanceof HSCore.Model.Hole,
forEachDesignRooms(e, t) {

    Object.values(e.scene.layers).forEach((e => {

        Object.values(e.floorSlabs).forEach((e => {

            Object.values(e.faces.top).forEach((e => {

                t  &&  t(e)
            }))
    }))
}))
},
addSkyLight(e, t) {

    const o = (e, t, o, i, n, r) => {

        i = THREE.Math.degToRad(i), n = THREE.Math.degToRad(n), r = THREE.Math.degToRad(r);
        const a = new THREE.Vector3(e, t, o),
        s = new THREE.Matrix4,
        l = new THREE.Matrix4;
        return l.multiply(s.makeRotationZ(r)), s.identity(), l.multiply(s.makeRotationY(n)), s.identity(), l.multiply(s.makeRotationX(i)), a.applyMatrix4(l), [a.x, a.y, a.z].map((e => parseFloat(e.toFixed(5))))
    },
i = [],
n = {
};
t.forEachRoom((e => {

    i.push(e.getOuterLoopPolygon()), e.forEachWall((t => {

        Object.keys(t.openings).forEach((o => {

            const i = t.openings[o];
            i  &&  i.getHost  &&  i.getHost() instanceof HSCore.Model.Wall  &&  (n[o] = {

                open: i,
                room: e
            })
    }))
}))
})), Object.keys(n).forEach((a => {

const {

    open: s,
    room: l
} = n[a], c = s.getHost();
if (!c.verify()) return;
const d = HSCore.Util.Math.rotatePointCW({

    x: 0,
    y: 0
}, c.direction, 90);
d.normalize();
let h = 270 - HSCore.Util.Math.getAngleHorizontaleCCW(c.from, c.to);
const u = {

    x: s.x + -.2 * d.x,
    y: s.y + -.2 * d.y,
    z: s.z + .5 * s.ZSize
};
HSCore.Util.Math.isPointInPolygon(u, l.getOuterLoopPolygon())  &&  (u.x = s.x + .2 * d.x, u.y = s.y + .2 * d.y, h  +=  180, h  >=  360  &&  (h  -=  360));
let p = !1;
for (let e = 0; e < i.length; e++)
if (HSCore.Util.Math.isPointInPolygon(u, i[e])) {

    p = !0;
    break
}
if (!p) {

    const i = g.build(r.VrayTypeEnum.VrayLightRectangle, {

        x: u.x,
        y: u.y,
        z: u.z,
        XRotation: h,
        YRotation: 90,
        ZRotation: 0,
        width: s.ZSize,
        height: s.XSize,
        skylightPortal: !0,
        rotationPoint: o
    });
r.LightRoomIdVisitor.visit(i, l, t);
const n = i.toLightJson();
n.hostInstanceId = s.id, e.push(n)
}
}))
},
addSunLight(e, o, i, a, l, c) {

    if (!o) return;
    let d = e.active_camera;
    if (!d  ||  d.type  ! ==   HSCore.Model.CameraTypeEnum.FirstPerson)
    for (const t of Object.values(e.cameras)) t.type   == =  HSCore.Model.CameraTypeEnum.FirstPerson  &&  (d = t);
    if (!d) return;
    if (!o.sunlight) return;
    const u = o,
    g = !l  &&  u.autoPosition,
    p = (0, s.findRoomByCamera)(d, e),
    f = (o, i) => {

        if (g) {

            let e = new THREE.Vector2(i.x - i.target_x, i.y - i.target_y);
            e = HSCore.Util.Math.rotatePointCW({

                x: 0,
                y: 0
            }, e, 45), e.normalize();
        const t = {

            Class: r.VrayTypeEnum.VraySunLight,
            x: 100 * e.x,
            y: 100 * e.y,
            z: 100 / 7 * 4,
            temperature: o.temperature,
            intensity: o.intensity,
            targetX: 0,
            targetY: 0,
            targetZ: 0
        };
    a.push(t)
} else {

const i = t.ExportLights.calculateSunPos(e, o),
n = {

    Class: r.VrayTypeEnum.VraySunLight,
    x: 100 * i.x,
    y: 100 * i.y,
    z: 100 * i.z,
    temperature: o.temperature,
    intensity: o.intensity,
    targetX: 0,
    targetY: 0,
    targetZ: 0
};
a.push(n)
}
};
if (p)
if ((p.roomInfo ? p.roomInfo.faces : []).find((e => e.openings.length > 0  ||  e.parametricOpenings.length > 0)))
if (g)
if (i) {

    const o = (0, n.getAutoSunLightAngles)(d, e, c, i)  ||  {
    },
s = t.ExportLights.calculateSunPos(e, Object.assign(Object.assign({
}, u), o));
if (c   == =  HSConstants.Render.TEMPLATE_NAME_V3.VIFA) {

    const e = {

        Class: r.VrayTypeEnum.VraySunLight,
        x: 100 * s.x,
        y: 100 * s.y,
        z: 100 * s.z,
        temperature: u.temperature,
        intensity: u.intensity,
        targetX: d.target_x,
        targetY: d.target_y,
        targetZ: 0
    };
a.push(e)
} else {

const e = {

    Class: r.VrayTypeEnum.VraySunLight,
    x: d.target_x + 100 * s.x,
    y: d.target_y + 100 * s.y,
    z: 100 * s.z,
    temperature: u.temperature,
    intensity: u.intensity,
    targetX: d.target_x,
    targetY: d.target_y,
    targetZ: 0
};
a.push(e)
}
} else {

const o = HSCore.Util.Room.getRoomOpenings(p),
i = t.ExportLights.getWindows(o, p, e);
try {

    const o = t.ExportLights._autoSunlightV1(d, i, u, e);
    a.push(o)
} catch (e) {

h.console.log("export auto sun light error")
}
}
else {

    const o = t.ExportLights.calculateSunPos(e, u),
    i = {

        Class: r.VrayTypeEnum.VraySunLight,
        x: d.target_x + 100 * o.x,
        y: d.target_y + 100 * o.y,
        z: 100 * o.z,
        temperature: u.temperature,
        intensity: u.intensity,
        targetX: d.target_x,
        targetY: d.target_y,
        targetZ: 0
    };
a.push(i)
} else f(u, d);
else f(u, d)
},
addBandLight(e, t, o, i, n) {

    const a = ["LightBand", "Cabinet/LightBand"];
    t.filter((e => a.includes(e.type))).forEach((t => {

        const a = e.lightGroupId;
        let s = (0, r.getContentRelateLight)(t.constructid, a, n);
        s.length < 1  &&  (s = (e => {

            const t = [];
            let o = n.getEntityById(e);
            if (o  ||  n.scene.getCustomizedPms().forEach((t => {

                for (const i of t.getAllChildren())
                if (i.id   == =  e) return void (o = i)
            })), o instanceof HSCore.Model.CustomizedModel  ||  o instanceof HSCore.Model.CustomizedPMInstanceModel  ||  o instanceof HSCore.Model.NCustomizedFeatureModel) {

            const e = o.getLightBandBottomProjection();
            null  ==  e  ||  e.forEach(((e, i) => {

                const n = ((e, t, o, i = !1) => {

                    const n = t.create(o);
                    n.intensity = i ? HSCore.Model.MeshLight.defaultIntensity : 1500, n.contentID = e.ID;
                    const r = HSCore.Util.Matrix3DHandler.getGlobalMatrix4(e),
                    a = new THREE.Vector3,
                    s = new THREE.Quaternion,
                    l = new THREE.Vector3(1, 1, 1);
                    r.decompose(a, s, l);
                    const {

                        x: c,
                        y: d,
                        z: h
                    } = a;
                return n.x = c, n.y = d, n.z = h, n.content = e, o  &&  Object.keys(o).forEach((e => {

                    n[e] = o[e]
                })), n
        })(o, HSCore.Model.MeshLight, void 0, !0);
    n.paths = [e], n.bandIndex = void 0  ! ==   e.eleId ? e.eleId : i, t.push(n)
}))
}
return t
})(t.constructid));
let l = s.find((e => e.bandIndex   == =  t.lightBandIndex  ||  -1   == =  e.bandIndex));
if (l  &&  l.close) return;
let c = l ? l.rgb : void 0;
if ("Cabinet/LightBand"   == =  t.type) {

    const e = a ? n.lightgroups[a] : void 0,
    o = n.getEntityById(t.constructid);
    if (e  &&  e.members  &&  e.members.length > 0  &&  o  &&  o.parents) {

        const t = Object.keys(o.parents),
        i = o.parents[t[0]];
        l = e.members.find((e => i.id   == =  e.contentID)), c = l ? l.rgb : c
    }
}
if (l  &&  l.close) return;
let d, h = l ? l.temperature : void 0;
if (!h) {

    const t = a ? n.lightgroups[a] : void 0;
    h = t ? t.temperature : e.options ? e.options.temperature : 4e3
}
l instanceof HSCore.Model.PhysicalLight ? d = Math.round(l.intensity) : l  &&  (d = Math.round(l.intensity * l.getLength())), l  ||  "Cabinet/LightBand"  ! ==   t.type  ||  (d = 500), l  &&  "LightBand"   == =  t.type  &&  0   == =  d  &&  (d = 500), "LightBand"   == =  t.type  &&  void 0   == =  d  &&  (d = 5e3);
const u = g.build(r.VrayTypeEnum.VrayLightMesh, {

    meshRef: t.uid,
    entityId: t.constructid,
    temperature: h,
    rgb: c,
    intensity: d
});
if (e.hiddenList  &&  e.hiddenList.includes(t.constructid)) {

    const t = u.getIndex();
    e.hiddenList.push(t)
}
r.LightRoomIdVisitor.visit(u, o.get(t.uid), n), i.push(u.toLightJson())
}))
},
_autoSunlightV1(e, o, i, n) {

    const a = new THREE.Vector2(e.target_x, e.target_y);
    let s, l = 360,
    c = null,
    d = 135;
    const h = function (e, t, o) {

        let i = Math.abs(HSCore.Util.Math.lineLineAngleCCW({

            x: 0,
            y: 0
        }, e, t, o));
    for (; i > 360;) i  -=  360;
    return i = Math.min(i, 360 - i), i
};
let u;
for (let t = 0; t < o.length; ++t) {

    const i = o[t];
    let n;
    const r = i.getHost();
    if (r instanceof HSCore.Model.Wall  &&  (n = r), void 0   == =  n) continue;
    u = HSCore.Util.Math.rotatePointCW({

        x: 0,
        y: 0
    }, n.direction, -90), u.normalize();
let g = h(u, e, a);
g = 180 - g, g  <=  l  &&  (l = g, c = u, d = g, s = i, HSCore.Util.Math.getDistance(i, n.from) < HSCore.Util.Math.getDistance(i, n.to)  &&  (d = -d))
}
Math.abs(d) > 90  &&  (d > 90  &&  (d = 180 - d), d < -90  &&  (d = -180 - d)), Math.abs(d) > 45  &&  (d > 45  &&  (d = 45), d < -45  &&  (d = -45));
let g = {

    x: s.x + s.XSize / 2,
    y: s.y
};
g = HSCore.Util.Math.rotatePointCW(s, g, s.rotation);
let p = {

    x: s.x - s.XSize / 2,
    y: s.y
};
p = HSCore.Util.Math.rotatePointCW(s, p, s.rotation);
let f = HSCore.Util.Math.rotatePointCW({

    x: 0,
    y: 0
}, c, d);
f.normalize();
let m = {

    start: {

        x: p.x - 100 * f.x,
        y: p.y - 100 * f.y
    },
to: p
},
y = {

    start: {

        x: g.x - 100 * f.x,
        y: g.y - 100 * f.y
    },
to: g
},
_ = -1e6,
C = -1e6,
S = 1e6,
P = 1e6;
const E = function (e, t, o, i) {

    [e, t, o, i].forEach((e => {

        e.x > _  &&  (_ = e.x), e.y > C  &&  (C = e.y), e.x < S  &&  (S = e.x), e.y < P  &&  (P = e.y)
    }))
};
E(m.start, m.to, y.start, y.to);
const M = function (e, t, o) {

    if (void 0  ! ==   e  &&  e.x  >=  S  &&  e.x  <=  _  &&  e.y  >=  P  &&  e.y  <=  C) {

        const e = h(u, t.from, o),
        i = h(u, t.to, o),
        n = Math.abs(e) > Math.abs(i) ? i : e;
        if (Math.abs(n) > Math.abs(d)) return;
        d = n, f = HSCore.Util.Math.rotatePointCW({

            x: 0,
            y: 0
        }, c, d), f.normalize(), m = {

        start: {

            x: p.x - 100 * f.x,
            y: p.y - 100 * f.y
        },
    to: p
}, y = {

start: {

    x: g.x - 100 * f.x,
    y: g.y - 100 * f.y
},
to: g
}, E(m.start, m.to, y.start, y.to)
}
},
v = function (e) {

    return Math.abs(e) < 1e-5
};
return t.ExportLights.forEachDesignRooms(n, (e => {

    void 0  ! ==   e  &&  "Balcony"  ! ==   e.roomType  &&  "Hallway"  ! ==   e.roomType  &&  HSCore.Util.Room.getRoomWalls(e).forEach((e => {

        const t = n.global_wall_height3d * e.length / 3;
        let o = 0;
        if (Object.keys(e.openings).forEach((t => {

            const i = e.openings[t];
            o  +=  i.XSize * i.ZSize
        })), e.height3d < n.global_wall_height3d  &&  (o  +=  e.length * (n.global_wall_height3d - e.height3d)), o > t / 3) return;
    const i = HSCore.Util.Math.rotatePointCW({

        x: 0,
        y: 0
    }, e.direction, -90);
v(i.x - c.x)  &&  v(i.x)  ||  v(i.y - c.y)  &&  v(i.y)  ||  v(i.y / c.y - i.x / c.x)  ||  (M(HSCore.Util.Math.raySegmentIntersection(m.start, m.to, e.from, e.to), e, p), M(HSCore.Util.Math.raySegmentIntersection(y.start, y.to, e.from, e.to), e, g))
}))
})), {

Class: r.VrayTypeEnum.VraySunLight,
x: e.target_x - 100 * f.x,
y: e.target_y - 100 * f.y,
z: 100,
temperature: i.temperature,
intensity: i.intensity,
targetX: e.target_x,
targetY: e.target_y,
targetZ: 0
}
},
calculateSunPos(e, t) {

    let o = new THREE.Vector2(Math.cos(2 * Math.PI - t.horizontalAngle), Math.sin(2 * Math.PI - t.horizontalAngle));
    return o.normalize(), o = new THREE.Vector3(o.x, o.y, Math.tan(t.heightAngle)), o.normalize(), o
},
getSunlightOptions(e, t) {

    let o = {

        sunlight: !1
    };
const i = e.renderOptions,
n = i.isTemplateEnabled,
r = i.templateIsNight,
a = i.currentGroup;
if (n) o = c.SunlightUtil.getDefaultSunlight(t.templateKey, t.hdr), o.sunlight = !r;
else if (a) {

    const {

        lightgroups: t
    } = e, i = t[a];
i  &&  i.sunlightOptions  &&  Object.keys(i.sunlightOptions).length > 0  &&  (o = Object.assign(Object.assign({
}, o), i.sunlightOptions))
}
return o
},
exportAliRenderParameters(e, o, n, s) {

    g.resetIndex();
    const p = [];
    let {

        lightGroupId: f
    } = o;
const {

    viewportOption: m
} = o;
if (!f  &&  (f = o.lightGroupId = e.renderOptions.currentGroup, !o.sunlightOptions)) {

    const {

        lightgroups: t
    } = e, i = t[f];
i  &&  (o.sunlightOptions = i.sunlightOptions, o.sunlight = !!o.sunlightOptions.sunlight)
}
try {

    const y = [],
    _ = o.options  ||  {
    };
if (o.exportLight) {

    let t = !1;
    const i = o.lightGroupId ? e.lightgroups[o.lightGroupId] : void 0;
    if (i  &&  i.appliedTemplate   == =  d.LightGroupEmptyTemplateEnum.Default  &&  (t = !0), i  &&  (0, l.isAppliedTemplateV3)(i.appliedTemplate, !0)  ||  (0, l.isTemplateV3)(_.templateKey)) {

        t = !0;
        const o = e.renderOptions.domeLightData.getVrayLightOption().map((e => g.build(r.VrayTypeEnum.VrayLightDome, e).toLightJson()));
        y.push(...o)
    }
t  ||  this.addSkyLight(y, e), this.addBandLight(o, n, s, y, e)
}
let C = u,
S = !1;
S = o.lightGroupId  &&  e.lightgroups[o.lightGroupId] ? e.lightgroups[o.lightGroupId].appliedTemplate   == =  d.LightGroupTemplateEnum.NORMAL_OUTDOOR : _.templateKey   == =  HSConstants.Render.TEMPLATE_NAME_V3.OUTDOOR;
const P = c.SunlightUtil.getSunlightOptionInExportFormat(o.sunlightOptions  ||  this.getSunlightOptions(e, _));
let E = _.templateKey;
const M = o.lightGroupId ? e.lightgroups[o.lightGroupId] : void 0;
if (M) switch (M.appliedTemplate) {

    case d.LightGroupTemplateEnum.INTELLIGENT_VIFA:
    E = HSConstants.Render.TEMPLATE_NAME_V3.VIFA;
    break;
    case d.LightGroupTemplateEnum.INTELLIGENT_VIFA_DUSK:
    E = HSConstants.Render.TEMPLATE_NAME_V3.VIFA_DUSK
}
t.ExportLights.addSunLight(e, P, m, p, S, E);
const v = p.find((e => e.Class   == =  r.VrayTypeEnum.VraySunLight));
if (v) {

    const t = P,
    o = g.build(r.VrayTypeEnum.VraySunLight, {

        intensity: v.intensity,
        filterColor: (0, i.nearestTemperature)(v.temperature),
        position: [100 * v.x, 100 * v.y, 100 * v.z],
        target: [100 * v.targetX, 100 * v.targetY, 100 * v.targetZ],
        sizeMultiplier: t.sizeMultiplier,
        volumeLight: t.volumeLight
    });
r.LightRoomIdVisitor.visit(o, void 0, e), y.push(o.toLightJson())
}
let b;
const {

    lightgroups: T,
    renderOptions: x
} = e, I = f  &&  T[f];
let w;
if (I) I.members  &&  I.members.length > 0  &&  (b = I.members), I.temperature  &&  (C = I.temperature + ""  ||  u);
else {

    const t = _.templateKey;
    if ((0, l.isTemplateV3)(t)) {

        C = _.temperature;
        const o = x.currentTemplateCache,
        i = (0, l.getTemplateV3Property)(t);
        if (o  &&  o.appliedTemplate   == =  i.appliedName) b = o.members;
        else {

            h.console.warn("Deprecated! RenderSDK not including: " + t);
            const o = (0, l.getTemplateV3Property)(t);
            w = HSCore.Model.LightGroup.create(o.isIntelligent), w.name = "from_template", w.appliedTemplate = o.appliedName;
            const i = c.SunlightUtil.getDefaultSunlight(_.templateKey, _.hdr);
            if (i.sunlight = !0, w.sunlightOptions = i, w.temperature = C, o.isIntelligent) {

                let o = [];
                _  &&  _.presetVirtualLights ? o = _.presetVirtualLights  ||  [] : ((0, l.syncLightGroup)(e, w), o = a.IntelligentLightsUtil.getIntelligentLights({

                    temperature: C,
                    templateKey: t
                }, e, w)), o.forEach((e => {

                w.addMember(e)
            }))
    }
b = w.members
}
}
}
return b  &&  b.forEach((t => {

    let i = null;
    switch (t.type) {

        case d.LightTypeEnum.PointLight:
        i = r.VrayTypeEnum.VrayLightSphere;
        break;
        case d.LightTypeEnum.FlatLight:
        i = r.VrayTypeEnum.VrayLightRectangle;
        break;
        case d.LightTypeEnum.EllipseLight:
        i = r.VrayTypeEnum.VrayLightEllipse;
        break;
        case d.LightTypeEnum.SpotLight:
        i = r.VrayTypeEnum.VrayLightIESMax;
        break;
        case d.LightTypeEnum.AttenuatedSpotLight:
        i = r.VrayTypeEnum.VrayLightAceray;
        break;
        case d.LightTypeEnum.SpotPhysicalLight:
        i = r.VrayTypeEnum.FurnitureSpotLight;
        break;
        case d.LightTypeEnum.PhysicalLight:
        case d.LightTypeEnum.AsmPhysicalLight:
        i = r.VrayTypeEnum.FurnitureLight;
        break;
        case d.LightTypeEnum.MeshLight:
        i = r.VrayTypeEnum.VrayLightMesh;
        break;
        case d.LightTypeEnum.SubGroup:
        case d.LightTypeEnum.AsmSubGroup:
        break;
        default:
        h.console.log("Unknown light type in export: " + t.type)
    }
let n = t.isFlagOff(HSCore.Model.EntityFlagEnum.removed);
if (d.Light.isPhysicalAndMeshLight(t)  &&  (t.attachRealLight(), t.content  &&  t.content.isFlagOn(HSCore.Model.EntityFlagEnum.removed | HSCore.Model.EntityFlagEnum.hidden)  &&  (n = !1)), i  &&  n) {

    const n = _.templateKey,
    a = _.type,
    s = t.getRenderParameters(),
    c = o.lightGroupId ? e.lightgroups[o.lightGroupId] : void 0;
    (c  &&  (0, l.isAppliedTemplateV3)(c.appliedTemplate, !0)  ||  (0, l.isTemplateV3)(n))  &&  ["aerial", "topview"].includes(a)  &&  (s.affectSpecular = !1);
    const d = g.build(i, s);
    r.LightRoomIdVisitor.visit(d, void 0, e), y.push(d.toLightJson())
}
})), w  &&  w.removeAllMembers(), x.clearTemplateCache(), {

allLights: y,
temperature: Number.parseInt(C, 10)
}
} catch (e) {

throw e
}
}
}
},
87067: (e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    });
const i = o(42288);
class n extends i.default {

    _compute(e, t, o, i) {

        if (t.isCeilingFaceHidden()) return [];
        const n = e.getPosition(),
        r = e.frontForwardVec,
        a = e.getSize(),
        s = Math.max(a.x, a.y),
        l = this.getDefaultHeight(t),
        {

            intensity: c,
            temperature: d,
            ies: h
        } = super.getDefaultLight(e, t, o),
    u = new THREE.Vector2(n.x, n.y);
    u.add(r.clone().multiplyScalar(a.y / 2 + .16));
    const g = [];
    if (s < 2) {

        const e = {

            type: HSCore.Model.LightTypeEnum.SpotLight,
            temperature: d,
            intensity: c,
            position: u,
            height: l,
            ies: h
        };
    g.push(e)
} else {

const e = r.clone().rotateAround({

    x: 0,
    y: 0
}, THREE.Math.degToRad(90)),
i = 1;
let a = u.clone().add(e.clone().multiplyScalar(i)),
s = u.clone().sub(e.clone().multiplyScalar(i));
a = this._adjustPosition(a, t, -.5)  ||  a, s = this._adjustPosition(s, t, -.5)  ||  s, o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.REALISTIC  &&  o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.GENERAL  ||  (a = this._adjustPosition(a, t, -.65)  ||  a, s = this._adjustPosition(s, t, -.65)  ||  s);
const p = Object.assign(Object.assign({
}, n), a),
f = Object.assign(Object.assign({
}, n), s),
m = {

    type: HSCore.Model.LightTypeEnum.SpotLight,
    temperature: d,
    intensity: c,
    position: p,
    height: l,
    ies: h
},
y = {

    type: HSCore.Model.LightTypeEnum.SpotLight,
    temperature: d,
    intensity: c,
    position: f,
    height: l,
    ies: h
};
g.push(m), g.push(y)
}
return g
}
}
t.default = n
},
90252: (e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    });
const i = o(42288);
class n extends i.default {

    _compute(e, t, o, i) {

        if (t.isCeilingFaceHidden()) return [];
        const n = e.getPosition(),
        r = this.getDefaultHeight(t),
        a = e.getSize(),
        s = Math.max(a.x, a.y),
        l = e.getRotation(),
        {

            intensity: c,
            temperature: d,
            ies: h
        } = super.getDefaultLight(e, t, o),
    u = [];
    if (s  <=  2) {

        const e = this._adjustPosition(n, t, -.75)  ||  {
        },
    o = Object.assign(Object.assign({
    }, n), e),
i = {

    type: HSCore.Model.LightTypeEnum.SpotLight,
    temperature: d,
    intensity: c,
    position: o,
    height: r,
    ies: h
};
u.push(i)
} else if (s < 3) {

let e, o = s / 4;
e = a.x > a.y ? new THREE.Vector2(1, 0) : new THREE.Vector2(0, 1), Math.abs(l % 180) > 5  &&  e.rotateAround(new THREE.Vector2(0, 0), Math.PI * (l % 180) / 180);
const i = new THREE.Vector2(n.x, n.y),
{

    distance: g
} = this.getClosestEdge(t, i, e);
void 0  ! ==   g  &&  g < .5 + o  &&  (o = g - .5);
const p = i.clone().add(e.clone().multiplyScalar(o));
let f = this._adjustPosition(p, t, -.75)  ||  p;
const m = Object.assign(Object.assign({
}, n), f),
y = i.clone().sub(e.clone().multiplyScalar(o));
f = this._adjustPosition(y, t, -.75)  ||  y;
const _ = Object.assign(Object.assign({
}, n), f),
C = {

    type: HSCore.Model.LightTypeEnum.SpotLight,
    temperature: d,
    intensity: c,
    position: m,
    height: r,
    ies: h
},
S = {

    type: HSCore.Model.LightTypeEnum.SpotLight,
    temperature: d,
    intensity: c,
    position: _,
    height: r,
    ies: h
};
u.push(C), u.push(S)
} else if (s < 3.8) {

let e = this._adjustPosition(n, t, .75)  ||  {
};
const o = Object.assign(Object.assign({
}, n), e),
i = {

    type: HSCore.Model.LightTypeEnum.SpotLight,
    temperature: d,
    intensity: c,
    position: o,
    height: r,
    ies: h
};
let g;
u.push(i);
let p = s / 2 - .35;
g = a.x > a.y ? new THREE.Vector2(1, 0) : new THREE.Vector2(0, 1), Math.abs(l % 180) > 5  &&  g.rotateAround(new THREE.Vector2(0, 0), Math.PI * (l % 180) / 180);
const f = new THREE.Vector2(n.x, n.y),
{

    distance: m
} = this.getClosestEdge(t, f, g);
void 0  ! ==   m  &&  m < .5 + p  &&  (p = m - .5);
const y = f.clone().add(g.clone().multiplyScalar(p));
e = this._adjustPosition(y, t, -.75)  ||  y;
const _ = Object.assign(Object.assign({
}, n), e),
C = f.clone().sub(g.clone().multiplyScalar(p));
e = this._adjustPosition(C, t, -.75)  ||  C;
const S = Object.assign(Object.assign({
}, n), e),
P = {

    type: HSCore.Model.LightTypeEnum.SpotLight,
    temperature: d,
    intensity: c,
    position: _,
    height: r,
    ies: h
},
E = {

    type: HSCore.Model.LightTypeEnum.SpotLight,
    temperature: d,
    intensity: c,
    position: S,
    height: r,
    ies: h
};
u.push(P), u.push(E)
} else {

let e;
e = a.x > a.y ? new THREE.Vector2(1, 0) : new THREE.Vector2(0, 1), Math.abs(l % 180) > 5  &&  e.rotateAround(new THREE.Vector2(0, 0), Math.PI * (l % 180) / 180);
const o = [],
i = (s - .7) / 6,
g = new THREE.Vector2(n.x, n.y),
p = g.clone().add(e.clone().multiplyScalar(i));
o.push(p);
const {

    distance: f
} = this.getClosestEdge(t, g, e);
let m = 3 * i;
void 0  ! ==   f  &&  f < .5 + m  &&  (m = f - .5);
const y = g.clone().add(e.clone().multiplyScalar(m));
o.push(y);
const _ = g.clone().sub(e.clone().multiplyScalar(i));
o.push(_);
const C = g.clone().sub(e.clone().multiplyScalar(m));
o.push(C), o.forEach((e => {

    const t = Object.assign(Object.assign({
    }, n), e),
o = {

    type: HSCore.Model.LightTypeEnum.SpotLight,
    temperature: d,
    intensity: c,
    position: t,
    height: r,
    ies: h
};
u.push(o)
}))
}
return u
}
}
t.default = n
},
92141: (e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    });
const i = o(42288),
n = o(53557),
r = o(34991);
class a extends i.default {

    init() {

    }
_interested(e) {

    return !0
}
_compute(e, t, o, i) {

    if (t.isCeilingFaceHidden()) return [];
    if (!(0, r.isTemplateV3)(o.templateKey)) return [];
    const a = t.getRoomOpenings();
    if (!a  ||  0   == =  a.length) return [];
    const s = [];
    return a.forEach((e => {

        if (i.openingLightMap.has(e)) return;
        if (e.isFlagOn(HSCore.Model.EntityFlagEnum.hidden)) return;
        if (e.isFlagOn(HSCore.Model.EntityFlagEnum.removed)) return;
        const t = e.XLength * e.XScale,
        r = e.YLength * e.YScale,
        a = e.ZLength * e.ZScale,
        l = {

            width: t - .5,
            length: a - .5
        };
    let c = 0;
    e instanceof HSCore.Model.Door  &&  (l.width = t - .2);
    const d = (0, n.getOpeningLine)(e);
    if (!d) return;
    const h = d.pdir;
    if (e instanceof HSCore.Model.Window  ||  e instanceof HSCore.Model.Parametrization.WindowHole) {

        const t = e.getHost();
        if (t  &&  t instanceof HSCore.Model.Wall) {

            const e = t.contents  ||  {
            },
        o = Object.values(e).find((e => e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.Curtain)));
        if (o) {

            c  +=  o.YSize;
            const e = {

                x: o.x,
                y: o.y,
                z: o.z
            },
        t = d.from,
        i = d.to,
        n = HSCore.Util.Math.getPerpendicularIntersect(e, t, i);
        new THREE.Vector2(e.x - n.x, e.y - n.y).dot(h) < 0  &&  h.negate()
    }
}
}
let u = 4e3,
g = 6500;
const p = e instanceof HSCore.Model.Door  ||  e instanceof HSCore.Model.Hole,
f = new THREE.Vector2(e.x, e.y);
f.add(h.setLength(r / 2 + c + .01));
let m = THREE.Math.radToDeg(h.angle());
if (m  +=  90, m > 180  &&  (m  -=  360), t * a < 1) return;
o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.REALISTIC  &&  o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.GENERAL  ||  (u = 6e3), o.templateKey   == =  HSConstants.Render.TEMPLATE_NAME_V3.NIGHT  &&  (u = 500, g = 6500, HSCore.Util.Opening.isOutsideOpening(e)  &&  (g = 8500), (e instanceof HSCore.Model.Door  ||  e instanceof HSCore.Model.Hole)  &&  (u = 2e3)), o.templateKey   == =  HSConstants.Render.TEMPLATE_NAME_V3.CHILLY_3  &&  (g = 6500, HSCore.Util.Opening.isOutsideOpening(e)  &&  (g = 7500));
const y = {

    type: HSCore.Model.LightTypeEnum.FlatLight,
    temperature: g,
    intensity: u,
    position: f,
    height: e.z + a / 2,
    size: l,
    XRotation: 90,
    YRotation: m,
    ZRotation: 0,
    double_flat: p
};
i.openingLightMap.set(e, y), s.push(y)
})), s
}
_isValid(e, t, o) {

    return !0
}
}
t.default = a
},
92674: (e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }), t.ParametricModelFgiParseUtil = void 0, t.ParametricModelFgiParseUtil = class {

    static getFgiParserMeshKey(e, t, o) {

        let i = e;
        const n = HSCore.Doc.getDocManager().activeDocument.getEntityById(t);
        if (n) {

            const e = new HSCore.Model.ParametricModelDecorator(n).getTopLevelModel();
            if (e  &&  (e instanceof HSCore.Model.NCustomizedParametricBackgroundWall  ||  e instanceof HSCore.Model.NCPBackgroundWallUnit  ||  e instanceof HSCore.Model.ParametricCurtain  ||  e instanceof HSCore.Model.ParametricBathroomCabinet)) {

                const t = HSCore.Util.NCustomizedFeatureModel.getVariableNameByMeshName(e, o);
                t  &&  (i = i + "-" + t)
            }
    }
return i
}
}
},
95223: (e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }), t.IntelligentLightsUtil = void 0;
const i = o(22777),
n = o(3442),
r = o(96366),
a = o(17113),
s = o(34991);
var l = HSCore.Logger;
const c = [HSCatalog.ContentTypeEnum.DoubleSeatSofa, HSCatalog.ContentTypeEnum.LeftCornerSofa, HSCatalog.ContentTypeEnum.MultiSeatSofa, HSCatalog.ContentTypeEnum.RightCornerSofa, HSCatalog.ContentTypeEnum.SingleSeatSofa, HSCatalog.ContentTypeEnum.Sofa],
d = [HSCatalog.ContentTypeEnum.BathroomHeaterWithLight, HSCatalog.ContentTypeEnum.PendantLight, HSCatalog.ContentTypeEnum.LightMolding, HSCatalog.ContentTypeEnum.CeilingLight, HSCatalog.ContentTypeEnum.SingleSpotlightCeilingAttached, HSCatalog.ContentTypeEnum.TrackMountedSpotlightCeilingAttached, HSCatalog.ContentTypeEnum.Skylight, HSCatalog.ContentTypeEnum.Downlight, HSCatalog.ContentTypeEnum.SpotLight, HSCatalog.ContentTypeEnum.Lighting];
class h {

    constructor(e) {

        this._interiorEdges = [], this._contents = [], this._groups = [], this._area = 0, this._roomType = "", this._roomID = void 0, this._innerPolygon = [], this._outerPolygon = [], this._height = 0, this._lightContents = [], this._physicalLights = [], this._ceilings = [], this._subPolygons = [], this._openings = [], this._isCeilingFaceHidden = !1, this._holePolygons = [], this._polygon = e;
        const t = e.length;
        this._edges = e.map(((e, o, i) => {

            const n = (o + 1) % t;
            return {

                p0: new THREE.Vector2(e.x, e.y),
                p1: new THREE.Vector2(i[n].x, i[n].y),
                doors: [],
                windows: [],
                holes: [],
                wallIds: []
            }
    }))
}
getLightContents() {

    return this._lightContents
}
setLightContents(e) {

    this._lightContents = e
}
setCeilings(e) {

    this._ceilings = e
}
getPhysicalLights() {

    return this._physicalLights
}
setPhysicalLights(e) {

    this._physicalLights = e
}
getOuterPolygon() {

    return this._outerPolygon.slice()
}
setOuterPolygon(e) {

    this._outerPolygon = e
}
getHolePolygons() {

    return this._holePolygons
}
setHolePolygons(e) {

    this._holePolygons = e
}
getGeometry() {

    return this._polygon
}
setContents(e) {

    this._contents = e
}
getContents() {

    return this._contents
}
setGroups(e) {

    this._groups = e
}
getGroups() {

    return this._groups
}
getInteriorEdges() {

    return this._interiorEdges
}
getEdges() {

    return this._edges
}
getArea() {

    return this._area
}
setArea(e) {

    this._area = e
}
setRoomType(e) {

    this._roomType = e
}
getRoomType() {

    return this._roomType
}
setRoomID(e) {

    this._roomID = e
}
getRoomID() {

    return this._roomID
}
getInnerPolygon() {

    return this._innerPolygon
}
setInnerPolygon(e) {

    this._innerPolygon = e.slice()
}
getRoomHeight() {

    return this._height
}
setRoomHeight(e) {

    this._height = e
}
getCeilingHeight() {

    let e = this._height;
    return this._ceilings  &&  0  ! ==   this._ceilings.length  &&  this._ceilings.forEach((t => {

        !isNaN(t.z)  &&  e > t.z  &&  (e = t.z)
    })), e
}
getSubPolygons() {

    return this._subPolygons
}
setSubPolygons(e) {

    this._subPolygons = e
}
getRoomOpenings() {

    return this._openings
}
setRoomOpenings(e) {

    this._openings = e
}
isCeilingFaceHidden() {

    return this._isCeilingFaceHidden
}
setIsCeilingFaceHidden(e) {

    this._isCeilingFaceHidden = e
}
getLayer() {

    return this._layer
}
setLayer(e) {

    this._layer = e
}
}

function u(e, t) {

    return HSCore.Util.Math.isPointInPolygon({

        x: t.x,
        y: t.y
    }, e, !0, .1)
}
class g {

    static getFloorplanInfo(e, t, o) {

        const r = function (e) {

            const t = {
            },
        {

            scene: o
        } = e,
    i = [];
    o.forEachLayer((o => {

        var n;
        if (!o.isValid()) return;
        let r = [];
        if (o.forEachFloorSlab((e => {

            const t = e.getFaces(HSCore.Model.SlabFaceType.top),
            o = Object.values(t).filter((e => e instanceof HSCore.Model.Floor));
            o  &&  0  ! ==   o.length  &&  (r = r.concat(o))
        })), 0  ! ==   r.length) {

        r.forEach((o => {

            if (!HSCore.Util.Room.isSmallRoom(o)) try {

                const i = function (e, t) {

                    const {

                        geometryManager: o
                    } = t, i = o.getFaceRoomInfo(e);
                if (!i) return null;
                const n = o.getGeometry(e, {

                    includeHoles: !0
                });
            let r, a;
            n ? (r = n.outer, a = n.holes) : (r = e.getOuterLoopPolygon(), a = []);
            const s = HSCore.Util.Math.simplifyPolygon(r.map((e => new HSCore.Util.Math.Vec2(e.x, e.y)))),
            c = [];
            a.forEach((e => {

                c.push(HSCore.Util.Math.simplifyPolygon(e.map((e => new HSCore.Util.Math.Vec2(e.x, e.y)))))
            }));
        const d = new h(s);
        try {

            let e = HSCore.Util.Math.splitConcavePolygon(s);
            if (e  &&  e.length > 1) {

                const t = 1;
                e = e.filter((e => Math.abs(GeLib.PolygonUtils.getArea(e)) > t)), d.setSubPolygons(e)
            }
    } catch (e) {

    l.console.log(e)
}
const g = d.getSubPolygons();
g  &&  0  ! ==   g.length  ||  d.setSubPolygons([d.getGeometry()]), d.setHolePolygons(c), d.setRoomType(e.roomType), d.setRoomID(e.ID);
const p = HSCore.Util.Room.getArea(e);
d.setArea(p);
let f = r;
if (d.setInnerPolygon(r), i.floor  &&  i.floor.outerLoop) {

    const e = i.floor.getOuterLoopPolygon();
    e  &&  0  ! ==   e.length  &&  (d.setOuterPolygon(e), f = d.getOuterPolygon())
}
const m = e.getMaster().getBaseLayer();
d.setRoomHeight(m.height), d.setLayer(m.id);
const y = Object.values(i.floor.contents);
if (i.wallFaces) {

    const {

        faces: e,
        walls: t
    } = i.wallFaces, o = d.getEdges();
t.forEach((e => {

    Object.values(e.contents).forEach((e => {

        (e instanceof HSCore.Model.Door  ||  u(f, e))  &&  y.push(e)
    }))
})), e.forEach((e => {

const t = Object.values(e.contents);
y.push(...t)
}));
const n = e => e.sort(((e, t) => e.range.min - t.range.min));
o.forEach((e => {

    n(e.doors), n(e.windows), n(e.holes)
}))
}
if (d.setIsCeilingFaceHidden(!1), i.ceilingFace) {

    Object.values(i.ceilingFace.contents).forEach((e => {

        u(f, e)  &&  y.push(e)
    }));
const e = !i.ceilingFace.isFlagOff(HSCore.Model.EntityFlagEnum.hidden);
d.setIsCeilingFaceHidden(e)
} else d.setIsCeilingFaceHidden(!0);
const _ = HSCore.Util.Room.findInteriorWallsInRoom(e);
if (_  &&  0  ! ==   _.length) {

    const e = d.getInteriorEdges();
    _.forEach((t => {

        const o = {

            ID: t.ID,
            width: t.width,
            wallType: t.wallType,
            p0: new THREE.Vector3(t.from.x, t.from.y, t.from.z),
            p1: new THREE.Vector3(t.to.x, t.to.y, t.to.z)
        };
    o.contents = Object.keys(t.contents), e.push(o);
    const i = Object.values(t.contents);
    y.push(...i)
}))
}
d.setContents(y);
const C = HSCore.Util.Room.getRoomTransparentOpenings(e);
return d.setRoomOpenings(C), d
}(o, e);
i  &&  (t[o.ID] = i)
} catch (e) {

e instanceof Error  &&  l.console.log(`Extract room (${
    o.roomType
}, roomId: ${
o.ID
}) information failed.\n${
e.stack
}`)
}
}));
try {

    const r = Object.values(t);
    let a = r.map((e => e.getContents())).flat();
    a = Array.from(new Set(a));
    let s = [];
    o.contents  &&  (s = Object.values(o.contents));
    const l = s.filter((e => e instanceof HSCore.Model.Group));
    o.groups  &&  l.push(...Object.values(o.groups)), l.forEach((e => {

        const t = r.find((t => u(t.getGeometry(), e)));
        t  &&  t.getContents().push(e)
    }));
const c = s.filter((e => !a.includes(e))),
d = null   == =  (n = e.scene.getCustomizedPms()[0])  ||  void 0   == =  n ? void 0 : n.getAllChildren().filter((e => {

    var t;
    return !!(null   == =  (t = e.contentType)  ||  void 0   == =  t ? void 0 : t.isTypeOf([HSCatalog.ContentTypeEnum.CustomizedPMInstanceCeiling]))
}));
d  &&  c.push(...d), c.forEach((e => {

    const t = r.find((t => t.getLayer()   == =  e.parent.id  &&  u(t.getGeometry(), e)));
    t ? t.getContents().push(e) : i.push(e)
}))
} catch (e) {

e instanceof Error  &&  l.console.log(`Extract remaining contents information failed.\n${
    e.stack
}`)
}
}
}));
const n = Object.values(t);
try {

    let t = n.map((e => e.getContents())).flat();
    t.push(...i), t = Array.from(new Set(t));
    const o = [];
    e.forEachContent((e => {

        o.push(e)
    })), o.filter((e => !t.includes(e))).forEach((e => {

    const t = n.find((t => u(t.getGeometry(), e)));
    t  &&  t.getContents().push(e)
}))
} catch (e) {

e instanceof Error  &&  l.console.log(`Extract remaining contents information failed.\n${
    e.stack
}`)
}
return n.forEach((e => {

    const t = Array.from(new Set(e.getContents())).filter((e => !e.isFlagOn(HSCore.Model.EntityFlagEnum.hidden)  &&  !e.isFlagOn(HSCore.Model.EntityFlagEnum.removed)));
    e.setContents(t)
})), t
}(e),
a = Object.values(r);
if (0   == =  a.length) return r;
try {

    ! function (e, t, o) {

        if (!o) return;
        const r = ["6260c70b-3149-4830-8626-7ae97706faf5", "62bc9ca0-497d-4c5e-b274-74a60fe7c9c8"],
        a = ["86ac041a-26e3-4843-bc21-26d91b13c6a3"],
        l = [],
        c = [];
        o.members.forEach((e => {

            if (e instanceof HSCore.Model.SpotPhysicalLight  &&  !e.close) {

                const t = function (e) {

                    let t;
                    return !!(e.metadata  &&  e.metadata.categories  &&  Array.isArray(e.metadata.categories)  &&  0  ! ==   e.metadata.categories.length)  &&  (t = e.metadata.categories.slice(), t[0])
                }(e.content);
            t  &&  r.includes(t)  &&  l.push(e), t  &&  a.includes(t)  &&  c.push(e)
        }
})), t.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.REALISTIC  &&  t.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.GENERAL  ||  (l.forEach((e => {

e.intensity = 760
})), c.forEach((e => {

e.intensity = 760
}))), t.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.NATURE_3  &&  t.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.CHILLY_3  ||  (l.forEach((e => {

e.intensity = 1500
})), c.forEach((e => {

e.intensity = 1500
}))), t.templateKey   == =  HSConstants.Render.TEMPLATE_NAME_V3.NIGHT  &&  o.members.forEach((e => {

const t = e.content  &&  e.content.contentType;
t  &&  (t.isTypeOf(HSCatalog.ContentTypeEnum.WallLamp) ? e.intensity < 1e3 ? e.intensity = 1e3 : e.intensity > 1500  &&  (e.intensity = 1500) : t.isTypeOf(HSCatalog.ContentTypeEnum.FloorLamp) ? e.intensity < 1500 ? e.intensity = 1500 : e.intensity > 2e3  &&  (e.intensity = 2e3) : t.isTypeOf(i.RuleConfig.downLight.contentTypes)  &&  (e.temperature = 5500))
}));
const h = o.members.filter((e => (e instanceof HSCore.Model.MeshLight  ||  e instanceof HSCore.Model.PhysicalLight  ||  e instanceof HSCore.Model.SpotPhysicalLight)  &&  !e.close)),
u = [];
if (h.forEach((e => {

    e.content  &&  u.push(e.content)
})), !u  ||  0   == =  u.length) return;
e.forEach((e => {

    const t = e.getContents().filter((e => !(!e.contentType  ||  !e.contentType.isTypeOf(d))  &&  u.includes(e))).map((e => new n.LightContent(e, void 0)));
    e.setPhysicalLights(t)
}));
const g = ["2374eec6-a564-4f13-ba49-df54fe5b01f5", "e7a0801e-7abd-4634-b3bc-8777342d124e", "07df1dad-f651-457d-9595-130131ac3906"];
e.forEach((e => {

    if ((0, s.isTemplateV3)(t.templateKey)) return;
    const i = e.getPhysicalLights().filter((e => {

        const t = e.getCategories();
        return !(!t  ||  0   == =  t.length)  &&  t.some((e => g.includes(e)))
    }));
if (0   == =  i.length) return;
const n = new Map;
i.forEach((e => {

    const t = e.getContents()[0],
    i = o.members.find((e => e.contentID   == =  t.ID));
    i  &&  !i.close  &&  n.set(e, i)
}));
const r = Array.from(n.keys());
if (0   == =  r.length) return;
const a = e.getSubPolygons().filter((e => {

    const t = r.filter((t => HSCore.Util.Math.isPointInPolygon(t.getPosition(), e, !0, .1)));
    if (0   == =  t.length) return !0;
    const o = Math.abs(GeLib.PolygonUtils.getArea(e));
    let i = 400 * Math.round(o);
    i  /=  t.length, t.forEach((e => {

        const t = n.get(e);
        t  &&  t.intensity < i  &&  (t.intensity = i)
    }));
const a = HSCore.Util.Room.getProperCenterPosition(e),
s = new THREE.Vector2(a.x, a.y);
return !r.some((e => {

    const t = e.getPosition();
    return s.clone().sub(t).length() < 1.5
}))
}));
(0, s.isTemplateV3)(t.templateKey)  ||  e.setSubPolygons(a)
}))
}(a, t, o)
} catch (e) {

e instanceof Error  &&  l.console.log(`Compute physical light intensity failed.\n${
    e.stack
}`)
}
try {

    ! function (e, t) {

        const o = Object.values(i.RuleConfig).map((e => e.contentTypes)).flat();
        e.forEach((e => {

            const i = e.getContents(),
            r = i.filter((e => e instanceof HSCore.Model.Group));
            let a = r.filter((e => e.contentType  &&  e.contentType.isTypeOf(o)));
            a = a.filter((e => !e.members.some((e => e.contentType  &&  e.contentType.isTypeOf(c))))), e.setGroups(a);
            const s = [];
            r.forEach((e => {

                a.includes(e)  ||  s.push(...e.members)
            }));
        let l = i.filter((e => !(e instanceof HSCore.Model.Group  ||  t.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.NIGHT  &&  t.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.REALISTIC  &&  t.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.GENERAL  &&  a.some((t => t.members.includes(e))))));
        s.forEach((e => {

            l.includes(e)  ||  l.push(e)
        })), l = l.filter((e => e.contentType  &&  e.contentType.isTypeOf(o))), l = l.filter((e => !(e.metadata  &&  e.metadata.categories  &&  Array.isArray(e.metadata.categories)  &&  e.metadata.categories.includes("5b4dc4ea-d84e-4b21-8cec-f2d090c61275")))), e.setContents(l);
    const d = [];
    l.forEach((e => {

        d.push(new n.LightContent(e, void 0))
    })), t.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.NIGHT  &&  t.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.REALISTIC  &&  t.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.GENERAL  &&  a.forEach((e => {

    if (!e.members  ||  0   == =  e.members.length) return;
    const t = e.members.filter((e => !e.isFlagOn(HSCore.Model.EntityFlagEnum.removed))).map((e => new n.LightContent(e, void 0)));
    t  &&  0  ! ==   t.length  &&  d.push(new n.LightContentGroup(e, t, e.contentType))
})), e.setLightContents(d);
const h = i.filter((e => e instanceof HSCore.Model.NCustomizedParametricCeiling  ||  e instanceof HSCore.Model.CustomizedCeilingModel  ||  e instanceof HSCore.Model.NCustomizedCeilingModel  ||  !(!e.contentType  ||  !e.contentType.isTypeOf([HSCatalog.ContentTypeEnum.CustomizedCeiling, HSCatalog.ContentTypeEnum.CustomizedPMInstanceCeiling, HSCatalog.ContentTypeEnum.SmartCustomizedCeiling, HSCatalog.ContentTypeEnum.ExtrusionCustomizedCeilingModel, HSCatalog.ContentTypeEnum.GypsumCeiling, HSCatalog.ContentTypeEnum.CeilingMolding]))));
e.setCeilings(h)
}))
}(a, t)
} catch (e) {

e instanceof Error  &&  l.console.log(`Build light contents failed.\n${
    e.stack
}`)
}
if (t.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.NIGHT  &&  t.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.REALISTIC  &&  t.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.GENERAL) try {

    ! function (e) {

        e.forEach((e => {

            const t = e.getLightContents(),
            o = t.filter((e => !(e instanceof n.LightContentGroup))),
            i = [HSCatalog.ContentTypeEnum.DiningTable, HSCatalog.ContentTypeEnum.DiningTableRound, HSCatalog.ContentTypeEnum.DiningTableSet, HSCatalog.ContentTypeEnum.DiningTableSquare],
            r = t.filter((e => {

                const t = e.contentType();
                return t  &&  t.isTypeOf(i)
            }));
        if (0  ! ==   r.length) {

            const i = [HSCatalog.ContentTypeEnum.Chair],
            a = function (e, t, o, i) {

                const r = [];
                let a = t.slice();
                return e.forEach((e => {

                    let t = e.getOutline();
                    if (Math.abs(.6) > .01) {

                        const e = HSCore.Util.Collision.OffsetPolygon([t], .6);
                        t = e[0]
                    }
                const o = a.filter((e => {

                    {

                        const o = e.getPosition();
                        if (HSCore.Util.Math.isPointInPolygon(o, t, !0, .001)) return !0
                    }
                return !1
            }));
        0  ! ==   o.length  &&  (e instanceof n.LightContentGroup ? (e.getChildren().push(...o), r.push(e)) : (o.unshift(e), r.push(new n.LightContentGroup(e.getContents()[0], o, void 0))), a = a.filter((e => !o.includes(e))))
    })), r
}(r, o.filter((e => {

const t = e.contentType();
return t  &&  t.isTypeOf(i)
})));
if (0  ! ==   a.length) {

    const o = t.filter((e => !a.includes(e)  &&  !a.some((t => t.getChildren().includes(e)))));
    o.push(...a), e.setLightContents(o)
}
}
}))
}(a)
} catch (e) {

e instanceof Error  &&  l.console.log(`Build contents group failed.\n${
    e.stack
}`)
}
return r
}
static getIntelligentLights(e, t, o) {

    let i;
    try {

        const n = g.getFloorplanInfo(t, e, o);
        i = Object.values(n)
    } catch (e) {

    e instanceof Error  &&  l.console.log(`Extract room information failed.\n${
        e.stack
    }`)
}
if (!i  ||  !Array.isArray(i)  ||  0   == =  i.length) return l.console.log("get floor plan information failed, do check current design is valid or not!"), [];
const n = {
},
s = {

    openingLightMap: new Map
};
try {

    const o = new r.LightingRuleManager(e).getRules();
    i.forEach((i => {

        const r = a.default.createLayoutByType(i.getRoomType()),
        l = t.getEntityById(i.getRoomID()),
        c = HSCore.Util.Layer.getEntityLayer(l);
        let d;
        const h = {

            message: `Get intelligent lighting information for room ${
                i.getRoomType()
            } failed.`,
        stack: void 0
    };
try {

    if (r.init(i, e), d = r.layout(o, s, e), !d) return;
    n[i.getRoomID()] = {

        lights: d,
        layer: c
    }
} catch (e) {

e instanceof Error  &&  (h.stack = `${
    e.stack
}`)
}
d  ||  (n[i.getRoomID()] = {

    lights: [],
    layer: c,
    errMsg: h
})
}))
} catch (e) {

e instanceof Error  &&  l.console.log(`Get intelligent lighting information failed.\n${
    e.stack
}`)
}
const c = [];
try {

    Object.values(n).forEach((e => {

        e.lights.forEach((t => {

            const o = function (e) {

                const {

                    type: t,
                    intensity: o,
                    position: i,
                    height: n,
                    size: r,
                    ies: a,
                    double_flat: s,
                    temperature: l,
                    sourceContentType: c
                } = e, {

                radius: d,
                width: h,
                length: u
            } = r  ||  {
        };
    let g;
    t   == =  HSCore.Model.LightTypeEnum.SpotLight ? (g = HSCore.Model.SpotLight.create(), g.reset(), g.intensity = o, g.IES = a) : t   == =  HSCore.Model.LightTypeEnum.FlatLight ? (g = HSCore.Model.FlatLight.create(), g.reset(), g.intensity = o, g.width = h  ||  1, g.height = u  ||  1) : (g = HSCore.Model.PointLight.create(), g.radius = d  ||  .2, g.intensity = o), g.x = i.x, g.y = i.y, g.z = n, g.double_flat = s, g.temperature = l, g.sourceContentType = c;
    const {

        XRotation: p,
        YRotation: f,
        ZRotation: m
    } = e;
return p  &&  (g.XRotation = p), f  &&  (g.YRotation = f), m  &&  (g.ZRotation = m), g
}(t);
o  &&  (e.layer  &&  e.layer.addChild(o), c.push(o))
}))
}))
} catch (e) {

e instanceof Error  &&  l.console.log(`Create new virtual lights failed.\n${
    e.stack
}`)
}
return c
}
}
t.IntelligentLightsUtil = g
},
95810: (e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }), t.SunlightUtil = t.DefaultSunlightOptions = void 0, t.DefaultSunlightOptions = new HSCore.Model.SunlightOption.Params;
const o = {

    [HSConstants.Render.TEMPERATURE_NAME.NATURE_3]: {

        intensity: .1
    },
[HSConstants.Render.TEMPERATURE_NAME.REALISTIC]: {

    intensity: .04
},
[HSConstants.Render.TEMPERATURE_NAME.CHILLY_3]: {

    intensity: .1
},
[HSConstants.Render.TEMPERATURE_NAME.OUTDOOR]: {

    intensity: .1
},
[HSConstants.Render.TEMPERATURE_NAME.NIGHT]: {

    sunlight: !1,
    intensity: 0
},
[HSConstants.Render.TEMPERATURE_NAME.NIGHT_WARM]: {

    sunlight: !1,
    intensity: 0
},
[HSConstants.Render.TEMPERATURE_NAME.NIGHT_WARMWHITE]: {

    sunlight: !1,
    intensity: 0
},
[HSConstants.Render.TEMPERATURE_NAME.NIGHT_CHILLY]: {

    sunlight: !1,
    intensity: 0
},
[HSConstants.Render.TEMPERATURE_NAME.NIGHT_COLD]: {

    sunlight: !1,
    intensity: 0
},
[HSConstants.Render.TEMPERATURE_NAME.NIGHT]: {

    sunlight: !1,
    intensity: 0
}
},
i = {

    eilenriede_park: {

        intensity: .02,
        sizeMultiplier: 30,
        heightAngle: .6109,
        horizontalAngle: 3.0892
    },
bergen: {

    intensity: .025,
    sizeMultiplier: 6,
    heightAngle: .6981,
    horizontalAngle: .6283
},
o_city_park: {

    intensity: .015,
    sizeMultiplier: 6,
    heightAngle: .7854,
    horizontalAngle: -1.9199
},
lilienstein: {

    intensity: .025,
    sizeMultiplier: 15,
    heightAngle: .6981,
    horizontalAngle: .6283
},
felsenlabyrinth: {

    intensity: .02,
    sizeMultiplier: 20,
    heightAngle: .6981,
    horizontalAngle: .6283
},
o_sea_sky: {

    intensity: .03,
    sizeMultiplier: 6,
    heightAngle: .6981,
    horizontalAngle: -1.9199
},
red_hill_curve: {

    intensity: .025,
    sizeMultiplier: 10,
    heightAngle: .6981,
    horizontalAngle: .3316
},
railway_bridges: {

    intensity: .025,
    sizeMultiplier: 15,
    heightAngle: .4363,
    horizontalAngle: .6283
},
qwantani: {

    intensity: .02,
    sizeMultiplier: 8,
    heightAngle: .6981,
    horizontalAngle: .6283
},
hilltop: {

    intensity: .016,
    sizeMultiplier: 6,
    heightAngle: .78539,
    horizontalAngle: 3.0281
},
rustig: {

    intensity: .2,
    sizeMultiplier: 6,
    heightAngle: .6981,
    horizontalAngle: .6109
},
o_blank: {

    intensity: .2,
    sizeMultiplier: 8,
    heightAngle: .6981,
    horizontalAngle: .6109
}
};
t.SunlightUtil = class {

    static getSunlightOptionInExportFormat(e) {

        if (!1   == =  e.sunlight) return {

            sunlight: e.sunlight
        };
    {

        const t = e.intensityFactor  ||  1,
        o = e.sizeMultiplierFactor  ||  1;
        return {

            sunlight: e.sunlight,
            autoPosition: e.autoPosition,
            temperature: e.temperature,
            intensity: e.intensity * t,
            sizeMultiplier: Math.round(e.sizeMultiplier * o),
            heightAngle: e.heightAngle,
            horizontalAngle: e.horizontalAngle,
            volumeLight: !!e.volumeLight
        }
}
}
static setTemplateSunlight(e, i) {

    const n = o[e]  ||  t.DefaultSunlightOptions;
    o[e] = Object.assign(Object.assign({
    }, n), i)
}
static setHdrSunlight(e, o) {

    const n = i[e]  ||  t.DefaultSunlightOptions;
    i[e] = Object.assign(Object.assign({
    }, n), o)
}
static getDefaultSunlight(e, n) {

    let r = Object.assign({
    }, t.DefaultSunlightOptions);
return e  &&  o[e]  &&  (r = Object.assign(Object.assign({
}, r), o[e])), n  &&  i[n]  &&  (r = Object.assign(Object.assign({
}, r), i[n])), r
}
}
},
96366: (e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }), t.LightingRuleManager = t.RuleTypeEnum = void 0;
const i = o(22777),
n = o(60032),
r = o(90252),
a = o(81455),
s = o(48230),
l = o(13113),
c = o(30599),
d = o(10973),
h = o(79957),
u = o(87067),
g = o(79900),
p = o(86753);
t.RuleTypeEnum = {

    Unknown: "unknown",
    HeadLightRule: "head light rule",
    SingleSeatLightRule: "single seat rule",
    MultipleSeatLightRule: "multiple seat rule",
    CornerSofaLightRule: "corner sofa rule",
    BedLightRule: "bed rule",
    TableLightRule: "table rule",
    BathroomCabinetRule: "bath cabinet rule",
    CabinetRule: "cabinet rule",
    DecorativePictureRule: "decorate picture rule",
    TVCabinetRule: "TV rule",
    ToiletLightRule: "toilet rule",
    WindowLightRule: "window rule",
    DownLightRule: "down light rule"
}, Object.freeze(t.RuleTypeEnum), t.LightingRuleManager = class {

constructor(e) {

    this._rules = new Map, this._init(e)
}
getRules() {

    const e = Array.from(this._rules.values());
    return e.sort(((e, t) => e.priority() - t.priority())), e
}
getRule(e) {

    return this._rules.get(e)
}
_init(e) {

    this._register(t.RuleTypeEnum.SingleSeatLightRule, new n.default(i.RuleConfig.singleSeat, t.RuleTypeEnum.SingleSeatLightRule)), this._register(t.RuleTypeEnum.CornerSofaLightRule, new a.default(i.RuleConfig.cornerSofa, t.RuleTypeEnum.CornerSofaLightRule, 9)), this._register(t.RuleTypeEnum.MultipleSeatLightRule, new r.default(i.RuleConfig.multipleSeat, t.RuleTypeEnum.MultipleSeatLightRule, 12)), this._register(t.RuleTypeEnum.TableLightRule, new l.default(i.RuleConfig.diningTable, t.RuleTypeEnum.TableLightRule)), this._register(t.RuleTypeEnum.BedLightRule, new s.default(i.RuleConfig.bed, t.RuleTypeEnum.BedLightRule)), this._register(t.RuleTypeEnum.BathroomCabinetRule, new c.default(i.RuleConfig.bathroomCabinet, t.RuleTypeEnum.BathroomCabinetRule, 8)), this._register(t.RuleTypeEnum.CabinetRule, new d.default(i.RuleConfig.cabinet, t.RuleTypeEnum.CabinetRule, 8)), this._register(t.RuleTypeEnum.TVCabinetRule, new u.default(i.RuleConfig.tvCabinet, t.RuleTypeEnum.TVCabinetRule, 9)), this._register(t.RuleTypeEnum.DecorativePictureRule, new h.default(i.RuleConfig.decorativePicture, t.RuleTypeEnum.DecorativePictureRule, 8)), this._register(t.RuleTypeEnum.ToiletLightRule, new g.default(i.RuleConfig.toilet, t.RuleTypeEnum.ToiletLightRule)), this._register(t.RuleTypeEnum.DownLightRule, new p.default(i.RuleConfig.downLight, t.RuleTypeEnum.DownLightRule))
}
_register(e, t) {

    this._rules.set(e, t)
}
}
}
},
o = {
};
return function e(i) {

    var n = o[i];
    if (void 0  ! ==   n) return n.exports;
    var r = o[i] = {

        exports: {
        }
};
return t[i].call(r.exports, r, r.exports, e), r.exports
}(51455)
})(),
e.exports = i(o(815362))
}

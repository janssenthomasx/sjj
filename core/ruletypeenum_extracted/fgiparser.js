/**
 * Module: FgiParser
 * Original ID: 4464
 * Exports: FgiParser
 */

(e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FgiParser = void 0;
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
d = [r.RoomTypeEnum.Balcony,
    r.RoomTypeEnum.Kitchen,
    r.RoomTypeEnum.Bathroom,
    r.RoomTypeEnum.MasterBathroom,
    r.RoomTypeEnum.SecondBathroom,
    r.RoomTypeEnum.Bedroom,
    r.RoomTypeEnum.MasterBedroom,
    r.RoomTypeEnum.SecondBedroom,
    r.RoomTypeEnum.KidsRoom,
    r.RoomTypeEnum.ElderlyRoom,
    r.RoomTypeEnum.Library,
    r.RoomTypeEnum.StorageRoom,
    r.RoomTypeEnum.CloakRoom,
    r.RoomTypeEnum.NannyRoom,
    r.RoomTypeEnum.LaundryRoom,
    r.RoomTypeEnum.Lounge,
    r.RoomTypeEnum.Aisle,
    r.RoomTypeEnum.Corridor,
    r.RoomTypeEnum.Office,
    r.RoomTypeEnum.PublicInterior,
    r.RoomTypeEnum.Studio,
    r.RoomTypeEnum.Basement,
    r.RoomTypeEnum.HomeCinema,
    r.RoomTypeEnum.Den,
    r.RoomTypeEnum.PorchBalcony,
    r.RoomTypeEnum.EquipmentRoom,
    r.RoomTypeEnum.Garage,
    r.RoomTypeEnum.Terrace,
    r.RoomTypeEnum.none];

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
        r.y = r.z,
        r.z = -a,
        i[n] = r.x,
        i[n + 1] = r.y,
        i[n + 2] = r.z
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
    color: void 0  ! ==   e.material.color ? f(e.material.color) : [255,
        255,
        255,
        255],
    seamWidth: e.material.seamWidth,
    colorMode: i
};
if (t.includes(HSCore.Material.MaterialIdEnum.modelMaterial)) {

    let e,
    o;
    if (t.length > 38 + HSCore.Material.MaterialIdEnum.modelMaterial.length) e = t.substring(0, 36),
    o = t.substring(37, t.length - HSCore.Material.MaterialIdEnum.modelMaterial.length - 1);
    else {

        const i = t.indexOf("-");
        e = t.substring(0, i),
        o = t.substring(i + 1, t.length - HSCore.Material.MaterialIdEnum.modelMaterial.length - 1)
    }
n.type = HSCore.Material.MaterialIdEnum.modelMaterial,
n.modelComponent = o,
n.modelJid = e,
n.colorMode = "",
n.jid = t
}
return e.material.opacityMask  &&  (n.opacityMask = {

    type: "tid",
    value: e.material.opacityMask.textureId
}),
e.material.diffuseMapUvTransform  &&  function (e) {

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
}(e.material.diffuseMapUvTransform.elements)  &&  (n.UVTransform = e.material.diffuseMapUvTransform.elements),
e.material.normalMapUvTransform  &&  (n.normalUVTransform = e.material.normalMapUvTransform.elements),
e.material.parentSeekId  &&  (n.parentJid = e.material.parentSeekId),
n
}

function f(e) {

    const t = new THREE.Color(e);
    return [!isNaN(t.r)  &&  t.r  <=  1 ? Math.round(255 * t.r) : 255,
        !isNaN(t.g)  &&  t.g  <=  1 ? Math.round(255 * t.g) : 255,
        !isNaN(t.b)  &&  t.b  <=  1 ? Math.round(255 * t.b) : 255,
        255]
}
class m {

    constructor(e) {

        this.fgiData = e,
        this.context = {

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

throw s.console.error(e),
o = {

    err: 1,
    errMsg: e instanceof Error ? e.message : "failed"
},
e
}
return o
}
parse() {

    return this.fgiData = function (e, t) {

        function o(e) {

            return e.map((e => e / 100))
        }
    return e = e.map((e => Object.assign({
    }, e))),
t = t.map((e => Object.assign({
}, e))),
{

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
}(this.fgiData.objects, this.fgiData.meshDefs),
this._parse(this.fgiData)
}
_fixClipBoxMesh(e, t, o) {

    var n,
    r;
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
})),
f = this._groupComponentModel(f),
s = function (e, t) {

    if (!e  ||  !e.length) return t;
    const o = [];
    let i,
    n = [];
    e.forEach((e => {

        i = e.roomId.slice(0, e.roomId.indexOf("-")), d.includes(i) ? n.push(e) : o.push(e)
    }));
let a,
s,
l = -1 / 0;
if (!o.length) {

    for (let e = 0, t = n.length; e < t; e++) {

        const t = n[e];
        if (!t.roomId.includes(r.RoomTypeEnum.none)) {

            o.push(t),
            s = e;
            break
        }
    t.roomArea > l  &&  (l = t.roomArea, a = t, s = e)
} !o.length  &&  a  &&  o.push(a)
}
return s  &&  n.xRemove(s),
n = n.map((e => ({

    type: "interiorDoor",
    roomId: e.roomId,
    dir: e.dir,
    ref: e.ref
}))),
o.map((e => ({

    type: e.type,
    roomId: e.roomId,
    dir: e.dir,
    ref: e.ref
}))).concat(n).concat(t)
}(l, u),
this._correctSmoothMeshNormal();
const C = this._unionMesh(s),
S = [];
this._setRoomFurniture(f, S);
const {

    mesh: P,
    meshToRoomIdMap: E
} = this._setRoomMeshData(C, S);
return y.forEach((e => {

    P.push(e)
})),
m.forEach((e => {

    P.push(e)
})),
{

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
})),
t
}
_materialDuplicateRm(e, t, o, i, n) {

    if (this.context._MaterialJidToRef.has(i)) {

        const e = this.context._MaterialJidToRef.get(i);
        t.material = e
    } else this.context._MaterialJidToRef.set(i, n),
this.context.pocketMaterialMap  &&  o.refPocketMaterial  &&  (this.context.pocketMaterialMap[o.refPocketMaterial] = o),
e.push(o),
o  &&  o.jid  &&  ""  ! ==   o.jid  &&  !o.jid.includes("local")  &&  !o.jid.includes("generated")  &&  !o.jid.includes("custom")  &&  c(o.jid)  &&  this.context.materialList.add(o.jid)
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
    } = g(u, a, l),
_ = e + t.entityId,
C = t.customAttrs,
S = C  &&  C.type ? C.type : "",
P = C  &&  C.realType ? C.realType : S;
(P.includes("CustomizedCeiling")  ||  P.includes("CustomizedPlatform")  ||  P.includes("CustomizedFeatureWall")  ||  P.includes("CustomizedPersonalizedModel")  ||  P.includes("CustomizedBackgroundWall"))  &&  !P.includes("Cornice")  &&  p  &&  y  &&  m  &&  function (e, t, o) {

    const i = [],
    n = [],
    r = [];
    for (let t = 0; t + 2 < e.length; t  +=  3) i.push(new THREE.Vector3(e[t], e[t + 1], e[t + 2])),
    n.push(new THREE.Vector3(o[t], o[t + 1], o[t + 2]));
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
    l[e] = p,
    0  ! ==   p ? (a[e].normalize(), c[t].push(e), c[o].push(e), c[n].push(e)) : a[e] = new THREE.Vector3(0, 0, 0)
}
for (let e = 0; e < i.length; e++) {

    const t = c[e];
    if (0   == =  t.length) continue;
    let o = new THREE.Vector3(0, 0, 0);
    for (let e = 0; e < t.length; e++) {

        const i = a[t[e]];
        o = (new THREE.Vector3).addVectors(o, i.multiplyScalar(l[t[e]]))
    }
0  ! ==   o.lengthSq()  &&  o.normalize(),
n[e] = o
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
r.color  &&  (b  +=  r.color.toString()),
r.modelComponent  &&  (b  +=  "-" + r.modelComponent + "-"),
(P.includes("Baseboard")  ||  P.includes("Cornice")  ||  P.includes("Pocket"))  &&  r.normaltexture  &&  (M.normaltexture = "", b = `${
    r.jid
}${
r.texture
}${
M.normaltexture
}`, r.color  &&  (b  +=  r.color.toString())),
r.UVTransform  &&  (b  +=  r.UVTransform.toString()),
r.normalUVTransform  &&  (b  +=  r.normalUVTransform.toString()),
!r.uv_override  ||  r.texture  &&  r.UVTransform  ||  r.normaltexture  &&  r.normalUVTransform  ||  (delete r.uv_override, delete M.uv_override),
r.uv_override  &&  (b  +=  JSON.stringify(r.uv_override));
let T = h + b + S;
(null  ==  C ? void 0 : C.groupKey)  &&  (T  +=  "-" + C.groupKey),
this.context._duplicateInstanceIdMap.has(E.instanceid) ? (E.instanceid = `${
    E.instanceid
}/${
c
}`, this.context._duplicateInstanceIdMap.set(E.instanceid, !0)) : this.context._duplicateInstanceIdMap.set(E.instanceid, !0),
(S.includes("WallInner")  ||  S.includes("WallOuter")  ||  S.includes("WallTop")  ||  S.includes("WallBottom")  ||  S.includes("Front")  ||  S.includes("Back")  ||  S.includes("CustomizedStructure")  ||  S.includes("ParametricOpening")  ||  S.includes("Slab")  ||  S.includes("Ceiling")  ||  S.includes("Floor")  ||  S.includes("Hole")  ||  S.includes("Door")  ||  S.includes("Window")  ||  S.includes("LightBand")  ||  S.includes("Cabinet/LightBand"))  &&  (T = t.entityId + "-" + T + "-" + (t.customAttrs ? t.customAttrs.lightBandIndex : "")),
T = n.ParametricModelFgiParseUtil.getFgiParserMeshKey(T, t.entityId, e),
t.instancedArraysEnabled  &&  this.updateInstanceTrans(E, d);
const x = C  &&  C.roomType ? C.roomType : "none";
if (this.context._roomArea.has(x)) {

    let e = this.context._roomArea.get(x);
    e = C  &&  C.roomArea ? C.roomArea : e,
    this.context._roomArea.set(x, e)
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
    } = t,
r = [o[0],
    o[2],
    -o[1]],
a = [i[0],
    i[2],
    -i[1],
    i[3]],
s = [n[0],
    n[2],
    n[1]];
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
if (r  &&  t.push(r), "boolean operation"   == =  o.type) return e.ref = n  ||  i.graphicsPath,
void t.push(o);
if (this.context._seekIdToGraphicsPath.has(i.seekId)  &&  (e => !e.contentType  ||  !new HSCatalog.ContentType(e.contentType).isTypeOf(HSCatalog.ContentTypeEnum.ext_SoftCloth)  ||  !e.simulatedContentId)(i)) {

    const t = this.context._seekIdToGraphicsPath.get(i.seekId);
    e.ref = n  ||  t
} else t.push(o),
this.context._seekIdToGraphicsPath.set(i.seekId, i.graphicsPath)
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
})),
t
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
    } = e,
r = o[t].meshUnit.normal;
r[3 * i] = n.x,
r[3 * i + 1] = n.y,
r[3 * i + 2] = n.z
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
})),
this.context._smoothMeshes.forEach(((e, t) => {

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
})),
{

    mesh: o,
    meshToRoomIdMap: n
}
}
}
t.FgiParser = m
}

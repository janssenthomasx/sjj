/**
 * Module: Matrix
 * Original ID: 95237
 * Exports: Matrixlocal, MatrixdoorWorld
 */

(__unused_webpack_module, exports) => {

    "use strict";

    function isParamSwingDoor(e) {

        return e instanceof HSCore.Model.PAssembly  &&  e.contentType  &&  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ParamSwingDoor)
    }
Object.defineProperty(exports, "__esModule", {

    value: !0
}),
exports.ContentGridHandler = void 0;
class ContentGridHandler {

    constructor(e) {

        this.meshMatrix = [],
        this.PlaceHolderStartIndex = 1e4,
        this.meshBoundings = new Map,
        this.sizes = new Map,
        this.gridMeshes = [],
        this.boundingBoxData = new Map,
        this.meshesMap = new Map,
        this.entity = e,
        this.scaleRule = e.metadata.scaleRule  &&  e.metadata.scaleRule.data
    }
hasParamSwingDoorParent() {

    const e = this.entity.getParentsInPath();
    for (let t = 0; t < e.length; t++)
    if (isParamSwingDoor(e[t])) return !0;
    return !1
}
updateSelfLocateMeshes(e) {

    0   == =  this.meshesMap.size  &&  e.length > 0  &&  (this.boundingSize = this.getMeshesBounding(e).getSize(), e.forEach((e => this.meshesMap.set(e.obj_name, e))));
    const t = this.getSelfLocateMeshResults(e),
    o = HSCore.Util.Matrix3DHandler.getEntityMatrixData(this.entity),
    i = HSCore.Util.Matrix3DHandler.getGlobalMatrix4(this.entity);
    let n,
    r = new THREE.Quaternion;
    if (r = o.quat, this.hasParamSwingDoorParent()) {

        n = o.pos;
        const e = new THREE.Vector3(0, 0, -this.entity.ZSize / 2);
        n.sub(e)
    } else {

    const e = new THREE.Vector3(0, 0, this.entity.ZSize / 2);
    e.add(o.pos),
    n = e
}
t.forEach((e => {

    const t = this.meshesMap.get(e.name),
    o = this.getMeshBounding(t);
    if (!o) return;
    const a = o.getSize();
    let s = {

        x: e.x,
        y: e.y,
        z: e.z
    };
this.temp4SelfLocate  &&  "cbnt_p05"   == =  e.name  &&  (s = this.temp4SelfLocate);
const l = new THREE.Vector3(e.width / a.x, 1, e.height / a.y),
c = t.offsetcenter;
s.x  +=  c.x, s.y  +=  c.z, s.z  +=  c.y * l.z;
let d = new THREE.Vector3(s.x, s.y, s.z);
this.entity  &&  (d = this.rotOffset(d, this.entity), d.add(n));
const h = new THREE.Matrix4;
h.compose(d, r, l), t.matrixWorld = h, t.Matrixlocal = (new THREE.Matrix4).getInverse(i).multiply(h).clone(), t.MatrixdoorWorld = i.clone()
}))
}
getSelfLocateMeshResults(e) {

    const t = e.filter((e => this.scaleRule.meshes[e.obj_name]  &&  this.scaleRule.meshes[e.obj_name].self_locate)),
    o = new Map;
    t.forEach((e => o.set(e.obj_name, new Array))),
    t.forEach((e => {

        this.scaleRule.meshes[e.obj_name].dependencies  &&  this.scaleRule.meshes[e.obj_name].dependencies.forEach((t => {

            o.get(e.obj_name).push(t)
        }))
}));
const i = [];
for (; o.size > 0;) {

    let e = !1;
    if (o.forEach(((t, n) => {

        0   == =  t.length  &&  (e = !0, i.push(n), o.delete(n), o.forEach((e => {

            e.find((e => e   == =  n))  &&  e.xRemove(n)
        })))
})), !e) break
}
const n = new Map;
return i.forEach((e => {

    const t = [];
    this.scaleRule.meshes[e].dependencies  &&  this.scaleRule.meshes[e].dependencies.forEach((e => t.push(n.get(e))));
    const o = this.getSelfLocateMeshResult(this.meshesMap.get(e), t);
    n.set(e, o)
})),
n
}
getSelfLocateMeshResult(mesh, dependencies) {

    const meshName = mesh.obj_name,
    bounding = this.getMeshBounding(mesh);
    if (!bounding) return null;
    if (!this.boundingSize) return null;
    const property = this.scaleRule.meshes[meshName],
    size = bounding.getSize(),
    leftOffset = bounding.min.x - -this.boundingSize.x / 2,
    rightOffset = this.boundingSize.x / 2 - bounding.max.x,
    bottomOffset = bounding.min.y - -this.boundingSize.y / 2,
    topOffset = this.boundingSize.y / 2 - bounding.max.y;
    let v_dependency = "";
    dependencies  &&  dependencies.length > 0  &&  dependencies.forEach((e => {

        v_dependency  +=  `let ${
            e.name
        } = {
        width:${
            e.width
        }, height:${
        e.height
    }, x:${
    e.x
}, y:${
e.y
}, z:${
e.z
}};`
}));
const variables0 = `let mesh= {
    width:${
        size.x
    }, height:${
    size.y
}};
let model = {
    width: ${
        this.boundingSize.x
    }, height:${
    this.boundingSize.y
}};
`,
variables1 = `let leftOffset =${
    leftOffset
}, rightOffset = ${
rightOffset
}, bottomOffset =${
bottomOffset
}, topOffset=${
topOffset
};
`,
variables2 = `let content = {

    width :${
        this.entity.XSize
    }, height:${
    this.entity.ZSize
}};
`,
widthEquation = v_dependency + variables0 + variables1 + variables2 + property.width,
width = eval(widthEquation),
heightEquation = v_dependency + variables0 + variables1 + variables2 + property.height,
height = eval(heightEquation),
variables3 = `let width=${
    width
}, height=${
height
};
`,
x = eval(v_dependency + variables0 + variables1 + variables2 + variables3 + property.x),
y = eval(v_dependency + variables0 + variables1 + variables2 + variables3 + property.y),
z = eval(v_dependency + variables0 + variables1 + variables2 + variables3 + property.z);
return {

    name: meshName,
    width,
    height,
    x,
    y,
    z
}
}
_buildMatrix(e) {

    if (0   == =  e.length) return;
    let t = [];
    const o = this.getMeshesBounding(e);
    let i = this.PlaceHolderStartIndex;
    const n = this.getMeshBounding(e[0]);
    if (!n) return;
    let r = n.min.x,
    a = r;
    const s = o.max.x;
    e.forEach(((e, o) => {

        const n = this.getMeshBounding(e);
        if (!n) return;
        const l = n.getSize();
        if (this.sizes.set(o, new THREE.Vector3(l.x, l.y, l.z)), n.min.x > a  &&  t.length > 0) {

            t.push(i);
            const e = new THREE.Vector3(n.min.x - a, l.y, l.z),
            o = this.ViewSpaceToModelSpace(e);
            this.sizes.set(i, o), i++
        }
    HSCore.Util.Math.nearlyEquals(n.max.x, s)  ||  HSCore.Util.Math.nearlyEquals(a + l.x, s)  ||  a + l.x > s ? (t.push(o), this.meshMatrix.push(t), t = [], a = r) : (a = n.max.x, t.push(o));
    const c = this.ViewSpaceToModelSpace(l);
    this.sizes.set(o, c)
})),
t.length > 0  &&  this.meshMatrix.push(t)
}
_computeNewSizes(e, t) {

    const o = new Map;
    t.forEach(((e, t) => o.set(t, new THREE.Vector3(e.x, e.y, e.z))));
    const i = this.entity.XSize,
    n = this.entity.ZSize;
    let r = 0,
    a = n,
    s = 0;
    return this.meshMatrix.forEach((o => {

        const i = e[o[0]];
        this.scaleRule.meshes[i.obj_name].hscale ? r++ : a  -=  t.get(o[0]).z
    })),
r > 0  &&  (s = a / r, this.meshMatrix.forEach((t => {

    this.scaleRule.meshes[e[t[0]].obj_name].hscale  &&  t.forEach((e => {

        o.get(e).z = s
    }))
}))),
this.meshMatrix.forEach((n => {

    let r = 0,
    a = i,
    s = 0;
    n.forEach((o => {

        o  >=  this.PlaceHolderStartIndex  ||  this.scaleRule.meshes[e[o].obj_name].wscale ? r++ : a  -=  t.get(o).x
    })), r > 0  &&  (s = a / r, n.forEach((t => {

    (t  >=  this.PlaceHolderStartIndex  ||  this.scaleRule.meshes[e[t].obj_name].wscale)  &&  (o.get(t).x = s)
})))
})),
o
}
getMeshesBounding(e) {

    const t = new THREE.Box3;
    return e.forEach((e => {

        const o = this.getMeshBounding(e);
        o  &&  (t.expandByPoint(o.min), t.expandByPoint(o.max))
    })),
t
}
getMeshBounding(e) {

    const t = `${
        this.entity.seekId
    }_${
    e.obj_name
}`;
if (!this.boundingBoxData.has(t)  &&  e.max_vertex  &&  e.min_vertex) {

    const o = new THREE.Box3,
    i = new THREE.Vector3(e.max_vertex.x / 100, e.max_vertex.y / 100, e.max_vertex.z / 100),
    n = new THREE.Vector3(e.min_vertex.x / 100, e.min_vertex.y / 100, e.min_vertex.z / 100);
    o.expandByPoint(n),
    o.expandByPoint(i),
    this.boundingBoxData.set(t, o);
    const r = i.add(n);
    r.x = -r.x / 2,
    r.y = -r.y / 2,
    r.z = -r.z / 2,
    e.offsetcenter = r
}
return this.boundingBoxData.get(t)
}
_isBodyMesh(e) {

    return "cbnt_body"   == =  this.scaleRule.meshes[e.obj_name].ovrd_mtl
}
_updateTexture(e, t) {

    const o = new THREE.Vector3(e.max_vertex.x / 100, -e.max_vertex.z / 100, e.max_vertex.y / 100),
    i = new THREE.Vector3(e.min_vertex.x / 100, -e.min_vertex.z / 100, e.min_vertex.y / 100),
    n = new THREE.Box3;
    i.applyMatrix4(e.textureMatrix),
    o.applyMatrix4(e.textureMatrix),
    n.expandByPoint(i),
    n.expandByPoint(o);
    const r = this.entity.getMaterial("cbnt_body"),
    a = HSCore.Geometry.Util.getMaterialObject(r);
    a  &&  (Math.abs(a.textureRotation - Math.PI / 2) < HSConstants.Constants.TOLERANCE ? (e.repeaty = n.max.x - n.min.x, e.repeatx = n.max.z - n.min.z, e.offsety = t.min.x - n.min.x, e.offsetx = n.min.z - t.min.z) : (e.repeatx = n.max.x - n.min.x, e.repeaty = n.max.z - n.min.z, e.offsetx = n.min.x - t.min.x, e.offsety = n.min.z - t.min.z), r  &&  r.tileSize_x  &&  r.tileSize_y  &&  (e.repeatx  *=  1 / r.tileSize_x, e.repeaty  *=  1 / r.tileSize_y, e.offsetx  *=  1 / r.tileSize_x, e.offsety  *=  1 / r.tileSize_y))
}
updateTexture(e) {

    const t = new THREE.Box3;
    e.forEach((e => {

        const o = new THREE.Vector3(e.max_vertex.x / 100, -e.max_vertex.z / 100, e.max_vertex.y / 100),
        i = new THREE.Vector3(e.min_vertex.x / 100, -e.min_vertex.z / 100, e.min_vertex.y / 100);
        i.applyMatrix4(e.textureMatrix), o.applyMatrix4(e.textureMatrix), t.expandByPoint(i), t.expandByPoint(o)
    })),
e.forEach((e => {

    if (this._isBodyMesh(e)) this._updateTexture(e, t);
    else {

        const t = new THREE.Vector3,
        o = new THREE.Quaternion,
        i = new THREE.Vector3(1, 1, 1);
        e.textureMatrix.decompose(t, o, i), e.repeatx = i.x, e.repeaty = i.y
    }
}))
}
getParentInfo(e) {

    const t = HSCore.Util.Matrix3DHandler.getEntityMatrixData(this.entity),
    o = t.pos;
    this.hasParamSwingDoorParent()  ||  o.add(new THREE.Vector3(0, 0, e.ZSize / 2));
    let i = new THREE.Quaternion;
    return i = t.quat,
    {

        offset: o,
        quat: i
    }
}
updateGridMaterialMesh(e, t, o) {

    const i = this.getMeshBounding(e);
    if (!i) return;
    const n = i.getSize(),
    r = Math.floor((t.x - n.x / 2) / n.x) + 1,
    a = Math.floor((t.z - n.y / 2) / n.y) + 1,
    s = t.x / r,
    l = t.z / a,
    c = o.x - t.x / 2;
    let d = o.y + t.z / 2;
    for (this.gridMeshes.length = 0, 0   == =  this.gridMeshes.length  &&  this.gridMeshes.push(e); this.gridMeshes.length < r * a;) {

        e.repeaty = void 0,
        e.repeatx = void 0,
        e.offsety = void 0,
        e.offsetx = void 0;
        const t = Object.assign({
        }, e);
    this.gridMeshes.push(t)
}
const h = this.getParentInfo(this.entity),
u = HSCore.Util.Matrix3DHandler.getGlobalMatrix4(this.entity);
if (this.hasParamSwingDoorParent()) {

    const e = new THREE.Vector3(0, 0, -this.entity.ZSize / 2),
    t = this.rotOffset(e, this.entity);
    h.offset.sub(t)
}
for (let e = 0; e < a; ++e) {

    let t = c + s / 2;
    for (let i = 0; i < r; ++i) {

        const a = this.gridMeshes[e * r + i],
        c = a.offsetcenter,
        g = new THREE.Vector3(s / n.x, 1, l / n.y),
        p = {

            x: t,
            y: o.z,
            z: d - l / 2
        };
    p.x  +=  c.x * g.x,
    p.y  +=  c.z,
    p.z  +=  c.y * g.z;
    let f = new THREE.Vector3(p.x, p.y, p.z);
    this.entity  &&  (f = this.rotOffset(f, this.entity), f.add(h.offset));
    const m = new THREE.Matrix4;
    m.compose(f, h.quat, g),
    a.matrixWorld = m,
    a.Matrixlocal = (new THREE.Matrix4).getInverse(u).multiply(m).clone(),
    a.MatrixdoorWorld = u.clone(),
    t  +=  s
}
d  -=  l
}
}
rotOffset(e, t) {

    const o = HSCore.Util.Matrix3DHandler.getGlobalMatrix4(t),
    i = new THREE.Matrix4;
    return i.extractRotation(o),
    e.applyMatrix4(i),
    e
}
updateGraphicsData(e) {

    const t = this.entity.metadata.extension.objInfo.bounding  ||  this.entity.metadata.extension.objInfo,
    o = Object.values(t),
    i = this.entity.metadata.scaleRule  &&  this.entity.metadata.scaleRule.data;
    if (!(o.length > 0  &&  i)) return;
    const n = o.filter((e => !(!e.obj_name  ||  "maxMinPoint"   == =  e.obj_name  ||  !i.meshes[e.obj_name]  ||  i.meshes[e.obj_name].placeholder_locate  ||  i.meshes[e.obj_name].self_locate)));
    n.sort((function (e, t) {

        return parseInt(e.obj_name.substr(6, 2)) - parseInt(t.obj_name.substr(6, 2))
    })),
0   == =  this.meshBoundings.size  &&  n.forEach((e => {

    const t = this.getMeshBounding(e);
    t  &&  this.meshBoundings.set(e.obj_name, t)
})),
0   == =  this.meshMatrix.length  &&  this._buildMatrix(n);
const r = this.sizes,
a = this._computeNewSizes(n, r);
let s = this.entity.ZSize / 2;
const l = new Map;
let c;
const d = HSCore.Util.Matrix3DHandler.getEntityMatrixData(this.entity),
h = HSCore.Util.Matrix3DHandler.getGlobalMatrix4(this.entity);
if (this.hasParamSwingDoorParent()) {

    c = d.pos;
    let t = new THREE.Vector3(0, 0, -this.entity.ZSize / 2);
    e  &&  (t = this.rotOffset(t, this.entity)),
    c.sub(t)
} else {

let t = new THREE.Vector3(0, 0, this.entity.ZSize / 2);
e  &&  (t = this.rotOffset(t, this.entity)),
t.add(d.pos),
c = t
}
let u = new THREE.Quaternion;
u = d.quat,
this.meshMatrix.forEach((e => {

    let t = -this.entity.XSize / 2;
    e.forEach((e => {

        const o = a.get(e),
        i = {

            x: t + o.x / 2,
            y: 0,
            z: s - o.z / 2
        };
    if ("790d7399-e796-4a74-bb84-7947a349378d"   == =  this.entity.seekId  &&  n[e]  &&  "cbnt_p04"   == =  n[e].obj_name  &&  (this.temp4SelfLocate = {

        x: 0,
        y: 0,
        z: i.z
    }), e < this.PlaceHolderStartIndex) {

    const i = n[e].offsetcenter,
    l = r.get(e);
    if (!l) return;
    const d = new THREE.Vector3(a.get(e).x / l.x, 1, a.get(e).z / l.z),
    g = {

        x: t + o.x / 2,
        y: 0,
        z: s - o.z / 2
    };
g.x  +=  i.x * d.x, g.y  +=  i.z, g.z  +=  i.y * d.z;
let p = new THREE.Vector3(g.x, g.y, g.z);
const f = new THREE.Vector3(g.x, g.y, g.z),
m = new THREE.Quaternion,
y = new THREE.Matrix4;
y.compose(f, m, d), n[e].textureMatrix = y, this.entity  &&  (p = this.rotOffset(p, this.entity), p.add(c));
const _ = new THREE.Matrix4;
_.compose(p, u, d), n[e].matrixWorld = _, n[e].Matrixlocal = (new THREE.Matrix4).getInverse(h).multiply(_).clone(), n[e].MatrixdoorWorld = h.clone(), t  +=  o.x
} else l.set(e, i), t  +=  o.x
})), s  -=  a.get(e[0]).z
})),
this.updateSelfLocateMeshes(o);
const g = o.filter((e => i.meshes[e.obj_name]  &&  void 0  ! ==   i.meshes[e.obj_name].placeholder_locate));
if (g.length > 0) {

    const e = a.get(this.PlaceHolderStartIndex),
    t = l.get(this.PlaceHolderStartIndex);
    this.updateGridMaterialMesh(g[0], e, t)
}
this.updateTexture(n)
}
ViewSpaceToModelSpace(e) {

    return {

        x: e.x,
        y: -e.z,
        z: e.y
    }
}
}
exports.ContentGridHandler = ContentGridHandler
}

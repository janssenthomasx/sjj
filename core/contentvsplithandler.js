/**
 * Module: ContentVsplitHandler
 * Original ID: 21179
 * Exports: ContentVsplitHandler
 */

(e, t) => {

    "use strict";

    function o(e) {

        return e instanceof HSCore.Model.PAssembly  &&  e.contentType  &&  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ParamSwingDoor)
    }
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.ContentVsplitHandler = void 0,
t.ContentVsplitHandler = class {

    constructor(e) {

        this.meshes = [],
        this.meshBoundings = new Map,
        this.boundingBoxData = new Map,
        this.entity = e
    }
getMeshBounding(e) {

    const t = `${
        this.entity.seekId
    }_${
    e.obj_name
}`;
if (!this.boundingBoxData.has(t)) {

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
initializeMeshes(e) {

    if (this.initializedMeshes) return;
    const t = e.sort((function (e, t) {

        return parseInt(e.obj_name.substr(6, 2)) - parseInt(t.obj_name.substr(6, 2))
    }));
this.meshes = [],
this.meshBoundings = new Map,
[0,
    2,
    1].forEach((e => {

    const o = t[e];
    this.meshes  &&  this.meshes.push(o);
    const i = this.getMeshBounding(o);
    i  &&  this.meshBoundings.set(o.obj_name, i)
})),
this.initializedMeshes = !0
}
initializeMeshPosition(e) {

    void 0   == =  this.initializedMeshPositions  &&  (e.forEach((e => {

        e.geometry.getCenter()
    })), this.initializedMeshPositions = !0)
}
hasParamSwingDoorParent() {

    const e = this.entity.getParentsInPath();
    for (let t = 0; t < e.length; t++)
    if (o(e[t])) return !0;
    return !1
}
rotOffset(e, t, o, i) {

    if (0  ! ==   t) {

        const o = {

            x: e.y,
            y: e.z
        },
    i = HSCore.Util.Math.rotatePointCW({

        x: 0,
        y: 0
    }, o, t);
e.z = i.y,
e.y = i.x
}
if (180   == =  o  &&  (e.z = -e.z, e.x = -e.x), 0  ! ==   i) {

    const t = HSCore.Util.Math.rotatePointCW({

        x: 0,
        y: 0
    }, e, i);
e.x = t.x,
e.y = t.y
}
return e
}
updateGraphicsData(e) {

    const t = this.entity.metadata.extension.objInfo.bounding  ||  this.entity.metadata.extension.objInfo,
    o = Object.values(t),
    i = this.entity.metadata.scaleRule  &&  this.entity.metadata.scaleRule.data;
    if (!(o.length > 0  &&  i)) return;
    const n = o.filter((e => "maxMinPoint"  ! ==   e.obj_name));
    if (n.length > 0  &&  i) {

        if (n.length < 3) return void assert(!1, "mesh count expected to be 3", "HSCore.Geometrymanager.Fgi");
        this.initializeMeshes(n);
        const {

            splitBy: t
        } = i.options;
    assert(t.length > 0, "setting splitBy expected to be a non-empty array", "HSCore.Geometrymanager.Fgi");
    let o = t[0];
    t.forEach((e => {

        1e3 * this.entity.ZSize % e  ==  0  &&  (o = e)
    }));
let r = Math.floor(1e3 * this.entity.ZSize / o);
const a = this.entity.XSize;
let s = this.entity.ZSize / 2;
const l = HSCore.Util.Matrix3DHandler.getEntityMatrixData(this.entity),
c = HSCore.Util.Matrix3DHandler.getGlobalMatrix4(this.entity),
d = l.euler,
h = -d.x,
u = d.y,
g = -d.z;
let p,
f = new THREE.Quaternion;
if (f = l.quat, this.hasParamSwingDoorParent()) {

    p = l.pos;
    let t = new THREE.Vector3(0, 0, -this.entity.ZSize / 2);
    e  &&  (t = this.rotOffset(t, h, u, g)),
    p.sub(t)
} else {

let t = new THREE.Vector3(0, 0, this.entity.ZSize / 2);
e  &&  (t = this.rotOffset(t, h, u, g)),
t.add(l.pos),
p = t
}
if (r  <=  2) {

    r = 2;
    const e = this.entity.ZSize / 2;
    for (let t = 0; t < 2; ++t) {

        const o = this.meshes  &&  this.meshes[t],
        i = this.meshBoundings.get(o.obj_name);
        if (!i) continue;
        const n = i.getSize(),
        r = new THREE.Vector3(a / n.x, e / n.y, 1),
        l = {

            x: 0,
            y: 0,
            z: s - e / 2
        },
    {

        offsetcenter: d
    } = o;
l.x  +=  d.x,
l.y  +=  d.z,
l.z  +=  d.y;
let m = new THREE.Vector3(l.x, l.y, l.z);
this.entity  &&  (m = this.rotOffset(m, h, u, g), m.add(p));
const y = new THREE.Matrix4;
y.compose(m, f, r),
o.matrixWorld = y,
o.Matrixlocal = (new THREE.Matrix4).getInverse(c).multiply(y).clone(),
o.MatrixdoorWorld = c.clone(),
o.repeaty = 1,
o.repeatx = 1,
o.offsety = 0,
o.offsetx = 0,
s  -=  e
}
3   == =  this.meshes.length  &&  this.meshes.splice(2, 1)
} else {

if (this.meshes.length > r) this.meshes.length = r;
else
for (; this.meshes.length < r;) {

    const e = Object.assign({
    }, this.meshes[2]);
this.meshes.push(e)
}
const e = this.entity.ZSize / this.meshes.length,
t = [0];
for (let e = 2; e < this.meshes.length; ++e) t.push(e);
t.push(1);
const o = this.meshBoundings.get(this.meshes[2].obj_name);
if (!o) return;
const i = o.getSize();
t.forEach((t => {

    const o = this.meshes[t];
    let n = i;
    this.meshBoundings.has(o.obj_name)  &&  (n = this.meshBoundings.get(o.obj_name).getSize());
    const r = new THREE.Vector3(a / n.x, e / n.y, 1),
    l = {

        x: 0,
        y: 0,
        z: s - e / 2
    },
d = o.offsetcenter;
l.x  +=  d.x, l.y  +=  d.z, l.z  +=  d.y * r.y;
let m = new THREE.Vector3(l.x, l.y, l.z);
this.entity  &&  (m = this.rotOffset(m, h, u, g), m.add(p));
const y = new THREE.Matrix4;
y.compose(m, f, r), o.matrixWorld = y, o.Matrixlocal = (new THREE.Matrix4).getInverse(c).multiply(y).clone(), o.MatrixdoorWorld = c.clone(), o.repeaty = 1, o.repeatx = 1, o.offsety = 0, o.offsetx = 0, s  -=  e
}))
}
}
}
}
}

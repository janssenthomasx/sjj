/**
 * Module: ContentCustomizedHandler
 * Original ID: 39234
 * Exports: ContentCustomizedHandler, Matrixlocal, MatrixdoorWorld
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ContentCustomizedHandler = void 0,
t.ContentCustomizedHandler = class {

    constructor(e) {

        this.meshMatrix = [],
        this.boundingBoxData = new Map,
        this.meshBoundings = new Map,
        this.entity = e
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
getValidMeshes(e) {

    const t = new Map;
    e.forEach((e => {

        const o = e.obj_name.lastIndexOf("_"),
        i = e.obj_name.substring(0, o);
        t.has(i) ? t.get(i).push(e) : t.set(i, [e])
    }));
let o = [];
t.forEach((e => {

    e.length > o.length  &&  (o = e)
}));
const i = this.getSoulInfo(),
n = i.horizontal.length * i.vertical.length;
return o.length   == =  n ? (o.sort(((e, t) => e.obj_name > t.obj_name ? 1 : -1)), o) : []
}
getSoulInfo() {

    const e = this.entity.cuttingInfo.horizontal ? this.entity.cuttingInfo.horizontal : [],
    t = this.entity.cuttingInfo.vertical ? this.entity.cuttingInfo.vertical : [];
    return {

        horizontal: e.map((e => e._value)),
        vertical: t.map((e => e._value)),
        width: this.entity.XLength,
        height: this.entity.ZLength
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
    i = this.getValidMeshes(o);
    0   == =  this.meshBoundings.size  &&  i.forEach((e => {

        this.meshBoundings.set(e.obj_name, this.getMeshBounding(e))
    })),
0   == =  this.meshMatrix.length  &&  this._buildMatrix(i);
let n = -this.entity.XSize / 2,
r = this.entity.ZSize / 2;
const a = HSCore.Util.Matrix3DHandler.getEntityMatrixData(this.entity),
s = HSCore.Util.Matrix3DHandler.getGlobalMatrix4(this.entity);
let l = new THREE.Vector3(0, 0, this.entity.ZSize / 2);
e  &&  (l = this.rotOffset(l, this.entity)),
l.add(a.pos);
const c = l;
let d = new THREE.Quaternion;
d = a.quat,
this.meshMatrix.forEach((e => {

    e.forEach((e => {

        const t = e.mesh,
        o = e.newSize,
        i = t.offsetcenter,
        a = new THREE.Vector3(o.x / e.oldSize.x, 1, o.z / e.oldSize.z),
        l = {

            x: n + o.x / 2,
            y: 0,
            z: r - o.z / 2
        };
    l.x  +=  i.x * a.x, l.y  +=  i.z, l.z  +=  i.y * a.z;
    const h = new THREE.Quaternion,
    u = new THREE.Matrix4,
    g = new THREE.Vector3(l.x, l.y, l.z);
    u.compose(g, h, a), t.textureMatrix = u, t.scale = a;
    let p = new THREE.Vector3(l.x, l.y, l.z);
    this.entity  &&  (p = this.rotOffset(p, this.entity), p.add(c));
    const f = new THREE.Matrix4;
    f.compose(p, d, a), t.matrixWorld = f, t.Matrixlocal = (new THREE.Matrix4).getInverse(s).multiply(f).clone(), t.MatrixdoorWorld = s.clone(), n  +=  o.x
})), r  -=  e[0].newSize.z
})),
this.updateTexture(i)
}
_buildMatrix(e) {

    this.meshMatrix = [];
    const t = this.getSoulInfo();
    let o = 0;
    for (let i = 0; i < t.vertical.length; ++i) {

        const n = [];
        for (let r = 0; r < t.horizontal.length; ++r) {

            const a = e[o],
            s = this.getMeshBounding(a);
            if (!s) continue;
            const l = s.getSize(),
            c = {

                mesh: a,
                oldSize: {

                    x: l.x,
                    y: 1,
                    z: l.y
                },
            newSize: {

                x: t.horizontal[r] / 1e3,
                y: 1,
                z: t.vertical[i] / 1e3
            }
    };
n.push(c),
++o
}
this.meshMatrix.push(n)
}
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
    a  &&  (Math.abs(a.textureRotation - Math.PI / 2) < HSConstants.Constants.TOLERANCE ? (e.repeaty = n.max.x - n.min.x, e.repeatx = n.max.z - n.min.z, e.offsety = t.min.x - n.min.x, e.offsetx = n.min.z - t.min.z) : (e.repeatx = n.max.x - n.min.x, e.repeaty = n.max.z - n.min.z, e.offsetx = n.min.x - t.min.x, e.offsety = n.min.z - t.min.z), r  &&  r.tileSize_x  &&  r.tileSize_y  &&  (e.repeatx  *=  1 / r.tileSize_x / e.scale.x, e.repeaty  *=  1 / r.tileSize_y / e.scale.z))
}
updateTexture(e) {

    const t = new THREE.Box3;
    e.forEach((e => {

        const o = new THREE.Vector3(e.max_vertex.x / 100, -e.max_vertex.z / 100, e.max_vertex.y / 100),
        i = new THREE.Vector3(e.min_vertex.x / 100, -e.min_vertex.z / 100, e.min_vertex.y / 100);
        i.applyMatrix4(e.textureMatrix), o.applyMatrix4(e.textureMatrix), t.expandByPoint(i), t.expandByPoint(o)
    })),
e.forEach((e => {

    this._updateTexture(e, t)
}))
}
}
}

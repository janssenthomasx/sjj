/**
 * Module: DExtruding
 * Original ID: 91808
 * Exports: DExtruding
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DExtruding = void 0;
const i = o(34225),
n = o(55256),
r = o(92910),
a = o(87861),
s = o(40747),
l = o(81711),
c = o(77),
d = o(41861);
class h extends i.CabinetBase {

    constructor(e, t, o) {

        super(e, t, o),
        this.materialMap = new Map
    }
onUpdate() {

    const e = this.entity.material,
    t = e.seekId,
    o = this.entity.sideMaterial,
    i = (null  ==  o ? void 0 : o.seekId)  ||  t;
    this.materialMap.set(t, {

        material: e,
        textureType: this.entity.textureType
    }),
i  ! ==   t  &&  this.materialMap.set(i, {

    material: o,
    textureType: this.entity.sideTextureType
});
const r = this.entity.height,
a = this.entity.getPaths().map((e => {

    const t = e.map((e => new THREE.Vector3(e.x, e.y, e.z)));
    return new n.Loop(t).isAnticlockwise()  ||  t.reverse(), t
}));
let s;
if (a[0]  &&  0  ! ==   a[0].length  &&  (s = GeLib.PolygonUtils.getPlaneFromPolygon(a[0])), !s) return void d.Logger.console.error("Invalid PExtruding paths.");
const h = s.normal;
let u = h.dot(new THREE.Vector3(0, 0, 1)) > .95 ? new THREE.Vector3(1, 0, 0) : s.xRay;
const g = h.clone().cross(u).normalize();
u = g.clone().cross(h).normalize();
const p = h.clone().multiplyScalar(-s.constant),
f = a.map((e => e.map((e => {

    const t = e.clone().sub(p);
    return {

        x: t.dot(u),
        y: t.dot(g)
    }
})))),
m = new n.Coordinate3(p, u, g),
y = new n.Vector3(h.clone().setLength(r));
let _ = !1;
const C = this.entity.getHolePathsWithDirection(),
S = [];
if (C) {

    _ = !0;
    const {

        coordinate3: e,
        paths: t
    } = C;
t.forEach((t => {

    var o, i;
    let a;
    a = void 0  ! ==   t.from  &&  void 0  ! ==   t.to ? l.alg.BodyBuilder.extrude(e, new n.Polygon(t.points), new n.Vector3(e.getDz().clone()), t.from, t.to) : l.alg.BodyBuilder.extrude(e, new n.Polygon(t.points), new n.Vector3(e.getDz().clone()), null  ! ==   (o = t.from)  &&  void 0  ! ==   o ? o : 0, null  ! ==   (i = t.to)  &&  void 0  ! ==   i ? i : r), S.push(a)
}))
}
if (a.length > 1  ||  S.length) {

    const e = [],
    t = this.entity.segmentPathsDepth;
    if (a.forEach(((o, i) => {

        let a, s, c;
        t[i]  &&  (a = t[i].from, s = t[i].to), void 0  ! ==   a  &&  void 0  ! ==   s  &&  s - a < r ? (_ = !0, c = l.alg.BodyBuilder.extrude(m, new n.Polygon(o), new n.Vector3(h.clone()), a, s)) : c = l.alg.BodyBuilder.extrude(m, new n.Polygon(o), new n.Vector3(h.clone()), 0, r), e.push(c)
    })), _) {

    const t = e.slice(1).concat(S),
    o = e[0],
    i = t.reduce(((e, t) => {

        const o = (0, c.csgBoolean)(e, t, !0);
        return 0  ! ==   o.polygons.length ? o : e
    }), (0, c.brepToCsg)(o));
if (i) return void (this._flatMesh = i.toMeshData())
}
const o = f[0],
i = f.slice(1),
s = HSCore.Util.Collision.ClipPolygon2([o], i, {

    operation: HSCore.Util.Collision.ClipType.diff
}),
d = [];
s.forEach((e => {

    d.push(e.outer), d.push(...e.holes)
}));
const u = d.map((e => HSCore.Util.Math.removeDuplicatePoints(e))),
g = n.MathAlg.MeshUtil.extrudeSeperateFaces(u, m, y);
return void (this._flatMesh = {

    top: [g.top],
    bottom: [g.bottom],
    sides: g.sides
})
}
const P = n.MathAlg.MeshUtil.extrudeSeperateFaces(f, m, y);
this._flatMesh = {

    top: [P.top],
    bottom: [P.bottom],
    sides: P.sides
}
}
toGraphicsData() {

    const e = {

        objects: [],
        meshDefs: []
    };
if (!this._flatMesh) return e;
const t = this.entity;
if (t.isFlagOn(HSCore.Model.EntityFlagEnum.hidden)  ||  t.isFlagOn(HSCore.Model.EntityFlagEnum.removed)) return e;
const o = HSCore.Util.Matrix3DHandler.getMatrix4(t),
i = new THREE.Vector3,
a = new THREE.Quaternion,
s = new THREE.Vector3(1, 1, 1);
o.decompose(i, a, s);
const l = this.getHostRoom(t),
c = {

    entityId: t.ID,
    type: HSConstants.GraphicsObjectType.Mesh,
    visible: !0,
    position: new Float32Array([i.x, i.y, i.z]),
    rotation: new Float32Array([a.x, a.y, a.z, a.w]),
    scale: new Float32Array([1, 1, 1]),
    customAttrs: {

        roomType: l ? (l.roomType  ||  "none") + "-" + l.ID : "none",
        roomArea: l ? r.RoomUtil.getArea(l) : 0,
        type: "Cabinet"
    }
},
d = [],
h = [],
u = [...this.materialMap.keys()];
if (this._getMergedMeshByMaterial(void 0, h), u.forEach((e => {

    this._getMergedMeshByMaterial(e, h)
})), this.entity.modelCutPlanes  &&  this.entity.modelCutPlanes.length) {

const e = this.entity.modelCutPlanes.length;
for (let t = 0; t < e; t++) {

    const e = h.slice(0),
    o = new Map;
    e.forEach(((e, t) => {

        delete e.material, o.set(e, h[t])
    }));
const i = n.MathAlg.MeshUtil.clipSeperate(e, this.entity.modelCutPlanes[t], !0),
r = [];
if (i.forEach(((e, t) => {

    if (e) {

        const i = o.get(e);
        if (i) {

            t.material = i.material;
            const e = h.indexOf(i);
            h[e] = t
        }
} else r.push(t)
})), r.length > 0) {

const e = h.find((e => e.material   == =  this.entity.material.seekId));
if (e) {

    const t = h.indexOf(e),
    o = this._mergeFlatMesh(e, ...r);
    o  &&  (o.material = null  ==  e ? void 0 : e.material, h[t] = o)
} else {

const e = this._mergeFlatMesh(...r);
e  &&  (e.material = this.entity.material.seekId, h.push(e))
}
}
}
}
return h.length  &&  h.forEach((e => {

    if (e.material) {

        const t = this.materialMap.get(e.material);
        if (t) {

            const {

                material: o,
                textureType: i
            } = t, n = this._getExtrudeMaterial(e.uvs, o, i);
        return delete e.material, void d.push({

            mesh: e,
            material: n
        })
}
}
const t = this._getExtrudeMaterial(e.uvs, this.entity.material, this.entity.textureType);
d.push({

    mesh: e,
    material: t
})
})),
d.forEach((t => {

    const o = THREE.Math.generateUUID(),
    i = {

        meshKey: o,
        vertexPositions: new Float32Array(t.mesh.vertices),
        vertexNormals: new Float32Array(t.mesh.normals),
        vertexUVs: new Float32Array(t.mesh.uvs),
        vertexCount: t.mesh.vertices.length / 3,
        faceIndices: new Uint32Array(t.mesh.faces),
        indexCount: t.mesh.faces.length
    },
n = Object.assign({

    seekId: "",
    material: t.material,
    mesh: o,
    graphicsPath: `${
        this.entity.ID
    }/${
    o
}`
}, c);
e.meshDefs.push(i), e.objects.push(n)
})),
this.materialMap.clear(),
e
}
_getExtrudeMaterial(e, t, o) {

    const i = t.offsetX  ||  0,
    r = t.offsetY  ||  0,
    l = (new THREE.Matrix3).translate(i, r),
    c = t.flipX ? -1 : 1,
    d = t.flipY ? -1 : 1;
    let h = t.tileSize_x  ||  1,
    u = t.tileSize_y  ||  1;
    const g = THREE.Math.degToRad(t.rotation  ||  0),
    p = (new THREE.Matrix3).rotate(g);
    if (o   == =  s.TexturePaveTypeEnum.stretch) {

        let t = this._getUVbox(e);
        if (0  ! ==   g) {

            const e = t.getCornerPts(),
            o = t.getCenter();
            t = new n.Box2;
            for (const i of e) t.expandByPoint(i.rotated(o, g))
        }
    const o = t.getSize();
    h = o.x,
    u = o.y
}
const f = c / h,
m = d / u,
y = (new THREE.Matrix3).scale(f, m),
_ = (new THREE.Matrix3).multiplyMatrices(y, p),
C = (new THREE.Matrix3).multiplyMatrices(_, l);
let S = a.Util.getMaterialObject(t);
return S = a.Util.setGraphicMaterialParam(S, t, this.entity, !1, !1),
S.diffuseMapUvTransform = C,
S.normalMapUvTransform = new THREE.Matrix3,
S
}
_getUVbox(e) {

    const t = new n.Box2;
    for (let o = 0; o < e.length; o  +=  2) t.expandByPoint(new n.Vector2(e[o], e[o + 1]));
    return t
}
_getMergedMeshByMaterial(e, t) {

    var o;
    if (!this._flatMesh) return;
    const i = this._flatMesh.sides.flat(),
    n = this._flatMesh.top.filter((t => t.material   == =  e)),
    r = this._flatMesh.bottom.filter((t => t.material   == =  e)),
    a = i.filter((t => t.material   == =  e)),
    s = [];
    if (e) {

        const t = this._mergeFlatMesh(...n, ...r, ...a);
        t  &&  (t.material = e, s.push(t))
    } else {

    const e = this._mergeFlatMesh(...n, ...r),
    t = this._mergeFlatMesh(...a);
    e  &&  (e.material = this.entity.material.seekId, s.push(e)),
    t  &&  (t.material = (null   == =  (o = this.entity.sideMaterial)  ||  void 0   == =  o ? void 0 : o.seekId)  ||  this.entity.material.seekId, s.push(t))
}
return s.length > 0 ? (s.forEach((e => {

    t.push(e)
})), s) : void 0
}
_mergeFlatMesh(...e) {

    const t = e.filter((e => e.vertices.length > 0));
    return 1   == =  t.length ? t[0] : t.length > 1 ? n.MathAlg.MeshUtil.merge(...t) : void 0
}
}
t.DExtruding = h
}

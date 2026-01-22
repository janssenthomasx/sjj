/**
 * Module: DSweep
 * Original ID: 61526
 * Exports: DSweep
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DSweep = void 0;
const i = o(34225),
n = o(55256),
r = o(81711),
a = o(92910),
s = o(87861),
l = o(41500);
class c extends i.CabinetBase {

    get modelDSweep() {

        return this.entity
    }
onUpdate() {

    if (!this.modelDSweep.profile) return;
    const e = n.SVGParser.stringToPolyCurves(this.modelDSweep.profile)[0],
    t = e.getAllCurves(),
    o = t[0],
    i = t[t.length - 1];
    if (o.getStartPt().distanceTo(i.getEndPt()) > .001) {

        const t = [i.getEndPt(),
            new n.Vector2(0, 0),
            o.getStartPt()];
        (t[0].distanceTo(t[1]) < .001  ||  t[1].distanceTo(t[2]) < .001)  &&  t.splice(1, 1);
        for (let o = 0; o < t.length - 1; o++) e.addCurve(new n.Line2d(t[o], t[o + 1]))
    }
this.modelDSweep.profileTransform  &&  e.transform(this.modelDSweep.profileTransform);
const a = this.modelDSweep.paths[0]  ||  [];
if (0   == =  a.length) return;
let s;
const c = a[0].getStartTangent().normalize();
if (this.modelDSweep.profileRefYDir) {

    const t = new n.Vector3(this.modelDSweep.profileRefYDir),
    o = t.cross(c),
    i = new n.Coordinate3(a[0].getStartPt(), o, t),
    d = (0, l.segment3dToPoints)(a),
    h = (0, l.pointsToLine3ds)(d);
    s = r.alg.BodyBuilder.sweep(i, new n.Polygon(new n.Loop(e.getAllCurves())), h)
} else {

const t = a[0],
o = a.length > 1  &&  t.isLine3d()  &&  a.slice(1).every((e => e.isLine3d()  &&  e.isParallelTo(t)));
let i = 1   == =  a.length  ||  o ? new n.Vector3(0, 0, 1) : n.CurveUtil.getDzByCurves(a).reverse();
i.isParallel(new n.Vector3(0, 0, 1))  &&  (i = new n.Vector3(0, 0, 1));
const d = c.cross(i),
h = new n.Coordinate3(a[0].getStartPt(), d, i);
if (1   == =  a.length  &&  a[0].getLength() < .001) return;
const u = (0, l.segment3dToPoints)(a),
g = (0, l.pointsToLine3ds)(u),
p = new n.Loop(e.getAllCurves()),
f = p.copyAllCurves();
if (f.some((e => e.isLine2d()  &&  e.getDirection().equals(n.Vector2.O())  ||  f.every((t => {

    const o = n.MathAlg.PositionJudge.curveCurveOverlap(e.extendDouble(1e3), t);
    return o   == =  n.MathAlg.CurveCuvePositonType.OVERLAP  ||  o   == =  n.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP
}))))) return;
s = r.alg.BodyBuilder.sweep(h, new n.Polygon(p), g)
}
const d = s.getFaces().map((e => n.MathAlg.MeshUtil.toFlatMesh(e.tessellate().mesh)));
this._flatMesh = n.MathAlg.MeshUtil.merge(...d);
const h = this.modelDSweep.modelCutPlanes.length;
for (let e = 0; e < h; e++) this._flatMesh = n.MathAlg.MeshUtil.clip(this._flatMesh, this.modelDSweep.modelCutPlanes[e], !1)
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
n = new THREE.Quaternion,
r = new THREE.Vector3(1, 1, 1);
o.decompose(i, n, r);
const s = this.getHostRoom(t),
l = {

    entityId: t.ID,
    type: HSConstants.GraphicsObjectType.Mesh,
    visible: !0,
    position: new Float32Array([i.x, i.y, i.z]),
    rotation: new Float32Array([n.x, n.y, n.z, n.w]),
    scale: new Float32Array([1, 1, 1]),
    customAttrs: {

        roomType: s ? (s.roomType  ||  "none") + "-" + s.ID : "none",
        roomArea: s ? a.RoomUtil.getArea(s) : 0,
        type: "Cabinet"
    }
},
c = THREE.Math.generateUUID(),
d = {

    meshKey: c,
    vertexPositions: new Float32Array(this._flatMesh.vertices),
    vertexNormals: new Float32Array(this._flatMesh.normals),
    vertexUVs: new Float32Array(this._flatMesh.uvs),
    vertexCount: this._flatMesh.vertices.length / 3,
    faceIndices: new Uint32Array(this._flatMesh.faces),
    indexCount: this._flatMesh.faces.length
},
h = Object.assign({

    material: this._getSweepMaterial(),
    seekId: "",
    mesh: c,
    graphicsPath: `${
        this.entity.ID
    }/${
    c
}`
}, l);
return e.meshDefs.push(d),
e.objects.push(h),
e
}
_getSweepMaterial() {

    const e = this.entity.material,
    t = e.offsetX  ||  0,
    o = e.offsetY  ||  0,
    i = (new THREE.Matrix3).translate(t, o),
    n = e.flipX ? -1 : 1,
    r = e.flipY ? -1 : 1,
    a = n / (e.tileSize_x  ||  1),
    l = r / (e.tileSize_y  ||  1),
    c = (new THREE.Matrix3).scale(a, l),
    d = THREE.Math.degToRad(e.rotation  ||  0),
    h = (new THREE.Matrix3).rotate(d),
    u = (new THREE.Matrix3).multiplyMatrices(c, h),
    g = (new THREE.Matrix3).multiplyMatrices(i, u);
    let p = s.Util.getMaterialObject(e);
    return p = s.Util.setGraphicMaterialParam(p, e, this.entity, !1, !1),
    p.diffuseMapUvTransform = g,
    p.normalMapUvTransform = new THREE.Matrix3,
    p
}
}
t.DSweep = c
}

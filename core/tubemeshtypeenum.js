/**
 * Module: TubeMeshTypeEnum
 * Original ID: 60585
 * Exports: TubeMeshCreator, JunctionBoxParam, TubeMeshTypeEnum
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.TubeMeshCreator = t.precision = t.waterTubeThickness = t.waterPathR = t.elecPathR = t.JunctionBoxParam = t.TubeMeshTypeEnum = void 0;
const i = o(55256),
n = o(81711),
r = o(87861),
a = o(41861);
var s,
l;
! function (e) {

    e[e.straight = 0] = "straight",
    e[e.elecVertical = 1] = "elecVertical",
    e[e.waterVertical = 2] = "waterVertical",
    e[e.connectorT = 3] = "connectorT",
    e[e.other = 4] = "other"
}(s = t.TubeMeshTypeEnum  ||  (t.TubeMeshTypeEnum = {
})),
function (e) {

    e[e.width = .086] = "width",
    e[e.thickness = .05] = "thickness"
}(l = t.JunctionBoxParam  ||  (t.JunctionBoxParam = {
})),
t.elecPathR = .1,
t.waterPathR = .03,
t.waterTubeThickness = .005,
t.precision = 1e-6;
class c {

    constructor() {

        this._length = 1,
        this._diameter = .5,
        this._axisX = new i.Vector3(this._length, 0, 0),
        this._axisY = new i.Vector3(0, this._length, 0),
        this._baseLoops = this._genBaseLoopCircle(),
        this._defaultElecCorner = [],
        this._defaultWaterCorner = []
    }
get axisX() {

    return this._axisX
}
get axisY() {

    return this._axisY
}
clear() {

    this._defaultElecCorner = [],
    this._defaultWaterCorner = [],
    this._defaultStraight = void 0,
    this._defaultJunctionBox = void 0
}
_genBaseLoopCircle(e = .5, t = !1) {

    const o = i.Arc2d.makeArcByStartEndAngles(i.Vector2.O(), e, 0, 2 * Math.PI, !0);
    if (!t) return [
        [o]
    ];
const n = o.discreteBySegmentCount(16),
r = [];
for (let e = 0, t = 1; t < n.length; e = t++) r.push(new i.Line2d(n[e], n[t]));
return [r]
}
getDefaultMesh(e, o, n) {

    switch (e) {

        case s.straight:
        return this._defaultStraight  ||  (this._defaultStraight = this.createTube([new i.Line3d(i.Vector3.X(-this._length / 2), i.Vector3.X(this._length / 2))])),
        this._defaultStraight;
        case s.elecVertical:
        {

            let e = n  ||  t.elecPathR;
            e = Math.round(e / t.precision) * t.precision;
            const r = this._defaultElecCorner.find((t => i.MathUtil.isNearlyEqual(e, t.pathR)  &&  i.MathUtil.isNearlyEqual(o, t.tubeDiameter)));
            let a = null  ==  r ? void 0 : r.mesh;
            if (!a) {

                const t = i.Arc3d.makeArcByStartEndPoints(new i.Vector3(e, e, 0), e, i.Vector3.Z(1), i.Vector3.X(e), i.Vector3.Y(e), !1);
                a = this.createTube([t], o),
                a  &&  this._defaultElecCorner.push({

                    pathR: e,
                    tubeDiameter: o,
                    mesh: a
                })
        }
    return a
}
case s.waterVertical:
{

    const e = this._defaultWaterCorner.find((e => i.MathUtil.isNearlyEqual(o, e.tubeDiameter)));
    let n = null  ==  e ? void 0 : e.mesh;
    if (!n) {

        const e = [new i.Line3d(i.Vector3.Y(t.waterPathR), i.Vector3.O()),
            new i.Line3d(i.Vector3.O(), i.Vector3.X(t.waterPathR))];
        n = this.createTube(e, o + t.waterTubeThickness, !0),
        n  &&  this._defaultWaterCorner.push({

            tubeDiameter: o,
            mesh: n
        })
}
return n
}
case s.connectorT:
return this.createTube([new i.Line3d(i.Vector3.X(-this._length), i.Vector3.X(this._length)), new i.Line3d(i.Vector3.O(), i.Vector3.Y(this._length))]);
default:
return
}
}
getJunctionBoxMesh() {

    if (!this._defaultJunctionBox) {

        const e = l.width,
        t = l.width,
        o = l.thickness,
        i = new THREE.BoxBufferGeometry(e, o, -t),
        {

            pos: n,
            normal: a,
            uv: s,
            indices: c
        } = r.Util.bufferGeometrytoMeshDef(i);
    this._defaultJunctionBox = {

        faceIndices: c,
        indexCount: c.length,
        vertexPositions: n,
        vertexCount: n.length / 3,
        vertexNormals: a,
        vertexUVs: s
    }
}
return this._defaultJunctionBox
}
createTube(e, t, o = !1) {

    const r = e => {

        const t = e.getFaces().map((e => i.MathAlg.MeshUtil.toFlatMesh(e.tessellate(void 0, i.DiscreteParameter.LOW).mesh)));
        let o = t[0];
        for (let e = 1; e < t.length; e++) o = i.MathAlg.MeshUtil.merge(o, t[e]);
        return o
    };
let s;
try {

    if (e.length > 2  &&  !o) {

        const o = t ? this._genBaseLoopCircle(t / 2) : this._baseLoops,
        a = e.map((e => n.alg.BodyBuilder.sweepByCurve2ds([e], o))).map((e => r(e)));
        s = a[0];
        for (let e = 1; e < a.length; e++) s = i.MathAlg.MeshUtil.merge(s, a[e])
    } else {

    let o = !1;
    if (2   == =  e.length) {

        const t = i.MathAlg.PositionJudge.curveToCurve(e[0], e[1]);
        o = !(t   == =  i.MathAlg.CurveCuvePositonType.NOT_INTERSECT  ||  t   == =  i.MathAlg.CurveCuvePositonType.INTERSECT_ON)
    }
const a = e.length > 1,
l = t ? this._genBaseLoopCircle(t / 2, a) : this._baseLoops,
c = o ? [e[0]] : e,
d = n.alg.BodyBuilder.sweepByCurve2ds(c, l, void 0, n.alg.PreviewType.PreviewOnly);
s = r(d)
}
} catch (e) {

a.Logger.console.warn(!1, e)
}
return s  &&  this.bufferToMeshDef(s)
}
_quaternionFromAxisAngle(e, t, o, n = !1) {

    let r = e.cross(t);
    (r.equals(i.Vector3.O())  ||  n)  &&  (r = o),
    r.normalize();
    const a = e.angleTo(t, r);
    return (new i.Quaternion).setFromAxisAngle(r, a)
}
bufferToMeshDef(e) {

    return {

        vertexPositions: new Float32Array(e.vertices),
        vertexNormals: new Float32Array(e.normals),
        vertexUVs: new Float32Array(e.uvs),
        vertexCount: e.vertices.length / 3,
        faceIndices: new Uint32Array(e.faces),
        indexCount: e.faces.length
    }
}
combineMesh(e, t) {

    const o = (e, t) => {

        const o = e instanceof Float32Array ? new Float32Array(e.length + t.length) : new Uint16Array(e.length + t.length);
        return o.set(e),
        o.set(t, e.length),
        o
    },
i = e.vertexCount + t.vertexCount,
n = o(e.vertexPositions, t.vertexPositions),
r = o(e.vertexNormals, t.vertexNormals),
a = o(e.vertexUVs, t.vertexUVs),
s = e.indexCount + t.indexCount,
l = o(e.faceIndices, t.faceIndices);
for (let o = e.indexCount; o < e.indexCount + t.indexCount; o++) l[o]  +=  i;
return {

    vertexCount: i,
    vertexPositions: n,
    vertexNormals: r,
    vertexUVs: a,
    indexCount: s,
    faceIndices: l
}
}
getTransform(e, t) {

    let o;
    switch (t) {

        case s.straight:
        o = this.getTubeTransform(e.sidePoints[0], e.sidePoints[1], e.dia);
        break;
        case s.elecVertical:
        case s.waterVertical:
        o = this.getConnectVerticalTransform(e.nodePos, e.sidePoints[0], e.sidePoints[1], e.dia);
        break;
        default:
        o = new i.Matrix4
    }
return this.transToTreeMatrix(o)
}
getTubeTransform(e, t, o) {

    const n = new i.Vector3(e.x, e.y, e.z),
    r = new i.Vector3(t.x, t.y, t.z),
    a = r.subtracted(n),
    s = a.getLength();
    a.normalize();
    const l = this._quaternionFromAxisAngle(this._axisX, a, this._axisY),
    c = new i.Vector3(s, o, o),
    d = n.midTo(r);
    return this._compose(d, l, c)
}
getConnectVerticalTransform(e, t, o, n) {

    const r = new i.Vector3(e),
    a = new i.Vector3(t).subtract(r).normalize(),
    s = new i.Vector3(o).subtract(r).normalize();
    this._axisY.angleTo(s, a);
    const l = this._quaternionFromAxisAngle(this._axisX, a, s),
    c = this._axisY.transformed(i.Matrix4.makeRotateFromQuaternion(l)),
    d = this._quaternionFromAxisAngle(c, s, a, !0).multiply(l),
    h = new i.Vector3(1, 1, 1);
    return this._compose(r, d, h)
}
_compose(e, t, o) {

    const n = i.Matrix4.makeScale(i.Vector3.O(), o);
    return i.Matrix4.makeRotateFromQuaternion(t).multiply(n).setTranslation(e)
}
transToTreeMatrix(e) {

    return (new THREE.Matrix4).fromArray(e.toArray())
}
getBoundBox(e, o) {

    const n = e.sidePoints[0],
    r = e.sidePoints[1];
    let a;
    switch (o) {

        case s.straight:
        {

            const t = new i.Vector3(-this._length / 2, this._diameter, this._diameter),
            o = new i.Vector3(this._length / 2, -this._diameter, -this._diameter),
            s = this.getTubeTransform(n, r, e.dia);
            a = new i.Box3([t.transform(s), o.transform(s)])
        }
    break;
    case s.elecVertical:
    {

        const t = e.nodePos,
        o = new i.Vector3(n).subtract(t),
        s = new i.Vector3(r).subtract(t),
        l = new i.Vector3(-e.dia / 2, -e.dia / 2, -e.dia / 2),
        c = new i.Vector3(o.getLength(), s.getLength(), e.dia / 2),
        d = this.getConnectVerticalTransform(e.nodePos, n, r, e.dia);
        a = new i.Box3([l.transform(d), c.transform(d)])
    }
break;
case s.waterVertical:
{

    const o = new i.Vector3(-e.dia / 2, -e.dia / 2, -e.dia / 2),
    s = new i.Vector3(t.waterPathR, t.waterPathR, e.dia / 2),
    l = this.getConnectVerticalTransform(e.nodePos, n, r, e.dia);
    a = new i.Box3([o.transform(l), s.transform(l)])
}
break;
default:
{

    const t = e.nodePos ? new i.Vector3(e.nodePos.x, e.nodePos.y, e.nodePos.z) : new i.Vector3,
    o = [];
    o.push(...e.sidePoints);
    const n = o.map((e => new i.Vector3(e.x, e.y, e.z)));
    n.push(t),
    a = new i.Box3(n),
    a.max.add({

        x: e.dia / 2,
        y: e.dia / 2,
        z: e.dia / 2
    }),
a.min.subtract({

    x: e.dia / 2,
    y: e.dia / 2,
    z: e.dia / 2
})
}
}
return [a.min.x,
    a.min.y,
    a.min.z,
    a.max.x,
    a.max.y,
    a.max.z]
}
calculateCrossArc(e) {

    var t;
    const o = [],
    n = 1.2 * e.diameter;
    if (e.route[0].getType()  ! ==   i.EN_GEO_ELEMENT_TYPE.EN_LINE_3D) return [e.route[0]];
    const r = e.route[0];
    if (r.getLength() < 2 * n) return [r];
    const a = r.getDirection().multiplied(n),
    s = new i.Line3d(r.getStartPt().added(a), r.getEndPt().subtracted(a)),
    l = HSCore.Doc.getDocManager().activeDocument.scene.activeLayer,
    c = [];
    if (null   == =  (t = l.concealedWork)  ||  void 0   == =  t  ||  t.tubeTrees.forEach((t => {

        t.tubes.forEach((t => {

            if (Number(e.id)  <=  Number(t.id)) return;
            if (!t.route.length  ||  t.route[0].getType()  ! ==   i.EN_GEO_ELEMENT_TYPE.EN_LINE_3D) return;
            const o = t.route[0];
            if (o.isParallelTo(r)) return;
            const n = i.MathAlg.CalculateIntersect.curve3ds(s, o);
            n.length > 0  &&  c.push({

                pt: n[0].point,
                dir: o.getDirection()
            })
    }))
})), c.length < 1) return [r];
c.sort(((e, t) => r.getParamAt(e.pt) - r.getParamAt(t.pt)));
let d = r.getDirection();
d = d.multiplied(n);
const h = (e, t) => {

    const o = d.cross(e.dir);
    o.z > 0  &&  (o.z = -o.z);
    const n = e.pt.subtracted(d),
    r = t.pt.added(d),
    a = n.midTo(r);
    return a.add(o),
    i.Arc3d.makeArcByThreePoints(n, a, r)
};
let u = c[0],
g = c[0];
const p = [];
for (let e = 1; e < c.length; e++) {

    const t = c[e];
    if (f = g, !(t.pt.sqDistanceTo(f.pt) > n * n * 9)) {

        g = t;
        continue
    }
const o = h(u, g);
o  &&  p.push(o),
u = t,
g = t
}
var f;
const m = h(u, g);
if (m  &&  p.push(m), p.length > 0) {

    let e = r.getStartPt();
    for (let t = 0; t < p.length; t++) o.push(new i.Line3d(e, p[t].getStartPt())),
    o.push(p[t]),
    e = p[t].getEndPt();
    o.push(new i.Line3d(e, r.getEndPt()))
} else o.push(r);
return o
}
}
t.TubeMeshCreator = c,
c.instance = new c
}

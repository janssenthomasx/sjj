/**
 * Module: TriEdge
 * Original ID: 62781
 * Exports: GraphicsCutter, PolyLine, TriEdge
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.GraphicsCutter = t.PolyLine = t.TriEdge = void 0;
const i = o(55256),
n = o(97740),
r = o(41861);
class a {

    constructor(e, t) {

        this.from = e,
        this.to = t,
        this._id = "",
        this._id = this.from < this.to ? this.from + "-" + this.to : this.to + "-" + this.from
    }
get id() {

    return this._id
}
}
t.TriEdge = a;
class s {

    constructor(e, t) {

        this.pts = e,
        this.indices = t
    }
clipByPlane(e) {

    const t = this.pts,
    o = [];
    for (let n = 0; n < this.indices.length;) {

        const r = this.indices[n++],
        a = this.indices[n++],
        s = new i.Vector3(this.pts[r]),
        l = new i.Vector3(this.pts[a]),
        c = new i.Line3d(s, l),
        d = i.MathAlg.Intersect.curveSurface(c, e),
        h = i.MathAlg.CalculateDistance.pointToSurfaceSigned(s, e),
        u = i.MathAlg.CalculateDistance.pointToSurfaceSigned(l, e);
        if (!(Math.abs(h) < 1e-6  &&  Math.abs(u) < 1e-6))
        if (0   == =  d.length) h > 0  &&  (o.push(r), o.push(a));
        else {

            const e = d[0];
            e.equals(s)  &&  u > 0  ||  e.equals(l)  &&  h > 0 ? (o.push(r), o.push(a)) : h > 0  &&  (t.push(e), o.push(r), o.push(t.length - 1))
        }
}
if (0  ! ==   o.length) return new s(t, o)
}
clipByLoop(e, t) {

    const o = [],
    r = [],
    a = new i.Box2(t.getAllPoints()),
    l = e.getWorldToLocalMatrix().toArray();
    for (let e = 0; e < this.indices.length;) {

        const s = this.indices[e++],
        c = this.indices[e++],
        d = this.pts[s],
        h = this.pts[c],
        u = new i.Line3d(d, h),
        g = n.MeshTransformUtil.transformedXYZ(d, l),
        p = n.MeshTransformUtil.transformedXYZ(h, l),
        f = new i.Vector3(p).subtract(g).normalize();
        if (Math.abs(f.x) < 1e-6  &&  Math.abs(f.y) < 1e-6) i.MathAlg.PositionJudge.ptToLoop(new i.Vector2(g), t).type   == =  i.MathAlg.PtLoopPositonType.OUT  &&  (o.push(d), r.push(o.length - 1), o.push(h), r.push(o.length - 1));
        else {

            const e = new i.Line2d(g, p),
            n = new i.Box2([g, p]);
            if (a.intersectsBox(n)) {

                const n = new i.PolyCurve([e]);
                i.MathAlg.BoolOperate2d.polylineDifference(n, [t], !1).forEach((t => {

                    t.getAllCurves().forEach((t => {

                        const i = t.getStartPt(),
                        n = t.getEndPt(),
                        a = e.getParamAt(i),
                        s = e.getParamAt(n),
                        l = u.getPtAt(a),
                        c = u.getPtAt(s);
                        o.push(l), r.push(o.length - 1), o.push(c), r.push(o.length - 1)
                    }))
            }))
    } else o.push(d),
r.push(o.length - 1),
o.push(h),
r.push(o.length - 1)
}
}
if (0  ! ==   r.length) return new s(o, r)
}
getLength() {

    let e = 0;
    for (let t = 0; t < this.indices.length;) {

        const o = this.indices[t++],
        n = this.indices[t++],
        r = new i.Vector3(this.pts[o]),
        a = new i.Vector3(this.pts[n]);
        e  +=  r.distanceTo(a)
    }
return e
}
}
t.PolyLine = s;
class l {

    clipGeomByObstacles(e, t, o, n = {
    }) {

    const a = new Map,
    s = o.getLocalToWorldMatrix(),
    l = o.getWorldToLocalMatrix(),
    c = new Map;
    for (const [t, o] of e.faces) {

        let e = t.slice(0, t.lastIndexOf(">"));
        if (n.isBackgroundWallArray) {

            const o = t.indexOf(">"),
            i = t.slice(0, o),
            n = t.slice(o + 1);
            e = i + n.slice(n.indexOf(">") + 1)
        } else n.isSweepModel  &&  (e = t.slice(0, t.indexOf("/")));
    const i = c.get(e);
    i ? i.push(o) : c.set(e, [o])
}
c.forEach((e => {

    let o = [];
    const c = [];
    for (const t of e) {

        const e = this.convertFaceGeom2Mesh(t, l);
        o.push(e), c.push(t)
    }
for (const a of t) {

    const {

        baseCoord: t,
        loop: s,
        extruderHeight: l
    } = a, c = new i.MathAlg.Extruder(t, s, l);
try {

    const e = i.MathAlg.ExtrudeClip.multiClip(c, o, {

        transformed: !0,
        fill: !n.notFill
    });
o = e.patch ? e.clipped.concat(e.patch) : e.clipped
} catch (e) {

r.Logger.console.log(e)
}
}
o  &&  o.forEach(((e, t) => {

    if (e.faces.length > 0) try {

        const o = c[t];
        if (o) a.set(o.meshKey, this.convertMeshBack2FaceGeom(e, o, s));
        else {

            const o = _.cloneDeep(c[0]),
            i = this.convertMeshBack2FaceGeom(e, o, s, t);
            a.set(i.meshKey, i)
        }
} catch (e) {

r.Logger.console.error(e)
}
}))
}));
const d = new Map;
for (const [o, i] of e.edges) {

    let e = this.convertEdgeGeom2PolyLine(i);
    for (const o of t) {

        const {

            baseCoord: t,
            loop: i
        } = o;
    e  &&  (e = e.clipByLoop(t, i))
}
e  &&  e.pts.length  >=  2  &&  d.set(o, this.convertPolylineBack2EdgeGeom(e, i))
}
return {

    faces: a,
    edges: d,
    contents: e.contents  ||  new Map
}
}
clipSweepGeomByObstacles(e, t) {

    const o = t.getUniqueParent();
    if (!o) return e;
    const i = HSCore.Util.NCustomizedFeatureModel.getObstacleInfos(o);
    if (i  &&  i.length) {

        const t = i[0].baseCoord,
        o = {

            isSweepModel: !0
        };
    return l.getInstance().clipGeomByObstacles(e, i, t, o)
}
return e
}
clipMixpaveByObstacles(e, t, o) {

    const n = {

        meshDefs: [],
        objects: []
    },
r = o.getLocalToWorldMatrix(),
a = o.getWorldToLocalMatrix();
for (const o of e.meshDefs) {

    let s = this.convertMixPave2Mesh(o, a);
    for (const e of t) {

        const {

            baseCoord: t,
            loop: o,
            extruderHeight: n
        } = e,
    r = new i.MathAlg.Extruder(t, o, n);
    s = i.MathAlg.ExtrudeClip.clip(r, s, {

        transformed: !0,
        fill: !0
    })
}
if (s.faces.length > 0) {

    const t = this.convertMeshBack2MeshDef(s, o, r),
    i = e.objects.find((e => e.mesh   == =  t.meshKey));
    n.meshDefs.push(t),
    n.objects.push(i)
}
}
return n
}
clipGeomByPlanes(e, t) {

    const o = new Map;
    for (const [n, r] of e.faces) {

        let e = this.convertFaceGeom2Mesh(r);
        for (const o of t) e = i.MathAlg.MeshUtil.clip(e, o);
        e.faces.length > 0  &&  o.set(n, this.convertMeshBack2FaceGeom(e, r))
    }
const n = new Map;
for (const [o, r] of e.edges) {

    let e = this.convertEdgeGeom2PolyLine(r);
    for (const o of t) e  &&  (e = e.clipByPlane(new i.Plane(o)));
    e  &&  e.pts.length  >=  2  &&  n.set(o, this.convertPolylineBack2EdgeGeom(e, r))
}
return {

    faces: o,
    edges: n
}
}
clipMixpaveByPlanes(e, t) {

    const o = {

        meshDefs: [],
        objects: []
    };
for (const n of e.meshDefs) {

    let r = this.convertMixPave2Mesh(n);
    for (const e of t) {

        const t = i.MathAlg.MeshUtil.clip(r, e);
        if (0   == =  t.faces.length) break;
        r = t
    }
if (r.faces.length > 0) {

    const t = this.convertMeshBack2MeshDef(r, n),
    i = e.objects.find((e => e.mesh   == =  t.meshKey));
    o.meshDefs.push(t),
    o.objects.push(i)
}
}
return o
}
clipPathByPlanes(e, t) {

    const o = [];
    for (const n of t) {

        const t = new i.Plane(n);
        for (let n = 0; n < e.length; n++) {

            const r = e[n];
            let a;
            const s = r.getStartPt(),
            l = r.getEndPt(),
            c = i.MathAlg.Intersect.curveSurface(r, t),
            d = i.MathAlg.CalculateDistance.pointToSurfaceSigned(s, t),
            h = i.MathAlg.CalculateDistance.pointToSurfaceSigned(l, t);
            if (!(Math.abs(d) < 1e-6  &&  Math.abs(h) < 1e-6)) {

                if (0   == =  c.length) d > 0  &&  (a = r);
                else {

                    const e = c[0];
                    e.equals(s)  &&  h > 0  ||  e.equals(l)  &&  d > 0 ? a = r : d > 0 ? a = new i.Line3d(s, c[0]) : h > 0  &&  (a = new i.Line3d(c[0], l))
                }
            a  &&  o.push(a)
        }
}
}
return o
}
meshwire(e) {

    var t,
    o,
    n,
    r,
    s,
    l,
    c,
    d,
    h,
    u,
    g,
    p,
    f,
    m,
    y;
    const _ = new Map,
    C = new Map,
    S = new Map;
    for (let i = 0; i < e.faces.length;) {

        const P = e.faces[i++],
        E = e.faces[i++],
        M = e.faces[i++],
        v = new a(P, E),
        b = new a(E, M),
        T = new a(M, P);
        _.has(v.id) ? (null   == =  (t = _.get(v.id))  ||  void 0   == =  t  ||  t.push(v), C.set(v.from, null   == =  (o = C.get(v.from))  ||  void 0   == =  o ? void 0 : o.filter((e => e.id  ! ==   v.id))), C.set(v.to, null   == =  (n = C.get(v.to))  ||  void 0   == =  n ? void 0 : n.filter((e => e.id  ! ==   v.id))), S.set(v.from, null   == =  (r = S.get(v.from))  ||  void 0   == =  r ? void 0 : r.filter((e => e.id  ! ==   v.id))), S.set(v.to, null   == =  (s = S.get(v.to))  ||  void 0   == =  s ? void 0 : s.filter((e => e.id  ! ==   v.id)))) : (_.set(v.id, [v]), C.set(v.from, C.has(v.from) ? [...C.get(v.from), v] : [v]), S.set(v.to, S.has(v.to) ? [...S.get(v.to), v] : [v])),
        _.has(b.id) ? (null   == =  (l = _.get(b.id))  ||  void 0   == =  l  ||  l.push(b), C.set(b.from, null   == =  (c = C.get(b.from))  ||  void 0   == =  c ? void 0 : c.filter((e => e.id  ! ==   b.id))), C.set(b.to, null   == =  (d = C.get(b.to))  ||  void 0   == =  d ? void 0 : d.filter((e => e.id  ! ==   b.id))), S.set(b.from, null   == =  (h = S.get(b.from))  ||  void 0   == =  h ? void 0 : h.filter((e => e.id  ! ==   b.id))), S.set(b.to, null   == =  (u = S.get(b.to))  ||  void 0   == =  u ? void 0 : u.filter((e => e.id  ! ==   b.id)))) : (_.set(b.id, [b]), C.set(b.from, C.has(b.from) ? [...C.get(b.from), b] : [b]), S.set(b.to, S.has(b.to) ? [...S.get(b.to), b] : [b])),
        _.has(T.id) ? (null   == =  (g = _.get(T.id))  ||  void 0   == =  g  ||  g.push(T), C.set(T.from, null   == =  (p = C.get(T.from))  ||  void 0   == =  p ? void 0 : p.filter((e => e.id  ! ==   T.id))), C.set(T.to, null   == =  (f = C.get(T.to))  ||  void 0   == =  f ? void 0 : f.filter((e => e.id  ! ==   T.id))), S.set(T.from, null   == =  (m = S.get(T.from))  ||  void 0   == =  m ? void 0 : m.filter((e => e.id  ! ==   T.id))), S.set(T.to, null   == =  (y = S.get(T.to))  ||  void 0   == =  y ? void 0 : y.filter((e => e.id  ! ==   T.id)))) : (_.set(T.id, [T]), C.set(T.from, C.has(T.from) ? [...C.get(T.from), T] : [T]), S.set(T.to, S.has(T.to) ? [...S.get(T.to), T] : [T]))
    }
if (C.forEach(((e, t) => {

    1  ! ==   e.length  &&  C.delete(t)
})), S.forEach(((e, t) => {

1  ! ==   e.length  &&  S.delete(t)
})), 0   == =  C.size) return [];
const P = [],
E = [];
for (; 0  ! ==   C.size;) {

    const t = Array.from(C.values())[0],
    o = t[0];
    let n = t[0];
    const r = [new i.Vector3(e.vertices[3 * n.from], e.vertices[3 * n.from + 1], e.vertices[3 * n.from + 2])];
    for (; o.from  ! ==   n.to;) {

        const t = C.get(n.to);
        if (!t  ||  !t.length) break;
        n = t[0],
        r.push(new i.Vector3(e.vertices[3 * n.from], e.vertices[3 * n.from + 1], e.vertices[3 * n.from + 2])),
        C.delete(n.from),
        S.delete(n.to)
    }
C.delete(o.from),
S.delete(o.to),
P.push(r),
E.push(new i.Loop(r))
}
const M = E.reduce(((e, t, o) => Math.abs(t.calcArea()) > Math.abs(E[e].calcArea()) ? o : e), 0);
for (let e = 0; e < P.length; e++) {

    const t = new i.Loop(P[e]);
    if (e  ! ==   M  &&  t.isAnticlockwise()) {

        P[e].reverse();
        break
    }
if (e   == =  M  &&  !t.isAnticlockwise()) {

    P[e].reverse();
    break
}
}
return P.unshift(P.splice(M, 1)[0]),
P
}
convertMeshBack2FaceGeom(e, t, o, n) {

    const r = o ? this._transformMesh(e, o) : e;
    t.vertexCount = r.vertices.length / 3,
    t.vertexPositions = r.vertices,
    t.vertexNormals = r.normals,
    t.vertexUVs = r.uvs,
    t.indexCount = r.faces.length,
    t.indices = r.faces,
    t.facePaths = this.meshwire(r);
    const a = new i.Box3,
    s = [];
    for (let e = 0; e < t.vertexPositions.length;) {

        const o = new i.Vector3(t.vertexPositions[e++], t.vertexPositions[e++], t.vertexPositions[e++]);
        a.expandByPoint(o),
        s.push(o)
    }
if (t.bounding = [a.min.x, a.min.y, a.min.z, a.max.x, a.max.y, a.max.z], n) {

    t.meshKey = t.meshKey + ">" + n;
    const e = i.Plane.makePlaneByPoints(s);
    e  &&  (t.surface = e, t.faceNormal = e.getNorm(), t.faceXRay = e.getUDir(), t.faceYRay = e.getVDir())
}
return t
}
convertMeshBack2MeshDef(e, t, o) {

    const i = o ? this._transformMesh(e, o) : e;
    return {

        faceIndices: i.faces,
        indexCount: i.faces.length,
        meshKey: t.meshKey,
        vertexCount: i.vertices.length / 3,
        vertexNormals: i.normals,
        vertexPositions: i.vertices,
        vertexUVs: i.uvs
    }
}
convertPolylineBack2EdgeGeom(e, t) {

    t.vertexCount = e.pts.length,
    t.vertexPositions = [],
    e.getLength() > 1  &&  (t.smoothIndices = []);
    for (const o of e.pts) t.vertexPositions.push(o.x),
    t.vertexPositions.push(o.y),
    t.vertexPositions.push(o.z);
    t.indices = [];
    for (let o = 0; o < e.indices.length;) t.indices.push(e.indices[o++]),
    t.indices.push(e.indices[o++]);
    t.indexCount = t.indices.length;
    const o = new i.Box3(e.pts);
    return t.bounding = [o.min.x,
        o.min.y,
        o.min.z,
        o.max.x,
        o.max.y,
        o.max.z],
    t
}
convertFaceGeom2Mesh(e, t) {

    const o = {

        vertices: e.vertexPositions,
        faces: e.indices,
        normals: e.vertexNormals,
        uvs: e.vertexUVs
    };
return t ? this._transformMesh(o, t) : o
}
convertEdgeGeom2PolyLine(e) {

    const t = [];
    for (let o = 0; o < e.vertexPositions.length;) {

        const i = e.vertexPositions[o++],
        n = e.vertexPositions[o++],
        r = e.vertexPositions[o++];
        t.push({

            x: i,
            y: n,
            z: r
        })
}
return new s(t, e.indices)
}
convertMixPave2Mesh(e, t) {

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
}
static getInstance() {

    return this._instance  ||  (this._instance = new l),
    this._instance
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
}
t.GraphicsCutter = l
}

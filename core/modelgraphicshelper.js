/**
 * Module: ModelGraphicsHelper
 * Original ID: 98307
 * Exports: ModelGraphicsHelper
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ModelGraphicsHelper = void 0;
const i = o(34051),
n = o(81711),
r = o(55256),
a = o(24422),
s = o(14908),
l = {

    lowPrecisionCurveLengthThreshold: .1,
    middlePrecisionCurveLengthThreshold: .2,
    midHighPrecisionCurveLengthThreshold: .8
};
class c {

    getGraphicsData(e, t) {

        const o = {

            faces: new Map,
            edges: new Map,
            contents: new Map
        },
    i = n.Continuous.ContinuousUtil.getAllInteractiveFaces(e),
    r = i.faces;
    for (const i of r) {

        if (i.pmHide) continue;
        const n = this.calcSketchDocument(t),
        r = this.getDiscreteParameter(i, t.useDynamicResolution, t.discretePrecisionParam  ||  l),
        a = this.convertFaceMeshData(i, e, n, t, r);
        if (a.indices.length  &&  o.faces.set(a.meshKey, a), t.getEdge) {

            const n = this.convertEdgeMeshData(i, e, {

                type: "GROUPEDGE",
                documentId: e.tag
            }, t);
        o.edges.set(n.meshKey, n)
    }
}
return i.contFaces.forEach((i => {

    const n = this.calcSketchDocument(t);
    try {

        const r = this.convertContinousFaceMeshData(i, e, n, t);
        if (r.indices.length  &&  o.faces.set(r.meshKey, r), t.getEdge) {

            const n = this.convertContinousEdgeMeshData(i, e, {

                type: "GROUPEDGE",
                documentId: e.tag
            }, t);
        o.edges.set(n.meshKey, n)
    }
} catch (e) {

s.Logger.console.error(`convertContinousFaceMeshData error: ${
    e
}`)
}
})),
o
}
getDiscreteParameter(e, t, o) {

    let i = r.DiscreteParameter.HIGH;
    if (!t) return i;
    const n = e.getEdges().map((e => e.getCurve())).filter((e => "ln3"  ! ==   e.getType()));
    if (n.length) {

        const e = Math.max(...n.map((e => e.getLength())));
        i = o.lowPrecisionCurveLengthThreshold  &&  e < o.lowPrecisionCurveLengthThreshold ? r.DiscreteParameter.LOW : o.middlePrecisionCurveLengthThreshold  &&  e < o.middlePrecisionCurveLengthThreshold ? r.DiscreteParameter.NORMAL : o.midHighPrecisionCurveLengthThreshold  &&  e < o.midHighPrecisionCurveLengthThreshold ? new r.DiscreteParameter(new r.Tolerance(8, Math.PI / 30), 360, 8, 300, 3600, !1) : r.DiscreteParameter.HIGH
    }
return i
}
convertFaceMeshData(e, t, o, i, n) {

    const s = {

        meshKey: "",
        vertexCount: 0,
        vertexPositions: [],
        vertexNormals: [],
        vertexUVs: [],
        srcUvBox: {

            min: {

                x: 0,
                y: 0
            },
        max: {

            x: 0,
            y: 0
        }
},
indexCount: 0,
indices: [],
facePaths: new Array,
needReverseProjectionPlane: !1,
surface: e.getSurface(),
bounding: [],
customData: {

    userDefinedId: "",
    needNotClipper: !1
},
sketchModelData: {

    type: "",
    documentId: "",
    area: 0,
    isLightband: !1,
    isMolding: !1,
    isLightSlot: !1
}
},
l = e.discrete(n);
s.meshKey = i.entityTag + "/" + t.tag + "/" + e.tag,
s.vertexCount = l.vertices.length;
for (const e of l.vertices) s.vertexPositions.push(e[0]),
s.vertexPositions.push(e[1]),
s.vertexPositions.push(e[2]);
for (const e of l.normals) s.vertexNormals.push(e[0]),
s.vertexNormals.push(e[1]),
s.vertexNormals.push(e[2]);
const c = [];
for (const e of l.uvs) s.vertexUVs.push(e[0]),
s.vertexUVs.push(e[1]),
c.push({

    x: e[0],
    y: e[1]
});
const d = new r.Box2(c),
{

    srcUvBox: h
} = s;
h.min.x = d.min.x,
h.min.y = d.min.y,
h.max.x = d.max.x,
h.max.y = d.max.y,
s.indexCount = 3 * l.faces.length;
for (const e of l.faces) s.indices.push(e[0]),
s.indices.push(e[1]),
s.indices.push(e[2]);
e.getWires().forEach(((e, t) => {

    s.facePaths.push(((e, t) => {

        const o = [],
        i = e.getCoedge3ds();
        for (const e of i) {

            const t = e.getCurve().discrete(r.DiscreteParameter.HIGH);
            for (let e = 0; e < t.length - 1; e++) o.push(t[e])
        }
    return o.push(o[0]), t ? new r.Loop(o).isAnticlockwise()  ||  o.reverse() : new r.Loop(o).isAnticlockwise()  &&  o.reverse(), o.map((e => e.toXYZ()))
})(e, 0   == =  t))
}));
const u = s.surface instanceof r.Plane;
let g = !1;
if (u  &&  (i.isCeiling  ||  i.isLightSlot  ||  i.isRoof)) {

    const t = s.surface.getNormAt(s.facePaths[0][0]),
    o = e.getSameDirWithSurface() ? t : t.reverse();
    g = this.isNormalSameDirection(o, new THREE.Vector3(0, 0, -1))
}
s.needReverseProjectionPlane = !!((i.isCeiling  ||  i.isLightSlot  ||  i.isRoof)  &&  u  &&  g);
const p = e.getBoundingBox();
if (s.bounding = [p.min.x, p.min.y, p.min.z, p.max.x, p.max.y, p.max.z], s.customData = Object.assign({

    userDefinedId: e.tag,
    needNotClipper: !0
}, e.userData), s.sketchModelData = o, s.sketchModelData.area = e.calcPolygon().calcArea(), e.getSurface().isPlane()) {

const t = e.getCenterNorm();
if (s.faceNormal = t.normalize(), !i.isRoof  &&  !i.isStairs  &&  s.facePaths.length > 0) {

    const e = new a.UVCoordHelper(new r.Coordinate3),
    o = s.facePaths[0].map((e => new r.Vector3(e))),
    i = e.getReasonableXRay(t, o).normalize();
    s.faceXRay = i;
    const n = t.cross(i).normalize();
    s.faceYRay = n;
    const l = new r.Coordinate3(s.surface.getOrigin(), i, n);
    s.surface = new r.Plane(l)
}
}
return s
}
convertEdgeMeshData(e, t, o, i) {

    const n = {

        meshKey: "",
        vertexCount: 0,
        vertexPositions: [],
        indexCount: 0,
        indices: [],
        bounding: [],
        customData: {

            userDefinedId: "",
            needNotClipper: !1
        },
    sketchModelData: {

        type: "",
        documentId: "",
        area: 0,
        isLightband: !1,
        isMolding: !1,
        isLightSlot: !1
    },
smoothIndices: []
};
n.meshKey = i.entityTag + "/" + t.tag + "/" + e.tag;
let a = 0;
const s = e.getWires(),
l = [];
for (const e of s) {

    const t = e.getCoedge3ds(),
    o = a;
    for (let e = 0; e < t.length; e++) {

        const o = t[e],
        s = o.getCurve(),
        c = s.discrete(i.useHighResolution ? r.DiscreteParameter.HIGH : r.DiscreteParameter.NORMAL),
        d = {

            data: [],
            smoothSegmentInfo: {

                segmentId: o.tag,
                last: !1
            }
    };
for (let o = 0; o < c.length - 1; o++) n.vertexPositions.push(c[o].x),
n.vertexPositions.push(c[o].y),
n.vertexPositions.push(c[o].z),
n.indices.push(a),
n.indices.push(a + 1),
s.isLine3d()  ||  (d.data.push(a), o   == =  c.length - 2  &&  (d.data.push(a + 1), (e   == =  t.length - 1  &&  0  ! ==   e  ||  0   == =  e  &&  s instanceof r.Arc3d  &&  s.isClosed())  &&  (d.smoothSegmentInfo.last = !0))),
a  +=  1;
s.isLine3d()  ||  l.push(d)
}
n.indices[n.indices.length - 1] = o,
l.length > 0  &&  l[l.length - 1].smoothSegmentInfo.last  &&  (l[l.length - 1].data[l[l.length - 1].data.length - 1] = o, l[l.length - 1].smoothSegmentInfo.last = !1)
}
n.vertexCount = a,
n.indexCount = n.indices.length,
n.smoothIndices = l;
const c = e.getBoundingBox();
return n.bounding = [c.min.x,
    c.min.y,
    c.min.z,
    c.max.x,
    c.max.y,
    c.max.z],
n.customData = {

    userDefinedId: e.tag,
    needNotClipper: !0
},
n.sketchModelData = o,
n
}
convertContinousFaceMeshData(e, t, o, a) {

    const s = n.Continuous.ContinuousUVComputor.tessellateFaces(Array.from(e.getFaces())),
    l = s.vertices.length,
    c = [];
    for (const e of s.vertices) c.push(e[0]),
    c.push(e[1]),
    c.push(e[2]);
    const d = [];
    for (const e of s.normals) d.push(e[0]),
    d.push(e[1]),
    d.push(e[2]);
    const h = [],
    u = [];
    for (const e of s.uvs) u.push(e[0]),
    u.push(e[1]),
    h.push({

        x: e[0],
        y: e[1]
    });
const g = new r.Box2(h),
p = {

    min: g.min.toXY(),
    max: g.max.toXY()
},
f = 3 * s.faces.length,
m = [];
for (const e of s.faces) m.push(e[0]),
m.push(e[1]),
m.push(e[2]);
const y = [],
_ = i.ContinousHelper.getInstance().getContinousFaceWires(e);
for (const e of _) {

    const t = [],
    o = e.getCoedge3ds();
    for (const e of o) {

        const o = e.getCurve().discrete(r.DiscreteParameter.HIGH);
        for (let e = 0; e < o.length - 1; e++) t.push(o[e].toXYZ())
    }
t.push(t[0]),
y.push(t)
}
const C = i.ContinousHelper.getInstance().getContinousFaceBounding(e),
S = [C.min.x,
    C.min.y,
    C.min.z,
    C.max.x,
    C.max.y,
    C.max.z],
P = e.getFaces(),
E = P[0];
o.area = i.ContinousHelper.getInstance().getContinousFaceArea(e);
const M = o,
v = a.entityTag + "/" + t.tag + "/" + E.tag,
b = [];
for (const t of e.getFaces()) b.push(t.tag);
return {

    meshKey: v,
    smoothMeshKeys: b,
    vertexCount: l,
    vertexPositions: c,
    vertexNormals: d,
    vertexUVs: u,
    srcUvBox: p,
    indexCount: f,
    indices: m,
    facePaths: y,
    needReverseProjectionPlane: !1,
    surface: E.getSurface(),
    bounding: S,
    customData: {

        userDefinedId: "",
        isSmoothFace: !0,
        needNotClipper: !0
    },
sketchModelData: M,
smoothFaceKeys: P.map((e => e.tag))
}
}
convertContinousEdgeMeshData(e, t, o, n) {

    const a = {

        meshKey: "",
        vertexCount: 0,
        vertexPositions: [],
        indexCount: 0,
        indices: [],
        bounding: [],
        customData: {

            userDefinedId: "",
            needNotClipper: !1
        },
    sketchModelData: {

        type: "",
        documentId: "",
        area: 0,
        isLightband: !1,
        isMolding: !1,
        isLightSlot: !1
    },
smoothIndices: []
},
s = e.getFaces(),
l = s[0];
a.meshKey = n.entityTag + "/" + t.tag + "/" + l.tag,
a.smoothFaceKeys = s.map((e => e.tag));
let c = 0;
const d = i.ContinousHelper.getInstance().getContinousFaceWires(e),
h = [];
for (const e of d) {

    const t = e.getCoedge3ds(),
    o = c;
    for (let e = 0; e < t.length; e++) {

        const o = t[e],
        i = o.getCurve(),
        n = i.discrete(),
        s = {

            data: [],
            smoothSegmentInfo: {

                segmentId: o.tag,
                last: !1
            }
    };
for (let o = 0; o < n.length - 1; o++) a.vertexPositions.push(n[o].x),
a.vertexPositions.push(n[o].y),
a.vertexPositions.push(n[o].z),
a.indices.push(c),
a.indices.push(c + 1),
i.isLine3d()  ||  (s.data.push(c), o   == =  n.length - 2  &&  (s.data.push(c + 1), (e   == =  t.length - 1  &&  0  ! ==   e  ||  0   == =  e  &&  i instanceof r.Arc3d  &&  i.isClosed())  &&  (s.smoothSegmentInfo.last = !0))),
c  +=  1;
i.isLine3d()  ||  h.push(s)
}
a.indices[a.indices.length - 1] = o,
h.length > 0  &&  h[h.length - 1].smoothSegmentInfo.last  &&  (h[h.length - 1].data[h[h.length - 1].data.length - 1] = o, h[h.length - 1].smoothSegmentInfo.last = !1)
}
a.vertexCount = c,
a.indexCount = a.indices.length,
a.smoothIndices = h;
const u = i.ContinousHelper.getInstance().getContinousFaceBounding(e);
return a.bounding = [u.min.x,
    u.min.y,
    u.min.z,
    u.max.x,
    u.max.y,
    u.max.z],
a.customData = {

    userDefinedId: l.tag,
    needNotClipper: !0
},
a.sketchModelData = o,
a
}
isNormalSameDirection(e, t) {

    const o = r.Vector3.make(e),
    i = r.Vector3.make(t),
    n = o.dot(i);
    return n  >=  0  &&  Math.abs(1 - n)  <=  r.Tolerance.NUMBER_EPS
}
calcSketchDocument(e) {

    return {

        type: e.sketchModelType,
        documentId: e.documentId,
        isLightSlot: e.isLightSlot,
        isLightband: e.isLightband,
        isMolding: e.isMolding
    }
}
offsetFaceUV(e, t) {

    const {

        vertexUVs: o,
        srcUvBox: i
    } = e,
n = o.length;
for (let e = 0; e < n; e  +=  2) o[e]  +=  t.x,
o[e + 1]  +=  t.y;
i.min.x  +=  t.x,
i.min.y  +=  t.y,
i.max.x  +=  t.x,
i.max.y  +=  t.y
}
offsetFaceUVToLeftBottom(e) {

    const {

        srcUvBox: t
    } = e,
o = {

    x: -t.min.x,
    y: -t.min.y
};
this.offsetFaceUV(e, o)
}
static getInstance() {

    return this._instance  ||  (this._instance = new c),
    this._instance
}
}
t.ModelGraphicsHelper = c
}

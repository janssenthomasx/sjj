/**
 * Module: MixPaintUtil
 * Original ID: 61962
 * Exports: MixPaint, MixPaintUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MixPaint = t.MixPaintUtil = void 0;
const i = o(9964),
n = o(52407),
r = o(96181),
a = o(68320),
s = o(41861);
class l {

    constructor(e = 100, t = 100) {

        this._ptrAllPoint = l.lib._realloc(0, t * Float64Array.BYTES_PER_ELEMENT * 2),
        this.allPoint = new Float64Array(l.lib.HEAPF64.buffer, this._ptrAllPoint, 2 * t),
        this._ptrPolyBegin = l.lib._realloc(0, (e + 1) * Int32Array.BYTES_PER_ELEMENT),
        this.polyBegin = new Int32Array(l.lib.HEAPF32.buffer, this._ptrPolyBegin, e + 1),
        this.polyBegin[0] = 0,
        this._ptrPolyId = l.lib._realloc(0, e * Int32Array.BYTES_PER_ELEMENT),
        this.polyId = new Int32Array(l.lib.HEAPF32.buffer, this._ptrPolyId, e),
        this._ptrPolyPower = l.lib._realloc(0, e * Int32Array.BYTES_PER_ELEMENT),
        this.polyPower = new Int32Array(l.lib.HEAPF32.buffer, this._ptrPolyPower, e),
        this._polyLenght = e,
        this._pointLenght = t,
        this.polyCount = 0,
        this.pointCount = 0
    }
clear() {

    this.reMake(),
    this.pointCount = 0,
    this.polyCount = 0,
    this.polyBegin[0] = 0
}
reMake() {

    this.allPoint = new Float64Array(l.lib.HEAPF64.buffer, this._ptrAllPoint, 2 * this._pointLenght),
    this.polyBegin = new Int32Array(l.lib.HEAPF32.buffer, this._ptrPolyBegin, this._polyLenght + 1),
    this.polyId = new Int32Array(l.lib.HEAPF32.buffer, this._ptrPolyId, this._polyLenght),
    this.polyPower = new Int32Array(l.lib.HEAPF32.buffer, this._ptrPolyPower, this._polyLenght)
}
release() {

    l.lib._free(this._ptrAllPoint),
    l.lib._free(this._ptrPolyBegin),
    l.lib._free(this._ptrPolyId),
    l.lib._free(this._ptrPolyPower)
}
push(e, t, o) {

    if (e  &&  0  !=  e.length) {

        if (e.length + this.pointCount > this._pointLenght) {

            const t = 2 * (e.length + this.pointCount);
            this._ptrAllPoint = l.lib._realloc(this._ptrAllPoint, t * Float64Array.BYTES_PER_ELEMENT * 2),
            this._pointLenght = t
        }
    if (this._polyLenght  ==  this.polyCount) {

        const e = 2 * this._polyLenght;
        this._ptrPolyBegin = l.lib._realloc(this._ptrPolyBegin, (e + 1) * Int32Array.BYTES_PER_ELEMENT),
        this._ptrPolyId = l.lib._realloc(this._ptrPolyId, e * Int32Array.BYTES_PER_ELEMENT),
        this._ptrPolyPower = l.lib._realloc(this._ptrPolyPower, e * Int32Array.BYTES_PER_ELEMENT),
        this._polyLenght = e
    }
this.reMake();
for (let t = 0, o = 2 * this.pointCount; t < e.length; ++t) this.allPoint[o++] = e[t].x,
this.allPoint[o++] = e[t].y,
this.pointCount++;
this.polyId[this.polyCount] = t,
this.polyPower[this.polyCount] = o,
++this.polyCount,
this.polyBegin[this.polyCount] = this.pointCount
}
}
makeParam() {

    return {

        allPoint: this._ptrAllPoint,
        polyBegin: this._ptrPolyBegin,
        polyId: this._ptrPolyId,
        polyPower: this._ptrPolyPower,
        polyCount: this.polyCount,
        pointCount: this.pointCount
    }
}
bufferLayerMerge(e) {

    return 0  ==  e.polyCount ? null : l.lib.bufferLayerMerge(this.makeParam(), e)
}
creatrMaterialSwitch(e) {

    const t = {

        materialCount: e.materialCount,
        offsetCount: e.offsetCount,
        coordinateCount: e.coordinateCount,
        materialIndex: 0,
        coordinateIndex: 0,
        offsetIndex: 0,
        coordinateSystem: 0,
        offset: 0
    },
o = e.materialIndex,
i = e.coordinateIndex,
n = e.offsetIndex,
r = e.coordinateSystem,
a = e.offset,
s = l.lib._realloc(0, Int32Array.BYTES_PER_ELEMENT * o.length),
c = l.lib._realloc(0, Int32Array.BYTES_PER_ELEMENT * i.length),
d = l.lib._realloc(0, Int32Array.BYTES_PER_ELEMENT * n.length),
h = l.lib._realloc(0, Float64Array.BYTES_PER_ELEMENT * e.coordinateCount * 4),
u = l.lib._realloc(0, Float64Array.BYTES_PER_ELEMENT * e.offsetCount * 2),
g = new Int32Array(l.lib.HEAPF64.buffer, s, o.length),
p = new Int32Array(l.lib.HEAPF64.buffer, c, i.length),
f = new Int32Array(l.lib.HEAPF64.buffer, d, n.length),
m = new Float64Array(l.lib.HEAPF64.buffer, h, 4 * e.coordinateCount),
y = new Float64Array(l.lib.HEAPF64.buffer, u, 2 * e.offsetCount);
for (let e = 0, t = o.length; e < t; ++e) g[e] = o[e];
t.materialIndex = s;
for (let e = 0, t = i.length; e < t; ++e) p[e] = i[e];
t.coordinateIndex = c;
for (let e = 0, t = n.length; e < t; ++e) f[e] = n[e];
t.offsetIndex = d;
for (let e = 0, t = r.length; e < t; ++e) m[e] = r[e];
t.coordinateSystem = h;
for (let e = 0, t = a.length; e < t; ++e) y[e] = a[e];
return t.offset = u,
t
}
createMesh(e, t, o) {

    try {

        const i = l.lib.CalculateMesh(this.makeParam(), e, t, {

            meshType: l.lib.MeshModel.Mesh3D,
            doCalculation: !0
        }),
    r = [];
    for (let e = 0; e < i.length; ++e) {

        const t = i[e],
        n = {

            materialId: t.materialId,
            material: o[t.materialId],
            uvs: t.uvs.slice(0),
            pos: t.pos.slice(0),
            normal: t.normal.slice(0),
            index: t.index.slice(0),
            triCount: t.triCount,
            posCount: t.posCount,
            uvDim: t.uvDim,
            posDim: t.posDim,
            top: t.top,
            left: t.left,
            width: t.width,
            height: t.height,
            dataType: null
        };
    r.push(n)
}
for (let e = 0; e < i.length; ++e) {

    const t = i[e];
    l.lib._free(t.uvs.byteOffset),
    l.lib._free(t.pos.byteOffset),
    l.lib._free(t.normal.byteOffset),
    l.lib._free(t.index.byteOffset)
}
return n.PolygonTool.freeMtIndex(t),
r
} catch (e) {

throw n.PolygonTool.freeMtIndex(t),
e
}
}
bufferTriangulate(e) {

    const t = {

        allPoint: e.allPoint.byteOffset,
        polyBegin: e.polyBegin.byteOffset,
        polyId: e.polyId.byteOffset,
        isConvex: e.isConvex.byteOffset,
        polyCount: e.polyCount,
        pointCount: e.pointCount
    };
return l.lib.bufferTriangulate(t)
}
}
class c {

    constructor(e, t) {

        this.outer = e,
        this.holes = t  ||  []
    }
getPaths() {

    return [this.outer].concat(this.holes)
}
}
class d {

    static simplifyShape(e, t) {

        if (0   == =  t.holes.length  &&  t.outer.length  <=  5) return e.push(t),
        e;
        const i = o.g.ClipperLib.Clipper.SimplifyPolygons(c.prototype.getPaths.call(t)),
        n = [],
        r = [];
        return i.forEach((e => {

            o.g.ClipperLib.Clipper.Orientation(e) ? n.push({

                outer: e,
                holes: []
            }) : r.push(e)
    })),
r.forEach((e => {

    const t = n.find((t => ClipperLib.Clipper.PointInPolygon(e[0], t.outer)));
    t  &&  t.holes.push(e)
})),
n.forEach((t => {

    e.push(t)
})),
e
}
static simplify(e) {

    return e.forEach((e => {

        e.shapes = e.shapes.reduce(d.simplifyShape, [])
    })),
e
}
static toGeometryData(e, t) {

    return e.filter((e => e.shapes  &&  e.shapes.length > 0)).map((e => ({

        id: e.id,
        buffer: t  &&  t.absoluteuv ? (0, a.getNewBufferGeometry)(e) : (0, a.getNewBufferGeometryWithUvTransform)(e),
        material: e.material,
        bound: e.bound  ||  new HSCore.Util.BrepBound,
        dataType: e.dataType,
        outlines: i.Util.getOutlines(e)
    })))
}
static discretizeCurve(e, t, o) {

    const i = [];
    if ("C"  ! ==   e[0]) return;
    o = o  ||  1e-4;
    const n = HSCore.Util.Math.bezlen,
    r = HSCore.Util.Math.findDotsAtSegment,
    a = HSCore.Util.Math.isZero,
    s = n(t.x, t.y, e[1], e[2], e[3], e[4], e[5], e[6], 1),
    l = [];
    for (l.push({

        spt: t,
        ept: {

            x: e[5],
            y: e[6]
        },
    ts: 0,
    te: 1,
    clens: 0,
    clene: s
}); l.length;) {

const s = l.pop(),
c = (s.ts + s.te) / 2;
if (a(s.te - c, 1e-6)  ||  a(c - s.ts, 1e-6)) {

    i.push({

        x: s.ept.x,
        y: s.ept.y,
        t: s.te
    });
continue
}
const d = r(t.x, t.y, e[1], e[2], e[3], e[4], e[5], e[6], c),
h = Math.sqrt(Math.pow(d.x - s.spt.x, 2) + Math.pow(d.y - s.spt.y, 2)),
u = Math.sqrt(Math.pow(d.x - s.ept.x, 2) + Math.pow(d.y - s.ept.y, 2)),
g = n(t.x, t.y, e[1], e[2], e[3], e[4], e[5], e[6], c),
p = g - s.clens,
f = s.clene - g,
m = [];
for (h / p < 1 - o  &&  p  >=  o ? m.push({

    spt: s.spt,
    ept: {

        x: d.x,
        y: d.y
    },
ts: s.ts,
te: c,
clens: s.clens,
clene: g
}) : i.push({

x: d.x,
y: d.y,
t: c
}), u / f < 1 - o  &&  f  >=  o ? m.push({

spt: {

    x: d.x,
    y: d.y
},
ept: s.ept,
ts: c,
te: s.te,
clens: g,
clene: s.clene
}) : i.push({

x: s.ept.x,
y: s.ept.y,
t: s.te
}); m.length;) l.push(m.pop())
}
return i
}
static calculatePavingDirections(e) {

    const t = [],
    o = e.origin.pavingOption.point.x + e.origin.bound.left,
    n = e.origin.pavingOption.point.y + e.origin.bound.top,
    a = e.origin.pavingOption.rotation,
    s = e.origin.material,
    l = a / 180 * Math.PI,
    c = Math.sin(l),
    h = Math.cos(l),
    u = [{

            X: o,
            Y: n
        },
    {

        X: s.tileSize_x * h + o,
        Y: s.tileSize_x * c + n
    },
{

    X: -s.tileSize_y * c + o,
    Y: s.tileSize_y * h + n
}],
g = [{

        X: o,
        Y: n
    },
{

    X: -s.tileSize_y * c + o,
    Y: s.tileSize_y * h + n
},
{

    X: -s.tileSize_x * h + o,
    Y: -s.tileSize_x * c + n
}],
p = [{

        X: o,
        Y: n
    },
{

    X: -s.tileSize_x * h + o,
    Y: -s.tileSize_x * c + n
},
{

    X: s.tileSize_y * c + o,
    Y: -s.tileSize_y * h + n
}],
f = [{

        X: o,
        Y: n
    },
{

    X: s.tileSize_y * c + o,
    Y: -s.tileSize_y * h + n
},
{

    X: s.tileSize_x * h + o,
    Y: s.tileSize_x * c + n
}];
ClipperLib.JS.ScaleUpPath(u, r.PaintGlobal.DEFAULT_SCALE),
ClipperLib.JS.ScaleUpPath(g, r.PaintGlobal.DEFAULT_SCALE),
ClipperLib.JS.ScaleUpPath(p, r.PaintGlobal.DEFAULT_SCALE),
ClipperLib.JS.ScaleUpPath(f, r.PaintGlobal.DEFAULT_SCALE);
const m = {

    shapes: [{

            outer: u,
            holes: []
        }]
},
y = {

    shapes: [{

            outer: g,
            holes: []
        }]
},
_ = {

    shapes: [{

            outer: p,
            holes: []
        }]
},
C = {

    shapes: [{

            outer: f,
            holes: []
        }]
};
d.intersectPolyTree(m, [e]),
d.intersectPolyTree(y, [e]),
d.intersectPolyTree(_, [e]),
d.intersectPolyTree(C, [e]);
const S = 100;
return i.Util.isLineSegmentInRegionPath(m, u[0], u[1], S)  &&  t.push(0),
i.Util.isLineSegmentInRegionPath(m, u[0], u[2], S)  &&  t.push(90),
!t.includes(90)  &&  i.Util.isLineSegmentInRegionPath(y, g[0], g[1], S)  &&  t.push(90),
i.Util.isLineSegmentInRegionPath(y, g[0], g[2], S)  &&  t.push(180),
!t.includes(180)  &&  i.Util.isLineSegmentInRegionPath(_, p[0], p[1], S)  &&  t.push(180),
i.Util.isLineSegmentInRegionPath(_, p[0], p[2], S)  &&  t.push(270),
!t.includes(270)  &&  i.Util.isLineSegmentInRegionPath(C, f[0], f[1], S)  &&  t.push(270),
!t.includes(0)  &&  i.Util.isLineSegmentInRegionPath(C, f[0], f[2], S)  &&  t.push(0),
t
}
static intersectPolyTree(e, t) {

    if (t.length  <=  0) return e.resultShapes = e.shapes,
    e;
    const o = new ClipperLib.PolyTree,
    i = new ClipperLib.Clipper;
    e.shapes.forEach((e => {

        i.AddPaths([e.outer].concat(e.holes), ClipperLib.PolyType.ptSubject, !0)
    }));
for (let e = 0; e < t.length; ++e) t[e].resultShapes.forEach((e => {

    i.AddPaths([e.outer].concat(e.holes), ClipperLib.PolyType.ptClip, !0)
}));
return i.Execute(ClipperLib.ClipType.ctIntersection, o, ClipperLib.PolyFillType.pftNonZero, ClipperLib.PolyFillType.pftNonZero),
e.resultShapes = ClipperLib.JS.PolyTreeToExPolygons(o),
e
}
}
t.MixPaintUtil = d;
class h {

    constructor(e, t, o) {

        this._options = o;
        const n = e ? i.Util.mixpaintToRegion(e) : void 0,
        r = n  &&  n.length ? n[0] : void 0;
        this._inputData = {

            regions: n,
            bg: r,
            bound: r ? r.bound : void 0,
            holes: t ? t.holes : []
        },
    this._options,
    this._background = t,
    PolygonToolInstance  &&  (l.lib = PolygonToolInstance, null  ==  h.contourBuffer  &&  (h.contourBuffer = new l), null  ==  h.polygonBuffer  &&  (h.polygonBuffer = new l))
}
toGeometryData() {

    return d.toGeometryData(this.getSurfaceData()).map((e => {

        const t = {

            g: e.buffer,
            material: Object.assign({
            }, e.material),
        bound: e.bound,
        box: {
        }
};
if (e  &&  e.buffer  &&  e.buffer.uvTransform) {

    const o = e.buffer.uvTransform.clone();
    t.material.uvTransform = o
}
return t
}))
}
toGraphicsData() {

    const e = this.getSurfaceData();
    return e ? d.toGeometryData(e.paints).map((e => {

        if (!e) return [];
        const t = {

            meshDef: i.Util.bufferToMeshDef(e.buffer),
            material: e.material,
            bound: e.bound,
            id: e.id,
            dataType: e.dataType,
            outlines: e.outlines
        };
    if (t.material  &&  e.buffer  &&  e.buffer.uvTransform) {

        const o = e.buffer.uvTransform.clone();
        t.material.uvTransform = o
    }
return t
})) : []
}
getSurfaceData(e) {

    const t = this._calculate();
    if (!this._result) return;
    const o = [];
    return this._result.forEach((i => {

        const n = (o => {

            const i = Object.assign({
            }, o.origin.pavingOption);
        let n = [];
        e  &&  e.pavingDirection  &&  o.origin.pavingOption  &&  (n = d.calculatePavingDirections(o), i.directions = n), 0  ==  t  &&  o.resultShapes.forEach((e => {

            ClipperLib.JS.ScaleDownPaths([e.outer].concat(e.holes), r.PaintGlobal.DEFAULT_SCALE)
        }));
    const a = o.origin.material;
    return a ? {

        id: o.origin.id,
        shapes: o.resultShapes,
        originalShapes: o.origin ? o.origin.shapes : [],
        material: a,
        bound: o.origin.bound  ||  new HSCore.Util.BrepBound,
        matBound: o.origin.matBound,
        pavingOption: i,
        dataType: o.origin.dataType,
        isFree: o.origin.isFree,
        isSeam: o.origin.isSeam  ||  !1,
        isBrick: o.origin.isBrick  ||  !1,
        uvDescription: o.origin.isSeam ? o.origin.uvDescription : void 0,
        FreeBlockOriginalMat: o.origin.FreeBlockOriginalMat
    } : (assert(!1, "undefined region material!", "HSCore.Geometrymanager.Fgi"), null)
})(i);
n  &&  o.push(n)
})),
{

    paints: o
}
}
_calculateInWasm() {

    const {

        contourBuffer: e,
        polygonBuffer: t
    } = h;
if (!e  ||  !t) return !1;
if (this._result) return !1;
if (!(this._inputData.regions.length > 0  &&  this._inputData.bound  &&  this._inputData.bg)) return !1;
e.clear(),
t.clear();
const o = this._inputData.regions;
let i = 0;
for (const e of o) {

    const o = e.shapes.length,
    n = e.shapes;
    if (1  !=  e.isDistrict)
    for (let e = 0; e < o; ++e) {

        const o = n[e].outer;
        HSCore.Util.Math.isClockwise(o)  &&  o.reverse(),
        t.push(o, i, 0);
        const r = n[e].holes;
        for (let e = 0, o = r.length; e < o; ++e) HSCore.Util.Math.isClockwise(r[e])  ||  r[e].reverse(),
        t.push(r[e], i, 0)
    } else e.resultShapes = [];
++i
}
const n = i,
r = this._background.holes;
let a = new Array;
for (let e = 0, t = r.length; e < t; ++e) {

    const t = r[e].slice(0);
    HSCore.Util.Math.isClockwise(t)  &&  t.reverse(),
    a = 0  ==  e ? [t] : HSCore.Util.Collision.ClipPolygon([t], a, {

        operation: HSCore.Util.Collision.ClipType.union
    })
}
for (let e = 0, o = a.length; e < o; ++e) t.push(a[e], i++, 1);
let l = this._background.outer;
HSCore.Util.Math.isClockwise(l)  &&  (l = l.slice().reverse()),
e.push(l, 0, 0);
let c = null;
try {

    c = t.bufferLayerMerge(e.makeParam())
} catch (e) {

return s.Logger.console.error(e),
!1
}
if (!c) return !1;
const d = c.allPoint,
u = c.polyBegin,
g = c.polyId,
p = c.isConvex,
f = c.polyCount,
m = o.map((e => ({

    origin: e,
    resultShapes: []
})));
for (let e = 0; e < f;) {

    const t = g[e];
    if (t  >=  n) {

        ++e;
        continue
    }
const o = m[t],
i = [];
let r = 2 * u[e];
for (let t = u[e], o = u[e + 1]; t < o; ++t) i.push({

    X: d[r],
    Y: d[r + 1]
}),
r  +=  2;
++e;
const a = [];
for (; e < f  &&  0  ==  p[e];) {

    const t = [];
    for (let o = u[e], i = u[e + 1]; o < i; ++o) t.push({

        X: d[r],
        Y: d[r + 1]
    }),
r  +=  2;
a.push(t),
++e
}
o.resultShapes.push({

    outer: i,
    holes: a
})
}
return PolygonToolInstance ? (PolygonToolInstance._free(c.allPoint.byteOffset), PolygonToolInstance._free(c.polyBegin.byteOffset), PolygonToolInstance._free(c.polyId.byteOffset), PolygonToolInstance._free(c.isConvex.byteOffset)) : assert(!1, "The collision detection expected PolygonToolInstance library.", "HSCore.Geometrymanager.Fgi"),
this._result = m,
!0
}
toMesh() {

    const e = {

        success: !1,
        meshs: new Array
    },
{

    contourBuffer: t,
    polygonBuffer: o
} = h;
if (!t  ||  !o) return e;
if (this._result) return e;
if (!(this._inputData.regions.length > 0  &&  this._inputData.bound  &&  this._inputData.bg)) return e;
t.clear(),
o.clear();
const i = new Map,
n = this._inputData.regions,
r = [],
l = [],
c = [],
d = [],
u = [],
g = [];
let p,
f = 0,
m = 0;
const y = new THREE.Matrix3;
for (let e = 0, t = n.length; e < t; ++e) {

    const t = n[e].material,
    o = n[e];
    if (!t  ||  o.isDistrict) {

        l.push(-1),
        g.push(-1),
        d.push(-1);
        continue
    }
p  ||  (p = o.dataType);
const s = (0, a.calcCoordinateSystem)(o);
u.push(s.offset.x, s.offset.y),
c.push(s.xDirection.x, s.yDirection.x, s.xDirection.y, s.yDirection.y),
d.push(m),
g.push(m++);
const h = `${
    t.textureURI
}/${
t.normalTexture
}/${
t.color
}/${
t.seamWidth
}/${
t.seamColor
}/${
t.tileSize_x
}/${
t.tileSize_y
}/${
t.offsetX
}/${
t.offsetY
}/${
t.rotation
}`;
i.has(h) ? l.push(i.get(h)) : (i.set(h, f), t.uvTransform = y, r.push(t), l.push(f++))
}
let _ = 0;
for (const e of n) {

    const t = e.shapes.length,
    i = e.shapes;
    if (1  !=  e.isDistrict)
    for (let e = 0; e < t; ++e) {

        const t = i[e].outer;
        HSCore.Util.Math.isClockwise(t)  &&  t.reverse(),
        o.push(t, _, 0);
        const n = i[e].holes;
        for (let e = 0, t = n.length; e < t; ++e) HSCore.Util.Math.isClockwise(n[e])  ||  n[e].reverse(),
        o.push(n[e], _, 0)
    } ++_
}
const C = this._background.holes;
let S = new Array;
for (let e = 0, t = C.length; e < t; ++e) {

    const t = C[e].slice(0);
    HSCore.Util.Math.isClockwise(t)  &&  t.reverse(),
    S = 0  ==  e ? [t] : HSCore.Util.Collision.ClipPolygon([t], S, {

        operation: HSCore.Util.Collision.ClipType.union
    })
}
for (let e = 0, t = S.length; e < t; ++e) o.push(S[e], _++, 1),
l.push(-1),
g.push(-1),
d.push(-1);
let P = this._background.outer;
HSCore.Util.Math.isClockwise(P)  &&  (P = P.slice().reverse()),
t.push(P, 0, 0),
l.push(-1);
let E = null;
try {

    const i = {

        offsetCount: m,
        coordinateCount: m,
        materialCount: f,
        materialArray: r,
        materialIndex: l,
        offsetIndex: d,
        coordinateIndex: g,
        coordinateSystem: c,
        offset: u
    };
E = o.createMesh(t.makeParam(), o.creatrMaterialSwitch(i), r),
e.meshs = E
} catch (t) {

return s.Logger.console.warn("polygonBuffer Calculation error"),
e
}
if (e.success = !0, null  !=  E)
for (let e = 0; e < E.length; ++e) E[e].dataType = p;
return e
}
_calculate() {

    if (this._calculateInWasm()) return !0;
    if (!this._result  &&  this._inputData.regions.length > 0  &&  this._inputData.bound  &&  this._inputData.bg) {

        const e = i.Util.toClipperData(this._inputData).regions,
        t = this._inputData.holes.map(i.Util.toClipperPath);
        e.forEach(((o, i) => {

            this._cropPolyTree(o, e, i + 1, t)
        })),
    this._result = e
}
return !1
}
_cropPolyTree(e, t, o, i) {

    if ((!i  ||  0   == =  i.length)  &&  t.length  <=  o) return e.resultShapes = e.shapes,
    e;
    const n = e.origin;
    if (n  &&  n.isDistrict) return e.resultShapes = [],
    e;
    const r = new ClipperLib.PolyTree,
    a = new ClipperLib.Clipper;
    if (e.shapes.forEach((e => {

        a.AddPaths([e.outer].concat(e.holes), ClipperLib.PolyType.ptSubject, !0)
    })), n  &&  !0   == =  n.isBrick  ||  !0   == =  n.isSeam  ||  n.isFlatPaint) i  &&  i.length  &&  a.AddPaths(i, ClipperLib.PolyType.ptClip, !0);
else {

    for (; o < t.length; o++) {

        const e = t[o].origin;
        n  &&  !0   == =  n.isBrick  &&  e  &&  !0   == =  e.isBrick  ||  t[o].shapes.forEach((e => {

            a.AddPaths([e.outer].concat(e.holes), ClipperLib.PolyType.ptClip, !0)
        }))
}
i  &&  i.length  &&  a.AddPaths(i, ClipperLib.PolyType.ptClip, !0)
}
return a.Execute(ClipperLib.ClipType.ctDifference, r, ClipperLib.PolyFillType.pftNonZero, ClipperLib.PolyFillType.pftNonZero),
e.resultShapes = ClipperLib.JS.PolyTreeToExPolygons(r),
e
}
getPinhuaPaintData(e) {

    return i.Util.getPinhuaPaint(e)
}
}
t.MixPaint = h,
h.contourBuffer = null,
h.polygonBuffer = null
}

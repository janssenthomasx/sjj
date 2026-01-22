/**
 * Module: MaterialMapBase
 * Original ID: 52407
 * Exports: PolygonTool, PaintBufferEx, MaterialMap2D, MaterialMap3D, MaterialMapBase
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PolygonTool = t.PaintBufferEx = t.MaterialMap2D = t.MaterialMap3D = t.MaterialMapBase = void 0;
const i = o(59145),
n = o(41861);

function r(e, t) {

    const o = PolygonToolInstance;
    if (!o) return 0;
    const i = e.length + (t ? t.length : 0),
    n = o._realloc(0, i * e.BYTES_PER_ELEMENT),
    r = e instanceof Int32Array ? new Int32Array(o.HEAPF32.buffer, n, i) : new Float64Array(o.HEAPF32.buffer, n, i);
    let a = 0;
    for (let t = e.length; a < t; ++a) r[a] = e[a];
    if (t)
    for (let e = 0, o = t.length; e < o; ++e) r[a++] = t[e];
    return n
}
class a {

    constructor() {

        this.materailList = [],
        this.mtlMeshDefMap = new Map
    }
push(e) {

    if (!e) return -1;
    const t = e.hashKey  ||  this.toString(e);
    if (this.mtlMeshDefMap.has(t)) {

        const e = this.mtlMeshDefMap.get(t);
        return null  ==  e ? 0 : e
    }
const o = this.materailList.length;
return this.mtlMeshDefMap.set(t, o),
this.materailList.push(e),
o
}
}
t.MaterialMapBase = a,
t.MaterialMap3D = class extends a {

    constructor() {

        super()
    }
toString(e) {

    return `${
        e.textureURI
    }/${
    e.normalTexture
}/${
e.color
}/${
e.seamWidth
}/${
e.seamColor
}/${
e.tileSize_x
}/${
e.tileSize_y
}/${
e.offsetX
}/${
e.offsetY
}/${
e.rotation
}`
}
},
t.MaterialMap2D = class extends a {

    constructor() {

        super()
    }
toString(e) {

    return `${
        e.textureURI
    }/${
    e.userDefined  &&  e.userDefined.groovingChamferHashCode
}/${
e.color
}/${
e.tileSize_x
}/${
e.tileSize_y
}/${
e.offsetX
}/${
e.offsetY
}/${
e.rotation
}`
}
};
class s {

    constructor(e, t) {

        this.allPoint = new Float64Array(2 * e),
        this.polyBegin = new Int32Array(t + 1),
        this.polyPower = new Int32Array(t),
        this.polyId = new Int32Array(t),
        this.pointCount = 0,
        this.polyCount = 0,
        this.polyBegin[0] = 0,
        this.maxPointCount = e,
        this.maxPolyCount = t
    }
push(e, t, o) {

    try {

        if (this.polyCount   == =  this.maxPolyCount) throw new Error("ArrangeBuffer");
        const i = e.length;
        if (i + this.pointCount > this.maxPointCount  ||  i < 3) throw new Error("ArrangeBuffer");
        this.polyId[this.polyCount] = t,
        this.polyPower[this.polyCount] = o;
        let n = 2 * this.pointCount;
        for (let t = 0; t < i; ++t) this.allPoint[n++] = e[t].x,
        this.allPoint[n++] = e[t].y,
        ++this.pointCount;
        this.polyBegin[++this.polyCount] = this.pointCount
    } catch (e) {

    n.Logger.console.error(e)
}
}
toBufferWasm() {

    return {

        allPoint: r(this.allPoint),
        polyBegin: r(this.polyBegin),
        polyPower: r(this.polyPower),
        polyId: r(this.polyId),
        pointCount: this.pointCount,
        polyCount: this.polyCount
    }
}
static freeBuffer(e) {

    c.free(e.allPoint),
    c.free(e.polyBegin),
    c.free(e.polyPower),
    c.free(e.polyId)
}
}
class l {

    constructor(e, t, o) {

        this.allPoint = new Float64Array(2 * e),
        this.polyBegin = new Int32Array(o + 1),
        this.polyId = new Int32Array(o),
        this.materialIndex = new Int32Array(t),
        this.offsetIndex = new Int32Array(t),
        this.coordinateIndex = new Int32Array(t),
        this.offset = new Float64Array(2 * t),
        this.coordinateSystem = new Float64Array(4 * t),
        this.currPoint = 0,
        this.currId = 0,
        this.currPoly = 0
    }
push(e, t, o, i) {

    const n = o.loopCount;
    if (0  ==  n) return;
    if (!PolygonToolInstance) return void assert(!1, "The collision detection expected PolygonToolInstance library.", "HSCore.Geometrymanager.Fgi");
    const r = o.pointCount,
    a = o.polyCount,
    s = PolygonToolInstance.HEAPF32.buffer,
    l = new Int32Array(s, o.ptrKey, n * (o.isFree ? 1 : 2)),
    c = new Int32Array(s, o.ptrBegin, n + 1),
    d = new Int32Array(s, o.ptrIsOuter, n),
    h = new Int32Array(s, o.ptrType, a),
    u = new Float64Array(s, o.ptrCoord, 4 * a),
    g = new Float64Array(s, o.ptrOffset, 2 * a),
    p = new Float64Array(s, o.ptrPos, 2 * r),
    f = t[0];
    let m = 2 * this.currPoint;
    const y = this.allPoint;
    let _ = this.currPoint,
    C = this.currPoly,
    S = this.currId,
    P = 2 * S,
    E = 4 * S;
    for (let o = 0, r = 0, a = 0, s = 0, M = 0; o < n; ++o, ++r, ++S) {

        const v = h[r];
        let b = 0;
        switch (i) {

            case 0:
            b = v > -1 ? e[v] : f;
            break;
            case 1:
            b = v > -1 ? e[l[r]] : f;
            break;
            case 2:
            b = v > -1 ? e[l[r]] : t[l[r]]
        }
    for (let e = c[o], t = c[o + 1]; e < t; ++e) y[m++] = p[a++],
    y[m++] = p[a++],
    ++_;
    for (this.polyId[C] = S, this.polyBegin[++C] = _, this.materialIndex[S] = b, this.offsetIndex[S] = this.coordinateIndex[S] = S, this.coordinateSystem[E++] = u[M++], this.coordinateSystem[E++] = u[M++], this.coordinateSystem[E++] = u[M++], this.coordinateSystem[E++] = u[M++], this.offset[P++] = g[s++], this.offset[P++] = g[s++], ++o; o < n  &&  0  ==  d[o];) {

        for (let e = c[o], t = c[o + 1]; e < t; ++e) y[m++] = p[a++],
        y[m++] = p[a++],
        ++_;
        this.polyId[C] = S,
        this.polyBegin[++C] = _,
        ++o
    } --o
}
this.currPoint = _,
this.currId = S,
this.currPoly = C
}
}
t.PaintBufferEx = l;
class c {

    static free(e) {

        0  !=  e  &&  (null   == =  PolygonToolInstance  ||  void 0   == =  PolygonToolInstance  ||  PolygonToolInstance._free(e))
    }
static freePaintData(e) {

    e.loopCount > 0 ? (c.free(e.ptrKey), c.free(e.ptrBegin), c.free(e.ptrIsOuter), c.free(e.ptrType), c.free(e.ptrOffset), c.free(e.ptrPos), c.free(e.ptrCoord)) : c.free(e.ptrBegin)
}
static uvTransform2D(e) {

    for (let t = 0; t < e.length; ++t) {

        const o = e[t],
        n = o.material.offsetX  ||  0,
        r = o.material.offsetY  ||  0,
        a = (0, i.toRadians)(o.material.rotation  ||  0),
        s = Math.cos(a),
        l = Math.sin(a),
        c = 1 / o.material.tileSize_x,
        d = 1 / o.material.tileSize_y,
        h = o.uvs.length,
        u = o.uvs;
        for (let e = 0, t = 1; e < h; e  +=  2, t  +=  2) {

            const o = u[e] + n,
            i = u[t] - r;
            u[e] = (o * s - i * l) * c,
            u[t] = (o * l + i * s) * d
        }
}
return e
}
static freePaintBuffers(e) {

    for (let t = 0; t < e.length; ++t) {

        const o = e[t];
        c.freePaintData(o.ordinaryData),
        c.freePaintData(o.modifyData),
        c.freePaintData(o.freeData)
    }
}
static mergePaintBuffer(e, t, o) {

    let i = 0,
    n = 0,
    r = 0;
    for (let t = 0; t < e.length; ++t) i  +=  e[t].ordinaryData.pointCount,
    n  +=  e[t].ordinaryData.loopCount,
    r  +=  e[t].ordinaryData.polyCount,
    i  +=  e[t].modifyData.pointCount,
    n  +=  e[t].modifyData.loopCount,
    r  +=  e[t].modifyData.polyCount,
    i  +=  e[t].freeData.pointCount,
    n  +=  e[t].freeData.loopCount,
    r  +=  e[t].freeData.polyCount;
    const a = new l(i, r, n);
    for (let o = 0; o < t.length; ++o) {

        const i = e[o],
        n = [],
        r = [];
        if (t[o].pattern) {

            const e = t[o].pattern.blocks;
            for (let t = 0; t < e.length; ++t) n.push(e[t].materialIndex);
            r.push(t[o].pattern.seamMaterialIndex)
        } else n.push(t[o].bgMaterialIndex);
    a.push(n, r, i.ordinaryData, 0),
    n.length = 0,
    r.length = 0;
    const s = t[o].grid.modifyPolygons;
    for (let e = 0; e < s.length; ++e) n.push(s[e].materialIndex);
    t[o].pattern  &&  r.push(t[o].pattern.seamMaterialIndex),
    a.push(n, r, i.modifyData, 2),
    n.length = 0,
    r.length = 0;
    const l = t[o].grid.freePolygons;
    for (let e = 0; e < l.length; ++e) n.push(l[e].brickMaterialIndex),
    r.push(l[e].seamMaterialIndex);
    a.push(n, r, i.freeData, 2)
}
return {

    allPoint: a.allPoint,
    polyBegin: a.polyBegin,
    polyId: a.polyId,
    materialIndex: a.materialIndex,
    offsetIndex: a.offsetIndex,
    coordinateIndex: a.coordinateIndex,
    offset: a.offset,
    coordinateSystem: a.coordinateSystem,
    materialArray: o.materailList,
    pointCount: a.currPoint,
    polyCount: a.currPoly,
    offsetCount: a.currId,
    materialCount: o.materailList.length,
    coordinateCount: a.currId,
    maxId: a.currId
}
}
static createPolygonsByPatternWasm(e, t = !0) {

    const o = c._regionToPatternCfg(e, t),
    i = c._createModifyData(e.grid.modifyPolygons),
    n = c._createFreeData(e.grid.freePolygons);
    try {

        const r = null   == =  PolygonToolInstance  ||  void 0   == =  PolygonToolInstance ? void 0 : PolygonToolInstance.CoreComputing(o, i, n, {

            outer: e.outer,
            holes: e.holes
        }, t);
    if (!r) throw "CoreComputing error";
    return c.free(i.ptr),
    c.free(n.allPoint),
    c.free(n.begin),
    c.free(n.id),
    c.free(n.seamBuffer),
    c.free(n.rotation),
    r
} catch (e) {

throw c.free(i.ptr),
c.free(n.allPoint),
c.free(n.begin),
c.free(n.id),
c.free(n.seamBuffer),
c.free(n.rotation),
e
}
}
static toMesh(e, t, o = !0) {

    let i;
    try {

        if (i = c.toMeshEx(e, t, o), !i) throw "toMesh Calculation error"
    } catch (e) {

    return n.Logger.console.error(e),
    {

        success: !1,
        meshs: []
    }
}
return {

    success: !!i,
    meshs: i
}
}
static _createModifyData(e) {

    if (!PolygonToolInstance) throw assert(!1, "The collision detection expected PolygonToolInstance library.", "HSCore.Geometrymanager.Fgi"),
    new Error("The collision detection expected PolygonToolInstance library.");
    const t = {

        ptr: e.length > 0 ? PolygonToolInstance._realloc(0, Int32Array.BYTES_PER_ELEMENT * e.length * 3) : 0,
        len: 3 * e.length
    };
if (t.len > 0) {

    const o = new Int32Array(PolygonToolInstance.HEAPF32.buffer, t.ptr, 3 * e.length);
    for (let t = 0, i = 0, n = e.length; t < n; ++t) o[i++] = e[t].key.x,
    o[i++] = e[t].key.y,
    o[i++] = e[t].brickLocalId
}
return t
}
static _createFreeData(e) {

    const t = {

        polyCount: 0,
        pointCount: 0,
        allPoint: 0,
        begin: 0,
        seamBuffer: 0,
        rotation: 0,
        id: 0
    };
if (PolygonToolInstance  ||  assert(!1, "The collision detection expected PolygonToolInstance library.", "HSCore.Geometrymanager.Fgi"), PolygonToolInstance  &&  e  &&  e.length > 0) {

    let o = e.length,
    i = 0;
    for (let t = 0; t < o; ++t) i  +=  e[t].path.length;
    t.polyCount = o,
    t.pointCount = i,
    t.allPoint = PolygonToolInstance._realloc(0, Float64Array.BYTES_PER_ELEMENT * i * 2),
    t.begin = PolygonToolInstance._realloc(0, Int32Array.BYTES_PER_ELEMENT * (o + 1)),
    t.id = PolygonToolInstance._realloc(0, Int32Array.BYTES_PER_ELEMENT * o),
    t.seamBuffer = PolygonToolInstance._realloc(0, Float64Array.BYTES_PER_ELEMENT * o),
    t.rotation = PolygonToolInstance._realloc(0, Float64Array.BYTES_PER_ELEMENT * o);
    const n = new Float64Array(PolygonToolInstance.HEAPF64.buffer, t.allPoint, 2 * i),
    r = new Int32Array(PolygonToolInstance.HEAPF32.buffer, t.begin, o + 1),
    a = new Int32Array(PolygonToolInstance.HEAPF32.buffer, t.id, o),
    s = new Float64Array(PolygonToolInstance.HEAPF64.buffer, t.seamBuffer, o),
    l = new Float64Array(PolygonToolInstance.HEAPF64.buffer, t.rotation, o);
    o = 0,
    i = 0;
    let c = 0;
    r[0] = 0;
    for (let t = 0; t < e.length; ++t) {

        const d = e[t].path;
        for (let e = 0, t = d.length; e < t; ++e) n[c++] = d[e].x,
        n[c++] = d[e].y,
        ++i;
        s[o] = e[t].seamWidth,
        l[o] = e[t].rotation,
        a[o] = t,
        r[++o] = i
    }
}
return t
}
static _regionToPatternCfg(e, t) {

    const o = {

        uDir: {

            x: 0,
            y: 0
        },
    vDir: {

        x: 0,
        y: 0
    },
xDir: {

    x: 1,
    y: 0
},
yDir: {

    x: 0,
    y: 1
},
seamWidth: 0,
rots: new Array,
pattern: new Array,
start: {

    x: 0,
    y: 0
},
withPattern: !1,
is3D: t
};
if (e.pattern) {

    const t = e.pattern,
    i = e.pavingOption.rotation;
    o.uDir = t.uvDirections[0],
    o.vDir = t.uvDirections[1],
    o.xDir = {

        x: Math.cos(i),
        y: Math.sin(i)
    },
o.yDir = {

    x: -Math.sin(i),
    y: Math.cos(i)
},
o.seamWidth = t.seamWidth,
o.start = e.pavingOption.start,
o.withPattern = !0;
for (let i = 0; i < t.blocks.length; ++i) o.pattern.push(t.blocks[i].paintOutline),
o.rots.push(e.pattern.blocks[i].rotation)
} else {

o.withPattern = !1;
const t = e.pavingOption.rotation;
o.start = e.pavingOption.start,
o.xDir = {

    x: Math.cos(t),
    y: Math.sin(t)
},
o.yDir = {

    x: -Math.sin(t),
    y: Math.cos(t)
}
}
return o
}
static _mergePaintDataAndBackground(e, t) {

    const o = [],
    i = t.holes;
    let n = [];
    const a = [],
    s = [];
    let l = e.polyBegin[e.polyBegin.length - 1];
    for (let e = 0, t = i.length; e < t; ++e) {

        const t = i[e].slice(0);
        HSCore.Util.Math.isClockwise(t)  &&  t.reverse(),
        n = 0  ==  e ? [t] : HSCore.Util.Collision.ClipPolygon([t], n, {

            operation: HSCore.Util.Collision.ClipType.union
        })
}
const c = e.polyCount + n.length;
let d = e.pointCount;
const h = new Int32Array(new ArrayBuffer(Int32Array.BYTES_PER_ELEMENT * c));
if (n.length > 0) {

    let t = e.polyCount;
    for (; t < c;) h[t] = 1,
    ++t;
    const i = e.maxId;
    for (let e = 0; e < n.length; ++e) {

        for (let t = 0; t < n[e].length; ++t) a.push(n[e][t].x),
        a.push(n[e][t].y);
        d  +=  n[e].length,
        l  +=  n[e].length,
        o.push(l),
        s.push(i)
    }
}
return HSCore.Util.Math.isClockwise(t.outer)  &&  t.outer.reverse(),
t.holes = n,
{

    poly: {

        allPoint: r(e.allPoint, a),
        polyBegin: r(e.polyBegin, o),
        polyId: r(e.polyId, s),
        polyPower: r(h),
        polyCount: c,
        pointCount: d
    },
mtIndex: {

    materialCount: e.materialCount,
    offsetCount: e.offsetCount,
    coordinateCount: e.coordinateCount,
    materialIndex: r(e.materialIndex, [-1]),
    coordinateIndex: r(e.coordinateIndex, [-1]),
    offsetIndex: r(e.offsetIndex, [-1]),
    coordinateSystem: r(e.coordinateSystem),
    offset: r(e.offset)
}
}
}
static getTransformMatrix(e, t) {

    const o = t.x  ||  0,
    n = t.y  ||  0;
    return (new THREE.Matrix3).rotate((0, i.toRadians)(e)).translate(o, n)
}
static uvTransform(e, t, o) {

    const i = c.getTransformMatrix(t, o).elements;
    let n = 0,
    r = 0,
    a = 0;
    for (let t = 0, o = e.length; t < o; t  +=  2) a = t + 1,
    n = e[t] * i[0] + e[a] * i[1],
    r = e[t] * i[3] + e[a] * i[4],
    e[t] = n + i[6],
    e[a] = r + i[7];
    return e
}
static freeMtIndex(e) {

    c.free(e.materialIndex),
    c.free(e.coordinateIndex),
    c.free(e.offsetIndex),
    c.free(e.coordinateSystem),
    c.free(e.offset)
}
static toMeshEx(e, t, o = !0) {

    if (!PolygonToolInstance) return;
    const i = PolygonToolInstance,
    n = c._mergePaintDataAndBackground(e, t),
    r = n.mtIndex,
    a = n.poly,
    l = new s(t.outer.length, 1);
    l.push(t.outer, 0, 1);
    const d = l.toBufferWasm();
    try {

        const t = i.CalculateMesh(a, d, r, {

            meshType: o ? i.MeshModel.Mesh3D : i.MeshModel.Mesh2D,
            doCalculation: !0
        });
    if (!t) throw "CalculateMesh error";
    s.freeBuffer(a),
    s.freeBuffer(d),
    c.freeMtIndex(r);
    const n = [],
    l = e.materialArray;
    for (let e = 0; e < t.length; ++e) {

        const i = t[e],
        r = l[i.materialId],
        a = {

            materialId: i.materialId,
            material: r,
            uvs: o ? i.uvs.slice(0) : c.uvTransform(i.uvs.slice(0), r.rotation  ||  0, {

                x: r.offsetX,
                y: -r.offsetY
            }),
        pos: i.pos.slice(0),
        normal: o ? i.normal.slice(0) : new Float32Array(0),
        index: i.index.slice(0),
        triCount: i.triCount,
        posCount: i.posCount,
        uvDim: i.uvDim,
        posDim: i.posDim,
        top: i.top,
        left: i.left,
        width: i.width,
        height: i.height,
        dataType: null
    };
n.push(a)
}
for (let e = 0; e < l.length; ++e) {

    const t = o ? c.getTransformMatrix(l[e].rotation  ||  0, {

        x: l[e].offsetX,
        y: l[e].offsetY
    }) : new THREE.Matrix3;
l[e].uvTransform = t,
l[e].offsetX = l[e].offsetY = 0
}
for (let e = 0; e < t.length; ++e) {

    const i = t[e];
    c.free(i.uvs.byteOffset),
    c.free(i.pos.byteOffset),
    o  &&  c.free(i.normal.byteOffset),
    c.free(i.index.byteOffset)
}
return n
} catch (e) {

throw s.freeBuffer(a),
s.freeBuffer(d),
c.freeMtIndex(r),
e
}
}
}
t.PolygonTool = c
}

/**
 * Module: PaintHandler
 * Original ID: 2387
 * Exports: PaintHandler
 */

function (e, t, o) {

    "use strict";
    var i = this  &&  this.__awaiter  ||  function (e, t, o, i) {

        return new (o  ||  (o = Promise))((function (n, r) {

            function a(e) {

                try {

                    l(i.next(e))
                } catch (e) {

                r(e)
            }
    }

function s(e) {

    try {

        l(i.throw(e))
    } catch (e) {

    r(e)
}
}

function l(e) {

    var t;
    e.done ? n(e.value) : (t = e.value, t instanceof o ? t : new o((function (e) {

        e(t)
    }))).then(a, s)
}
l((i = i.apply(e, t  ||  [])).next())
}))
};
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.PaintHandler = void 0;
const n = o(61962),
r = o(9964),
a = o(62786),
s = o(4718),
l = o(93596),
c = o(48234),
d = o(1081),
h = o(52407),
u = o(59145),
g = o(97771),
p = o(41861);
class f {

    constructor() {

        this._mixPaintCache = new s.MixPaintCache
    }
setCustomGraphicsDataAsyncHandler(e) {

    this._customGraphicsDataAsyncHandler = e
}
setCustomSurfaceGraphicsDataAsyncHandler(e) {

    this._customSurfaceGraphicsDataAsyncHandler = e
}
getGeometryDataFromMaterial(e, t) {

    t = r.Util.getBackground(t);
    const o = this.getMixPaintData(e, t);
    return o  &&  o.paints  &&  o.paints.length ? new n.MixPaint(o, t.bg).toGeometryData() : []
}
static _isFitFaceMaterial(e) {

    return e  &&  e.userDefined  &&  !1   == =  e.userDefined.notExtendImageToFitFace
}
static getGraphicsDataFromPaintData(e, t) {

    if (e  &&  e.paints  &&  e.paints.length) {

        if (t.isNewMixPaint) {

            const o = t.left,
            i = t.top;
            e.paints.forEach((e => {

                e.isBrick  &&  e.pavingOption  &&  e.pavingOption.anchorPointOffset  &&  (e.pavingOption.anchorPointOffset.x  -=  o, e.pavingOption.anchorPointOffset.y  -=  i), e.path  &&  e.path.forEach((e => {

                    e.x  -=  o, e.y  -=  i
                })), e.innerPath  &&  e.innerPath.forEach((e => {

                e.x  -=  o, e.y  -=  i
            })), e.holes  &&  e.holes.length > 0  &&  (e.holes = e.holes.map((e => (e.forEach((e => {

            e.x  -=  o, e.y  -=  i
        })), HSCore.Util.Math.isClockwise(e) ? e : e.reverse())))), e.matBound  &&  (e.matBound.left  -=  o, e.matBound.top  -=  i)
})),
t.bg.outer  &&  (t.bg.outer = t.bg.outer.map((e => ({

    x: e.x - o,
    y: e.y - i
})))),
t.bg.holes  &&  (t.bg.holes = t.bg.holes.map((e => e.map((e => ({

    x: e.x - o,
    y: e.y - i
}))))))
}
e.paints.forEach((e => {

    if (f._isFitFaceMaterial(e.material)) {

        const t = _.cloneDeep(e.material),
        o = (0, u.getBounds)(e.path);
        o  &&  (t.tileSize_x = o[2], t.tileSize_y = o[3], e.material = t)
    }
}));
const o = new n.MixPaint(e, t.bg),
i = o.toMesh();
if (i.success) return {

    result: void 0,
    success: i.success,
    meshs: i.meshs
};
const r = o.toGraphicsData(),
a = [];
r.forEach((e => {

    a.push(e)
}));
const s = [];
return 0   == =  a.length  ||  s.push(a),
{

    result: s,
    success: i.success,
    meshs: i.meshs
}
}
return {

    result: [],
    success: !1,
    meshs: []
}
}
getFaceGraphicsDataFromMaterial(e, t, o) {

    try {

        e = r.Util.getBackground(e);
        let i = [];
        if (t.mixData  &&  PolygonToolInstance) {

            const o = t.mixData;
            if (o  &&  e.bottomFaceGeometries) {

                f.mergeFloorWithBottomFaces(e.bottomFaceGeometries, o);
                const {

                    outer: t,
                    holes: i
                } = f.mergeBackgroundWithBottomFaces(e.bottomFaceGeometries, e.bg.outer);
            e.bg.outer = t,
            e.bg.holes.xPushCollection(i)
        }
    const i = f.mixDataToPaintsWasm(t, e),
    n = e.left  ||  0,
    r = e.top  ||  0,
    a = e.bg.outer.map((e => ({

        x: e.x - n,
        y: e.y - r
    }))),
s = e.bg.holes.map((e => e.map((e => ({

    x: e.x - n,
    y: e.y - r
}))))),
l = h.PolygonTool.toMesh(i, {

    outer: a,
    holes: s
});
if (l.success) return f.mergeGraphicData(l)  ||  []
}
const n = this.getMixPaintData(t, e),
a = f.getGraphicsDataFromPaintData(n, e);
if (a.success) return f.mergeGraphicData(a)  ||  [];
if (a.result.forEach((e => {

    e.forEach((e => {

        i.push(e)
    }))
})), o  &&  o.mergeMesh  &&  i.length > 1) {

const e = i[0].dataType;
i = f.mergeGraphicData(i)  ||  [],
i.forEach((t => {

    t.dataType = e
}))
}
return i
} catch (e) {

return p.Logger.console.error(e),
[]
}
}
getFaceGraphicsDataFromMaterialAsync(e, t, o) {

    return i(this, void 0, void 0, (function* () {

        return this._customGraphicsDataAsyncHandler ? this._customGraphicsDataAsyncHandler(e, t, o) : this.getFaceGraphicsDataFromMaterial(e, t, o)
    }))
}
getSurfaceGraphicsDataFromMaterial(e, t, o) {

    let i = [];
    const n = e.planeHoles;
    return e.segments.forEach((e => {

        const o = {

            isNewFGI: !0,
            bg: {

                outer: e.planePath,
                holes: n
            }
    },
r = this.getFaceGraphicsDataFromMaterial(o, t, !1);
r  &&  0  ! ==   r.length  &&  (f.convertSegmentMesh(r, e), r.forEach((e => i.push(e))))
})),
o  &&  o.mergeMesh  &&  (i = f.mergeMeshArray(i)),
i
}
getSurfaceGraphicsDataFromMaterialAsync(e, t, o) {

    return i(this, void 0, void 0, (function* () {

        return this._customSurfaceGraphicsDataAsyncHandler ? this._customSurfaceGraphicsDataAsyncHandler(e, t, o) : this.getSurfaceGraphicsDataFromMaterial(e, t, o)
    }))
}
static convertSegmentMesh(e, t) {

    if (t.planePath  ! ==   t.path) {

        const o = l.TransUtil.getConvertPathMatrix(t.planePath, t.path),
        i = (new THREE.Matrix3).getNormalMatrix(o);
        e.forEach((e => {

            const t = e.meshDef.vertexPositions;
            for (let e = 0; e < t.length; e  +=  3) {

                const i = new THREE.Vector3(t[e], t[e + 1], t[e + 2]);
                i.applyMatrix4(o), t[e] = i.x, t[e + 1] = i.y, t[e + 2] = i.z
            }
        const n = e.meshDef.vertexNormals;
        for (let e = 0; e < n.length; e  +=  3) {

            const t = new THREE.Vector3(n[e], n[e + 1], n[e + 2]);
            t.applyMatrix3(i).normalize(), n[e] = t.x, n[e + 1] = t.y, n[e + 2] = t.z
        }
}))
}
}
static mergeMeshArray(e) {

    const t = e.length > 0  &&  e[0].dataType;
    return (e = f.mergeGraphicData(e)  ||  []).forEach((e => {

        e.dataType = t
    })),
e
}
static getNormalGraphicsData(e, t, o) {

    function i(e) {

        return {

            X: e.x,
            Y: e.y
        }
}
const a = {

    bound: void 0,
    dataType: "normal",
    material: t,
    shapes: e = e.map((e => ({

        outer: e.outer.map(i),
        holes: e.holes.map((e => e.map(i)))
    }))),
pavingOption: o
};
return [n.MixPaintUtil.toGeometryData([a], {

        absoluteuv: !0
    }).map((e => ({

    meshDef: r.Util.bufferToMeshDef(e.buffer),
    material: e.material,
    bound: e.bound,
    id: e.id,
    dataType: e.dataType,
    outlines: e.outlines
})))]
}
static mergeMeshDefs(e, t) {

    let o = 0,
    i = 0;
    for (const n of e) {

        const {

            vertexPositions: e,
            vertexNormals: r,
            vertexUVs: a
        } = n;
    if (!e  ||  !e.length) continue;
    if (!r  ||  !r.length) continue;
    if (!a  ||  !a.length) continue;
    const s = Math.floor(e.length / 3);
    if (t) {

        const i = 3 * o,
        n = 2 * o;
        t.vertexPositions.set(e.slice(0, 3 * s), i),
        t.vertexNormals.set(r.slice(0, 3 * s), i),
        t.vertexUVs.set(a.slice(0, 2 * s), n);
        for (let o = 0; o < s; o++) {

            const i = 3 * o;
            t.bound.appendPoint({

                x: e[i],
                y: e[i + 1],
                z: e[i + 2]
            })
    }
}
const l = n.faceIndices  ||  n.indices;
let c = 0;
const d = i;
if (l  &&  l.length > 0) c = l.length,
t  &&  t.indices.set(l.map((e => e + o)), d);
else if (c = s, t) {

    const e = [...Array(c).keys()];
    t.indices.set(e.map((e => e + o)), d)
}
o  +=  s,
i  +=  c
}
return {

    allVertexCount: o,
    allIndexCount: i
}
}
static mergeGraphicData(e) {

    if (e.success) {

        const t = [],
        o = e.meshs;
        for (let e = 0; e < o.length; ++e) {

            const i = o[e];
            t.push({

                bound: {

                    top: i.top,
                    left: i.left,
                    width: i.width,
                    height: i.height
                },
            id: void 0,
            dataType: i.dataType,
            material: i.material,
            meshDef: {

                vertexCount: i.pos.length / i.posDim,
                indexCount: i.index.length,
                indices: i.index,
                vertexPositions: i.pos,
                vertexNormals: i.normal,
                vertexUVs: i.uvs,
                meshKey: void 0
            }
    })
}
return t
}
const t = new Map,
o = new Map;
let i = !1;
e.forEach((e => {

    const n = e.material;
    if (!n) return void (i = !0);
    const r = `${
        n.textureURI
    }/${
    n.normalTexture
}/${
n.color
}/${
n.seamWidth
}/${
n.seamColor
}/${
n.tileSize_x
}/${
n.tileSize_y
}/${
n.offsetX
}/${
n.offsetY
}/${
n.rotation
}`;
t.has(r) ? t.get(r).push(e.meshDef) : t.set(r, [e.meshDef]), o.set(r, n)
})),
i  &&  assert(!1, "found undefined mesh material.", "HSCore.Geometrymanager.Fgi");
const n = [];
return t.forEach(((e, t) => {

    const i = o.get(t),
    {

        allVertexCount: r,
        allIndexCount: a
    } = f.mergeMeshDefs(e);
if (r < 1  ||  a < 1) return;
const s = new Uint32Array(a),
l = new Float32Array(3 * r),
c = new Float32Array(3 * r),
d = new Float32Array(2 * r),
h = new HSCore.Util.BrepBound;
h.reset(), f.mergeMeshDefs(e, {

    vertexPositions: l,
    vertexNormals: c,
    vertexUVs: d,
    indices: s,
    bound: h
}), n.push({

bound: h,
id: void 0,
dataType: void 0,
material: i,
meshDef: {

    vertexCount: r,
    indexCount: a,
    indices: s,
    vertexPositions: l,
    vertexNormals: c,
    vertexUVs: d,
    meshKey: void 0
}
})
})),
n.length ? n : e
}
static getPaints(e) {

    if (!e) return null;
    let t = null;
    if (HSCore.Util.PaintMaterial.isMixPaintMaterial(e)) {

        const o = HSCore.Util.PaintMaterial.getPaintDataFromMixPaintEntity(e).data;
        o  &&  (t = o.paints)
    }
return t
}
static getBound(e) {

    if (e.length < 1) return;
    const t = new HSCore.Util.BrepBound;
    return e.forEach((e => {

        t.appendPoint(e)
    })),
t
}
static _freeBlocksClipNormalBlocks(e, t) {

    const o = [],
    i = [];
    return e  &&  e.length > 0  &&  e.forEach((e => {

        e.path  &&  o.push(e.path)
    })),
t.forEach((e => {

    const t = Object.assign({
    }, e);
if (o.length > 0) {

    const t = HSCore.Util.Collision.ClipPolygon([e.path], o, {

        operation: HSCore.Util.Collision.ClipType.diff
    });
if (t  &&  t.length > 0) {

    const o = Object.assign({
    }, e);
o.path = t[0], o.holes  ||  (o.holes = []);
for (let e = 1; e < t.length; ++e) o.holes.push(t[e]);
i.push(o)
}
} else i.push(t)
})),
i
}
static _regionClippedByBlocks(e, t) {

    if (t  &&  0   == =  t.length) return [e];
    const o = [];
    e  &&  e.path  &&  o.push(e.path),
    e  &&  e.holes  &&  (0, c.appendArray)(o, e.holes);
    const i = [];
    t.forEach((e => {

        i.push(e.path)
    }));
const n = HSCore.Util.Collision.ClipPolygon2(o, i, {

    operation: HSCore.Util.Collision.ClipType.diff
}),
r = [];
return n.forEach((t => {

    const o = _.cloneDeep(e);
    o.path = t.outer, o.holes = t.holes, r.push(o)
})),
r
}
static _blocksClippedByRegion(e, t, o = !0) {

    if (t  &&  0   == =  t.length) return e;
    const i = [];
    t  &&  t.path  &&  i.push(t.path),
    t  &&  t.holes  &&  (0, c.appendArray)(i, t.holes);
    const n = [];
    return e.forEach((e => {

        const t = [];
        e  &&  e.path  &&  t.push(e.path), e  &&  e.holes  &&  (0, c.appendArray)(t, e.holes);
        const r = o ? HSCore.Util.Collision.ClipType.diff : HSCore.Util.Collision.ClipType.inter;
        HSCore.Util.Collision.ClipPolygon2(t, i, {

            operation: r
        }).forEach((t => {

        const o = _.cloneDeep(e);
        o.path = t.outer, o.holes = t.holes, n.push(o)
    }))
})),
n
}
static _getPaintData(e, t, o, i, n) {

    const r = [];
    e.pavingOption  ||  (e.pavingOption = g.MaterialUtil.getDefaultPaving(e.material, e.path));
    const s = HSCore.Paint.PaintImageManager.instance().activeProvider.supportPolygon  &&  !i;
    let l = [],
    d = [];
    if (e.grid  &&  !e.grid.isPatternGrid) {

        let o = this._getGridData(e, t);
        e.holes  &&  e.holes.length > 0  &&  (o = this._blocksClippedByRegion(o, e, !1)),
        l = this._getGridData(e, t, !0),
        l = this._blocksClippedByRegion(l, e, !1),
        l.forEach((e => {

            e.isBrick = !0, r.push(e)
        })),
    l  &&  0  ! ==   l.length ? (d = this._freeBlocksClipNormalBlocks(l, o), (0, c.appendArray)(r, d)) : o  &&  0  ! ==   o.length  &&  (0, c.appendArray)(r, o.filter((e => !!e.path)))
} else if (s  &&  !e.pattern  &&  e.grid  &&  !0   == =  e.grid.isPatternGrid) {

l = this._getGridData(e, t, !0);
const o = _.cloneDeep(e);
o.path  &&  (o.path = HSCore.Util.Math.isClockwise(o.path) ? o.path.reverse() : o.path),
o.holes  &&  o.holes.length > 0  &&  (o.holes = o.holes.map((e => HSCore.Util.Math.isClockwise(e) ? e : e.reverse()))),
this._regionClippedByBlocks(o, l).forEach((e => {

    e.isFlatPaint = !0, r.push(e)
})),
l = this._blocksClippedByRegion(l, o, !1),
l.forEach((e => {

    r.push(e)
}))
} else if (s  &&  e.pattern  &&  o.patterns) {

e.isDistrict = !0,
r.push(e);
const i = o.patterns[e.pattern];
if (i) {

    const o = [];
    if (l = [], e.grid) {

        const i = _.cloneDeep(e.pavingOption),
        n = this._getGridData(e, t);
        n  &&  0  ! ==   n.length  &&  o.xPushCollection(n.filter((e => !!e.path  &&  !e.free))),
        l = this._getGridData(e, t, !0),
        e.pavingOption = i
    }
if (l = this._blocksClippedByRegion(l, e, !1), l.forEach((e => {

    e.isBrick = !0, r.push(e)
})), !n) {

const t = a.PaintsUtil.createPolygonsByPatternSync(i, e, o, l);
(0, c.appendArray)(r, t)
}
}
} else e.isRepeatPaint = !0,
r.push(e);
return r
}
static _getGridData(e, t, o = !1) {

    const i = o ? e.grid.freePolygons : e.grid.gridPolygons;
    return (i ? i.map((function (e) {

        const i = HSCore.Util.Collision.ClipPolygon([e.path], [t], {

            operation: HSCore.Util.Collision.ClipType.inter
        }),
    n = Object.assign({
    }, e);
if (!i  ||  0  ! ==   i.length) {

    if (n.path = i[0], n.matBound = f.getBound(e.path), n.free = o, !0   == =  o  &&  n.material  &&  (n.pavingOption = _.cloneDeep(e.pavingOption), n.pavingOption.rotation = n.totalRotation, "number"  ==  typeof n.material.textureRotation  &&  (n.material = _.cloneDeep(e.material), n.material.rotation = n.material.textureRotation, n.material.textureURI = n.originalMaterial.textureURI, n.useGeneratedMaterial = !0), n.originalMaterial)) {

        const e = n.originalMaterial;
        e.normalTexture  &&  (n.material.normalTexture = e.normalTexture), e.normalTileSize_x  &&  (n.material.normalTileSize_x = e.normalTileSize_x), e.normalTileSize_y  &&  (n.material.normalTileSize_y = e.normalTileSize_y)
    }
return n
}
})) : []).filter((e => void 0  ! ==   e))
}
static _decomposeBrickSeam(e, t, o) {

    const i = [];
    return e.forEach((e => {

        e.seamColor = o.seamColor, e.seamWidth = o.seamWidth, e.seamMaterial = o.seamMaterial, e.originalMaterial = t;
        const {

            brickData: n,
            seamData: r
        } = HSCore.Paint.PaintsUtil.splitBrickSeam(e);
    n.forEach((e => {

        const t = Object.assign({
        }, e);
    t.isBrick = !0, i.push(t)
})), r.forEach((e => {

const t = Object.assign({
}, e);
t.pavingOption = _.cloneDeep(e.pavingOption), t.isSeam = !0, i.push(t)
}))
})),
i
}
static getBoundaryPaths(e) {

    const t = [];
    return Array.isArray(e)  &&  e.length > 0  &&  e.forEach((e => {

        Array.isArray(e.wallPolygons)  &&  e.wallPolygons.forEach((function (e) {

            e.path  &&  t.push(e.path)
        })), Array.isArray(e.wallCorners)  &&  e.wallCorners.forEach((function (e) {

        e.path  &&  t.push(e.path)
    }))
})),
t
}
static adjustPaintsOrderByTopology(e) {

    const t = (e, t) => {

        let o = !1;
        return t.holes  &&  t.holes.forEach((t => {

            HSCore.Util.Math.isSamePolygon(t, e.path, .001)  &&  (o = !0)
        })),
    o
};
for (let o = e.length - 1; o > 0; --o) {

    const i = e[o],
    n = e[o - 1];
    (t(n, i)  ||  HSCore.Util.Math.isPolygonInPolygon(n.path, i.path, .001))  &&  (e[o - 1] = e[o], e[o] = n)
}
}
static mergeBackgroundWithBottomFaces(e, t) {

    t.push(t[0]);
    const o = HSCore.Util.Collision.OffsetPolygon([t], .001),
    i = [];
    e.forEach((e => {

        const t = HSCore.Util.Collision.OffsetPolygon([e], .001);
        1   == =  o.length  &&  1   == =  t.length  &&  HSCore.Util.Math.isPolygonOverlapped(t[0], o[0], 1e-4, !0, !1)  &&  i.push(t)
    }));
const n = i.reduce(((e, t) => (e.xPushCollection(t), e)), []);
if (n.length < 1) return {

    outer: t,
    holes: []
};
const r = {

    operation: HSCore.Util.Collision.ClipType.union
};
let a = HSCore.Util.Collision.ClipPolygon(o, n, r);
return a.length > 0 ? (a = HSCore.Util.Collision.OffsetPolygon(a, -.001), {

    outer: a[0],
    holes: a.slice(1)
}) : {

outer: t,
holes: []
}
}
static mergeFloorWithBottomFaces(e, t) {

    if (!(t  &&  t.data  &&  t.data.paints  &&  e  &&  e.length > 0)) return;
    const o = {
    },
i = t => {

    const i = d.DiscretePolygon2d.create(t.path, t.holes),
    n = HSCore.Util.Collision.OffsetPolygon([i.outer, ...i.holes], .001),
    r = [];
    if (e.forEach(((e, t) => {

        if (o[t]) return;
        const i = HSCore.Util.Collision.OffsetPolygon([e], .001);
        n.length > 0  &&  i.length > 0  &&  HSCore.Util.Math.isPolygonOverlapped(i[0], n[0], 1e-4, !0, !1)  &&  (r.push(i), o[t] = !0)
    })), r.length < 1) return;
const a = r.reduce(((e, t) => (e.xPushCollection(t), e)), []),
s = {

    operation: HSCore.Util.Collision.ClipType.union
};
let l = HSCore.Util.Collision.ClipPolygon(n, a, s);
l.length > 0  &&  (l = HSCore.Util.Collision.OffsetPolygon(l, -.001), t.path = l[0], t.holes = l.slice(1))
};
t.data.paints.forEach((e => {

    e.path  &&  e.path.length  &&  i(e)
})),
t.data.boundaries  &&  t.data.boundaries.forEach((e => {

    e.wallCorners.forEach((e => {

        e.path  &&  e.path.length  &&  i(e)
    })), e.wallPolygons.forEach((e => {

    e.path  &&  e.path.length  &&  i(e)
}))
}))
}
static resetOffsetByRot(e, t, o) {

    const i = new THREE.Vector2(t.x, t.y);
    return i.applyMatrix3((new THREE.Matrix3).rotate((0, u.toRadians)(o))),
    {

        x: e.x + t.x - i.x,
        y: e.y + t.y - i.y
    }
}
static getBlocks(e, t, o, i, n, r) {

    for (let a = 0; a < e.length; ++a)
    if (!r  &&  e[a].key) {

        const o = e[a].key,
        r = e[a].localId;
        let s = n.get(r);
        void 0   == =  s  &&  (s = -1);
        const l = e[a].originalMaterial;
        if (l.rotation  &&  e[a].pavingOption) {

            let t = {

                x: l.offsetX,
                y: l.offsetY
            };
        const o = {

            x: -e[a].pavingOption.defaultOffsetX,
            y: e[a].pavingOption.defaultOffsetY
        };
    t = f.resetOffsetByRot(t, o, l.rotation),
    l.offsetX = t.x,
    l.offsetY = t.y
}
const c = t.push(l);
i.push({

    key: o,
    materialIndex: c,
    brickLocalId: s
})
} else {

const i = e[a];
HSCore.Util.Math.isClockwise(i.path)  &&  i.path.reverse();
const n = i.path,
s = i.seamWidth,
l = r ? i.totalRotation : i.pavingOption.rotation,
c = t.push(i.seamMaterial),
d = e[a].originalMaterial;
if (d.rotation  &&  e[a].pavingOption) {

    let t = {

        x: d.offsetX,
        y: d.offsetY
    };
const o = {

    x: -e[a].pavingOption.defaultOffsetX,
    y: e[a].pavingOption.defaultOffsetY
};
t = f.resetOffsetByRot(t, o, d.rotation),
d.offsetX = t.x,
d.offsetY = t.y
}
const h = t.push(d);
o.push({

    path: n,
    seamWidth: s,
    seamMaterialIndex: c,
    brickMaterialIndex: h,
    rotation: (0, u.toRadians)(l)
})
}
}
static getRegionDataEx(e, t, o, i) {

    const n = t.patterns  &&  e.pattern ? t.patterns[e.pattern] : void 0,
    r = {

        seamMaterialIndex: n ? o.push(n.seam) : 0,
        seamWidth: n ? n.seam.seamWidth * i : 0,
        blocks: [],
        uvDirections: []
    },
a = new Map;
if (n) {

    const e = n.anchorPoints;
    r.uvDirections.push({

        x: e.anchorPoint2.x - e.basePoint2.x,
        y: e.anchorPoint2.y - e.basePoint2.y
    }),
r.uvDirections.push({

    x: e.anchorPoint1.x - e.basePoint1.x,
    y: e.anchorPoint1.y - e.basePoint1.y
});
const t = n.pathsByProduct;
for (let e = 0; e < t.length; ++e) a.set(t[e].localId, e),
r.blocks.push({

    paintOutline: t[e].paintOutline,
    rotation: (0, u.toRadians)(t[e].rotation),
    materialIndex: o.push(t[e].materialData)
})
}
let s = e.path;
s = s.slice(0),
HSCore.Util.Math.isClockwise(s)  &&  s.reverse();
const l = e.holes;
for (let e = 0; e < l.length; ++e) l[e] = l[e].slice(0),
HSCore.Util.Math.isClockwise(l[e])  ||  l[e].reverse();
const c = e.pavingOption,
d = [],
h = [];
if (e.grid) {

    const t = e.grid.freePolygons  ||  [],
    i = e.grid.gridPolygons  ||  [];
    f.getBlocks(t, o, d, h, a, !0),
    f.getBlocks(i, o, d, h, a, !1)
}
if (n  ||  (h.length = 0), f._isFitFaceMaterial(e.material)) {

    const t = (0, u.getBounds)(s);
    if (t) {

        const o = _.cloneDeep(e.material);
        o.tileSize_x = t[2],
        o.tileSize_y = t[3],
        e.material = o
    }
}
return {

    pattern: n ? r : void 0,
    outer: s,
    holes: l,
    bgMaterialIndex: o.push(e.material),
    pavingOption: {

        start: {

            x: c ? c.point.x + (e.leftTop ? e.leftTop.x : 0) : 0,
            y: c ? c.point.y + (e.leftTop ? e.leftTop.y : 0) : 0
        },
    rotation: c ? (0, u.toRadians)(c.rotation) : 0
},
grid: {

    freePolygons: d,
    modifyPolygons: h
}
}
}
static getRegionData(e, t) {

    const o = e.mixData;
    if (void 0   == =  o) return [];
    const i = o.data.paints,
    n = o.data.boundaries ? o.data.boundaries : [],
    r = [];
    for (let o = 0; o < i.length; ++o) r.push(f.getRegionDataEx(i[o], e, t, 1));
    for (let o = 0; o < n.length; ++o) {

        const i = n[o].wallCorners;
        for (let o = 0; o < i.length; ++o) {

            const n = i[o];
            if (!n.leftTop) {

                const e = (0, u.getBounds)(n.path)  ||  [0,
                    0];
                n.leftTop = {

                    x: e[0],
                    y: e[1]
                }
        }
    r.push(f.getRegionDataEx(n, e, t, 1))
}
const a = n[o].wallPolygons;
for (let o = 0; o < a.length; ++o) {

    const i = a[o];
    if (!i.leftTop) {

        const e = (0, u.getBounds)(i.path)  ||  [0,
            0];
        i.leftTop = {

            x: e[0],
            y: e[1]
        }
}
r.push(f.getRegionDataEx(i, e, t, 1))
}
}
return r
}
static transformContinuousFaceData(e, t) {

    if (!t.isNewMixPaint) return;
    const o = t.left  ||  0,
    i = t.top  ||  0;
    if (0  ! ==   o  ||  0  ! ==   i)
    for (let t = 0; t < e.length; ++t) {

        const n = e[t];
        n.outer = n.outer.map((e => ({

            x: e.x - o,
            y: e.y - i
        }))),
    n.holes = n.holes.map((e => e.map((e => ({

        x: e.x - o,
        y: e.y - i
    })))));
const r = n.grid.freePolygons;
for (let e = 0; e < r.length; ++e) {

    const t = r[e].path.map((e => ({

        x: e.x - o,
        y: e.y - i
    })));
r[e].path = t
}
n.pavingOption.start.x  -=  o,
n.pavingOption.start.y  -=  i
}
}
get2DMesh(e, t, o, i) {

    const n = new h.MaterialMap2D,
    r = {

        seamMaterialIndex: -1,
        seamWidth: o ? o.seamWidth : 0,
        blocks: [],
        uvDirections: []
    };
if (o) {

    const e = o.anchorPoints;
    r.uvDirections.push({

        x: e.anchorPoint2.x - e.basePoint2.x,
        y: e.anchorPoint2.y - e.basePoint2.y
    }),
r.uvDirections.push({

    x: e.anchorPoint1.x - e.basePoint1.x,
    y: e.anchorPoint1.y - e.basePoint1.y
}),
Object.values(o.children).forEach((e => {

    const t = e.material.getRawMaterialData();
    t.offsetX  &&  (t.offsetX = -t.offsetX), t.userDefined.groovingChamferHashCode = e.getGroovingChamferHashCode(), t.userDefined.customizedTextureURI = e.isGroovingChamferValid() ? e.customizedTextureURI : void 0, r.blocks.push({

        paintOutline: e.getPaintOutline(),
        rotation: (0, u.toRadians)(e.Rotation),
        materialIndex: n.push(t)
    })
}))
}
const a = (0, u.getBounds)(e)  ||  [0,
    0],
s = a[0],
l = a[1],
c = e.slice();
HSCore.Util.Math.isClockwise(c)  &&  c.reverse();
const d = [];
for (let e = 0; e < t.length; ++e) {

    const o = t[e].slice();
    HSCore.Util.Math.isClockwise(o)  ||  o.reverse(),
    d.push(o)
}
const g = {

    pattern: o ? r : void 0,
    outer: c,
    holes: d,
    bgMaterialIndex: -1,
    pavingOption: {

        start: {

            x: i.point.x + s,
            y: i.point.y + l
        },
    rotation: (0, u.toRadians)(i.rotation)
},
grid: {

    freePolygons: [],
    modifyPolygons: []
}
},
p = h.PolygonTool.createPolygonsByPatternWasm(g, !1),
f = h.PolygonTool.mergePaintBuffer([p], [g], n),
m = h.PolygonTool.toMesh(f, {

    outer: e,
    holes: t
}, !1);
return h.PolygonTool.uvTransform2D(m.meshs),
m
}
static mixDataToPaintsWasm(e, t) {

    const o = new h.MaterialMap3D,
    i = f.getRegionData(e, o);
    f.transformContinuousFaceData(i, t);
    const n = [];
    try {

        for (let e = 0; e < i.length; ++e) n.push(h.PolygonTool.createPolygonsByPatternWasm(i[e]))
    } catch (e) {

    throw h.PolygonTool.freePaintBuffers(n),
    e
}
const r = h.PolygonTool.mergePaintBuffer(n, i, o);
return h.PolygonTool.freePaintBuffers(n),
r
}
static mixDataToPaints(e, t, o, i = "", n = !1, r = !1) {

    const s = [],
    l = [];
    if ("ceiling"  ! ==   i) {

        let i = t.data.background;
        i  ||  (i = o),
        f.adjustPaintsOrderByTopology(t.data.paints),
        t.data.paints.forEach((t => {

            const o = Object.assign({
            }, t);
        o.matBound = f.getBound(o.path), f._getPaintData(o, i, e, n, r).forEach((e => {

            l.push(e)
        }))
})),
Array.isArray(t.data.boundaries)  &&  t.data.boundaries.length > 0  &&  t.data.boundaries.forEach((t => {

    Array.isArray(t.wallPolygons)  &&  t.wallPolygons.forEach((t => {

        if (!t.path) return;
        const o = Object.assign({
        }, t);
    o.matBound = f.getBound(t.path);
    const a = this._getPaintData(o, i, e, n, r);
    (0, c.appendArray)(l, a)
})), Array.isArray(t.wallCorners)  &&  t.wallCorners.forEach((t => {

if (!t.path) return;
const o = Object.assign({
}, t);
o.matBound = f.getBound(t.path);
const a = this._getPaintData(o, i, e, n, r);
(0, c.appendArray)(l, a)
}))
}))
} else t.data.paints.forEach((t => {

const i = Object.assign({
}, t),
a = f._getPaintData(i, o, e, n, r);
(0, c.appendArray)(l, a)
})),
Array.isArray(t.data.boundaries)  &&  t.data.boundaries.length > 0  &&  t.data.boundaries.forEach((t => {

    Array.isArray(t.wallPolygons)  &&  t.wallPolygons.forEach((t => {

        const i = Object.assign({
        }, t),
    a = this._getPaintData(i, o, e, n, r);
    (0, c.appendArray)(l, a)
})), Array.isArray(t.wallCorners)  &&  t.wallCorners.forEach((t => {

const i = Object.assign({
}, t),
a = this._getPaintData(i, o, e, n, r);
(0, c.appendArray)(l, a)
}))
}));
return l.forEach((e => {

    if ("number"  ==  typeof e.seamWidth  &&  (e.seamWidth  >=  0  ||  e.material.seamFillerSupported)) {

        const t = _.cloneDeep(e.pavingOption),
        o = _.cloneDeep(e.matBound);
        if (e.brickData  &&  e.seamData) e.brickData.forEach((e => {

            e.pavingOption = t, s.push(e)
        })), e.seamData.forEach((e => {

        s.push(e)
    }));
else {

    const {

        brickData: i,
        seamData: n
    } = a.PaintsUtil.splitBrickSeam(e);
i.forEach((e => {

    const i = _.cloneDeep(e);
    i.pavingOption = t, i.isBrick = !0, i.matBound = o, s.push(i)
})), n.forEach((e => {

const t = _.cloneDeep(e);
t.pavingOption = _.cloneDeep(e.pavingOption), t.isSeam = !0, s.push(t)
}))
}
} else if (e.isRepeatPaint  &&  e.material  &&  "number"  ==  typeof e.material.seamWidth  &&  e.material.seamWidth  >=  0  &&  e.material.seamFillerSupported) {

const t = _.cloneDeep(e.pavingOption);
let o = {
};
o = e.material instanceof HSCore.Material.Material ? e.material.getMaterialData() : _.cloneDeep(e.material), e.material = o;
const i = f._getBrickDataFormRepeatPaint(e, o, t);
(0, c.appendArray)(s, i)
} else e.path  &&  HSCore.Util.Math.AreaOfPolygon(e.path) > 1e-6  &&  (e.pavingOption = _.cloneDeep(e.pavingOption), e.pavingOption.point.x  +=  e.pavingOption.defaultOffsetX ? e.pavingOption.defaultOffsetX : 0, e.pavingOption.point.y  +=  e.pavingOption.defaultOffsetY ? e.pavingOption.defaultOffsetY : 0, s.push(e))
})),
s
}
getMixPaintData(e, t, o = "", i = !1, n = !1) {

    const r = e.mixData;
    r  &&  t.bottomFaceGeometries  &&  f.mergeFloorWithBottomFaces(t.bottomFaceGeometries, r);
    let a = [];
    if (r  &&  r.meta  &&  "mix"   == =  r.meta.type) {

        const s = t.bg.outer  &&  t.bg.outer.length ? _.cloneDeep(t.bg.outer) : r.data.paints  &&  r.data.paints.length ? r.data.paints[0].path : void 0;
        if (!s) return {

            backgroundMaterial: r.data.backgroundMaterial,
            paints: a
        };
    let l = [];
    const c = this._mixPaintCache.getCacheData(r, t.entityId);
    if (c ? l = c : (l = f.mixDataToPaints(e, r, s, o, i, n), this._mixPaintCache.setCacheData(r, l, t.entityId)), t.bottomFaceGeometries  &&  t.bottomFaceGeometries.length  ||  HSCore.Util.Math.isSamePolygonEx(r.data.background, s, .001)  ||  (l = f._clipPaintDataWithWallFace(l, s)), r  &&  t.bottomFaceGeometries) {

        const {

            outer: e,
            holes: o
        } = f.mergeBackgroundWithBottomFaces(t.bottomFaceGeometries, t.bg.outer);
    t.bg.outer = e,
    t.bg.holes.xPushCollection(o)
}
return {

    backgroundMaterial: r.data.backgroundMaterial,
    paints: l
}
}
const s = g.MaterialUtil.getPavingOptionByMaterialData(e, t.bg.outer);
if (a = t.bg ? [{

        path: _.cloneDeep(t.bg.outer),
        holes: _.cloneDeep(t.bg.holes)  ||  [],
        material: e,
        pavingOption: s,
        dataType: "normal"
    }] : [], !r  &&  t.bottomFaceGeometries  &&  f.mergeFloorWithBottomFaces(t.bottomFaceGeometries, {

data: {

    paints: a
}
}), a.length > 0  &&  a[0].path  &&  a[0].path.length > 0  &&  a[0].material.seamWidth > 0  &&  a[0].material.seamFillerSupported) {

const e = a[0],
t = _.cloneDeep(s);
t.type = "",
t.rotation = e.material.rotation;
let o = {
};
o = e.material instanceof HSCore.Material.Material ? e.material.getMaterialData() : _.cloneDeep(e.material),
o.rotation = 0,
e.material = o,
a = f._getBrickDataFormRepeatPaint(e, o, t)
}
if (t  &&  t.bg  &&  t.bg.outer  &&  t.bottomFaceGeometries) {

    const {

        outer: e,
        holes: o
    } = f.mergeBackgroundWithBottomFaces(t.bottomFaceGeometries, t.bg.outer);
t.bg.outer = e,
t.bg.holes.xPushCollection(o)
}
return {

    backgroundMaterial: e,
    paints: a
}
}
static _clipPaintDataWithWallFace(e, t) {

    const o = [];
    return e.forEach((e => {

        let i = HSCore.Util.Collision.ClipPolygon([e.path], [t], {

            operation: HSCore.Util.Collision.ClipType.inter
        });
    if (!i  ||  !i.length) return;
    const n = Object.assign({
    }, e);
n.path = i[0], e.holes  &&  e.holes.length > 0  &&  (i = HSCore.Util.Collision.ClipPolygon(e.holes, [t], {

    operation: HSCore.Util.Collision.ClipType.inter
}), n.holes = i), o.push(n)
})),
o
}
static _getBrickDataFormRepeatPaint(e, t, o) {

    const i = e.path,
    n = e.holes,
    r = t.tileSize_x,
    a = t.tileSize_y,
    s = HSCore.Paint.PaintsUtil.createPolygonsByBlock(i, n, o, r, a),
    l = e.material;
    let c;
    l.paintData  &&  l.paintData.pinhua ? c = JSON.parse(l.paintData.pinhua) : l.userDefined  &&  l.userDefined["hsw.plugin.customizedtiles"]  &&  (c = JSON.parse(l.userDefined["hsw.plugin.customizedtiles"]));
    const d = {

        seekId: l.seekId,
        textureURI: l.textureURIDefault  ||  l.textureURI,
        textureURIDefault: l.textureURIDefault,
        color: l.color,
        tileSize_x: l.tileSize_x,
        tileSize_y: l.tileSize_y,
        srcTileSize_x: c  &&  c.tileSize_x ? c.tileSize_x : l.tileSize_x,
        srcTileSize_y: c  &&  c.tileSize_y ? c.tileSize_y : l.tileSize_y,
        rotation: l.rotation
    },
h = l.seamColor,
u = .001 * l.seamWidth;
let g = l.seamMaterial;
if (!g  ||  !g.hasOwnProperty("color")) {

    g = _.cloneDeep(HSConstants.Constants.DEFAULT_SEAM_MATERIAL);
    const e = HSCore.Material.Util.convertColorToNumber(h);
    g.color = e,
    g.colorMode = HSCore.Material.ColorModeEnum.color
}
const p = {

    seamColor: h,
    seamWidth: u,
    seamMaterial: g
};
return this._decomposeBrickSeam(s, d, p)
}
getSurfaceData(e, t, o) {

    t.bg = {

        outer: t.outer,
        holes: t.holes
    };
const i = o  &&  o.faceType,
r = this.getMixPaintData(e, t, i, !1, !0);
return r  &&  r.paints  &&  r.paints.forEach((e => {

    e  &&  e.originalMaterial  &&  (e.material = e.originalMaterial)
})),
new n.MixPaint(r, t).getSurfaceData(o)
}
static getPinhuaPaintData(e) {

    return r.Util.getPinhuaPaint(e)
}
}
t.PaintHandler = f
}

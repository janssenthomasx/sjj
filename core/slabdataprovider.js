/**
 * Module: SlabDataProvider
 * Original ID: 48890
 * Exports: SlabDataProvider
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SlabDataProvider = void 0;
const i = o(67629),
n = o(94828),
r = o(93596),
a = o(87861),
s = o(37627),
l = o(59145),
c = o(41861);
class d extends i.IDataProvider {

    constructor(e) {

        super(),
        this._insideProfilePath = null,
        this.slab = e,
        this.topFaceGeometry = new Map,
        this.bottomFaceGeometry = new Map
    }
clearCacheGeometryData(e) {

    this._insideProfilePath = null,
    e ? (this.topFaceGeometry.delete(e.id), this.bottomFaceGeometry.delete(e.id)) : (this.topFaceGeometry.clear(), this.bottomFaceGeometry.clear(), this.topFaceGeometry = new Map, this.bottomFaceGeometry = new Map)
}
_validFaces(e) {

    if (0   == =  e.length) return !1;
    for (let t = 0; t < e.length; t++) {

        const o = e[t];
        if (!this.slab.getFace(o.id)) return c.Logger.console.assert(!1, "Compute face geometry: All faces must belong to one given slab."),
        !1
    }
return !0
}
getFacePath(e) {

    switch (this.slab.getFaceType(e)) {

        case n.SlabFaceType.top:
        return this.getTopFaceGeometry(e);
        case n.SlabFaceType.bottom:
        return this.getBottomFaceGeometry(e);
        case n.SlabFaceType.side:
        return this.getSideFaceGeometry(e)
    }
return []
}
getFacesPath(e) {

    const t = {
    };
return this._validFaces(e) ? (e.forEach((e => {

    const o = this.getFacePath(e);
    o  &&  (t[e.id] = o)
}), this), t) : t
}
_getHoles() {

    return Object.values(this.slab.openings).filter((e => e.isFlagOff(HSCore.Model.EntityFlagEnum.hidden)  &&  e.isFlagOff(HSCore.Model.EntityFlagEnum.removed)))
}
getFaceHoles(e) {

    const t = this._getHoles(),
    o = (e, t) => {

        const o = e.getOuterLoopPolygon(),
        i = this.slab.getFaceType(e);
        return t.filter((e => {

            if (HSCore.Util.Content.isNiche(e)) {

                const t = HSCore.Util.Opening.getSnapFaceType(e);
                if (e.thickness  >=  this.slab.thickness) return !0;
                if (t  &&  i  ! ==   t) return !1
            }
        const t = e.baseProfile.toPolygon().map((t => {

            const o = e.XScale,
            i = e.YScale;
            return t.x  *=  o, t.y  *=  i, {

                x: t.x + e.x,
                y: t.y + e.y
            }
    }));
return HSCore.Util.Collision.outlineIntersect(o, t, {
})
}), this)
},
i = e => {

    const i = e.face,
    a = e.matrixToXY,
    s = this.slab.getFaceType(i);
    if (s   == =  n.SlabFaceType.side) return [];
    const l = o(i, t).map((e => {

        const t = e.baseProfile.toPolygon().map((t => {

            const o = e.XScale,
            i = e.YScale;
            return t.x  *=  o, t.y  *=  i, {

                x: t.x,
                y: t.y,
                z: t.z
            }
    }));
s   == =  n.SlabFaceType.bottom  &&  t.reverse();
const o = r.TransUtil.toXYPlanMatrixUp(t),
i = t.map((e => new THREE.Vector3(e.x, e.y, e.z).applyMatrix4(o))),
l = new THREE.Vector3(e.x, e.y, e.z);
return l.applyMatrix4(a), i.map((e => ({

    x: e.x + l.x,
    y: e.y + l.y
})))
})),
c = Object.values(i.innerLoops).map((e => {

    const t = e.toPolygon();
    if (assert(t, "face self holes", "HSCore.Geometrymanager.Provider"), t) return t.map((e => {

        const t = new THREE.Vector3(e.x, e.y, e.z);
        return t.applyMatrix4(a), {

            x: t.x,
            y: t.y
        }
}))
})).filter((e => !!e));
return l.xPushCollection(c),
l
},
a = {
};
return e.forEach((e => {

    a[e.face.id] = i(e)
}), this),
a
}
get insideProfilePath() {

    return this._insideProfilePath  ||  (this._insideProfilePath = this._getInnerProfile()),
    this._insideProfilePath
}
isLineOnProfileOuter(e, t) {

    const o = this.insideProfilePath.map((e => e.outer));
    return l.isLineSegmentInPolygonsOutline(e, t, o)
}
getSideFaceGeometry(e) {

    if (!e  ||  !e.validateGeometry()) return [];
    const t = this.insideProfilePath;
    if (!t  ||  t.length < 1) return [];
    const o = e.outerLoop.findCoEdge((e => !!(HSCore.Util.Math.nearlyEquals(e.from.z, e.to.z)  &&  e.from.z < 0)));
    if (!o) return [];
    const i = t.map((e => e.outer)),
    n = l.closestPolygonToPoint(o.from, i);
    if (!n) return [];
    const r = s.PolygonUtil.getSubPathBetweenPoints(o.from, o.to, n);
    if (!r  ||  r.length < 2) return [];
    if (r.length > 2) {

        const e = GeLib.VectorUtils.toTHREEVector3(r[r.length - 1]),
        t = GeLib.VectorUtils.toTHREEVector3(r[0]),
        o = (new THREE.Vector3).subVectors(e, t),
        i = a.Util.getExtrudeSurfaceGeometry(r, o, -this.slab.thickness / 2, this.slab.thickness / 2),
        n = i.path;
        return n.surface = i,
        n
    } {

    const e = this.slab.thickness / 2,
    t = r[0],
    o = r[1];
    return [new THREE.Vector3(t.x, t.y, -e),
        new THREE.Vector3(o.x, o.y, -e),
        new THREE.Vector3(o.x, o.y, e),
        new THREE.Vector3(t.x, t.y, e)]
}
}
_getInnerProfile() {

    const e = this.slab.getBaseLayer();
    if (!e) return c.Logger.console.assert(!1, `${
        this.slab.tag
    }: undefined base layer!`),
[];

function t(e, t = []) {

    return GeLib.PolygonUtils.getArea(e) < 0  &&  e.reverse(),
    t.forEach((e => {

        GeLib.PolygonUtils.getArea(e) > 0  &&  e.reverse()
    })),
{

    outer: e,
    holes: t
}
}
const o = HSCore.Util.Geometry.getLoopPoints(this.slab.baseProfile);
if (!o) return [];
let i = this._getHoles();
i = i.filter((e => !HSCore.Util.Content.isNiche(e)));
const n = [t(o, i.map((e => e.baseProfile.toPolygon().map((t => {

        const o = e.XScale,
        i = e.YScale;
        return t.x  *=  o, t.y  *=  i, {

            x: t.x + e.x,
            y: t.y + e.y
        }
})))))],
r = Object.values(e.walls),
a = HSCore.Util.Wall.getLoopsOverlapWalls([this.slab.baseProfile], r).map((e => t(e)));
let s = n;
if (a  &&  a.length > 0  &&  s.length > 0) {

    const e = {

        operation: HSCore.Util.Collision.ClipType.diff,
        subject_fillType: HSCore.Util.Collision.PolyFillType.positive,
        clip_fillType: HSCore.Util.Collision.PolyFillType.positive
    };
s = HSCore.Util.Collision.ClipFaces(s, a, e)
}
return s
}
getFaceGeometry(e) {

    const t = this.slab.getFaceType(e);
    switch (t) {

        case n.SlabFaceType.top:
        case n.SlabFaceType.bottom:
        return this._getTopBottomFaceGeometry(e, t);
        case n.SlabFaceType.side:
        return {

            outer: this.getSideFaceGeometry(e)
        };
    default:
    return null
}
}
_calcTopBottomFaceRawGeometry(e, t) {

    let o = [];
    const i = this.slab.getBaseLayer();
    if (DEBUG  &&  c.Logger.console.assert(i, `${
        this.slab.tag
    }: undefined base layer!`), i)
if (t   == =  HSCore.Model.SlabFaceType.bottom) {

    const e = HSCore.Util.Layer.getUnderLayer(i);
    e  &&  (o = Object.values(e.walls).filter((t => t.height3d  >=  e.height)))
} else o = Object.values(i.walls);
const n = HSCore.Doc.getDocManager().geometryManager,
r = GeLib.PolygonUtils.getArea.bind(GeLib.PolygonUtils);
let s = (e => {

    const t = HSCore.Util.Geometry.getLoopPoints(e.outerLoop);
    return t ? (r(t) < 0  &&  t.reverse(), [{

            outer: t,
            holes: Object.values(e.innerLoops).map((e => {

                const t = HSCore.Util.Geometry.getLoopPoints(e);
                return t  &&  r(t) > 0  &&  t.reverse(), t
            })).filter((e => !!e))
    }]) : []
})(e);
const l = this.insideProfilePath;
if (l  &&  s  &&  l.length > 0  &&  s.length > 0) {

    const e = {

        operation: HSCore.Util.Collision.ClipType.inter,
        subject_fillType: HSCore.Util.Collision.PolyFillType.positive,
        clip_fillType: HSCore.Util.Collision.PolyFillType.positive,
        onlyFirstLevel: !0
    };
s = HSCore.Util.Collision.ClipFaces(s, l, e)
}
if (!e.bound) return null;
const d = e.bound.expandMargin(.001, .001);
let h = o.filter((e => {

    const t = (e => {

        const t = n.getGeometry(e);
        return !t  ||  !t.geometry  ||  t.geometry.length < 2 ? e.bound : HSCore.Util.BrepBound.createFromPoints(t.geometry)
    })(e);
return d.intersects(t)
})).map((e => a.Util.getWallGeometryInfoExt(e))).filter((e => !!e)).map((e => e.path)).filter((e => e  &&  e.length > 2)).map((e => HSCore.Util.Math.simplifyPolygon(e, .001))).map((e => HSCore.Util.Math.isClockwise(e) ? e.reverse() : e));
h = HSCore.Util.Collision.OffsetPolygon(h, 1e-5)  ||  [],
h = HSCore.Util.Collision.OffsetPolygon(h, -1e-5)  ||  [],
h = h.map((e => HSCore.Util.Math.simplifyPolygon(e, .001)));
const u = [];
let g,
p = [];
for (const e of h) r(e) > 0 ? (g  &&  u.push({

    outer: g,
    holes: p
}), g = e, p = []) : p.push(e);
if (g  &&  u.push({

    outer: g,
    holes: p
}), u  &&  s  &&  u.length > 0  &&  s.length > 0) {

const e = {

    operation: HSCore.Util.Collision.ClipType.diff,
    subject_fillType: HSCore.Util.Collision.PolyFillType.positive,
    clip_fillType: HSCore.Util.Collision.PolyFillType.positive,
    onlyFirstLevel: !0
};
s = HSCore.Util.Collision.ClipFaces(s, u, e)
}
t   == =  HSCore.Model.SlabFaceType.bottom  &&  s.forEach((e => {

    e.outer.reverse(), e.holes.forEach((e => e.reverse()))
})),
s = s.filter((e => Math.abs(r(e.outer)) > .001));
const f = s.length;
if (f < 1) return null;
let m;
return m = 1   == =  f ? s[0] : s.reduce(((e, t) => {

    const o = r(e.outer),
    i = r(t.outer);
    return Math.abs(o) < Math.abs(i) ? t : e
})),
{

    outer: m.outer,
    holes: m.holes,
    count: f
}
}
isValidFaceGeometry(e) {

    let t = HSCore.Model.SlabFaceType.top;
    switch (this.slab.getFaceType(e)) {

        case n.SlabFaceType.top:
        t = HSCore.Model.SlabFaceType.top;
        break;
        case n.SlabFaceType.bottom:
        t = HSCore.Model.SlabFaceType.bottom;
        break;
        case n.SlabFaceType.side:
        default:
        return !0
    }
const o = this._getTopBottomFaceRawGeometry(e, t);
return o  &&  o.outer  &&  1   == =  o.count  &&  o.outer.length > 2
}
_getTopBottomFaceRawGeometry(e, t) {

    const o = t   == =  HSCore.Model.SlabFaceType.top ? this.topFaceGeometry : this.bottomFaceGeometry;
    let i;
    return o.has(e.id) ? i = o.get(e.id) : (i = this._calcTopBottomFaceRawGeometry(e, t), i  &&  i.outer  &&  (i.outer = i.outer.map((e => new THREE.Vector3(e.x, e.y, e.z  ||  0))), i.holes  &&  (i.holes = i.holes.map((e => e.map((e => new THREE.Vector3(e.x, e.y, e.z  ||  0)))))), o.set(e.id, i))),
    i
}
_getTopBottomFaceGeometry(e, t, o = !0) {

    const i = this._getTopBottomFaceRawGeometry(e, t);
    if (!i) return {
    };
let n;
if (t   == =  HSCore.Model.SlabFaceType.top) {

    n = this.slab.height + this.slab.thickness / 2;
    const e = HSCore.Doc.getDocManager().activeDocument,
    t = e  &&  e.scene;
    t  &&  t.outdoorLayer  &&  this.slab  &&  t.outdoorLayer   == =  this.slab.getUniqueParent()  &&  (n  -=  .002)
} else n = this.slab.height - this.slab.thickness / 2;
const r = i.outer.map((e => (e.z = n, e)));
let a;
return o  &&  i.holes  &&  (a = i.holes.map((e => e.map((e => (e.z = n, e)))))),
{

    outer: r,
    holes: a
}
}
getTopFaceGeometry(e) {

    const t = this._getTopBottomFaceGeometry(e, HSCore.Model.SlabFaceType.top, !1);
    return t  &&  t.outer
}
getBottomFaceGeometry(e) {

    const t = this._getTopBottomFaceGeometry(e, HSCore.Model.SlabFaceType.bottom, !1);
    return t  &&  t.outer
}
getCustomizedModelsOnFace(e) {

    return []
}
}
t.SlabDataProvider = d
}

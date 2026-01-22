/**
 * Module: SlabProfile
 * Original ID: 81882
 * Exports: SlabProfile
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SlabProfile = void 0;
const i = o(67889),
n = o(48890),
r = o(30522),
a = o(41861);
class s extends i.BaseObject {

    constructor(e, t) {

        super(e, t),
        this._dirty = !0,
        this._profile = void 0,
        this._provider = new n.SlabDataProvider(this.entity.getUniqueParent())
    }
get geometry() {

    return this._dirty  &&  this._compute(),
    this._profile
}
_compute() {

    this._profile = this._computeProfileImpl(),
    this._dirty = !1
}
isValidFaceGeometry() {

    return !!this.entity.validateGeometry()  &&  !!this._provider  &&  this._provider.isValidFaceGeometry(this.entity)
}
onEntityDirty(e) {

    super.onEntityDirty(e),
    this._provider  &&  this._provider.clearCacheGeometryData  &&  this._provider.clearCacheGeometryData(this.entity),
    (e.data.type   == =  r.EntityEventType.Geometry  ||  e.data.type   == =  r.EntityEventType.Position)  &&  this.clearCachedData()
}
onEntityRemoved() {

    super.onEntityRemoved(),
    this.clearCachedData()
}
clear() {

    super.clear(),
    this.clearCachedData(),
    this._provider = void 0
}
clearCachedData() {

    this._profile = void 0,
    this._dirty = !0
}
_computeProfileImpl() {

    const e = this.entity;
    if (!e  ||  !e.validateGeometry()) return;
    if (!this._provider) return;
    const t = this._provider.getFaceGeometry(e);
    if (a.Logger.console.assert(Boolean(t), `failed to compute geometry for ${
        e.tag
    }.`), !t  ||  !t.outer  ||  t.outer.length < 2) return;
let o = t.outer;
o  &&  2  ==  o.length  &&  o[1].arcInfo  &&  o.push(o[0]);
const i = this._getInteriorWallPolys();
if (i) {

    let e = HSCore.Util.Collision.ClipPolygon([o], i, {

        operation: HSCore.Util.Collision.ClipType.diff
    });
if (e = HSCore.Util.Collision.FixPolygon(e, .001), 1  !=  e.length) return {

    outer: o,
    holes: t.holes
};
const n = e[0].map((function (e) {

    return GeLib.VectorUtils.toTHREEVector3(e)
})),
r = o.filter((function (e) {

    return void 0  ! ==   e.arcInfo
})),
a = .001;
r.forEach((function (e) {

    const t = n.find((function (t) {

        return GeLib.VectorUtils.isPointEqual(e, t, a)
    }));
t  &&  (t.arcInfo = e.arcInfo)
})),
o = n
}
return {

    outer: o,
    holes: t.holes
}
}
_getInteriorWallPolys() {

    if (!this.entity.getOuterLoopPolygon()) return;
    const e = HSCore.Util.Floor.findInteriorWallsInFloor(this.entity);
    if (0   == =  e.length) return;
    const t = e => {

        const t = this.geomMgr.getGeometry(e);
        if (t) return t.geometry
    };
if (1   == =  e.length) {

    const o = t(e[0]);
    return o ? [o] : void 0
}
const o = new Set;
this.entity.getOuterLoopVertices().forEach((function (e) {

    o.add(e)
}));
const i = [],
n = [];
if (e.forEach((function (e) {

    const r = t(e);
    r  &&  (o.has(e.from)  ||  o.has(e.to) ? i.push(r) : n.push(r))
})), 0   == =  i.length) return;
if (0   == =  n.length) return i;
let r = HSCore.Util.Collision.ClipPolygon(i, n, {

    operation: HSCore.Util.Collision.ClipType.union
});
return r.length > 0  &&  (r = HSCore.Util.Collision.FixPolygon(r, .001)),
r
}
}
t.SlabProfile = s
}

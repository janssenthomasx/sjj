/**
 * Module: Cache
 * Original ID: 29594
 * Exports: Cache
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Cache = void 0;
const o = ["vertexPositions"],
i = ["bounding",
    "position",
    "localPosition"],
n = function (e, t, o) {

    t.forEach((function (t) {

        const i = e[t];
        i  &&  i.map  &&  (e[t] = i.map(o))
    }))
};
t.Cache = class {

    constructor() {

        this._meshDefCache = new Map,
        this._objectCache = new Map,
        this._entityId2ObjectKeys = new Map,
        this._entityId2MeshKeys = new Map,
        this._highResolutionMeshDefCache = new Map,
        this._highResolutionObjectCache = new Map,
        this._highResolutionEntityId2ObjectKeys = new Map,
        this._highResolutionEntityId2MeshKeys = new Map,
        this._option = {

            unit: HSCore.Util.Unit.LengthUnitTypeEnum.centimeter
        }
}
convertUnit(e, t) {

    const r = HSCore.Util.Unit.ConvertMeterToCustom.bind(null, this._option.unit);
    t.forEach((function (e) {

        n(e, o, r)
    })),
e.forEach((function (e) {

    n(e, i, r)
}))
}
_removeGraphicsData(e) {

    const t = this._entityId2ObjectKeys.get(e);
    t  &&  t.forEach((e => {

        this._objectCache.delete(e)
    }));
const o = this._entityId2MeshKeys.get(e);
o  &&  o.forEach((e => {

    this._meshDefCache.delete(e)
}))
}
removeGraphicsData(e) {

    this._removeGraphicsData(e),
    this._entityId2ObjectKeys.delete(e),
    this._entityId2MeshKeys.delete(e)
}
removeHighResolutionGraphicsData(e) {

    const t = this._highResolutionEntityId2ObjectKeys.get(e);
    t  &&  t.forEach((e => {

        this._highResolutionObjectCache.delete(e)
    }));
const o = this._highResolutionEntityId2MeshKeys.get(e);
o  &&  o.forEach((e => {

    this._highResolutionMeshDefCache.delete(e)
})),
this._highResolutionEntityId2ObjectKeys.delete(e),
this._highResolutionEntityId2MeshKeys.delete(e)
}
hasHighResolutionGraphicsData(e) {

    const t = this._highResolutionEntityId2ObjectKeys.get(e);
    return t  &&  t.size > 0
}
setGraphicsData(e, t, o) {

    this.removeGraphicsData(e),
    this._entityId2ObjectKeys.has(e)  ||  this._entityId2ObjectKeys.set(e, new Set),
    this._entityId2MeshKeys.has(e)  ||  this._entityId2MeshKeys.set(e, new Set),
    this.convertUnit(t, o);
    const i = new Map;
    o.forEach((function (e) {

        i.set(e.meshKey, e)
    })),
t.forEach((t => {

    let o = i.get(this._getMeshKey(t));
    !o  &&  t.clipMeshes  &&  t.clipMeshes.length > 0 ? t.clipMeshes.forEach((n => {

        o = i.get(n), this._setGraphicsObject(e, t, o, {

            clipKey: n
        })
})) : this._setGraphicsObject(e, t, o)
}), this)
}
setHighResolutionGraphicsData(e, t, o) {

    this.removeHighResolutionGraphicsData(e),
    this._highResolutionEntityId2ObjectKeys.has(e)  ||  this._highResolutionEntityId2ObjectKeys.set(e, new Set),
    this._highResolutionEntityId2MeshKeys.has(e)  ||  this._highResolutionEntityId2MeshKeys.set(e, new Set),
    this.convertUnit(t, o);
    const i = new Map;
    o.forEach((function (e) {

        i.set(e.meshKey, e)
    })),
t.forEach((t => {

    let o = i.get(this._getMeshKey(t));
    !o  &&  t.clipMeshes  &&  t.clipMeshes.length > 0 ? t.clipMeshes.forEach((n => {

        o = i.get(n), this._setHighResolutionGraphicsObject(e, t, o, {

            clipKey: n
        })
})) : this._setHighResolutionGraphicsObject(e, t, o)
}), this)
}
getGraphicsData(e) {

    const t = [];
    return e.map((e => {

        const o = this._getGraphicsObject(e);
        o  &&  t.push(o)
    }), this),
t
}
getAllGraphicsData(e = []) {

    if (0   == =  e.length) return {

        meshDefs: Array.from(this._meshDefCache.values()),
        objects: Array.from(this._objectCache.values())
    };
const t = [],
o = [];
e.forEach((e => {

    let i = this._entityId2ObjectKeys.get(e);
    t.xPushCollection(Array.from(i)), i = this._entityId2MeshKeys.get(e), o.xPushCollection(Array.from(i))
}));
const i = [],
n = [];
for (const [e, o] of this._objectCache) t.includes(e)  ||  n.push(o);
for (const [e, t] of this._meshDefCache) o.includes(e)  ||  i.push(t);
return {

    meshDefs: i,
    objects: n
}
}
getAllHighResolutionGraphicsData(e = []) {

    const t = new Array,
    o = new Array,
    i = new Set;
    Array.from(this._highResolutionObjectCache.values()).forEach((e => {

        e.entityId  &&  i.add(e.entityId)
    }));
const n = new Set;
return Array.from(this._objectCache.keys()).forEach((t => {

    const r = this._objectCache.get(t);
    i.has(r.entityId)  ||  e.includes(r.entityId)  ||  (o.push(r), r.mesh  &&  n.add(r.mesh), r.clipMeshes  &&  r.clipMeshes.length > 0  &&  r.clipMeshes.forEach((e => {

        n.add(e)
    })))
})),
Array.from(this._meshDefCache.keys()).forEach((e => {

    n.has(e)  &&  t.push(this._meshDefCache.get(e))
})),
Array.from(this._highResolutionMeshDefCache.keys()).forEach((e => {

    t.push(this._highResolutionMeshDefCache.get(e))
})),
Array.from(this._highResolutionObjectCache.keys()).forEach((e => {

    o.push(this._highResolutionObjectCache.get(e))
})),
{

    meshDefs: t,
    objects: o
}
}
clear() {

    this._meshDefCache.clear(),
    this._objectCache.clear(),
    this._entityId2ObjectKeys.clear(),
    this._entityId2MeshKeys.clear(),
    this.clearHighResolutionData()
}
clearHighResolutionData() {

    this._highResolutionObjectCache.clear(),
    this._highResolutionMeshDefCache.clear(),
    this._highResolutionEntityId2ObjectKeys.clear(),
    this._highResolutionEntityId2MeshKeys.clear()
}
_setGraphicsObject(e, t, o, i) {

    const n = this._getObjectKey(t);
    this._objectCache.set(n, t),
    this._entityId2ObjectKeys.get(e).add(n);
    const r = i  &&  i.clipKey ? i.clipKey : this._getMeshKey(t);
    r  &&  (this._meshDefCache.set(r, o), this._entityId2MeshKeys.get(e).add(r))
}
_setHighResolutionGraphicsObject(e, t, o, i) {

    const n = this._getObjectKey(t);
    this._highResolutionObjectCache.set(n, t),
    this._highResolutionEntityId2ObjectKeys.get(e).add(n);
    const r = i  &&  i.clipKey ? i.clipKey : this._getMeshKey(t);
    r  &&  (this._highResolutionMeshDefCache.set(r, o), this._highResolutionEntityId2MeshKeys.get(e).add(r))
}
_getGraphicsObject(e) {

    const t = this._getMeshKey(e);
    if (t) return this._meshDefCache.get(t)
}
_getObjectKey(e) {

    return e.graphicsPath
}
_getMeshKey(e) {

    return e.mesh
}
}
}

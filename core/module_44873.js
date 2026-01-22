/**
 * Module: module_44873
 * Original ID: 44873
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.cacheManager = void 0,
t.cacheManager = new class {

    constructor() {

        this._meshMap = new Map,
        this._metaMap = new Map,
        this._materialInfoMap = new Map
    }
getMesh(e) {

    return this._meshMap.get(e.toString())
}
setMesh(e, t) {

    e = e.toString(),
    this._meshMap.has(e.toString())  ||  this._meshMap.set(e.toString(), t)
}
setMeta(e, t) {

    e = e.toString(),
    this._metaMap.set(e, t)
}
getMeta(e) {

    return this._metaMap.get(e.toString())
}
setMeshMaterial(e, t) {

    return this._materialInfoMap.set(e.toString(), t)
}
getMeshMaterial(e) {

    return this._materialInfoMap.get(e.toString())
}
}
}

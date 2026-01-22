/**
 * Module: TgSlabInfo
 * Original ID: 98956
 * Exports: TgSlabInfo
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.TgSlabInfo = void 0;
const i = o(85492),
n = o(59256);
t.TgSlabInfo = class {

    constructor(e, t) {

        this._rawSlabInfo = t,
        this.slab = e,
        this.structures = this._rawSlabInfo.structures,
        this.structuresInSlab = this._rawSlabInfo.structuresInSlab,
        this.faces = this._rawSlabInfo.faces,
        this.rawPath = this._rawSlabInfo.path,
        this.rawGeometry = this._rawSlabInfo.geometry
    }
_getFaceInfo(e) {

    return this.slab.getUniqueParent().roomBuilder.getFaceByTopoKey(e.topoKey).map((e => e.faceInfo))
}
get path() {

    return this.slab.path  ||  n.TgSlabUtil.getSlabRawPath(this.slab)
}
get geometry() {

    return {

        outer: i.TgWallUtil.getVectorsFromCurves(this.path.outer),
        holes: []
    }
}
get structureFaceInfos() {

    return this._rawSlabInfo.structureFaceInfos.reduce(((e, t) => (this._getFaceInfo(t).forEach((t => e.push(t))), e)), [])
}
}
}

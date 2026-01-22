/**
 * Module: SpaceInfo
 * Original ID: 8711
 * Exports: SpaceInfo
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SpaceInfo = void 0;
const i = o(93932);
t.SpaceInfo = class {

    constructor(e) {

        this.path = {

            outer: [],
            holes: []
        },
    this.floors = [],
    this.ceilings = [],
    this.slabFaces = [],
    this.structureFaces = [],
    this.beamFaces = [],
    this.structures = [],
    this.beams = [],
    this._layer = e
}
containFace(e) {

    return !!e  &&  (this.floors.includes(e)  ||  this.ceilings.includes(e)  ||  this.beamFaces.includes(e)  ||  this.structureFaces.includes(e)  ||  this.slabFaces.includes(e))
}
get allFaces() {

    return this.structureFaces.concat(this.floors).concat(this.ceilings).concat(this.slabFaces).concat(this.beamFaces)
}
getBelongSlab() {

    const e = Object.values(this._layer.floorSlabs);
    return 1   == =  e.length ? e[0] : e.find((e => void 0  ! ==   e.path  &&  i.TgUtil.isPathPathOverlap(e.path, this.path)))
}
}
}

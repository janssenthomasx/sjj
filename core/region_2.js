/**
 * Module: Region
 * Original ID: 99827
 * Exports: Region
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Region = void 0;
const i = o(55256),
n = o(85492);
t.Region = class {

    constructor(e) {

        this.linkWallIds = [],
        this.coEdgePath = {

            outer: [],
            holes: []
        },
    this.topoFaces = [],
    this.id = e
}
get _fp() {

    return HSCore.Doc.getDocManager().activeDocument
}
get path() {

    return {

        outer: this.coEdgePath.outer.map((e => e.curve)),
        holes: this.coEdgePath.holes.map((e => e.map((e => e.curve))))
    }
}
get min() {

    const e = new i.Box2;
    return this.path.outer.forEach((t => e.union(t.getBoundingBox()))),
    e.min
}
extrudeBody(e, t, o) {

    this.shellWrapper = n.TgWallUtil.getShellWrapper(i.Plane.XOY(), this.path, e, t, o)
}
getTopoFaceByBrepFace(e) {

    return this.topoFaces.find((t => t.brepFace   == =  e))
}
get allCoEdgeIds() {

    const e = [];
    return this.coEdgePath.outer.forEach((t => e.push(t.id))),
    this.coEdgePath.holes.forEach((t => t.forEach((t => e.push(t.id))))),
    e
}
get allCoEdgeTopoNameIds() {

    const e = [];
    return this.coEdgePath.outer.forEach((t => e.push(t.topoName.id))),
    this.coEdgePath.holes.forEach((t => t.forEach((t => e.push(t.topoName.id))))),
    e
}
_getCoEdge(e) {

    for (let t = 0; t < this.coEdgePath.outer.length; t++)
    if (this.coEdgePath.outer[t].id   == =  e) return this.coEdgePath.outer[t];
    for (let t = 0; t < this.coEdgePath.holes.length; t++)
    for (let o = 0; o < this.coEdgePath.holes[t].length; o++)
    if (this.coEdgePath.holes[t][o].id   == =  e) return this.coEdgePath.holes[t][o]
}
}
}

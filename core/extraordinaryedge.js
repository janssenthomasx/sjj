/**
 * Module: ExtraordinaryEdge
 * Original ID: 31177
 * Exports: ExtraordinaryEdge
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ExtraordinaryEdge = void 0;
const i = o(31247),
n = o(71518);
class r extends n.ExtraordinarySketchBase {

    constructor(e, t, o) {

        super(t),
        this._curve = e,
        this.topos = o  ||  [],
        this._coedges = [new i.ExtraordinaryCoedge(!0, this),
            new i.ExtraordinaryCoedge(!1, this)]
    }
get curve() {

    return this._curve
}
setCurve(e) {

    this._curve = e
}
get coedges() {

    return this._coedges
}
setCoedges(e) {

    this._coedges = e
}
get isBackground() {

    return this.topos.includes("background")
}
get topoName() {

    const e = this.topos.filter((e => "background"  ! ==   e));
    return `${
        this.id
    }_${
    e.length ? e.join(":") : "null"
}`
}
static decodeTopoName(e) {

    const t = e.split("_");
    if (!e.startsWith("background")) return {

        edgeId: parseInt(t[0]),
        edgeTopoName: "null"   == =  t[1] ? void 0 : t[1]
    }
}
}
t.ExtraordinaryEdge = r
}

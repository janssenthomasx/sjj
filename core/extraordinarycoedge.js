/**
 * Module: ExtraordinaryCoedge
 * Original ID: 31247
 * Exports: ExtraordinaryCoedge
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ExtraordinaryCoedge = void 0,
t.ExtraordinaryCoedge = class {

    constructor(e, t) {

        this._isRev = e,
        this._edge = t
    }
get isRev() {

    return this._isRev
}
setIsRev(e) {

    this._isRev = e
}
get edge() {

    return this._edge
}
get another() {

    return this._edge.coedges.find((e => e  ! ==   this))
}
get topoName() {

    return `${
        this.edge.topoName
    }_${
    this.isRev ? "true" : "false"
}`
}
toMathCurve() {

    return this._isRev ? this.edge.curve.toMathCurve().reversed() : this.edge.curve.toMathCurve()
}
static decodeTopoName(e) {

    const t = e.split("_");
    return e.startsWith("background") ? {

        edgeId: -1,
        edgeTopoName: "background",
        isRev: !1
    } : {

    edgeId: parseInt(t[0]),
    edgeTopoName: "null"   == =  t[1] ? void 0 : t[1],
    isRev: "true"   == =  t[2]
}
}
}
}

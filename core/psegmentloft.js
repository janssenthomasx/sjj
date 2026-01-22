/**
 * Module: PSegmentLoft
 * Original ID: 69712
 * Exports: PSegmentLoft
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PSegmentLoft = void 0;
const i = o(79579),
n = o(23462),
r = o(41861);
class a extends i.PModel {

    constructor(e, t, o) {

        super(e, t, o),
        this._webCadDocument = new n.WebCadDocument
    }
onUpdate() {

    const e = this.entity.getProfilePath(),
    t = this.entity.length,
    o = [e];
    let i;
    if (0  ! ==   o.length  &&  (i = GeLib.PolygonUtils.getPlaneFromPolygon(o[0])), !i) return void r.Logger.console.error("Invalid PExtruding paths.");
    const a = i.xRay,
    s = i.normal;
    this.originalPaths = o,
    this.snappingFaceKeys = ["extrudedface"];
    const l = {

        pathData: {

            paths: o,
            plane: i,
            xRay: a,
            targetNormal: s
        },
    value: t
};
this._cache  &&  this._cache   == =  JSON.stringify(l)  ||  (this._cache = JSON.stringify(l), this._webCadDocument = new n.WebCadDocument, this._webCadDocument.addExtrudedBody(l.pathData, l.value))
}
}
t.PSegmentLoft = a
}

/**
 * Module: Beam
 * Original ID: 87416
 * Exports: AlignToWallTypeEnum, Beam
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.AlignToWallTypeEnum = t.Beam = void 0;
const i = o(43113),
n = o(24567);
var r;
! function (e) {

    e.edge = "edge",
    e.center = "center"
}(r  ||  (r = {
})),
t.AlignToWallTypeEnum = r,
Object.freeze(r);
class a extends i.CustomizedModel {

    constructor(e = "", t = void 0) {

        super(e, t),
        this.traverseBodyGraphicsData = e => {

            (this._graphicsData  ||  this.getGraphicsData()).faces.forEach(((t, o) => {

                e(t, o)
            }))
    },
this.alignToWallType = r.edge,
this.roomSnapEnable = void 0
}
}
t.Beam = a,
n.Entity.registerClass(HSConstants.ModelClass.NgBeam, a)
}

/**
 * Module: PContent
 * Original ID: 36851
 * Exports: PContent
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PContent = void 0;
const i = o(79579),
n = o(93596);
class r extends i.PModel {

    constructor(e, t, o) {

        super(e, t, o)
    }
onUpdatePosition(e) {

    this._matrixLocal = n.TransUtil.computeLocalTransform(this.entity, e),
    n.TransUtil.convertMatrixUnit(this._matrixLocal, void 0)
}
}
t.PContent = r
}

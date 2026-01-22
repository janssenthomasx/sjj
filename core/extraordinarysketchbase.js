/**
 * Module: ExtraordinarySketchBase
 * Original ID: 71518
 * Exports: ExtraordinarySketchBase
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ExtraordinarySketchBase = void 0;
const i = o(25641),
n = o(6954);
class r extends i.InteractiveModel {

    constructor(e = "") {

        super(e)
    }
generateId() {

    this._id = n.ExIdGenerator.getInstance().generateId(this.id)
}
get id() {

    return parseInt(this._id)
}
forceSetId(e) {

    this._id = e + ""
}
}
t.ExtraordinarySketchBase = r
}

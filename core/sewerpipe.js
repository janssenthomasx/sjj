/**
 * Module: SewerPipe
 * Original ID: 6205
 * Exports: SewerPipe
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SewerPipe = void 0;
const i = o(998),
n = o(24567);
class r extends i.Obstacle {

    constructor(e = "", t = void 0) {

        super(e, t)
    }
}
t.SewerPipe = r,
n.Entity.registerClass(HSConstants.ModelClass.NgSewerPipe, r)
}

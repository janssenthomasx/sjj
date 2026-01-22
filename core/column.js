/**
 * Module: Column
 * Original ID: 62741
 * Exports: Column
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Column = void 0;
const i = o(998),
n = o(24567);
class r extends i.Obstacle {

    constructor(e = "", t = void 0) {

        super(e, t)
    }
}
t.Column = r,
n.Entity.registerClass(HSConstants.ModelClass.NgColumn, r)
}

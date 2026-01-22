/**
 * Module: ConstraintFactory
 * Original ID: 99857
 * Exports: ConstraintFactory
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ConstraintFactory = void 0;
const i = o(47636),
n = o(26429);
class r {

    static instance() {

        return r._instance  ||  (r._instance = new r),
        r._instance
    }
createConstraint(e, t) {

    if (e.equation) {

        const o = new n.EquationConstraint;
        return o.init(e, t),
        o
    }
const o = new i.PositionConstraint;
return o.init(e, t),
o
}
}
t.ConstraintFactory = r
}

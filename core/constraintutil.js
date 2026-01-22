/**
 * Module: ConstraintUtil
 * Original ID: 96982
 * Exports: ConstraintUtil
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ConstraintUtil = void 0;
class o {

}
t.ConstraintUtil = o,
o.collectConstraints = function (e, t, i) {

    e.forEachChild((function (e) {

        o.collectConstraints(e, t)
    })),
e.forEachConstraint  &&  e.forEachConstraint((function (e) {

    t.call(i, e)
}))
}
}

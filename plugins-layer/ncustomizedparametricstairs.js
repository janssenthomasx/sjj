/**
 * Module: NCustomizedParametricStairs
 * Original ID: 546342
 * Exports: NCustomizedParametricStairs
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NCustomizedParametricStairs = void 0;
var i = n(635589),
a = n(230269);
t.NCustomizedParametricStairs = {

    name: "NCustomizedParametricStairs",
    isApplied: function(e) {

        return e.some((function(e) {

            return e instanceof i.HSCore.Model.NCustomizedParametricStairs
        }))
},
getItems: function(e) {

    return [(0, a.getDuplicateItem)(e),
        (0, a.getLockItem)(e),
        (0, a.getHideItem)(e),
        (0, a.getDeleteItem)(e)]
}
}
}

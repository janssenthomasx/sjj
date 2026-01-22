/**
 * Module: module_647748
 * Original ID: 647748
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.joinAllInternals = void 0;
var r = n(281502),
i = n(634261),
o = n(948844),
a = n(417985),
u = n(217905);
t.joinAllInternals = function(e, t) {

    return o.pipe(u.toArray(), a.mergeMap((function(t) {

        return e(t)
    })), t ? i.mapOneOrManyArgs(t) : r.identity)
}
}

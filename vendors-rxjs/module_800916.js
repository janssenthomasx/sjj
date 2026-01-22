/**
 * Module: module_800916
 * Original ID: 800916
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.concatMapTo = void 0;
var r = n(366085),
i = n(419132);
t.concatMapTo = function(e, t) {

    return i.isFunction(t) ? r.concatMap((function() {

        return e
    }), t) : r.concatMap((function() {

    return e
}))
}
}

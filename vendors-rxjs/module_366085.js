/**
 * Module: module_366085
 * Original ID: 366085
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.concatMap = void 0;
var r = n(417985),
i = n(419132);
t.concatMap = function(e, t) {

    return i.isFunction(t) ? r.mergeMap(e, t, 1) : r.mergeMap(e, 1)
}
}

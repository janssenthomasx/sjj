/**
 * Module: module_876544
 * Original ID: 876544
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.switchMapTo = void 0;
var r = n(543857),
i = n(419132);
t.switchMapTo = function(e, t) {

    return i.isFunction(t) ? r.switchMap((function() {

        return e
    }), t) : r.switchMap((function() {

    return e
}))
}
}

/**
 * Module: module_295007
 * Original ID: 295007
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.min = void 0;
var r = n(603637),
i = n(419132);
t.min = function(e) {

    return r.reduce(i.isFunction(e) ? function(t, n) {

        return e(t, n) < 0 ? t : n
    } : function(e, t) {

    return e < t ? e : t
})
}
}

/**
 * Module: module_273384
 * Original ID: 273384
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.count = void 0;
var r = n(603637);
t.count = function(e) {

    return r.reduce((function(t, n, r) {

        return !e  ||  e(n, r) ? t + 1 : t
    }), 0)
}
}

/**
 * Module: module_229810
 * Original ID: 229810
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.distinctUntilKeyChanged = void 0;
var r = n(802063);
t.distinctUntilKeyChanged = function(e, t) {

    return r.distinctUntilChanged((function(n, r) {

        return t ? t(n[e], r[e]) : n[e]   == =  r[e]
    }))
}
}

/**
 * Module: module_89123
 * Original ID: 89123
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.schedulePromise = void 0;
var r = n(267411),
i = n(555602),
o = n(456966);
t.schedulePromise = function(e, t) {

    return r.innerFrom(e).pipe(o.subscribeOn(t), i.observeOn(t))
}
}

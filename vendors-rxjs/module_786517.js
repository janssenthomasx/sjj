/**
 * Module: module_786517
 * Original ID: 786517
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.scheduleObservable = void 0;
var r = n(267411),
i = n(555602),
o = n(456966);
t.scheduleObservable = function(e, t) {

    return r.innerFrom(e).pipe(o.subscribeOn(t), i.observeOn(t))
}
}

/**
 * Module: module_667098
 * Original ID: 667098
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.scanInternals = void 0;
var r = n(257029);
t.scanInternals = function(e, t, n, i, o) {

    return function(a, u) {

        var s = n,
        l = t,
        c = 0;
        a.subscribe(r.createOperatorSubscriber(u, (function(t) {

            var n = c++;
            l = s ? e(l, t, n) : (s = !0, t), i  &&  u.next(l)
        }), o  &&  function() {

        s  &&  u.next(l), u.complete()
    }))
}
}
}

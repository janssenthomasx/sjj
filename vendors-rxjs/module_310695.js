/**
 * Module: module_310695
 * Original ID: 310695
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.pairwise = void 0;
var r = n(371241),
i = n(257029);
t.pairwise = function() {

    return r.operate((function(e, t) {

        var n, r = !1;
        e.subscribe(i.createOperatorSubscriber(t, (function(e) {

            var i = n;
            n = e, r  &&  t.next([i, e]), r = !0
        })))
}))
}
}

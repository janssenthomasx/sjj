/**
 * Module: module_55764
 * Original ID: 55764
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.defaultIfEmpty = void 0;
var r = n(371241),
i = n(257029);
t.defaultIfEmpty = function(e) {

    return r.operate((function(t, n) {

        var r = !1;
        t.subscribe(i.createOperatorSubscriber(n, (function(e) {

            r = !0, n.next(e)
        }), (function() {

        r  ||  n.next(e), n.complete()
    })))
}))
}
}

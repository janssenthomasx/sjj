/**
 * Module: module_168692
 * Original ID: 168692
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.every = void 0;
var r = n(371241),
i = n(257029);
t.every = function(e, t) {

    return r.operate((function(n, r) {

        var o = 0;
        n.subscribe(i.createOperatorSubscriber(r, (function(i) {

            e.call(t, i, o++, n)  ||  (r.next(!1), r.complete())
        }), (function() {

        r.next(!0), r.complete()
    })))
}))
}
}

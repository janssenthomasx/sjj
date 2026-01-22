/**
 * Module: module_468638
 * Original ID: 468638
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.isEmpty = void 0;
var r = n(371241),
i = n(257029);
t.isEmpty = function() {

    return r.operate((function(e, t) {

        e.subscribe(i.createOperatorSubscriber(t, (function() {

            t.next(!1), t.complete()
        }), (function() {

        t.next(!0), t.complete()
    })))
}))
}
}

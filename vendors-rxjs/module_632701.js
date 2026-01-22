/**
 * Module: module_632701
 * Original ID: 632701
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.map = void 0;
var r = n(371241),
i = n(257029);
t.map = function(e, t) {

    return r.operate((function(n, r) {

        var o = 0;
        n.subscribe(i.createOperatorSubscriber(r, (function(n) {

            r.next(e.call(t, n, o++))
        })))
}))
}
}

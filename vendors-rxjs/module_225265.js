/**
 * Module: module_225265
 * Original ID: 225265
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.filter = void 0;
var r = n(371241),
i = n(257029);
t.filter = function(e, t) {

    return r.operate((function(n, r) {

        var o = 0;
        n.subscribe(i.createOperatorSubscriber(r, (function(n) {

            return e.call(t, n, o++)  &&  r.next(n)
        })))
}))
}
}

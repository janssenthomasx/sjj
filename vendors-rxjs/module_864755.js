/**
 * Module: module_864755
 * Original ID: 864755
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.skipWhile = void 0;
var r = n(371241),
i = n(257029);
t.skipWhile = function(e) {

    return r.operate((function(t, n) {

        var r = !1,
        o = 0;
        t.subscribe(i.createOperatorSubscriber(n, (function(t) {

            return (r  ||  (r = !e(t, o++)))  &&  n.next(t)
        })))
}))
}
}

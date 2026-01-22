/**
 * Module: module_441732
 * Original ID: 441732
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.take = void 0;
var r = n(740718),
i = n(371241),
o = n(257029);
t.take = function(e) {

    return e  <=  0 ? function() {

        return r.EMPTY
    } : i.operate((function(t, n) {

    var r = 0;
    t.subscribe(o.createOperatorSubscriber(n, (function(t) {

        ++r  <=  e  &&  (n.next(t), e  <=  r  &&  n.complete())
    })))
}))
}
}

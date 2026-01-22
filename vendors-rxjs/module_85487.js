/**
 * Module: module_85487
 * Original ID: 85487
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.dematerialize = void 0;
var r = n(166234),
i = n(371241),
o = n(257029);
t.dematerialize = function() {

    return i.operate((function(e, t) {

        e.subscribe(o.createOperatorSubscriber(t, (function(e) {

            return r.observeNotification(e, t)
        })))
}))
}
}

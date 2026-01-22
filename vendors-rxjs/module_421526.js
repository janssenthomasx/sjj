/**
 * Module: module_421526
 * Original ID: 421526
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.materialize = void 0;
var r = n(166234),
i = n(371241),
o = n(257029);
t.materialize = function() {

    return i.operate((function(e, t) {

        e.subscribe(o.createOperatorSubscriber(t, (function(e) {

            t.next(r.Notification.createNext(e))
        }), (function() {

        t.next(r.Notification.createComplete()), t.complete()
    }), (function(e) {

    t.next(r.Notification.createError(e)), t.complete()
})))
}))
}
}

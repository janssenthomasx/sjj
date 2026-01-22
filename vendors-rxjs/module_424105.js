/**
 * Module: module_424105
 * Original ID: 424105
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.retryWhen = void 0;
var r = n(267411),
i = n(546745),
o = n(371241),
a = n(257029);
t.retryWhen = function(e) {

    return o.operate((function(t, n) {

        var o, u, s = !1,
        l = function() {

            o = t.subscribe(a.createOperatorSubscriber(n, void 0, void 0, (function(t) {

                u  ||  (u = new i.Subject, r.innerFrom(e(u)).subscribe(a.createOperatorSubscriber(n, (function() {

                    return o ? l() : s = !0
                })))), u  &&  u.next(t)
        }))), s  &&  (o.unsubscribe(), o = null, s = !1, l())
};
l()
}))
}
}

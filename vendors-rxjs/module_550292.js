/**
 * Module: module_550292
 * Original ID: 550292
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.repeatWhen = void 0;
var r = n(267411),
i = n(546745),
o = n(371241),
a = n(257029);
t.repeatWhen = function(e) {

    return o.operate((function(t, n) {

        var o, u, s = !1,
        l = !1,
        c = !1,
        f = function() {

            return c  &&  l  &&  (n.complete(), !0)
        },
    d = function() {

        c = !1, o = t.subscribe(a.createOperatorSubscriber(n, void 0, (function() {

            c = !0, !f()  &&  (u  ||  (u = new i.Subject, r.innerFrom(e(u)).subscribe(a.createOperatorSubscriber(n, (function() {

                o ? d() : s = !0
            }), (function() {

            l = !0, f()
        })))), u).next()
}))), s  &&  (o.unsubscribe(), o = null, s = !1, d())
};
d()
}))
}
}

/**
 * Module: module_980495
 * Original ID: 980495
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.single = void 0;
var r = n(469297),
i = n(573891),
o = n(360761),
a = n(371241),
u = n(257029);
t.single = function(e) {

    return a.operate((function(t, n) {

        var a, s = !1,
        l = !1,
        c = 0;
        t.subscribe(u.createOperatorSubscriber(n, (function(r) {

            l = !0, e  &&  !e(r, c++, t)  ||  (s  &&  n.error(new i.SequenceError("Too many matching values")), s = !0, a = r)
        }), (function() {

        s ? (n.next(a), n.complete()) : n.error(l ? new o.NotFoundError("No matching values") : new r.EmptyError)
    })))
}))
}
}

/**
 * Module: module_254040
 * Original ID: 254040
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.audit = void 0;
var r = n(371241),
i = n(267411),
o = n(257029);
t.audit = function(e) {

    return r.operate((function(t, n) {

        var r = !1,
        a = null,
        u = null,
        s = !1,
        l = function() {

            if (null  ==  u  ||  u.unsubscribe(), u = null, r) {

                r = !1;
                var e = a;
                a = null, n.next(e)
            }
        s  &&  n.complete()
    },
c = function() {

    u = null, s  &&  n.complete()
};
t.subscribe(o.createOperatorSubscriber(n, (function(t) {

    r = !0, a = t, u  ||  i.innerFrom(e(t)).subscribe(u = o.createOperatorSubscriber(n, l, c))
}), (function() {

s = !0, (!r  ||  !u  ||  u.closed)  &&  n.complete()
})))
}))
}
}

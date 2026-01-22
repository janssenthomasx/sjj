/**
 * Module: module_699233
 * Original ID: 699233
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.sample = void 0;
var r = n(267411),
i = n(371241),
o = n(642956),
a = n(257029);
t.sample = function(e) {

    return i.operate((function(t, n) {

        var i = !1,
        u = null;
        t.subscribe(a.createOperatorSubscriber(n, (function(e) {

            i = !0, u = e
        }))), r.innerFrom(e).subscribe(a.createOperatorSubscriber(n, (function() {

        if (i) {

            i = !1;
            var e = u;
            u = null, n.next(e)
        }
}), o.noop))
}))
}
}

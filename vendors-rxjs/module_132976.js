/**
 * Module: module_132976
 * Original ID: 132976
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.catchError = void 0;
var r = n(267411),
i = n(257029),
o = n(371241);
t.catchError = function e(t) {

    return o.operate((function(n, o) {

        var a, u = null,
        s = !1;
        u = n.subscribe(i.createOperatorSubscriber(o, void 0, void 0, (function(i) {

            a = r.innerFrom(t(i, e(t)(n))), u ? (u.unsubscribe(), u = null, a.subscribe(o)) : s = !0
        }))), s  &&  (u.unsubscribe(), u = null, a.subscribe(o))
}))
}
}

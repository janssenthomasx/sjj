/**
 * Module: module_705439
 * Original ID: 705439
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.exhaustMap = void 0;
var r = n(632701),
i = n(267411),
o = n(371241),
a = n(257029);
t.exhaustMap = function e(t, n) {

    return n ? function(o) {

        return o.pipe(e((function(e, o) {

            return i.innerFrom(t(e, o)).pipe(r.map((function(t, r) {

                return n(e, t, o, r)
            })))
    })))
} : o.operate((function(e, n) {

var r = 0,
o = null,
u = !1;
e.subscribe(a.createOperatorSubscriber(n, (function(e) {

    o  ||  (o = a.createOperatorSubscriber(n, void 0, (function() {

        o = null, u  &&  n.complete()
    })), i.innerFrom(t(e, r++)).subscribe(o))
}), (function() {

u = !0, !o  &&  n.complete()
})))
}))
}
}

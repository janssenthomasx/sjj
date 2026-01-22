/**
 * Module: module_802063
 * Original ID: 802063
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.distinctUntilChanged = void 0;
var r = n(281502),
i = n(371241),
o = n(257029);

function a(e, t) {

    return e   == =  t
}
t.distinctUntilChanged = function(e, t) {

    return void 0   == =  t  &&  (t = r.identity),
    e = null  !=  e ? e : a,
    i.operate((function(n, r) {

        var i, a = !0;
        n.subscribe(o.createOperatorSubscriber(r, (function(n) {

            var o = t(n);
            !a  &&  e(i, o)  ||  (a = !1, i = o, r.next(n))
        })))
}))
}
}

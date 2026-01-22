/**
 * Module: module_287015
 * Original ID: 287015
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.takeWhile = void 0;
var r = n(371241),
i = n(257029);
t.takeWhile = function(e, t) {

    return void 0   == =  t  &&  (t = !1),
    r.operate((function(n, r) {

        var o = 0;
        n.subscribe(i.createOperatorSubscriber(r, (function(n) {

            var i = e(n, o++);
            (i  ||  t)  &&  r.next(n), !i  &&  r.complete()
        })))
}))
}
}

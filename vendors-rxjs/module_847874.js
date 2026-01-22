/**
 * Module: module_847874
 * Original ID: 847874
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.takeUntil = void 0;
var r = n(371241),
i = n(257029),
o = n(267411),
a = n(642956);
t.takeUntil = function(e) {

    return r.operate((function(t, n) {

        o.innerFrom(e).subscribe(i.createOperatorSubscriber(n, (function() {

            return n.complete()
        }), a.noop)), !n.closed  &&  t.subscribe(n)
}))
}
}

/**
 * Module: module_218230
 * Original ID: 218230
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.skipUntil = void 0;
var r = n(371241),
i = n(257029),
o = n(267411),
a = n(642956);
t.skipUntil = function(e) {

    return r.operate((function(t, n) {

        var r = !1,
        u = i.createOperatorSubscriber(n, (function() {

            null  ==  u  ||  u.unsubscribe(), r = !0
        }), a.noop);
    o.innerFrom(e).subscribe(u), t.subscribe(i.createOperatorSubscriber(n, (function(e) {

        return r  &&  n.next(e)
    })))
}))
}
}

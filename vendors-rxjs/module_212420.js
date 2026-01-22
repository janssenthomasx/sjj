/**
 * Module: module_212420
 * Original ID: 212420
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.debounce = void 0;
var r = n(371241),
i = n(642956),
o = n(257029),
a = n(267411);
t.debounce = function(e) {

    return r.operate((function(t, n) {

        var r = !1,
        u = null,
        s = null,
        l = function() {

            if (null  ==  s  ||  s.unsubscribe(), s = null, r) {

                r = !1;
                var e = u;
                u = null, n.next(e)
            }
    };
t.subscribe(o.createOperatorSubscriber(n, (function(t) {

    null  ==  s  ||  s.unsubscribe(), r = !0, u = t, s = o.createOperatorSubscriber(n, l, i.noop), a.innerFrom(e(t)).subscribe(s)
}), (function() {

l(), n.complete()
}), void 0, (function() {

u = s = null
})))
}))
}
}

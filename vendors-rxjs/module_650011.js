/**
 * Module: module_650011
 * Original ID: 650011
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.distinct = void 0;
var r = n(371241),
i = n(257029),
o = n(642956),
a = n(267411);
t.distinct = function(e, t) {

    return r.operate((function(n, r) {

        var u = new Set;
        n.subscribe(i.createOperatorSubscriber(r, (function(t) {

            var n = e ? e(t) : t;
            u.has(n)  ||  (u.add(n), r.next(t))
        }))), t  &&  a.innerFrom(t).subscribe(i.createOperatorSubscriber(r, (function() {

        return u.clear()
    }), o.noop))
}))
}
}

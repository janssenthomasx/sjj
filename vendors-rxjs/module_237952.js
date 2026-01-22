/**
 * Module: module_237952
 * Original ID: 237952
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.skipLast = void 0;
var r = n(281502),
i = n(371241),
o = n(257029);
t.skipLast = function(e) {

    return e  <=  0 ? r.identity : i.operate((function(t, n) {

        var r = new Array(e),
        i = 0;
        return t.subscribe(o.createOperatorSubscriber(n, (function(t) {

            var o = i++;
            if (o < e) r[o] = t;
            else {

                var a = o % e,
                u = r[a];
                r[a] = t, n.next(u)
            }
    }))),
function() {

    r = null
}
}))
}
}

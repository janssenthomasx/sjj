/**
 * Module: module_171129
 * Original ID: 171129
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.buffer = void 0;
var r = n(371241),
i = n(642956),
o = n(257029),
a = n(267411);
t.buffer = function(e) {

    return r.operate((function(t, n) {

        var r = [];
        return t.subscribe(o.createOperatorSubscriber(n, (function(e) {

            return r.push(e)
        }), (function() {

        n.next(r), n.complete()
    }))), a.innerFrom(e).subscribe(o.createOperatorSubscriber(n, (function() {

    var e = r;
    r = [], n.next(e)
}), i.noop)),
function() {

    r = null
}
}))
}
}

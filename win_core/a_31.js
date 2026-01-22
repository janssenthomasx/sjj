/**
 * Module: a
 * Original ID: 70
 * Exports: a
 */

function(e, t, n) {

    "use strict";
    n.d(t, "a", (function() {

        return a
    }
));
var r = n(12);
function a(e, t) {

    return t ? new r.a((function(n) {

        return t.schedule(o, 0, {

            error: e,
            subscriber: n
        })
}
)) : new r.a((function(t) {

    return t.error(e)
}
))
}
function o(e) {

    var t = e.error;
    e.subscriber.error(t)
}
}

/**
 * Module: a
 * Original ID: 22
 * Exports: a, b
 */

function(e, t, n) {

    "use strict";
    n.d(t, "a", (function() {

        return a
    }
)),
n.d(t, "b", (function() {

    return b
}
));
var r = n(12)
,
a = new r.a((function(e) {

    return e.complete()
}
));
function b(e) {

    return e ? (t = e,
    new r.a((function(e) {

        return t.schedule((function() {

            return e.complete()
        }
))
}
))) : a;
var t
}
}

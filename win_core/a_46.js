/**
 * Module: a
 * Original ID: 104
 * Exports: a
 */

function(e, t, n) {

    "use strict";
    n.d(t, "a", (function() {

        return a
    }
));
var r = n(56)
,
a = function(e) {

    return function(t) {

        return e.then((function(e) {

            t.closed  ||  (t.next(e),
            t.complete())
        }
), (function(e) {

    return t.error(e)
}
)).then(null, r.a),
t
}
}
}

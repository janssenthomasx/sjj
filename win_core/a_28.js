/**
 * Module: a
 * Original ID: 99
 * Exports: a
 */

function(e, t, n) {

    "use strict";
    n.d(t, "a", (function() {

        return a
    }
));
var a = function(e) {

    return function(t) {

        for (var n = 0, a = e.length; n < a  &&  !t.closed; n++)
        t.next(e[n]);
        t.closed  ||  t.complete()
    }
}
}

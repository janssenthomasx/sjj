/**
 * Module: a
 * Original ID: 101
 * Exports: a
 */

function(e, t, n) {

    "use strict";
    n.d(t, "a", (function() {

        return a
    }
));
var r = n(42)
,
a = function(e) {

    return function(t) {

        var n = e[r.a]();
        if ("function"  !=  typeof n.subscribe)
        throw new TypeError("Provided object does not correctly implement Symbol.observable");
        return n.subscribe(t)
    }
}
}

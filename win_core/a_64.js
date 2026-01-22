/**
 * Module: a
 * Original ID: 64
 * Exports: a
 */

function(e, t, n) {

    "use strict";
    function r(e) {

        return Error.call(this),
        this.message = e ? e.length + " errors occurred during unsubscription:\n" + e.map((function(e, t) {

            return t + 1 + ") " + e.toString()
        }
)).join("\n ") : "",
this.name = "UnsubscriptionError",
this.errors = e,
this
}
n.d(t, "a", (function() {

    return a
}
)),
r.prototype = Object.create(Error.prototype);
var a = r
}

/**
 * Module: UnsubscriptionError
 * Original ID: 885026
 * Exports: UnsubscriptionError
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.UnsubscriptionError = void 0;
var r = n(461254);
t.UnsubscriptionError = r.createErrorClass((function(e) {

    return function(t) {

        e(this), this.message = t ? t.length + " errors occurred during unsubscription:\n" + t.map((function(e, t) {

            return t + 1 + ") " + e.toString()
        })).join("\n ") : "", this.name = "UnsubscriptionError", this.errors = t
}
}))
}

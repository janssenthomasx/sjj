/**
 * Module: EmptyError
 * Original ID: 469297
 * Exports: EmptyError
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.EmptyError = void 0;
var r = n(461254);
t.EmptyError = r.createErrorClass((function(e) {

    return function() {

        e(this), this.name = "EmptyError", this.message = "no elements in sequence"
    }
}))
}

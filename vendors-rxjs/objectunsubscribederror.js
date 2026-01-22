/**
 * Module: ObjectUnsubscribedError
 * Original ID: 935456
 * Exports: ObjectUnsubscribedError
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ObjectUnsubscribedError = void 0;
var r = n(461254);
t.ObjectUnsubscribedError = r.createErrorClass((function(e) {

    return function() {

        e(this), this.name = "ObjectUnsubscribedError", this.message = "object unsubscribed"
    }
}))
}

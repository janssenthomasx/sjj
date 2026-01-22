/**
 * Module: EMPTY
 * Original ID: 740718
 * Exports: EMPTY
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.empty = t.EMPTY = void 0;
var r = n(514496);
t.EMPTY = new r.Observable((function(e) {

    return e.complete()
})),
t.empty = function(e) {

    return e ? function(e) {

        return new r.Observable((function(t) {

            return e.schedule((function() {

                return t.complete()
            }))
    }))
}(e) : t.EMPTY
}
}

/**
 * Module: module_864162
 * Original ID: 864162
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.fromSubscribable = void 0;
var r = n(514496);
t.fromSubscribable = function(e) {

    return new r.Observable((function(t) {

        return e.subscribe(t)
    }))
}
}

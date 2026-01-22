/**
 * Module: module_357655
 * Original ID: 357655
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.defer = void 0;
var r = n(514496),
i = n(267411);
t.defer = function(e) {

    return new r.Observable((function(t) {

        i.innerFrom(e()).subscribe(t)
    }))
}
}

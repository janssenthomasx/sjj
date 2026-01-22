/**
 * Module: module_901292
 * Original ID: 901292
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.publishLast = void 0;
var r = n(648389),
i = n(684044);
t.publishLast = function() {

    return function(e) {

        var t = new r.AsyncSubject;
        return new i.ConnectableObservable(e, (function() {

            return t
        }))
}
}
}

/**
 * Module: module_56986
 * Original ID: 56986
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.publishBehavior = void 0;
var r = n(707843),
i = n(684044);
t.publishBehavior = function(e) {

    return function(t) {

        var n = new r.BehaviorSubject(e);
        return new i.ConnectableObservable(t, (function() {

            return n
        }))
}
}
}

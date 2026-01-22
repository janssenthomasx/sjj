/**
 * Module: module_742763
 * Original ID: 742763
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.scheduleArray = void 0;
var r = n(514496);
t.scheduleArray = function(e, t) {

    return new r.Observable((function(n) {

        var r = 0;
        return t.schedule((function() {

            r   == =  e.length ? n.complete() : (n.next(e[r++]), n.closed  ||  this.schedule())
        }))
}))
}
}

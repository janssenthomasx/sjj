/**
 * Module: module_566728
 * Original ID: 566728
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.delay = void 0;
var r = n(483235),
i = n(850804),
o = n(228046);
t.delay = function(e, t) {

    void 0   == =  t  &&  (t = r.asyncScheduler);
    var n = o.timer(e, t);
    return i.delayWhen((function() {

        return n
    }))
}
}

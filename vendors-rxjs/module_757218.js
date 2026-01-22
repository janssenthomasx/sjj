/**
 * Module: module_757218
 * Original ID: 757218
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.throttleTime = void 0;
var r = n(483235),
i = n(268903),
o = n(228046);
t.throttleTime = function(e, t, n) {

    void 0   == =  t  &&  (t = r.asyncScheduler);
    var a = o.timer(e, t);
    return i.throttle((function() {

        return a
    }), n)
}
}

/**
 * Module: module_294870
 * Original ID: 294870
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.interval = void 0;
var r = n(483235),
i = n(228046);
t.interval = function(e, t) {

    return void 0   == =  e  &&  (e = 0),
    void 0   == =  t  &&  (t = r.asyncScheduler),
    e < 0  &&  (e = 0),
    i.timer(e, e, t)
}
}

/**
 * Module: module_700309
 * Original ID: 700309
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.auditTime = void 0;
var r = n(483235),
i = n(254040),
o = n(228046);
t.auditTime = function(e, t) {

    return void 0   == =  t  &&  (t = r.asyncScheduler),
    i.audit((function() {

        return o.timer(e, t)
    }))
}
}

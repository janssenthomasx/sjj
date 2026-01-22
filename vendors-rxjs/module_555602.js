/**
 * Module: module_555602
 * Original ID: 555602
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.observeOn = void 0;
var r = n(570664),
i = n(371241),
o = n(257029);
t.observeOn = function(e, t) {

    return void 0   == =  t  &&  (t = 0),
    i.operate((function(n, i) {

        n.subscribe(o.createOperatorSubscriber(i, (function(n) {

            return r.executeSchedule(i, e, (function() {

                return i.next(n)
            }), t)
    }), (function() {

    return r.executeSchedule(i, e, (function() {

        return i.complete()
    }), t)
}), (function(n) {

return r.executeSchedule(i, e, (function() {

    return i.error(n)
}), t)
})))
}))
}
}

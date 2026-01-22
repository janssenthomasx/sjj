/**
 * Module: TimeInterval
 * Original ID: 314967
 * Exports: TimeInterval
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.TimeInterval = t.timeInterval = void 0;
var r = n(483235),
i = n(371241),
o = n(257029);
t.timeInterval = function(e) {

    return void 0   == =  e  &&  (e = r.asyncScheduler),
    i.operate((function(t, n) {

        var r = e.now();
        t.subscribe(o.createOperatorSubscriber(n, (function(t) {

            var i = e.now(),
            o = i - r;
            r = i, n.next(new a(t, o))
        })))
}))
};
var a = function(e, t) {

    this.value = e,
    this.interval = t
};
t.TimeInterval = a
}

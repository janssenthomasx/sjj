/**
 * Module: module_121161
 * Original ID: 121161
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.debounceTime = void 0;
var r = n(483235),
i = n(371241),
o = n(257029);
t.debounceTime = function(e, t) {

    return void 0   == =  t  &&  (t = r.asyncScheduler),
    i.operate((function(n, r) {

        var i = null,
        a = null,
        u = null,
        s = function() {

            if (i) {

                i.unsubscribe(), i = null;
                var e = a;
                a = null, r.next(e)
            }
    };

function l() {

    var n = u + e,
    o = t.now();
    if (o < n) return i = this.schedule(void 0, n - o), void r.add(i);
    s()
}
n.subscribe(o.createOperatorSubscriber(r, (function(n) {

    a = n, u = t.now(), i  ||  (i = t.schedule(l, e), r.add(i))
}), (function() {

s(), r.complete()
}), void 0, (function() {

a = i = null
})))
}))
}
}

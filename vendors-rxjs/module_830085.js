/**
 * Module: module_830085
 * Original ID: 830085
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.groupBy = void 0;
var r = n(514496),
i = n(267411),
o = n(546745),
a = n(371241),
u = n(257029);
t.groupBy = function(e, t, n, s) {

    return a.operate((function(a, l) {

        var c;
        t  &&  "function"  !=  typeof t ? (n = t.duration, c = t.element, s = t.connector) : c = t;
        var f = new Map,
        d = function(e) {

            f.forEach(e), e(l)
        },
    p = function(e) {

        return d((function(t) {

            return t.error(e)
        }))
},
h = 0,
v = !1,
m = new u.OperatorSubscriber(l, (function(t) {

    try {

        var a = e(t),
        d = f.get(a);
        if (!d) {

            f.set(a, d = s ? s() : new o.Subject);
            var g = (y = a, A = d, (_ = new r.Observable((function(e) {

                h++;
                var t = A.subscribe(e);
                return function() {

                    t.unsubscribe(), 0  ==  --h  &&  v  &&  m.unsubscribe()
                }
        }))).key = y, _);
    if (l.next(g), n) {

        var b = u.createOperatorSubscriber(d, (function() {

            d.complete(), null  ==  b  ||  b.unsubscribe()
        }), void 0, void 0, (function() {

        return f.delete(a)
    }));
m.add(i.innerFrom(n(g)).subscribe(b))
}
}
d.next(c ? c(t) : t)
} catch (e) {

p(e)
}
var y, A, _
}), (function() {

return d((function(e) {

    return e.complete()
}))
}), p, (function() {

return f.clear()
}), (function() {

return v = !0, 0   == =  h
}));
a.subscribe(m)
}))
}
}

/**
 * Module: module_268903
 * Original ID: 268903
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.throttle = void 0;
var r = n(371241),
i = n(257029),
o = n(267411);
t.throttle = function(e, t) {

    return r.operate((function(n, r) {

        var a = null  !=  t ? t : {
        },
    u = a.leading,
    s = void 0   == =  u  ||  u,
    l = a.trailing,
    c = void 0  ! ==   l  &&  l,
    f = !1,
    d = null,
    p = null,
    h = !1,
    v = function() {

        null  ==  p  ||  p.unsubscribe(), p = null, c  &&  (b(), h  &&  r.complete())
    },
m = function() {

    p = null, h  &&  r.complete()
},
g = function(t) {

    return p = o.innerFrom(e(t)).subscribe(i.createOperatorSubscriber(r, v, m))
},
b = function() {

    if (f) {

        f = !1;
        var e = d;
        d = null, r.next(e), !h  &&  g(e)
    }
};
n.subscribe(i.createOperatorSubscriber(r, (function(e) {

    f = !0, d = e, (!p  ||  p.closed)  &&  (s ? b() : g(e))
}), (function() {

h = !0, (!(c  &&  f  &&  p)  ||  p.closed)  &&  r.complete()
})))
}))
}
}

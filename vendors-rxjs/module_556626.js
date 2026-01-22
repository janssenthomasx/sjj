/**
 * Module: module_556626
 * Original ID: 556626
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.tap = void 0;
var r = n(419132),
i = n(371241),
o = n(257029),
a = n(281502);
t.tap = function(e, t, n) {

    var u = r.isFunction(e)  ||  t  ||  n ? {

        next: e,
        error: t,
        complete: n
    } : e;
return u ? i.operate((function(e, t) {

    var n;
    null   == =  (n = u.subscribe)  ||  void 0   == =  n  ||  n.call(u);
    var r = !0;
    e.subscribe(o.createOperatorSubscriber(t, (function(e) {

        var n;
        null   == =  (n = u.next)  ||  void 0   == =  n  ||  n.call(u, e), t.next(e)
    }), (function() {

    var e;
    r = !1, null   == =  (e = u.complete)  ||  void 0   == =  e  ||  e.call(u), t.complete()
}), (function(e) {

var n;
r = !1, null   == =  (n = u.error)  ||  void 0   == =  n  ||  n.call(u, e), t.error(e)
}), (function() {

var e, t;
r  &&  (null   == =  (e = u.unsubscribe)  ||  void 0   == =  e  ||  e.call(u)), null   == =  (t = u.finalize)  ||  void 0   == =  t  ||  t.call(u)
})))
})) : a.identity
}
}

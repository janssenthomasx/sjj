/**
 * Module: module_828225
 * Original ID: 828225
 */

(e, t, n) => {

    "use strict";
    var r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.retry = void 0;
var i = n(371241),
o = n(257029),
a = n(281502),
u = n(228046),
s = n(267411);
t.retry = function(e) {

    var t;
    void 0   == =  e  &&  (e = 1 / 0);
    var n = (t = e  &&  "object"   == =  r(e) ? e : {

        count: e
    }).count,
l = void 0   == =  n ? 1 / 0 : n,
c = t.delay,
f = t.resetOnSuccess,
d = void 0  ! ==   f  &&  f;
return l  <=  0 ? a.identity : i.operate((function(e, t) {

    var n, r = 0,
    i = function() {

        var a = !1;
        n = e.subscribe(o.createOperatorSubscriber(t, (function(e) {

            d  &&  (r = 0), t.next(e)
        }), void 0, (function(e) {

        if (r++ < l) {

            var f = function() {

                n ? (n.unsubscribe(), n = null, i()) : a = !0
            };
        if (null  !=  c) {

            var d = "number"  ==  typeof c ? u.timer(c) : s.innerFrom(c(e, r)),
            p = o.createOperatorSubscriber(t, (function() {

                p.unsubscribe(), f()
            }), (function() {

            t.complete()
        }));
    d.subscribe(p)
} else f()
} else t.error(e)
}))), a  &&  (n.unsubscribe(), n = null, i())
};
i()
}))
}
}

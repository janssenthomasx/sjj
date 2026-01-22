/**
 * Module: module_211994
 * Original ID: 211994
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.windowTime = void 0;
var r = n(546745),
i = n(483235),
o = n(535260),
a = n(371241),
u = n(257029),
s = n(20673),
l = n(966673),
c = n(570664);
t.windowTime = function(e) {

    for (var t, n, f = [], d = 1; d < arguments.length; d++) f[d - 1] = arguments[d];
    var p = null  ! ==   (t = l.popScheduler(f))  &&  void 0  ! ==   t ? t : i.asyncScheduler,
    h = null  ! ==   (n = f[0])  &&  void 0  ! ==   n ? n : null,
    v = f[1]  ||  1 / 0;
    return a.operate((function(t, n) {

        var i = [],
        a = !1,
        l = function(e) {

            var t = e.window,
            n = e.subs;
            t.complete(), n.unsubscribe(), s.arrRemove(i, e), a  &&  f()
        },
    f = function() {

        if (i) {

            var t = new o.Subscription;
            n.add(t);
            var a = new r.Subject,
            u = {

                window: a,
                subs: t,
                seen: 0
            };
        i.push(u), n.next(a.asObservable()), c.executeSchedule(t, p, (function() {

            return l(u)
        }), e)
}
};
null  ! ==   h  &&  h  >=  0 ? c.executeSchedule(n, p, f, h, !0) : a = !0, f();
var d = function(e) {

    return i.slice().forEach(e)
},
m = function(e) {

    d((function(t) {

        var n = t.window;
        return e(n)
    })), e(n), n.unsubscribe()
};
return t.subscribe(u.createOperatorSubscriber(n, (function(e) {

    d((function(t) {

        t.window.next(e), v  <=  ++t.seen  &&  l(t)
    }))
}), (function() {

return m((function(e) {

    return e.complete()
}))
}), (function(e) {

return m((function(t) {

    return t.error(e)
}))
}))),
function() {

    i = null
}
}))
}
}

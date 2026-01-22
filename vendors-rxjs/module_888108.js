/**
 * Module: module_888108
 * Original ID: 888108
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__values  ||  function(e) {

        var t = "function"  ==  typeof Symbol  &&  Symbol.iterator,
        n = t  &&  e[t],
        r = 0;
        if (n) return n.call(e);
        if (e  &&  "number"  ==  typeof e.length) return {

            next: function() {

                return e  &&  r  >=  e.length  &&  (e = void 0),
                {

                    value: e  &&  e[r++],
                    done: !e
                }
        }
};
throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.")
};
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.bufferTime = void 0;
var i = n(535260),
o = n(371241),
a = n(257029),
u = n(20673),
s = n(483235),
l = n(966673),
c = n(570664);
t.bufferTime = function(e) {

    for (var t, n, f = [], d = 1; d < arguments.length; d++) f[d - 1] = arguments[d];
    var p = null  ! ==   (t = l.popScheduler(f))  &&  void 0  ! ==   t ? t : s.asyncScheduler,
    h = null  ! ==   (n = f[0])  &&  void 0  ! ==   n ? n : null,
    v = f[1]  ||  1 / 0;
    return o.operate((function(t, n) {

        var o = [],
        s = !1,
        l = function(e) {

            var t = e.buffer;
            e.subs.unsubscribe(), u.arrRemove(o, e), n.next(t), s  &&  f()
        },
    f = function() {

        if (o) {

            var t = new i.Subscription;
            n.add(t);
            var r = {

                buffer: [],
                subs: t
            };
        o.push(r), c.executeSchedule(t, p, (function() {

            return l(r)
        }), e)
}
};
null  ! ==   h  &&  h  >=  0 ? c.executeSchedule(n, p, f, h, !0) : s = !0, f();
var d = a.createOperatorSubscriber(n, (function(e) {

    var t, n, i = o.slice();
    try {

        for (var a = r(i), u = a.next(); !u.done; u = a.next()) {

            var s = u.value,
            c = s.buffer;
            c.push(e), v  <=  c.length  &&  l(s)
        }
} catch (e) {

t = {

    error: e
}
} finally {

try {

    u  &&  !u.done  &&  (n = a.return)  &&  n.call(a)
} finally {

if (t) throw t.error
}
}
}), (function() {

for (; null  ==  o ? void 0 : o.length;) n.next(o.shift().buffer);
null  ==  d  ||  d.unsubscribe(), n.complete(), n.unsubscribe()
}), void 0, (function() {

return o = null
}));
t.subscribe(d)
}))
}
}

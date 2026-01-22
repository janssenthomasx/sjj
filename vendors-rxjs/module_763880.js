/**
 * Module: module_763880
 * Original ID: 763880
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__read  ||  function(e, t) {

        var n = "function"  ==  typeof Symbol  &&  e[Symbol.iterator];
        if (!n) return e;
        var r,
        i,
        o = n.call(e),
        a = [];
        try {

            for (;
            (void 0   == =  t  ||  t-- > 0)  &&  !(r = o.next()).done;) a.push(r.value)
        } catch (e) {

        i = {

            error: e
        }
} finally {

try {

    r  &&  !r.done  &&  (n = o.return)  &&  n.call(o)
} finally {

if (i) throw i.error
}
}
return a
},
i = this  &&  this.__spreadArray  ||  function(e, t) {

    for (var n = 0, r = t.length, i = e.length; n < r; n++, i++) e[i] = t[n];
    return e
};
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.withLatestFrom = void 0;
var o = n(371241),
a = n(257029),
u = n(267411),
s = n(281502),
l = n(642956),
c = n(966673);
t.withLatestFrom = function() {

    for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
    var n = c.popResultSelector(e);
    return o.operate((function(t, o) {

        for (var c = e.length, f = new Array(c), d = e.map((function() {

            return !1
        })), p = !1, h = function(t) {

        u.innerFrom(e[t]).subscribe(a.createOperatorSubscriber(o, (function(e) {

            f[t] = e, p  ||  d[t]  ||  (d[t] = !0, (p = d.every(s.identity))  &&  (d = null))
        }), l.noop))
}, v = 0; v < c; v++) h(v);
t.subscribe(a.createOperatorSubscriber(o, (function(e) {

    if (p) {

        var t = i([e], r(f));
        o.next(n ? n.apply(void 0, i([], r(t))) : t)
    }
})))
}))
}
}

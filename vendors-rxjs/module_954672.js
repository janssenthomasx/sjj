/**
 * Module: module_954672
 * Original ID: 954672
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
t.zip = void 0;
var o = n(514496),
a = n(267411),
u = n(113989),
s = n(740718),
l = n(257029),
c = n(966673);
t.zip = function() {

    for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
    var n = c.popResultSelector(e),
    f = u.argsOrArgArray(e);
    return f.length ? new o.Observable((function(e) {

        var t = f.map((function() {

            return []
        })),
    o = f.map((function() {

        return !1
    }));
e.add((function() {

    t = o = null
}));
for (var u = function(u) {

    a.innerFrom(f[u]).subscribe(l.createOperatorSubscriber(e, (function(a) {

        if (t[u].push(a), t.every((function(e) {

            return e.length
        }))) {

        var s = t.map((function(e) {

            return e.shift()
        }));
    e.next(n ? n.apply(void 0, i([], r(s))) : s), t.some((function(e, t) {

        return !e.length  &&  o[t]
    }))  &&  e.complete()
}
}), (function() {

o[u] = !0, !t[u].length  &&  e.complete()
})))
}, s = 0; !e.closed  &&  s < f.length; s++) u(s);
return function() {

    t = o = null
}
})) : s.EMPTY
}
}

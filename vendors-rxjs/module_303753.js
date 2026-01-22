/**
 * Module: module_303753
 * Original ID: 303753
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
t.combineLatest = void 0;
var o = n(881121),
a = n(371241),
u = n(113989),
s = n(634261),
l = n(948844),
c = n(966673);
t.combineLatest = function e() {

    for (var t = [], n = 0; n < arguments.length; n++) t[n] = arguments[n];
    var f = c.popResultSelector(t);
    return f ? l.pipe(e.apply(void 0, i([], r(t))), s.mapOneOrManyArgs(f)) : a.operate((function(e, n) {

        o.combineLatestInit(i([e], r(u.argsOrArgArray(t))))(n)
    }))
}
}

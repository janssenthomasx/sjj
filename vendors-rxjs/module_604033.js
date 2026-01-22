/**
 * Module: module_604033
 * Original ID: 604033
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.mergeInternals = void 0;
var r = n(267411),
i = n(570664),
o = n(257029);
t.mergeInternals = function(e, t, n, a, u, s, l, c) {

    var f = [],
    d = 0,
    p = 0,
    h = !1,
    v = function() {

        !h  ||  f.length  ||  d  ||  t.complete()
    },
m = function(e) {

    return d < a ? g(e) : f.push(e)
},
g = function(e) {

    s  &&  t.next(e),
    d++;
    var c = !1;
    r.innerFrom(n(e, p++)).subscribe(o.createOperatorSubscriber(t, (function(e) {

        null  ==  u  ||  u(e), s ? m(e) : t.next(e)
    }), (function() {

    c = !0
}), void 0, (function() {

if (c) try {

    d--;
    for (var e = function() {

        var e = f.shift();
        l ? i.executeSchedule(t, l, (function() {

            return g(e)
        })) : g(e)
}; f.length  &&  d < a;) e();
v()
} catch (e) {

t.error(e)
}
})))
};
return e.subscribe(o.createOperatorSubscriber(t, m, (function() {

    h = !0, v()
}))),
function() {

    null  ==  c  ||  c()
}
}
}

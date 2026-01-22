/**
 * Module: module_99547
 * Original ID: 99547
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.last = void 0;
var r = n(469297),
i = n(225265),
o = n(458212),
a = n(340543),
u = n(55764),
s = n(281502);
t.last = function(e, t) {

    var n = arguments.length  >=  2;
    return function(l) {

        return l.pipe(e ? i.filter((function(t, n) {

            return e(t, n, l)
        })) : s.identity, o.takeLast(1), n ? u.defaultIfEmpty(t) : a.throwIfEmpty((function() {

        return new r.EmptyError
    })))
}
}
}

/**
 * Module: module_615509
 * Original ID: 615509
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.first = void 0;
var r = n(469297),
i = n(225265),
o = n(441732),
a = n(55764),
u = n(340543),
s = n(281502);
t.first = function(e, t) {

    var n = arguments.length  >=  2;
    return function(l) {

        return l.pipe(e ? i.filter((function(t, n) {

            return e(t, n, l)
        })) : s.identity, o.take(1), n ? a.defaultIfEmpty(t) : u.throwIfEmpty((function() {

        return new r.EmptyError
    })))
}
}
}

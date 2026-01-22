/**
 * Module: module_301034
 * Original ID: 301034
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.elementAt = void 0;
var r = n(712491),
i = n(225265),
o = n(340543),
a = n(55764),
u = n(441732);
t.elementAt = function(e, t) {

    if (e < 0) throw new r.ArgumentOutOfRangeError;
    var n = arguments.length  >=  2;
    return function(s) {

        return s.pipe(i.filter((function(t, n) {

            return n   == =  e
        })), u.take(1), n ? a.defaultIfEmpty(t) : o.throwIfEmpty((function() {

        return new r.ArgumentOutOfRangeError
    })))
}
}
}

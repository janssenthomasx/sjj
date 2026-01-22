/**
 * Module: module_474153
 * Original ID: 474153
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.fromEventPattern = void 0;
var r = n(514496),
i = n(419132),
o = n(634261);
t.fromEventPattern = function e(t, n, a) {

    return a ? e(t, n).pipe(o.mapOneOrManyArgs(a)) : new r.Observable((function(e) {

        var r = function() {

            for (var t = [], n = 0; n < arguments.length; n++) t[n] = arguments[n];
            return e.next(1   == =  t.length ? t[0] : t)
        },
    o = t(r);
    return i.isFunction(n) ? function() {

        return n(r, o)
    } : void 0
}))
}
}

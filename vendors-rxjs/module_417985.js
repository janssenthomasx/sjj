/**
 * Module: module_417985
 * Original ID: 417985
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.mergeMap = void 0;
var r = n(632701),
i = n(267411),
o = n(371241),
a = n(604033),
u = n(419132);
t.mergeMap = function e(t, n, s) {

    return void 0   == =  s  &&  (s = 1 / 0),
    u.isFunction(n) ? e((function(e, o) {

        return r.map((function(t, r) {

            return n(e, t, o, r)
        }))(i.innerFrom(t(e, o)))
}), s) : ("number"  ==  typeof n  &&  (s = n), o.operate((function(e, n) {

return a.mergeInternals(e, n, t, s)
})))
}
}

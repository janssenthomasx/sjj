/**
 * Module: module_30742
 * Original ID: 30742
 */

(e, t, o) => {

    "use strict";
    var i = o(13270),
    n = o(98324),
    r = o(71154),
    a = o(6368),
    s = o(7712),
    l = o(22451),
    c = o(21253),
    d = o(47068),
    h = o(1752),
    u = o(36067),
    g = o(61748),
    p = o(63855),
    f = o(28808);
    e.exports = function (e, t, o, m) {

        var y = "stackTraceLimit",
        _ = m ? 2 : 1,
        C = e.split("."),
        S = C[C.length - 1],
        P = i.apply(null, C);
        if (P) {

            var E = P.prototype;
            if (!f  &&  n(E, "cause")  &&  delete E.cause, !o) return P;
            var M = i("Error"),
            v = t((function (e, t) {

                var o = h(m ? t : e, void 0),
                i = m ? new P(e) : new P;
                return void 0  ! ==   o  &&  r(i, "message", o), g(i, v, i.stack, 2), this  &&  a(E, this)  &&  d(i, this, v), arguments.length > _  &&  u(i, arguments[_]), i
            }));
        if (v.prototype = E, "Error"  ! ==   S ? s ? s(v, M) : l(v, M, {

            name: !0
        }) : p  &&  y in P  &&  (c(v, P, y), c(v, P, "prepareStackTrace")), l(v, P), !f) try {

        E.name  ! ==   S  &&  r(E, "name", S),
        E.constructor = v
    } catch (e) {

}
return v
}
}
}

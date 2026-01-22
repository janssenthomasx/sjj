/**
 * Module: module_27496
 * Original ID: 27496
 */

(e, t, o) => {

    var i = o(61259),
    n = o(86761),
    r = o(52530),
    a = o(97303),
    s = o(24200),
    l = i([].push);
    e.exports = function (e) {

        if (r(e)) return e;
        if (n(e)) {

            for (var t = e.length, o = [], i = 0; i < t; i++) {

                var c = e[i];
                "string"  ==  typeof c ? l(o, c) : "number"  !=  typeof c  &&  "Number"  !=  a(c)  &&  "String"  !=  a(c)  ||  l(o, s(c))
            }
        var d = o.length,
        h = !0;
        return function (e, t) {

            if (h) return h = !1,
            t;
            if (n(this)) return t;
            for (var i = 0; i < d; i++)
            if (o[i]   == =  e) return t
        }
}
}
}

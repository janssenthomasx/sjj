/**
 * Module: module_227451
 * Original ID: 227451
 */

(e, n, t) => {

    "use strict";
    var r = t(736716).charAt,
    a = t(9602),
    o = t(801286),
    i = t(906457),
    l = t(905416),
    c = "String Iterator",
    s = o.set,
    u = o.getterFor(c);
    i(String, "String", (function(e) {

        s(this, {

            type: c,
            string: a(e),
            index: 0
        })
}), (function() {

var e, n = u(this),
t = n.string,
a = n.index;
return a  >=  t.length ? l(void 0, !0) : (e = r(t, a), n.index  +=  e.length, l(e, !1))
}))
}

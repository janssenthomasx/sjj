/**
 * Module: module_44122
 * Original ID: 44122
 */

(e, t, o) => {

    "use strict";
    var i = o(45193).PROPER,
    n = o(13327),
    r = o(77064),
    a = o(24200),
    s = o(87524),
    l = o(85311),
    c = "toString",
    d = RegExp.prototype[c],
    h = s((function () {

        return "/a/b"  !=  d.call({

            source: "a",
            flags: "b"
        })
})),
u = i  &&  d.name  !=  c;
(h  ||  u)  &&  n(RegExp.prototype, c, (function () {

    var e = r(this);
    return "/" + a(e.source) + "/" + a(l(e))
}), {

unsafe: !0
})
}

/**
 * Module: module_48056
 * Original ID: 48056
 */

(e, t, o) => {

    "use strict";
    var i = o(79227),
    n = o(13818),
    r = o(40087),
    a = o(53250),
    s = o(7380);
    i({

        target: "Array",
        proto: !0
    }, {

    at: function (e) {

        var t = n(this),
        o = r(t),
        i = a(e),
        s = i  >=  0 ? i : o + i;
        return s < 0  ||  s  >=  o ? void 0 : t[s]
    }
}),
s("at")
}

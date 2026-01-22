/**
 * Module: module_94448
 * Original ID: 94448
 */

(e, t, o) => {

    "use strict";
    var i = o(79227),
    n = o(6975),
    r = o(94743),
    a = o(59468);
    i({

        target: "Iterator",
        proto: !0,
        real: !0
    }, {

    every: function (e) {

        var t = a(this),
        o = 0;
        return r(e), !n(t, (function (t, i) {

            if (!e(t, o++)) return i()
        }), {

        IS_RECORD: !0,
        INTERRUPTED: !0
    }).stopped
}
})
}

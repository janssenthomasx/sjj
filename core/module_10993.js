/**
 * Module: module_10993
 * Original ID: 10993
 */

(e, t, o) => {

    "use strict";
    var i = o(79227),
    n = o(6975),
    r = o(94743),
    a = o(59468),
    s = TypeError;
    i({

        target: "Iterator",
        proto: !0,
        real: !0
    }, {

    reduce: function (e) {

        var t = a(this);
        r(e);
        var o = arguments.length < 2,
        i = o ? void 0 : arguments[1],
        l = 0;
        if (n(t, (function (t) {

            o ? (o = !1, i = t) : i = e(i, t, l), l++
        }), {

        IS_RECORD: !0
    }), o) throw s("Reduce of empty iterator with no initial value");
return i
}
})
}

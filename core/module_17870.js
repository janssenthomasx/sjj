/**
 * Module: module_17870
 * Original ID: 17870
 */

(e, t, o) => {

    "use strict";
    var i = o(79227),
    n = o(47730),
    r = o(68614);
    i({

        target: "Promise",
        stat: !0,
        forced: o(53735).CONSTRUCTOR
    }, {

    reject: function (e) {

        var t = r.f(this);
        return n(t.reject, void 0, e), t.promise
    }
})
}

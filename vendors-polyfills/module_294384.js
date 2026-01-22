/**
 * Module: module_294384
 * Original ID: 294384
 */

(e, n, t) => {

    "use strict";
    var r = t(14709),
    a = t(948496),
    o = t(109532);
    r({

        target: "Promise",
        stat: !0,
        forced: t(128205).CONSTRUCTOR
    }, {

    reject: function(e) {

        var n = o.f(this);
        return a(n.reject, void 0, e), n.promise
    }
})
}

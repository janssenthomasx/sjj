/**
 * Module: module_68396
 * Original ID: 68396
 */

(e, t, o) => {

    "use strict";
    var i = o(79227),
    n = o(87836).includes,
    r = o(87524),
    a = o(7380);
    i({

        target: "Array",
        proto: !0,
        forced: r((function () {

            return !Array(1).includes()
        }))
}, {

includes: function (e) {

    return n(this, e, arguments.length > 1 ? arguments[1] : void 0)
}
}),
a("includes")
}

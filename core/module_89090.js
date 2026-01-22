/**
 * Module: module_89090
 * Original ID: 89090
 */

(e, t, o) => {

    "use strict";
    var i = o(79227),
    n = o(61259),
    r = o(5538),
    a = o(39943),
    s = o(24200),
    l = o(40143),
    c = n("".indexOf);
    i({

        target: "String",
        proto: !0,
        forced: !l("includes")
    }, {

    includes: function (e) {

        return !!~c(s(a(this)), s(r(e)), arguments.length > 1 ? arguments[1] : void 0)
    }
})
}

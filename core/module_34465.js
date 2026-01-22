/**
 * Module: module_34465
 * Original ID: 34465
 * Dependencies: Promise
 */

(e, t, o) => {

    "use strict";
    var i = o(79227),
    n = o(13270),
    r = o(28808),
    a = o(29391),
    s = o(53735).CONSTRUCTOR,
    l = o(22281),
    c = n("Promise"),
    d = r  &&  !s;
    i({

        target: "Promise",
        stat: !0,
        forced: r  ||  s
    }, {

    resolve: function (e) {

        return l(d  &&  this   == =  c ? a : this, e)
    }
})
}

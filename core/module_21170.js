/**
 * Module: module_21170
 * Original ID: 21170
 */

(e, t, o) => {

    "use strict";
    var i = o(79227),
    n = o(28808),
    r = o(53735).CONSTRUCTOR,
    a = o(29391),
    s = o(13270),
    l = o(52530),
    c = o(13327),
    d = a  &&  a.prototype;
    if (i({

        target: "Promise",
        proto: !0,
        forced: r,
        real: !0
    }, {

    catch: function (e) {

        return this.then(void 0, e)
    }
}), !n  &&  l(a)) {

var h = s("Promise").prototype.catch;
d.catch  ! ==   h  &&  c(d, "catch", h, {

    unsafe: !0
})
}
}

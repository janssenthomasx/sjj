/**
 * Module: module_660276
 * Original ID: 660276
 */

(e, n, t) => {

    "use strict";
    var r = t(14709),
    a = t(700846),
    o = t(128205).CONSTRUCTOR,
    i = t(838317),
    l = t(738380),
    c = t(170452),
    s = t(116605),
    u = i  &&  i.prototype;
    if (r({

        target: "Promise",
        proto: !0,
        forced: o,
        real: !0
    }, {

    catch: function(e) {

        return this.then(void 0, e)
    }
}), !a  &&  c(i)) {

var d = l("Promise").prototype.catch;
u.catch  ! ==   d  &&  s(u, "catch", d, {

    unsafe: !0
})
}
}

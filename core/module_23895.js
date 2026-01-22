/**
 * Module: module_23895
 * Original ID: 23895
 */

(e, t, o) => {

    "use strict";
    o(58206);
    var i,
    n,
    r = o(79227),
    a = o(47730),
    s = o(52530),
    l = o(77064),
    c = o(24200),
    d = (i = !1, (n = /[ac]/).exec = function () {

        return i = !0, /./.exec.apply(this, arguments)
    }, !0   == =  n.test("abc")  &&  i),
h = /./.test;
r({

    target: "RegExp",
    proto: !0,
    forced: !d
}, {

test: function (e) {

    var t = l(this),
    o = c(e),
    i = t.exec;
    if (!s(i)) return a(h, t, o);
    var n = a(i, t, o);
    return null  ! ==   n  &&  (l(n), !0)
}
})
}

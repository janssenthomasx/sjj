/**
 * Module: module_all
 * Original ID: all
 */

function (e) {

    var t = this,
    o = a.f(t),
    i = o.resolve,
    c = o.reject,
    d = s((function () {

        var o = r(t.resolve),
        a = [],
        s = 0,
        d = 1;
        l(e, (function (e) {

            var r = s++,
            l = !1;
            d++, n(o, t, e).then((function (e) {

                l  ||  (l = !0, a[r] = e, --d  ||  i(a))
            }), c)
    })), --d  ||  i(a)
}));
return d.error  &&  c(d.value),
o.promise
}

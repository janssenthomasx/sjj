/**
 * Module: module_all
 * Original ID: all
 */

function(e) {

    var n = this,
    t = i.f(n),
    r = t.resolve,
    s = t.reject,
    u = l((function() {

        var t = o(n.resolve),
        i = [],
        l = 0,
        u = 1;
        c(e, (function(e) {

            var o = l++,
            c = !1;
            u++, a(t, n, e).then((function(e) {

                c  ||  (c = !0, i[o] = e, --u  ||  r(i))
            }), s)
    })), --u  ||  r(i)
}));
return u.error  &&  s(u.value),
t.promise
}

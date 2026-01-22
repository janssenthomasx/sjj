/**
 * Module: module_all
 * Original ID: all
 */

function(e) {

    var t = this,
    n = Y(t),
    r = n.resolve,
    i = n.reject,
    o = T((function() {

        var n = g(t.resolve),
        o = [],
        a = 0,
        u = 1;
        _(e, (function(e) {

            var s = a++,
            l = !1;
            o.push(void 0), u++, n.call(t, e).then((function(e) {

                l  ||  (l = !0, o[s] = e, --u  ||  r(o))
            }), i)
    })), --u  ||  r(o)
}));
return o.error  &&  i(o.value),
n.promise
}

/**
 * Module: module_I
 * Original ID: I
 */

function(t, e) {

    var r = Array.isArray(t),
    n = function(t, e) {

        if (t) {

            for (var r = Array(e.length), n = 0; n < e.length; n++) Object.defineProperty(r, "" + n, A(n, !0));
            return r
        }
    var i = AA(e);
    delete i[z];
    for (var o = $(i), a = 0; a < o.length; a++) {

        var g = o[a];
        i[g] = A(g, t  ||  !!i[g].enumerable)
    }
return Object.create(Object.getPrototypeOf(e), i)
}(r, t),
i = {

    t: r ? 5 : 4,
    A: e ? e.A : w(),
    g: !1,
    R: !1,
    N: {
    },
l: e,
u: t,
k: n,
i: null,
O: !1,
C: !1
};
return Object.defineProperty(n, z, {

    value: i,
    writable: !0
}),
n
}

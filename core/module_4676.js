/**
 * Module: module_4676
 * Original ID: 4676
 */

(e, t, o) => {

    "use strict";
    var i = o(79227),
    n = o(13818),
    r = o(40087),
    a = o(49954),
    s = o(27103),
    l = o(62016);
    i({

        target: "Array",
        proto: !0,
        arity: 1,
        forced: 1  ! ==   [].unshift(0)  ||  ! function () {

            try {

                Object.defineProperty([], "length", {

                    writable: !1
                }).unshift()
        } catch (e) {

        return e instanceof TypeError
    }
}()
}, {

unshift: function (e) {

    var t = n(this),
    o = r(t),
    i = arguments.length;
    if (i) {

        l(o + i);
        for (var c = o; c--;) {

            var d = c + i;
            c in t ? t[d] = t[c] : s(t, d)
        }
    for (var h = 0; h < i; h++) t[h] = arguments[h]
}
return a(t, o + i)
}
})
}

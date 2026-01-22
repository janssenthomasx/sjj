/**
 * Module: module_60537
 * Original ID: 60537
 */

(e, t, o) => {

    "use strict";
    var i = o(79227),
    n = o(13818),
    r = o(40087),
    a = o(49954),
    s = o(62016);
    i({

        target: "Array",
        proto: !0,
        arity: 1,
        forced: o(87524)((function () {

            return 4294967297  ! ==   [].push.call({

                length: 4294967296
            }, 1)
    }))  ||  ! function () {

    try {

        Object.defineProperty([], "length", {

            writable: !1
        }).push()
} catch (e) {

return e instanceof TypeError
}
}()
}, {

push: function (e) {

    var t = n(this),
    o = r(t),
    i = arguments.length;
    s(o + i);
    for (var l = 0; l < i; l++) t[o] = arguments[l], o++;
    return a(t, o), o
}
})
}

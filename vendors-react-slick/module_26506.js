/**
 * Module: module_26506
 * Original ID: 26506
 */

(e, t, r) => {

    "use strict";

    function a(e, t, r, a, n, o, u) {

        try {

            var i = e[o](u),
            l = i.value
        } catch (e) {

        return void r(e)
    }
i.done ? t(l) : Promise.resolve(l).then(a, n)
}

function n(e) {

    return function() {

        var t = this,
        r = arguments;
        return new Promise((function(n, o) {

            var u = e.apply(t, r);

            function i(e) {

                a(u, n, o, i, l, "next", e)
            }

        function l(e) {

            a(u, n, o, i, l, "throw", e)
        }
    i(void 0)
}))
}
}
r.r(t),
r.d(t, {

    default: () => n
})
}

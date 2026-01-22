/**
 * Module: module_751224
 * Original ID: 751224
 */

e => {

    function t(e, t, r, a, n, o, u) {

        try {

            var i = e[o](u),
            l = i.value
        } catch (e) {

        return void r(e)
    }
i.done ? t(l) : Promise.resolve(l).then(a, n)
}
e.exports = function(e) {

    return function() {

        var r = this,
        a = arguments;
        return new Promise((function(n, o) {

            var u = e.apply(r, a);

            function i(e) {

                t(u, n, o, i, l, "next", e)
            }

        function l(e) {

            t(u, n, o, i, l, "throw", e)
        }
    i(void 0)
}))
}
},
e.exports.__esModule = !0,
e.exports.default = e.exports
}

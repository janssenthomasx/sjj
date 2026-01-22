/**
 * Module: WrappedComponent
 * Original ID: 97437
 * Exports: WrappedComponent
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.withSSR = function() {

    return function(e) {

        function t(t) {

            var n = t.initialI18nStore,
            r = t.initialLanguage,
            u = (0, o.default)(t, s);
            return (0, l.useSSR)(n, r),
            (0, i.createElement)(e, function(e) {

                for (var t = 1; t < arguments.length; t++) {

                    var n = null  !=  arguments[t] ? arguments[t] : {
                    };
                t % 2 ? f(Object(n), !0).forEach((function(t) {

                    (0, a.default)(e, t, n[t])
                })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : f(Object(n)).forEach((function(t) {

                Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
            }))
    }
return e
}({
}, u))
}
return t.getInitialProps = (0, u.composeInitialProps)(e),
t.displayName = "withI18nextSSR(".concat((0, c.getDisplayName)(e), ")"),
t.WrappedComponent = e,
t
}
};
var a = r(n(797560)),
o = r(n(592136)),
i = n(304883),
l = n(101648),
u = n(639862),
c = n(292212),
s = ["initialI18nStore",
    "initialLanguage"];

function f(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var r = Object.getOwnPropertySymbols(e);
        t  &&  (r = r.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, r)
}
return n
}
}

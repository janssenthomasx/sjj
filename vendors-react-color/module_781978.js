/**
 * Module: module_781978
 * Original ID: 781978
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.withTranslation = function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : {
    };
return function(n) {

    function r(r) {

        var a = r.forwardedRef,
        c = (0, i.default)(r, s),
        f = (0, u.useTranslation)(e, d(d({
        }, c), {
    }, {

    keyPrefix: t.keyPrefix
})),
p = (0, o.default)(f, 3),
v = p[0],
h = p[1],
y = p[2],
m = d(d({
}, c), {
}, {

t: v,
i18n: h,
tReady: y
});
return t.withRef  &&  a ? m.ref = a : !t.withRef  &&  a  &&  (m.forwardedRef = a),
(0, l.createElement)(n, m)
}
r.displayName = "withI18nextTranslation(".concat((0, c.getDisplayName)(n), ")"),
r.WrappedComponent = n;
return t.withRef ? (0, l.forwardRef)((function(e, t) {

    return (0, l.createElement)(r, Object.assign({
    }, e, {

    forwardedRef: t
}))
})) : r
}
};
var a = r(n(797560)),
o = r(n(416996)),
i = r(n(592136)),
l = n(304883),
u = n(447243),
c = n(292212),
s = ["forwardedRef"];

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

function d(e) {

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
}
}

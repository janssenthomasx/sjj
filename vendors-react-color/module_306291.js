/**
 * Module: module_306291
 * Original ID: 306291
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e, t) {

    var n = t.formatList,
    r = t.generateConfig,
    l = t.locale,
    u = (0, o.useState)(null),
    c = (0, a.default)(u, 2),
    s = c[0],
    f = c[1],
    d = (0, o.useRef)(null);

    function p(e) {

        var t = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1];
        cancelAnimationFrame(d.current),
        t ? f(e) : d.current = requestAnimationFrame((function() {

            f(e)
        }))
}
var v = (0, i.default)(s, {

    formatList: n,
    generateConfig: r,
    locale: l
}),
h = (0, a.default)(v, 2)[1];

function y() {

    p(null, arguments.length > 0  &&  void 0  ! ==   arguments[0]  &&  arguments[0])
}
return (0, o.useEffect)((function() {

    y(!0)
}), [e]),
(0, o.useEffect)((function() {

    return function() {

        return cancelAnimationFrame(d.current)
    }
}), []),
[h,
    function(e) {

        p(e)
    },
y]
};
var a = r(n(33557)),
o = n(304883),
i = r(n(892119))
}

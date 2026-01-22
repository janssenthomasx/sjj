/**
 * Module: module_495074
 * Original ID: 495074
 */

(e, t, n) => {

    var r = n(836596).default,
    a = n(283673).default;
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e) {

    var t = i.useRef(!1),
    n = i.useState(e),
    r = (0, o.default)(n, 2),
    a = r[0],
    l = r[1];
    return i.useEffect((function() {

        return t.current = !1,
        function() {

            t.current = !0
        }
}), []),
[a,
    function(e, n) {

        if (n  &&  t.current) return;
        l(e)
    }]
};
var o = a(n(416996)),
i = r(n(304883))
}

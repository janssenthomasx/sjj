/**
 * Module: module_934492
 * Original ID: 934492
 */

(e, t, n) => {

    var r = n(283673).default,
    a = n(836596).default;
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.useLayoutUpdateEffect = t.default = void 0;
var o = a(n(304883)),
i = (0, r(n(266391)).default)() ? o.useLayoutEffect : o.useEffect,
l = function(e, t) {

    var n = o.useRef(!0);
    i((function() {

        return e(n.current)
    }), t),
i((function() {

    return n.current = !1,
    function() {

        n.current = !0
    }
}), [])
};
t.useLayoutUpdateEffect = function(e, t) {

    l((function(t) {

        if (!t) return e()
    }), t)
},
t.default = l
}

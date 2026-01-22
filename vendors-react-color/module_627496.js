/**
 * Module: module_627496
 * Original ID: 627496
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = r(n(796219)),
o = r(n(751224)),
i = r(n(416996)),
l = n(304883),
u = r(n(916326)),
c = r(n(495074)),
s = ["measure",
    "alignPre",
    "align",
    null,
    "motion"];
t.default = function(e, t) {

    var n = (0, c.default)(null),
    r = (0, i.default)(n, 2),
    f = r[0],
    d = r[1],
    p = (0, l.useRef)();

    function v(e) {

        d(e, !0)
    }

function h() {

    u.default.cancel(p.current)
}
return (0, l.useEffect)((function() {

    v("measure")
}), [e]),
(0, l.useEffect)((function() {

    if ("measure"   == =  f) t();
    f  &&  (p.current = (0, u.default)((0, o.default)(a.default.mark((function e() {

        var t, n;
        return a.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                t = s.indexOf(f), (n = s[t + 1])  &&  -1  ! ==   t  &&  v(n);
                case 3:
                case "end":
                return e.stop()
            }
    }), e)
})))))
}), [f]),
(0, l.useEffect)((function() {

    return function() {

        h()
    }
}), []),
[f,
    function(e) {

        h(),
        p.current = (0, u.default)((function() {

            v((function(e) {

                switch (f) {

                    case "align":
                    return "motion";
                    case "motion":
                    return "stable"
                }
            return e
        })), null  ==  e  ||  e()
}))
}]
}
}

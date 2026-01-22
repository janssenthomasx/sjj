/**
 * Module: module_523224
 * Original ID: 523224
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = l,
t.useRafState = function(e) {

    var t = (0, o.useRef)([]),
    n = (0, o.useState)({
    }),
r = (0, a.default)(n, 2)[1],
i = (0, o.useRef)("function"  ==  typeof e ? e() : e),
u = l((function() {

    var e = i.current;
    t.current.forEach((function(t) {

        e = t(e)
    })), t.current = [], i.current = e, r({
})
}));
return [i.current,
    function(e) {

        t.current.push(e),
        u()
    }]
};
var a = r(n(33557)),
o = n(304883),
i = r(n(967297));

function l(e) {

    var t = (0, o.useRef)(),
    n = (0, o.useRef)(!1);
    return (0, o.useEffect)((function() {

        return function() {

            n.current = !0, i.default.cancel(t.current)
        }
}), []),
function() {

    for (var r = arguments.length, a = new Array(r), o = 0; o < r; o++) a[o] = arguments[o];
    n.current  ||  (i.default.cancel(t.current), t.current = (0, i.default)((function() {

        e.apply(void 0, a)
    })))
}
}
}

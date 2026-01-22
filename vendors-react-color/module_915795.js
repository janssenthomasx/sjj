/**
 * Module: module_915795
 * Original ID: 915795
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e, t) {

    var n = t  ||  {
    },
r = n.defaultValue,
c = n.value,
s = n.onChange,
f = n.postState,
d = (0, l.default)((function() {

    return u(c) ? c : u(r) ? "function"  ==  typeof r ? r() : r : "function"  ==  typeof e ? e() : e
})),
p = (0, a.default)(d, 2),
v = p[0],
h = p[1],
y = void 0  ! ==   c ? c : v,
m = f ? f(y) : y,
g = (0, o.default)(s),
b = (0, l.default)([y]),
w = (0, a.default)(b, 2),
k = w[0],
C = w[1];
(0, i.useLayoutUpdateEffect)((function() {

    var e = k[0];
    v  ! ==   e  &&  g(v, e)
}), [k]),
(0, i.useLayoutUpdateEffect)((function() {

    u(c)  ||  h(c)
}), [c]);
var E = (0, o.default)((function(e, t) {

    h(e, t), C([y], t)
}));
return [m,
    E]
};
var a = r(n(33557)),
o = r(n(240078)),
i = n(851395),
l = r(n(296047));

function u(e) {

    return void 0  ! ==   e
}
}

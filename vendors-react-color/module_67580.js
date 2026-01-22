/**
 * Module: module_67580
 * Original ID: 67580
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(446170)),
i = r(n(33557)),
l = r(n(103002)),
u = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    r = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? r : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var u in e) "default"  ! ==   u  &&  {
}.hasOwnProperty.call(e, u)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, u))  &&  (i.get  ||  i.set) ? o(l, u, i) : l[u] = e[u]);
return l
}(e, t)
}(n(304883)),
c = r(n(166861)),
s = r(n(915795)),
f = r(n(730722));
var d = u.forwardRef((function(e, t) {

    var n, r = e.prefixCls,
    a = void 0   == =  r ? "rc-switch" : r,
    d = e.className,
    p = e.checked,
    v = e.defaultChecked,
    h = e.disabled,
    y = e.loadingIcon,
    m = e.checkedChildren,
    g = e.unCheckedChildren,
    b = e.onClick,
    w = e.onChange,
    k = e.onKeyDown,
    C = (0, l.default)(e, ["prefixCls", "className", "checked", "defaultChecked", "disabled", "loadingIcon", "checkedChildren", "unCheckedChildren", "onClick", "onChange", "onKeyDown"]),
    E = (0, s.default)(!1, {

        value: p,
        defaultValue: v
    }),
x = (0, i.default)(E, 2),
_ = x[0],
O = x[1];

function P(e, t) {

    var n = _;
    return h  ||  (O(n = e), null  ==  w  ||  w(n, t)), n
}
var M = (0, c.default)(a, d, (n = {
}, (0, o.default)(n, "".concat(a, "-checked"), _), (0, o.default)(n, "".concat(a, "-disabled"), h), n));
return u.createElement("button", Object.assign({
}, C, {

type: "button",
role: "switch",
"aria-checked": _,
disabled: h,
className: M,
ref: t,
onKeyDown: function(e) {

    e.which   == =  f.default.LEFT ? P(!1, e) : e.which   == =  f.default.RIGHT  &&  P(!0, e), null  ==  k  ||  k(e)
},
onClick: function(e) {

    var t = P(!_, e);
    null  ==  b  ||  b(t, e)
}
}), y, u.createElement("span", {

className: "".concat(a, "-inner")
}, _ ? m : g))
}));
d.displayName = "Switch";
t.default = d
}

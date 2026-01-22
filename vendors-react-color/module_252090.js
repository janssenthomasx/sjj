/**
 * Module: module_252090
 * Original ID: 252090
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(564919)),
i = r(n(446170)),
l = r(n(1244)),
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
c = r(n(922411)),
s = r(n(166861));
var f = u.forwardRef((function(e, t) {

    var n = e.height,
    r = e.offsetY,
    a = e.offsetX,
    f = e.children,
    d = e.prefixCls,
    p = e.onInnerResize,
    v = e.innerProps,
    h = e.rtl,
    y = e.extra,
    m = {
    },
g = {

    display: "flex",
    flexDirection: "column"
};
return void 0  ! ==   r  &&  (m = {

    height: n,
    position: "relative",
    overflow: "hidden"
}, g = (0, l.default)((0, l.default)({
}, g), {
}, (0, i.default)((0, i.default)((0, i.default)((0, i.default)((0, i.default)({

transform: "translateY(".concat(r, "px)")
}, h ? "marginRight" : "marginLeft", -a), "position", "absolute"), "left", 0), "right", 0), "top", 0))), u.createElement("div", {

style: m
}, u.createElement(c.default, {

onResize: function(e) {

    e.offsetHeight  &&  p  &&  p()
}
}, u.createElement("div", (0, o.default)({

style: g,
className: (0, s.default)((0, i.default)({
}, "".concat(d, "-holder-inner"), d)),
ref: t
}, v), f, y)))
}));
f.displayName = "Filler";
t.default = f
}

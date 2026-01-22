/**
 * Module: module_734584
 * Original ID: 734584
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var o = r(t(564919)),
i = r(t(446170)),
l = function(e, n) {

    if ("function"  ==  typeof WeakMap) var t = new WeakMap,
    r = new WeakMap;
    return function(e, n) {

        if (!n  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = n ? r : t) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var c in e) "default"  ! ==   c  &&  {
}.hasOwnProperty.call(e, c)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, c))  &&  (i.get  ||  i.set) ? o(l, c, i) : l[c] = e[c]);
return l
}(e, n)
}(t(304883)),
c = r(t(842277)),
s = r(t(166861)),
u = r(t(773105)),
d = r(t(502504)),
f = r(t(606595)),
p = r(t(909600)),
m = t(367524),
h = r(t(95915)),
b = t(608650);
var g = function(e) {

    var n,
    t,
    r,
    a = l.useContext(m.ConfigContext),
    p = a.getPrefixCls,
    g = a.direction,
    v = e.prefixCls,
    y = e.className,
    w = void 0   == =  y ? "" : y,
    x = e.bordered,
    k = void 0   == =  x  ||  x,
    O = e.ghost,
    E = p("collapse", v),
    C = void 0  ! ==   (t = e.expandIconPosition) ? t : "rtl"   == =  g ? "right" : "left",
    P = (0, s.default)((n = {
    }, (0, i.default)(n, "".concat(E, "-borderless"), !k), (0, i.default)(n, "".concat(E, "-icon-position-").concat(C), !0), (0, i.default)(n, "".concat(E, "-rtl"), "rtl"   == =  g), (0, i.default)(n, "".concat(E, "-ghost"), !!O), n), w),
_ = (0, o.default)((0, o.default)({
}, h.default), {

motionAppear: !1,
leavedClassName: "".concat(E, "-content-hidden")
});
return l.createElement(c.default, (0, o.default)({

    openMotion: _
}, e, {

bordered: k,
expandIcon: function() {

    var n = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : {
    },
t = e.expandIcon,
r = t ? t(n) : l.createElement(u.default, {

    rotate: n.isActive ? 90 : void 0
});
return (0, b.cloneElement)(r, (function() {

    return {

        className: (0, s.default)(r.props.className, "".concat(E, "-arrow"))
    }
}))
},
prefixCls: E,
className: P
}), (r = e.children, (0, d.default)(r).map((function(e, n) {

var t;
if (null   == =  (t = e.props)  ||  void 0   == =  t ? void 0 : t.disabled) {

    var r = e.key  ||  String(n),
    a = e.props,
    i = a.disabled,
    l = a.collapsible,
    c = (0, o.default)((0, o.default)({
    }, (0, f.default)(e.props, ["disabled"])), {

    key: r,
    collapsible: null  !=  l ? l : i ? "disabled" : void 0
});
return (0, b.cloneElement)(e, c)
}
return e
}))))
};
g.Panel = p.default;
n.default = g
}

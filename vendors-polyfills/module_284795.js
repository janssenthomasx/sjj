/**
 * Module: module_284795
 * Original ID: 284795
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
c = r(t(606595)),
s = r(t(9178)),
u = r(t(216719)),
d = r(t(827035)),
f = r(t(166861)),
p = t(367524),
m = r(t(683803)),
h = r(t(566295));
var b = function(e) {

    var n,
    t = e.percent,
    r = e.size,
    a = e.className,
    b = e.direction,
    g = e.responsive,
    v = (0, h.default)().xs,
    y = l.useContext(p.ConfigContext),
    w = y.getPrefixCls,
    x = y.direction,
    k = l.useCallback((function() {

        return g  &&  v ? "vertical" : b
    }), [v, b]),
O = w("steps", e.prefixCls),
E = w("", e.iconPrefix),
C = (0, f.default)((n = {
}, (0, i.default)(n, "".concat(O, "-rtl"), "rtl"   == =  x), (0, i.default)(n, "".concat(O, "-with-progress"), void 0  ! ==   t), n), a),
P = {

    finish: l.createElement(u.default, {

        className: "".concat(O, "-finish-icon")
    }),
error: l.createElement(d.default, {

    className: "".concat(O, "-error-icon")
})
};
return l.createElement(s.default, (0, o.default)({

    icons: P
}, (0, c.default)(e, ["percent"]), {

direction: k(),
stepIcon: function(e) {

    var n = e.node;
    if ("process"   == =  e.status  &&  void 0  ! ==   t) {

        var a = "small"   == =  r ? 32 : 40;
        return l.createElement("div", {

            className: "".concat(O, "-progress-icon")
        }, l.createElement(m.default, {

        type: "circle",
        percent: t,
        width: a,
        strokeWidth: 4,
        format: function() {

            return null
        }
}), n)
}
return n
},
prefixCls: O,
iconPrefix: E,
className: C
}))
};
b.Step = s.default.Step,
b.defaultProps = {

    current: 0
};
n.default = b
}

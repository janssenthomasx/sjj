/**
 * Module: module_157553
 * Original ID: 157553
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
l = r(t(33557)),
c = function(e, n) {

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
s = r(t(652917)),
u = r(t(900930)),
d = r(t(915795)),
f = r(t(166861)),
p = r(t(606595)),
m = r(t(921245)),
h = t(596519),
b = t(367524),
g = r(t(345072)),
v = r(t(600869)),
y = t(608650);
var w = function(e) {

    var n = (0, d.default)(!1, {

        value: e.visible
    }),
t = (0, l.default)(n, 2),
r = t[0],
a = t[1],
w = c.createRef(),
x = c.useRef(),
k = function() {

    return w.current  &&  w.current.ownerDocument ? w.current.ownerDocument : window
},
O = (0, h.throttleByAnimationFrame)((function(n) {

    var t = e.visibilityHeight,
    r = (0, g.default)(n.target, !0);
    a(r > t)
}));
c.useEffect((function() {

    var n;
    return n = (e.target  ||  k)(), x.current = (0, u.default)(n, "scroll", (function(e) {

        O(e)
    })), O({

    target: n
}),
function() {

    x.current  &&  x.current.remove(), O.cancel()
}
}), [e.target]);
var E = c.useContext(b.ConfigContext),
C = E.getPrefixCls,
P = E.direction,
_ = e.prefixCls,
M = e.className,
j = void 0   == =  M ? "" : M,
S = C("back-top", _),
N = (0, f.default)(S, (0, i.default)({
}, "".concat(S, "-rtl"), "rtl"   == =  P), j),
I = (0, p.default)(e, ["prefixCls", "className", "children", "visibilityHeight", "target", "visible"]);
return c.createElement("div", (0, o.default)({
}, I, {

className: N,
onClick: function(n) {

    var t = e.onClick,
    r = e.target,
    a = e.duration,
    o = void 0   == =  a ? 450 : a;
    (0, v.default)(0, {

        getContainer: r  ||  k,
        duration: o
    }), "function"  ==  typeof t  &&  t(n)
},
ref: w
}), function(n) {

var t = n.prefixCls,
a = e.children,
o = c.createElement("div", {

    className: "".concat(t, "-content")
}, c.createElement("div", {

className: "".concat(t, "-icon")
}, c.createElement(m.default, null)));
return c.createElement(s.default, {

    visible: r,
    motionName: "fade",
    removeOnLeave: !0
}, (function(e) {

var n = e.className,
t = a  ||  o;
return c.createElement("div", null, (0, y.cloneElement)(t, (function(e) {

    var t = e.className;
    return {

        className: (0, f.default)(n, t)
    }
})))
}))
}({

prefixCls: S
}))
};
w.defaultProps = {

    visibilityHeight: 400
};
n.default = c.memo(w)
}

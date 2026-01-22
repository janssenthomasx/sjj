/**
 * Module: CarouselPanelNav
 * Original ID: 831099
 * Exports: CarouselPanelNav
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CarouselPanelNav = void 0;
var i = a(n(416996)),
r = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var i,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return l;
    if (i = t ? a : n) {

        if (i.has(e)) return i.get(e);
        i.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(304883)),
l = a(n(166861)),
s = n(657347),
c = n(500992);
n(231886);
t.CarouselPanelNav = function(e) {

    var t = e.items,
    n = void 0   == =  t ? [] : t,
    a = e.activeIndex,
    o = void 0   == =  a ? 0 : a,
    u = e.onChange,
    p = void 0   == =  u ? function() {
    } : u,
d = e.showAnimation,
g = void 0  ! ==   d  &&  d,
f = [(0, r.useRef)(null),
    (0, r.useRef)(null)],
m = f[0],
h = f[1],
y = (0, r.useState)(0),
v = (0, i.default)(y, 2),
C = v[0],
_ = v[1];
return (0, r.useEffect)((function() {

    _((0, s.getNavOffset)(o, m.current, h.current))
})),
r.default.createElement("div", {

    className: "carousel-panel-nav-container",
    ref: m
}, r.default.createElement("div", {

className: "carousel-panel-nav",
ref: h,
style: {

    transform: "translate(".concat(C, "px)"),
    transition: g ? "transform 0.3s ease-in-out" : "none"
}
}, n.map((function(e, t) {

return r.default.createElement("div", {

    key: t,
    className: (0, l.default)({

        "carousel-panel-nav-item": !0,
        "carousel-panel-nav-item--active": t   == =  o
    })
}, r.default.createElement("div", {

className: "carousel-panel-nav-item-img",
style: {

    backgroundImage: "url(".concat(e.imageUrl, ")")
},
onClick: function() {

    return p(t)
}
}, e.isPano  &&  r.default.createElement(c.IconfontView, {

showType: "hs_mian_quanjing",
customStyle: {

    color: "rgba(255, 255, 255, 0.8)"
}
})), r.default.createElement("div", {

className: "carousel-panel-nav-item-label"
}, e.label))
}))))
}
}

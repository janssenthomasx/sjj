/**
 * Module: module_372032
 * Original ID: 372032
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(416996)),
i = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  r(e)  &&  "function"  !=  typeof e) return s;
    if (o = t ? a : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (i.get  ||  i.set) ? o(s, l, i) : s[l] = e[l]);
return s
}(e, t)
}(n(304883));
n(375882);
t.default = function(e) {

    var t = (0, i.useState)(),
    n = (0, o.default)(t, 2),
    a = n[0],
    r = n[1],
    s = e.data,
    l = e.hoverEle,
    u = e.isHover;
    if (!s) return null;
    var c = s.className,
    d = (0, i.useState)({

        top: "-9999px",
        left: "-9999px"
    }),
p = (0, o.default)(d, 2),
f = p[0],
g = p[1];
return (0, i.useEffect)((function() {

    var e = s.imgUrl;
    e instanceof Promise ? e.then((function(e) {

        r(e)
    })) : r(e)
}), [s]),
(0, i.useEffect)((function() {

    if (l) {

        var e = l.getBoundingClientRect(),
        t = e.top,
        n = e.left;
        g(n < 370 ? {

            top: t + "px",
            left: n + 90 + "px",
            transform: "translate(0%, -50%)"
        } : {

        top: t + "px",
        left: n - 170 + "px",
        transform: "translate(-100%, -50%)"
    })
}
}), [l]),
i.default.createElement("div", {

    hidden: !u,
    style: f,
    className: "property-bar-input-card ".concat(c)
}, i.default.createElement("div", {

className: "property-bar-input-card-content"
}, i.default.createElement("div", null, i.default.createElement("img", {

className: "property-bar-input-card-content-img",
src: a
}))))
}
}

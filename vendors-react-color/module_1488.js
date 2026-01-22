/**
 * Module: module_1488
 * Original ID: 1488
 */

(e, t, n) => {

    var r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e) {

    var t,
    n,
    r = e.prefixCls,
    o = e.rangeList,
    i = void 0   == =  o ? [] : o,
    l = e.components,
    u = void 0   == =  l ? {
    } : l,
c = e.needConfirmButton,
s = e.onNow,
f = e.onOk,
d = e.okDisabled,
p = e.showNow,
v = e.locale;
if (i.length) {

    var h = u.rangeItem  ||  "span";
    t = a.createElement(a.Fragment, null, i.map((function(e) {

        var t = e.label,
        n = e.onClick,
        o = e.onMouseEnter,
        i = e.onMouseLeave;
        return a.createElement("li", {

            key: t,
            className: "".concat(r, "-preset")
        }, a.createElement(h, {

        onClick: n,
        onMouseEnter: o,
        onMouseLeave: i
    }, t))
})))
}
if (c) {

    var y = u.button  ||  "button";
    s  &&  !t  &&  !1  ! ==   p  &&  (t = a.createElement("li", {

        className: "".concat(r, "-now")
    }, a.createElement("a", {

    className: "".concat(r, "-now-btn"),
    onClick: s
}, v.now))),
n = c  &&  a.createElement("li", {

    className: "".concat(r, "-ok")
}, a.createElement(y, {

disabled: d,
onClick: f
}, v.ok))
}
if (!t  &&  !n) return null;
return a.createElement("ul", {

    className: "".concat(r, "-ranges")
}, t, n)
};
var a = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  r(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? a : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var u in e) "default"  ! ==   u  &&  {
}.hasOwnProperty.call(e, u)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, u))  &&  (i.get  ||  i.set) ? o(l, u, i) : l[u] = e[u]);
return l
}(e, t)
}(n(304883))
}

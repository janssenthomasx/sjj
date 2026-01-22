/**
 * Module: module_483219
 * Original ID: 483219
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = function(e) {

    var n = e.placeholder,
    t = void 0   == =  n ? "" : n,
    r = e.value,
    a = e.prefixCls,
    s = e.disabled,
    u = e.onChange,
    d = e.handleClear,
    f = o.useCallback((function(e) {

        null  ==  u  ||  u(e)
    }), [u]);
return o.createElement(o.Fragment, null, o.createElement(c.default, {

    placeholder: t,
    className: a,
    value: r,
    onChange: f,
    disabled: s
}), r  &&  r.length > 0 ? o.createElement("a", {

className: "".concat(a, "-action"),
onClick: function(e) {

    e.preventDefault(), !s  &&  d  &&  d(e)
}
}, o.createElement(i.default, null)) : o.createElement("span", {

className: "".concat(a, "-action")
}, o.createElement(l.default, null)))
};
var o = function(e, n) {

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
i = r(t(44485)),
l = r(t(857743)),
c = r(t(495472))
}

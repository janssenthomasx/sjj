/**
 * Module: module_660858
 * Original ID: 660858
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
i = r(t(929216)),
l = r(t(447006)),
c = r(t(556071)),
s = r(t(664245)),
u = function(e, n) {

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
d = t(419382),
f = r(t(166861)),
p = r(t(606595)),
m = r(t(574205)),
h = t(608650);
var b = function(e) {

    (0, c.default)(t, e);
    var n = (0, s.default)(t);

    function t() {

        return (0, i.default)(this, t),
        n.apply(this, arguments)
    }
return (0, l.default)(t, [{

        key: "renderTitle",
        value: function(e) {

            var n = this.props,
            t = n.icon,
            r = n.title,
            a = n.level,
            o = n.rootPrefixCls;
            if (!t) return e  &&  1   == =  a  &&  r  &&  "string"  ==  typeof r ? u.createElement("div", {

                className: "".concat(o, "-inline-collapsed-noicon")
            }, r.charAt(0)) : r;
        var i = (0, h.isValidElement)(r)  &&  "span"   == =  r.type;
        return u.createElement(u.Fragment, null, t, i ? r : u.createElement("span", null, r))
    }
}, {

key: "render",
value: function() {

    var e = this,
    n = this.props,
    t = n.rootPrefixCls,
    r = n.popupClassName;
    return u.createElement(m.default.Consumer, null, (function(n) {

        var a = n.inlineCollapsed,
        i = n.antdMenuTheme;
        return u.createElement(d.SubMenu, (0, o.default)({
        }, (0, p.default)(e.props, ["icon"]), {

        title: e.renderTitle(a),
        popupClassName: (0, f.default)(t, "".concat(t, "-").concat(i), r)
    }))
}))
}
}]),
t
}(u.Component);
b.contextType = m.default,
b.isSubMenu = 1;
n.default = b
}

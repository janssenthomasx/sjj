/**
 * Module: module_575283
 * Original ID: 575283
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
l = r(t(929216)),
c = r(t(447006)),
s = r(t(556071)),
u = r(t(664245)),
d = function(e, n) {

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
f = t(419382),
p = r(t(502504)),
m = r(t(166861)),
h = r(t(574205)),
b = r(t(472675)),
g = t(494109),
v = t(608650);
var y = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
};
(n.default = function(e) {

    (0, s.default)(t, e);
    var n = (0, u.default)(t);

    function t() {

        var e;
        return (0, l.default)(this, t), (e = n.apply(this, arguments)).renderItem = function(n) {

            var t = n.siderCollapsed,
            r = e.props,
            a = r.level,
            l = r.className,
            c = r.children,
            s = r.rootPrefixCls,
            u = e.props,
            g = u.title,
            w = u.icon,
            x = u.danger,
            k = y(u, ["title", "icon", "danger"]);
            return d.createElement(h.default.Consumer, null, (function(n) {

                var r, u, h = n.inlineCollapsed,
                y = n.direction,
                O = g;
                void 0   == =  g ? O = 1   == =  a ? c : "" : !1   == =  g  &&  (O = "");
                var E = {

                    title: O
                };
            t  ||  h  ||  (E.title = null, E.visible = !1);
            var C = (0, p.default)(c).length;
            return d.createElement(b.default, (0, o.default)({
            }, E, {

            placement: "rtl"   == =  y ? "left" : "right",
            overlayClassName: "".concat(s, "-inline-collapsed-tooltip")
        }), d.createElement(f.Item, (0, o.default)({
    }, k, {

    className: (0, m.default)((r = {
    }, (0, i.default)(r, "".concat(s, "-item-danger"), x), (0, i.default)(r, "".concat(s, "-item-only-child"), 1   == =  (w ? C + 1 : C)), r), l),
title: g
}), (0, v.cloneElement)(w, {

className: (0, m.default)((0, v.isValidElement)(w) ? null   == =  (u = w.props)  ||  void 0   == =  u ? void 0 : u.className : "", "".concat(s, "-item-icon"))
}), e.renderItemChildren(h)))
}))
}, e
}
return (0, c.default)(t, [{

        key: "renderItemChildren",
        value: function(e) {

            var n = this.props,
            t = n.icon,
            r = n.children,
            a = n.level,
            o = n.rootPrefixCls;
            return !t  ||  (0, v.isValidElement)(r)  &&  "span"   == =  r.type ? r  &&  e  &&  1   == =  a  &&  "string"  ==  typeof r ? d.createElement("div", {

                className: "".concat(o, "-inline-collapsed-noicon")
            }, r.charAt(0)) : r : d.createElement("span", null, r)
    }
}, {

key: "render",
value: function() {

    return d.createElement(g.SiderContext.Consumer, null, this.renderItem)
}
}]), t
}(d.Component)).isMenuItem = !0
}

/**
 * Module: module_697159
 * Original ID: 697159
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
d = k(t(304883)),
f = k(t(419382)),
p = r(t(166861)),
m = r(t(660858)),
h = r(t(575283)),
b = t(367524),
g = r(t(420020)),
v = t(494109),
y = r(t(95915)),
w = t(608650),
x = r(t(574205));

function k(e, n) {

    if ("function"  ==  typeof WeakMap) var t = new WeakMap,
    r = new WeakMap;
    return (k = function(e, n) {

        if (!n  &&  e  &&  e.__esModule) return e;
        var o, i, l = {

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
})(e, n)
}
var O = function(e) {

    (0, s.default)(t, e);
    var n = (0, u.default)(t);

    function t(e) {

        var r;
        return (0, l.default)(this, t),
        (r = n.call(this, e)).renderMenu = function(e) {

            var n = e.getPopupContainer,
            t = e.getPrefixCls,
            a = e.direction,
            l = r.props,
            c = l.prefixCls,
            s = l.className,
            u = l.theme,
            m = l.expandIcon,
            h = {

                horizontal: {

                    motionName: "slide-up"
                },
            inline: y.default,
            other: {

                motionName: "zoom-big"
            }
    },
b = t("menu", c),
g = (0, p.default)("".concat(b, "-").concat(u), (0, i.default)({
}, "".concat(b, "-inline-collapsed"), r.getInlineCollapsed()), s);
return d.createElement(x.default.Provider, {

    value: {

        inlineCollapsed: r.getInlineCollapsed()  ||  !1,
        antdMenuTheme: u,
        direction: a
    }
}, d.createElement(f.default, (0, o.default)({

getPopupContainer: n
}, r.props, {

className: g,
prefixCls: b,
direction: a,
defaultMotions: h,
expandIcon: (0, w.cloneElement)(m, {

    className: "".concat(b, "-submenu-expand-icon")
})
})))
},
(0, g.default)(!("inlineCollapsed" in e  &&  "inline"  ! ==   e.mode), "Menu", "`inlineCollapsed` should only be used when `mode` is inline."),
(0, g.default)(!(void 0  ! ==   e.siderCollapsed  &&  "inlineCollapsed" in e), "Menu", "`inlineCollapsed` not control Menu under Sider. Should set `collapsed` on Sider instead."),
r
}
return (0, c.default)(t, [{

        key: "getInlineCollapsed",
        value: function() {

            var e = this.props,
            n = e.inlineCollapsed,
            t = e.siderCollapsed;
            return void 0  ! ==   t ? t : n
        }
}, {

key: "render",
value: function() {

    return d.createElement(b.ConfigConsumer, null, this.renderMenu)
}
}]),
t
}(d.Component);
O.defaultProps = {

    className: "",
    theme: "light",
    focusable: !1
};
var E = n.default = function(e) {

    (0, s.default)(t, e);
    var n = (0, u.default)(t);

    function t() {

        return (0, l.default)(this, t),
        n.apply(this, arguments)
    }
return (0, c.default)(t, [{

        key: "render",
        value: function() {

            var e = this;
            return d.createElement(v.SiderContext.Consumer, null, (function(n) {

                return d.createElement(O, (0, o.default)({
                }, e.props, n))
        }))
}
}]),
t
}(d.Component);
E.Divider = f.Divider,
E.Item = h.default,
E.SubMenu = m.default,
E.ItemGroup = f.ItemGroup
}

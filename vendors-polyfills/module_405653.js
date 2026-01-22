/**
 * Module: module_405653
 * Original ID: 405653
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
i = r(t(33557)),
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
c = r(t(166861)),
s = r(t(480280)),
u = r(t(730722)),
d = r(t(472675)),
f = r(t(722592)),
p = t(861826),
m = r(t(26069)),
h = r(t(224211)),
b = t(367524),
g = t(631851),
v = t(608650);
var y = void 0,
w = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
},
x = l.forwardRef((function(e, n) {

    var t = l.useState(e.visible),
    r = (0, i.default)(t, 2),
    a = r[0],
    s = r[1];
    l.useEffect((function() {

        "visible" in e  &&  s(e.visible)
    }), [e.visible]), l.useEffect((function() {

    "defaultVisible" in e  &&  s(e.defaultVisible)
}), [e.defaultVisible]);
var x = function(n, t) {

    "visible" in e  ||  s(n), e.onVisibleChange  &&  e.onVisibleChange(n, t)
},
k = function(n) {

    x(!1, n), e.onConfirm  &&  e.onConfirm.call(y, n)
},
O = function(n) {

    x(!1, n), e.onCancel  &&  e.onCancel.call(y, n)
},
E = l.useContext(b.ConfigContext).getPrefixCls,
C = e.prefixCls,
P = e.placement,
_ = e.children,
M = e.overlayClassName,
j = w(e, ["prefixCls", "placement", "children", "overlayClassName"]),
S = E("popover", C),
N = E("popconfirm", C),
I = (0, c.default)(N, M),
T = l.createElement(m.default, {

    componentName: "Popconfirm",
    defaultLocale: h.default.Popconfirm
}, (function(n) {

return function(n, t) {

    var r = e.okButtonProps,
    a = e.cancelButtonProps,
    i = e.title,
    c = e.cancelText,
    s = e.okText,
    u = e.okType,
    d = e.icon;
    return l.createElement("div", {

        className: "".concat(n, "-inner-content")
    }, l.createElement("div", {

    className: "".concat(n, "-message")
}, d, l.createElement("div", {

className: "".concat(n, "-message-title")
}, (0, g.getRenderPropValue)(i))), l.createElement("div", {

className: "".concat(n, "-buttons")
}, l.createElement(f.default, (0, o.default)({

onClick: O,
size: "small"
}, a), c  ||  t.cancelText), l.createElement(f.default, (0, o.default)({

onClick: k
}, (0, p.convertLegacyProps)(u), {

size: "small"
}, r), s  ||  t.okText)))
}(S, n)
}));
return l.createElement(d.default, (0, o.default)({
}, j, {

prefixCls: S,
placement: P,
onVisibleChange: function(n) {

    e.disabled  ||  x(n)
},
visible: a,
overlay: T,
overlayClassName: I,
ref: n
}), (0, v.cloneElement)(_, {

onKeyDown: function(e) {

    var n, t;
    l.isValidElement(_)  &&  (null   == =  (t = null  ==  _ ? void 0 : (n = _.props).onKeyDown)  ||  void 0   == =  t  ||  t.call(n, e)),
    function(e) {

        e.keyCode   == =  u.default.ESC  &&  a  &&  x(!1, e)
    }(e)
}
}))
}));
x.defaultProps = {

    transitionName: "zoom-big",
    placement: "top",
    trigger: "click",
    okType: "primary",
    icon: l.createElement(s.default, null),
    disabled: !1
};
n.default = x
}

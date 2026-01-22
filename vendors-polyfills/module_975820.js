/**
 * Module: module_975820
 * Original ID: 975820
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.destroyFns = n.default = void 0;
var o = r(t(446170)),
i = r(t(564919)),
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
c = r(t(511097)),
s = r(t(166861)),
u = r(t(827035)),
d = r(t(788414)),
f = t(877655),
p = r(t(722592)),
m = t(861826),
h = r(t(26069)),
b = t(367524);
var g,
v = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
};
n.destroyFns = [];
"undefined"  !=  typeof window  &&  window.document  &&  window.document.documentElement  &&  document.documentElement.addEventListener("click", (function(e) {

    g = {

        x: e.pageX,
        y: e.pageY
    }, setTimeout((function() {

    g = null
}), 100)
}), !0);
var y = function(e) {

    var n,
    t = l.useContext(b.ConfigContext),
    r = t.getPopupContainer,
    a = t.getPrefixCls,
    d = t.direction,
    y = function(n) {

        var t = e.onCancel;
        t  &&  t(n)
    },
w = function(n) {

    var t = e.onOk;
    t  &&  t(n)
},
x = function(n) {

    var t = e.okText,
    r = e.okType,
    a = e.cancelText,
    o = e.confirmLoading;
    return l.createElement(l.Fragment, null, l.createElement(p.default, (0, i.default)({

        onClick: y
    }, e.cancelButtonProps), a  ||  n.cancelText), l.createElement(p.default, (0, i.default)({
}, (0, m.convertLegacyProps)(r), {

loading: o,
onClick: w
}, e.okButtonProps), t  ||  n.okText))
},
k = e.prefixCls,
O = e.footer,
E = e.visible,
C = e.wrapClassName,
P = e.centered,
_ = e.getContainer,
M = e.closeIcon,
j = e.focusTriggerAfterClose,
S = void 0   == =  j  ||  j,
N = v(e, ["prefixCls", "footer", "visible", "wrapClassName", "centered", "getContainer", "closeIcon", "focusTriggerAfterClose"]),
I = a("modal", k),
T = l.createElement(h.default, {

    componentName: "Modal",
    defaultLocale: (0, f.getConfirmLocale)()
}, x),
D = l.createElement("span", {

    className: "".concat(I, "-close-x")
}, M  ||  l.createElement(u.default, {

className: "".concat(I, "-close-icon")
})),
R = (0, s.default)(C, (n = {
}, (0, o.default)(n, "".concat(I, "-centered"), !!P), (0, o.default)(n, "".concat(I, "-wrap-rtl"), "rtl"   == =  d), n));
return l.createElement(c.default, (0, i.default)({
}, N, {

getContainer: void 0   == =  _ ? r : _,
prefixCls: I,
wrapClassName: R,
footer: void 0   == =  O ? T : O,
visible: E,
mousePosition: g,
onClose: y,
closeIcon: D,
focusTriggerAfterClose: S
}))
};
y.useModal = d.default,
y.defaultProps = {

    width: 520,
    transitionName: "zoom",
    maskTransitionName: "fade",
    confirmLoading: !1,
    visible: !1,
    okType: "primary"
};
n.default = y
}

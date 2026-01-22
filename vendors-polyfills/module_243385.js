/**
 * Module: module_243385
 * Original ID: 243385
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var o = r(t(446170)),
i = function(e, n) {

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
l = r(t(166861)),
c = r(t(975820)),
s = r(t(549863)),
u = r(t(420020)),
d = r(t(367524));
n.default = function(e) {

    var n = e.icon,
    t = e.onCancel,
    r = e.onOk,
    a = e.close,
    f = e.zIndex,
    p = e.afterClose,
    m = e.visible,
    h = e.keyboard,
    b = e.centered,
    g = e.getContainer,
    v = e.maskStyle,
    y = e.okText,
    w = e.okButtonProps,
    x = e.cancelText,
    k = e.cancelButtonProps,
    O = e.direction,
    E = e.prefixCls,
    C = e.rootPrefixCls,
    P = e.bodyStyle,
    _ = e.closable,
    M = void 0  ! ==   _  &&  _,
    j = e.closeIcon,
    S = e.modalRender,
    N = e.focusTriggerAfterClose;
    (0, u.default)(!("string"  ==  typeof n  &&  n.length > 2), "Modal", "`icon` is using ReactNode instead of string naming in v4. Please check `".concat(n, "` at https://ant.design/components/icon"));
    var I = e.okType  ||  "primary",
    T = "".concat(E, "-confirm"),
    D = !("okCancel" in e)  ||  e.okCancel,
    R = e.width  ||  416,
    z = e.style  ||  {
    },
A = void 0   == =  e.mask  ||  e.mask,
W = void 0  ! ==   e.maskClosable  &&  e.maskClosable,
L = null  ! ==   e.autoFocusButton  &&  (e.autoFocusButton  ||  "ok"),
F = e.transitionName  ||  "zoom",
B = e.maskTransitionName  ||  "fade",
U = (0, l.default)(T, "".concat(T, "-").concat(e.type), (0, o.default)({
}, "".concat(T, "-rtl"), "rtl"   == =  O), e.className),
H = D  &&  i.createElement(s.default, {

    actionFn: t,
    closeModal: a,
    autoFocus: "cancel"   == =  L,
    buttonProps: k,
    prefixCls: "".concat(C, "-btn")
}, x);
return i.createElement(c.default, {

    prefixCls: E,
    className: U,
    wrapClassName: (0, l.default)((0, o.default)({
    }, "".concat(T, "-centered"), !!e.centered)),
onCancel: function() {

    return a({

        triggerCancel: !0
    })
},
visible: m,
title: "",
transitionName: F,
footer: "",
maskTransitionName: B,
mask: A,
maskClosable: W,
maskStyle: v,
style: z,
width: R,
zIndex: f,
afterClose: p,
keyboard: h,
centered: b,
getContainer: g,
closable: M,
closeIcon: j,
modalRender: S,
focusTriggerAfterClose: N
}, i.createElement("div", {

className: "".concat(T, "-body-wrapper")
}, i.createElement(d.default, {

prefixCls: C
}, i.createElement("div", {

className: "".concat(T, "-body"),
style: P
}, n, void 0   == =  e.title ? null : i.createElement("span", {

className: "".concat(T, "-title")
}, e.title), i.createElement("div", {

className: "".concat(T, "-content")
}, e.content))), i.createElement("div", {

className: "".concat(T, "-btns")
}, H, i.createElement(s.default, {

type: I,
actionFn: r,
closeModal: a,
autoFocus: "ok"   == =  L,
buttonProps: w,
prefixCls: "".concat(C, "-btn")
}, y))))
}
}

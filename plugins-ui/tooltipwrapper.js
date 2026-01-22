/**
 * Module: ToolTipWrapper
 * Original ID: 24385
 * Exports: ToolTipWrapper
 */

(e, t, n) => {

    "use strict";
    var i = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ToolTipWrapper = function(e) {

    var t = e.tip;
    return o.default.createElement("div", {

        className: "guide-tooltip ".concat(t.tooltipPlacement)
    }, o.default.createElement(r, {

    placement: t.tooltipPlacement,
    title: t.tooltipInfo.title,
    canClose: t.tooltipInfo.canClose,
    onClose: t.tooltipInfo.onClose
}))
},
t.default = void 0;
var o = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    o = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var a,
        r,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  i(e)  &&  "function"  !=  typeof e) return s;
    if (a = t ? o : n) {

        if (a.has(e)) return a.get(e);
        a.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((r = (a = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (r.get  ||  r.set) ? a(s, l, r) : s[l] = e[l]);
return s
}(e, t)
}(n(304883));
n(635193);
var a = n(500992);
var r = function(e) {

    var t = e.title,
    n = e.placement,
    i = e.canClose,
    r = e.onClose,
    s = (0, o.useRef)(null);
    return o.default.createElement("div", {

        className: "guideTip",
        ref: s
    }, o.default.createElement("div", {

    className: "content"
}, o.default.createElement("div", {

className: "content-text"
}, o.default.createElement("span", null, t), i  &&  o.default.createElement(a.IconfontView, {

iconOnclick: r,
customClass: "guideTipCloseBtn",
showType: "hs_xian_guanbi",
customStyle: {

    fontSize: "16px",
    color: "white"
}
})), o.default.createElement("div", {

className: "iconArrow " + n
})))
};
t.default = r
}

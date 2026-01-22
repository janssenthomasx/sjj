/**
 * Module: module_520333
 * Original ID: 520333
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(416996)),
r = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var a,
        r,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return s;
    if (a = t ? i : n) {

        if (a.has(e)) return a.get(e);
        a.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((r = (a = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (r.get  ||  r.set) ? a(s, l, r) : s[l] = e[l]);
return s
}(e, t)
}(n(304883));
n(749112);
var s = n(500992);
t.default = function(e) {

    var t = e.showStepTip,
    n = e.stepTip,
    i = e.top,
    o = e.left,
    l = e.canClose,
    c = (n  ||  {
    }).ele,
u = (0, r.useState)(!0),
d = (0, a.default)(u, 2),
p = d[0],
h = d[1],
f = (0, r.useMemo)((function() {

    return t  &&  n
}), [t, n]),
g = (0, r.useState)({
}),
m = (0, a.default)(g, 2),
v = m[0],
y = m[1],
b = (0, r.useRef)();
return (0, r.useEffect)((function() {

    if (f) {

        var e, t;
        if (b.current) {

            if (c) {

                var i;
                if ("string"  ==  typeof c ? i = document.querySelector(c) : c instanceof Element  &&  (i = c), i  &&  i  ! ==   document.documentElement) {

                    var o, a = i.getBoundingClientRect(),
                    r = b.current.getBoundingClientRect(),
                    s = r.width,
                    l = r.height,
                    u = null  ! ==   (o = n.margin)  &&  void 0  ! ==   o ? o : 20;
                    "left"   == =  n.style ? (e = a.right + u, t = (a.top + a.bottom) / 2 - l / 2) : "right"   == =  n.style ? (e = a.left - s - u, t = (a.top + a.bottom) / 2 - l / 2) : "top"   == =  n.style ? (e = a.left + a.width / 2 - s / 2, t = a.bottom + u) : "bottom"   == =  n.style  &&  (e = a.left + a.width / 2 - s / 2, t = a.top - l - u)
                } else {

                var d, p;
                e = (null  ==  n  ||  null   == =  (d = n.position)  ||  void 0   == =  d ? void 0 : d.left)  ||  e  ||  0, t = (null  ==  n  ||  null   == =  (p = n.position)  ||  void 0   == =  p ? void 0 : p.top)  ||  t  ||  0
            }
    }
} else e = 0, t = -1e3;
y({

    top: t,
    left: e
})
} else y({

display: "none"
})
}), [b.current, f, null  ==  n ? void 0 : n.style, null  ==  n ? void 0 : n.tip, null  ==  n ? void 0 : n.ele, null  ==  n ? void 0 : n.position, o, i]),
f ? r.default.createElement("div", {

    className: "guideTip animated bounce".concat(n.style, " ").concat(n.type),
    style: v,
    ref: b
}, p  &&  r.default.createElement("div", {

className: "content"
}, r.default.createElement("div", {

className: "content-text"
}, r.default.createElement("span", null, n.tip), l  &&  r.default.createElement(s.IconfontView, {

iconOnclick: function() {

    return h(!1)
},
customClass: "guideTipCloseBtn",
showType: "hs_xian_guanbi",
customStyle: {

    fontSize: "16px",
    color: "white"
}
})), r.default.createElement("div", {

className: "iconArrow " + n.style
}))) : r.default.createElement(r.default.Fragment, null)
}
}

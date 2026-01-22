/**
 * Module: module_749960
 * Original ID: 749960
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
l = r(t(33557)),
c = function(e, n) {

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
s = r(t(652917)),
u = r(t(166861)),
d = r(t(770930)),
f = r(t(990224)),
p = r(t(805063)),
m = r(t(472675)),
h = r(t(683803));
var b = c.forwardRef((function(e, n) {

    var t, r, a, b = e.prefixCls,
    g = e.className,
    v = e.style,
    y = e.locale,
    w = e.listType,
    x = e.file,
    k = e.items,
    O = e.progress,
    E = e.iconRender,
    C = e.actionIconRender,
    P = e.itemRender,
    _ = e.isImgUrl,
    M = e.showPreviewIcon,
    j = e.showRemoveIcon,
    S = e.showDownloadIcon,
    N = e.removeIcon,
    I = e.downloadIcon,
    T = e.onPreview,
    D = e.onDownload,
    R = e.onClose,
    z = c.useState(!1),
    A = (0, l.default)(z, 2),
    W = A[0],
    L = A[1],
    F = c.useRef();
    c.useEffect((function() {

        return F.current = setTimeout((function() {

            L(!0)
        }), 300),
    function() {

        window.clearTimeout(F.current)
    }
}), []);
var B = "".concat(b, "-span"),
U = E(x),
H = c.createElement("div", {

    className: "".concat(b, "-text-icon")
}, U);
if ("picture"   == =  w  ||  "picture-card"   == =  w)
if ("uploading"   == =  x.status  ||  !x.thumbUrl  &&  !x.url) {

    var Y, X = (0, u.default)((Y = {
    }, (0, i.default)(Y, "".concat(b, "-list-item-thumbnail"), !0), (0, i.default)(Y, "".concat(b, "-list-item-file"), "uploading"  ! ==   x.status), Y));
H = c.createElement("div", {

    className: X
}, U)
} else {

var q, V = (null  ==  _ ? void 0 : _(x)) ? c.createElement("img", {

    src: x.thumbUrl  ||  x.url,
    alt: x.name,
    className: "".concat(b, "-list-item-image")
}) : U,
K = (0, u.default)((q = {
}, (0, i.default)(q, "".concat(b, "-list-item-thumbnail"), !0), (0, i.default)(q, "".concat(b, "-list-item-file"), _  &&  !_(x)), q));
H = c.createElement("a", {

    className: K,
    onClick: function(e) {

        return T(x, e)
    },
href: x.url  ||  x.thumbUrl,
target: "_blank",
rel: "noopener noreferrer"
}, V)
}
var $, Z = (0, u.default)((t = {
}, (0, i.default)(t, "".concat(b, "-list-item"), !0), (0, i.default)(t, "".concat(b, "-list-item-").concat(x.status), !0), (0, i.default)(t, "".concat(b, "-list-item-list-type-").concat(w), !0), t)),
G = "string"  ==  typeof x.linkProps ? JSON.parse(x.linkProps) : x.linkProps,
J = j ? C(("function"  ==  typeof N ? N(x) : N)  ||  c.createElement(f.default, null), (function() {

    return R(x)
}), b, y.removeFile) : null,
Q = S  &&  "done"   == =  x.status ? C(("function"  ==  typeof I ? I(x) : I)  ||  c.createElement(p.default, null), (function() {

    return D(x)
}), b, y.downloadFile) : null,
ee = "picture-card"  ! ==   w  &&  c.createElement("span", {

    key: "download-delete",
    className: (0, u.default)("".concat(b, "-list-item-card-actions"), {

        picture: "picture"   == =  w
    })
}, Q, J),
ne = (0, u.default)("".concat(b, "-list-item-name")),
te = x.url ? [c.createElement("a", (0, o.default)({

        key: "view",
        target: "_blank",
        rel: "noopener noreferrer",
        className: ne,
        title: x.name
    }, G, {

    href: x.url,
    onClick: function(e) {

        return T(x, e)
    }
}), x.name), ee] : [c.createElement("span", {

key: "view",
className: ne,
onClick: function(e) {

    return T(x, e)
},
title: x.name
}, x.name), ee],
re = M ? c.createElement("a", {

    href: x.url  ||  x.thumbUrl,
    target: "_blank",
    rel: "noopener noreferrer",
    style: x.url  ||  x.thumbUrl ? void 0 : {

        pointerEvents: "none",
        opacity: .5
    },
onClick: function(e) {

    return T(x, e)
},
title: y.previewFile
}, c.createElement(d.default, null)) : null,
ae = "picture-card"   == =  w  &&  "uploading"  ! ==   x.status  &&  c.createElement("span", {

    className: "".concat(b, "-list-item-actions")
}, re, "done"   == =  x.status  &&  Q, J);
$ = x.response  &&  "string"  ==  typeof x.response ? x.response : (null   == =  (r = x.error)  ||  void 0   == =  r ? void 0 : r.statusText)  ||  (null   == =  (a = x.error)  ||  void 0   == =  a ? void 0 : a.message)  ||  y.uploadError;
var oe = c.createElement("span", {

    className: B
}, H, te),
ie = c.createElement("div", {

    className: Z
}, c.createElement("div", {

className: "".concat(b, "-list-item-info")
}, oe), ae, W  &&  c.createElement(s.default, {

motionName: "fade",
visible: "uploading"   == =  x.status
}, (function(e) {

var n = e.className,
t = "percent" in x ? c.createElement(h.default, (0, o.default)({
}, O, {

type: "line",
percent: x.percent
})) : null;
return c.createElement("div", {

    className: (0, u.default)("".concat(b, "-list-item-progress"), n)
}, t)
}))),
le = (0, u.default)("".concat(b, "-list-").concat(w, "-container"), g),
ce = "error"   == =  x.status ? c.createElement(m.default, {

    title: $,
    getPopupContainer: function(e) {

        return e.parentNode
    }
}, ie) : ie;
return c.createElement("div", {

    className: le,
    style: v,
    ref: n
}, P ? P(ce, x, k) : ce)
}));
n.default = b
}

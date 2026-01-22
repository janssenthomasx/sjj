/**
 * Module: module_386706
 * Original ID: 386706
 */

(e, n) => {

    "use strict";

    function t(e, n) {

        var t = Object.keys(e);
        if (Object.getOwnPropertySymbols) {

            var r = Object.getOwnPropertySymbols(e);
            n  &&  (r = r.filter((function(n) {

                return Object.getOwnPropertyDescriptor(e, n).enumerable
            }))),
        t.push.apply(t, r)
    }
return t
}

function r(e) {

    for (var n = 1; n < arguments.length; n++) {

        var r = null  !=  arguments[n] ? arguments[n] : {
        };
    n % 2 ? t(Object(r), !0).forEach((function(n) {

        o(e, n, r[n])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : t(Object(r)).forEach((function(n) {

    Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n))
}))
}
return e
}

function a(e) {

    return a = "function"  ==  typeof Symbol  &&  "symbol"  ==  typeof Symbol.iterator ? function(e) {

        return typeof e
    } : function(e) {

    return e  &&  "function"  ==  typeof Symbol  &&  e.constructor   == =  Symbol  &&  e  ! ==   Symbol.prototype ? "symbol" : typeof e
},
a(e)
}

function o(e, n, t) {

    return n in e ? Object.defineProperty(e, n, {

        value: t,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[n] = t,
e
}
var i;
Object.defineProperty(n, "__esModule", {

    value: !0
}),
n.alignElement = ie,
n.alignPoint = function(e, n, t) {

    var a,
    o,
    i = X.getDocument(e),
    l = i.defaultView  ||  i.parentWindow,
    c = X.getWindowScrollLeft(l),
    s = X.getWindowScrollTop(l),
    u = X.viewportWidth(l),
    d = X.viewportHeight(l);
    a = "pageX" in n ? n.pageX : c + n.clientX;
    o = "pageY" in n ? n.pageY : s + n.clientY;
    var f = {

        left: a,
        top: o,
        width: 0,
        height: 0
    },
p = a  >=  0  &&  a  <=  c + u  &&  o  >=  0  &&  o  <=  s + d,
m = [t.points[0],
    "cc"];
return oe(e, f, r(r({
}, t), {
}, {

points: m
}), p)
},
n.default = void 0;
var l = {

    Webkit: "-webkit-",
    Moz: "-moz-",
    ms: "-ms-",
    O: "-o-"
};

function c() {

    if (void 0  ! ==   i) return i;
    i = "";
    var e = document.createElement("p").style;
    for (var n in l) n + "Transform" in e  &&  (i = n);
    return i
}

function s() {

    return c() ? "".concat(c(), "TransitionProperty") : "transitionProperty"
}

function u() {

    return c() ? "".concat(c(), "Transform") : "transform"
}

function d(e, n) {

    var t = s();
    t  &&  (e.style[t] = n, "transitionProperty"  ! ==   t  &&  (e.style.transitionProperty = n))
}

function f(e, n) {

    var t = u();
    t  &&  (e.style[t] = n, "transform"  ! ==   t  &&  (e.style.transform = n))
}
var p,
m = /matrix\((.*)\)/,
h = /matrix3d\((.*)\)/;

function b(e) {

    var n = e.style.display;
    e.style.display = "none",
    e.offsetHeight,
    e.style.display = n
}

function g(e, n, t) {

    var r = t;
    if ("object"  ! ==   a(n)) return void 0  ! ==   r ? ("number"  ==  typeof r  &&  (r = "".concat(r, "px")), void(e.style[n] = r)) : p(e, n);
    for (var o in n) n.hasOwnProperty(o)  &&  g(e, o, n[o])
}

function v(e, n) {

    var t = e["page".concat(n ? "Y" : "X", "Offset")],
    r = "scroll".concat(n ? "Top" : "Left");
    if ("number"  !=  typeof t) {

        var a = e.document;
        "number"  !=  typeof(t = a.documentElement[r])  &&  (t = a.body[r])
    }
return t
}

function y(e) {

    return v(e)
}

function w(e) {

    return v(e, !0)
}

function x(e) {

    var n = function(e) {

        var n,
        t,
        r,
        a = e.ownerDocument,
        o = a.body,
        i = a  &&  a.documentElement;
        return n = e.getBoundingClientRect(),
        t = Math.floor(n.left),
        r = Math.floor(n.top),
        {

            left: t  -=  i.clientLeft  ||  o.clientLeft  ||  0,
            top: r  -=  i.clientTop  ||  o.clientTop  ||  0
        }
}(e),
t = e.ownerDocument,
r = t.defaultView  ||  t.parentWindow;
return n.left  +=  y(r),
n.top  +=  w(r),
n
}

function k(e) {

    return null  !=  e  &&  e  ==  e.window
}

function O(e) {

    return k(e) ? e.document : 9   == =  e.nodeType ? e : e.ownerDocument
}
var E = new RegExp("^(".concat(/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source, ")(?!px)[a-z%]+$"), "i"),
C = /^(top|right|bottom|left)$/,
P = "currentStyle",
_ = "runtimeStyle",
M = "left";

function j(e, n) {

    return "left"   == =  e ? n.useCssRight ? "right" : e : n.useCssBottom ? "bottom" : e
}

function S(e) {

    return "left"   == =  e ? "right" : "right"   == =  e ? "left" : "top"   == =  e ? "bottom" : "bottom"   == =  e ? "top" : void 0
}

function N(e, n, t) {

    "static"   == =  g(e, "position")  &&  (e.style.position = "relative");
    var r = -999,
    a = -999,
    o = j("left", t),
    i = j("top", t),
    l = S(o),
    c = S(i);
    "left"  ! ==   o  &&  (r = 999),
    "top"  ! ==   i  &&  (a = 999);
    var u,
    f = "",
    p = x(e);
    ("left" in n  ||  "top" in n)  &&  (f = (u = e).style.transitionProperty  ||  u.style[s()]  ||  "", d(e, "none")),
    "left" in n  &&  (e.style[l] = "", e.style[o] = "".concat(r, "px")),
    "top" in n  &&  (e.style[c] = "", e.style[i] = "".concat(a, "px")),
    b(e);
    var m = x(e),
    h = {
    };
for (var v in n)
if (n.hasOwnProperty(v)) {

    var y = j(v, t),
    w = "left"   == =  v ? r : a,
    k = p[v] - m[v];
    h[y] = y   == =  v ? w + k : w - k
}
g(e, h),
b(e),
("left" in n  ||  "top" in n)  &&  d(e, f);
var O = {
};
for (var E in n)
if (n.hasOwnProperty(E)) {

    var C = j(E, t),
    P = n[E] - p[E];
    O[C] = E   == =  C ? h[C] + P : h[C] - P
}
g(e, O)
}

function I(e, n) {

    var t = x(e),
    r = function(e) {

        var n = window.getComputedStyle(e, null),
        t = n.getPropertyValue("transform")  ||  n.getPropertyValue(u());
        if (t  &&  "none"  ! ==   t) {

            var r = t.replace(/[^0-9\-., ]/g, "").split(", ");
            return {

                x: parseFloat(r[12]  ||  r[4], 0),
                y: parseFloat(r[13]  ||  r[5], 0)
            }
    }
return {

    x: 0,
    y: 0
}
}(e),
a = {

    x: r.x,
    y: r.y
};
"left" in n  &&  (a.x = r.x + n.left - t.left),
"top" in n  &&  (a.y = r.y + n.top - t.top),
function(e, n) {

    var t = window.getComputedStyle(e, null),
    r = t.getPropertyValue("transform")  ||  t.getPropertyValue(u());
    if (r  &&  "none"  ! ==   r) {

        var a,
        o = r.match(m);
        o ? ((a = (o = o[1]).split(", ").map((function(e) {

            return parseFloat(e, 10)
        })))[4] = n.x, a[5] = n.y, f(e, "matrix(".concat(a.join(", "), ")"))) : ((a = r.match(h)[1].split(", ").map((function(e) {

        return parseFloat(e, 10)
    })))[12] = n.x, a[13] = n.y, f(e, "matrix3d(".concat(a.join(", "), ")")))
} else f(e, "translateX(".concat(n.x, "px) translateY(").concat(n.y, "px) translateZ(0)"))
}(e, a)
}

function T(e, n) {

    for (var t = 0; t < e.length; t++) n(e[t])
}

function D(e) {

    return "border-box"   == =  p(e, "boxSizing")
}
"undefined"  !=  typeof window  &&  (p = window.getComputedStyle ? function(e, n, t) {

    var r = t,
    a = "",
    o = O(e);
    return (r = r  ||  o.defaultView.getComputedStyle(e, null))  &&  (a = r.getPropertyValue(n)  ||  r[n]), a
} : function(e, n) {

var t = e[P]  &&  e[P][n];
if (E.test(t)  &&  !C.test(n)) {

    var r = e.style,
    a = r[M],
    o = e[_][M];
    e[_][M] = e[P][M], r[M] = "fontSize"   == =  n ? "1em" : t  ||  0, t = r.pixelLeft + "px", r[M] = a, e[_][M] = o
}
return ""   == =  t ? "auto" : t
});
var R = ["margin",
    "border",
    "padding"],
z = -1,
A = 2,
W = 1;

function L(e, n, t) {

    var r,
    a,
    o,
    i = 0;
    for (a = 0; a < n.length; a++)
    if (r = n[a])
    for (o = 0; o < t.length; o++) {

        var l = void 0;
        l = "border"   == =  r ? "".concat(r).concat(t[o], "Width") : r + t[o],
        i  +=  parseFloat(p(e, l))  ||  0
    }
return i
}
var F = {

    getParent: function(e) {

        var n = e;
        do {

            n = 11   == =  n.nodeType  &&  n.host ? n.host : n.parentNode
        } while (n  &&  1  ! ==   n.nodeType  &&  9  ! ==   n.nodeType);
    return n
}
};

function B(e, n, t) {

    var r = t;
    if (k(e)) return "width"   == =  n ? F.viewportWidth(e) : F.viewportHeight(e);
    if (9   == =  e.nodeType) return "width"   == =  n ? F.docWidth(e) : F.docHeight(e);
    var a = "width"   == =  n ? ["Left",
        "Right"] : ["Top",
        "Bottom"],
    o = "width"   == =  n ? Math.floor(e.getBoundingClientRect().width) : Math.floor(e.getBoundingClientRect().height),
    i = D(e),
    l = 0;
    (null  ==  o  ||  o  <=  0)  &&  (o = void 0, (null  ==  (l = p(e, n))  ||  Number(l) < 0)  &&  (l = e.style[n]  ||  0), l = Math.floor(parseFloat(l))  ||  0),
    void 0   == =  r  &&  (r = i ? W : z);
    var c = void 0  ! ==   o  ||  i,
    s = o  ||  l;
    return r   == =  z ? c ? s - L(e, ["border", "padding"], a) : l : c ? r   == =  W ? s : s + (r   == =  A ? -L(e, ["border"], a) : L(e, ["margin"], a)) : l + L(e, R.slice(r), a)
}
T(["Width", "Height"], (function(e) {

    F["doc".concat(e)] = function(n) {

        var t = n.document;
        return Math.max(t.documentElement["scroll".concat(e)], t.body["scroll".concat(e)], F["viewport".concat(e)](t))
    }, F["viewport".concat(e)] = function(n) {

    var t = "client".concat(e),
    r = n.document,
    a = r.body,
    o = r.documentElement[t];
    return "CSS1Compat"   == =  r.compatMode  &&  o  ||  a  &&  a[t]  ||  o
}
}));
var U = {

    position: "absolute",
    visibility: "hidden",
    display: "block"
};

function H() {

    for (var e = arguments.length, n = new Array(e), t = 0; t < e; t++) n[t] = arguments[t];
    var r,
    a = n[0];
    return 0  ! ==   a.offsetWidth ? r = B.apply(void 0, n) : function(e, n, t) {

        var r,
        a = {
        },
    o = e.style;
    for (r in n) n.hasOwnProperty(r)  &&  (a[r] = o[r], o[r] = n[r]);
    for (r in t.call(e), n) n.hasOwnProperty(r)  &&  (o[r] = a[r])
}(a, U, (function() {

r = B.apply(void 0, n)
})),
r
}

function Y(e, n) {

    for (var t in n) n.hasOwnProperty(t)  &&  (e[t] = n[t]);
    return e
}
T(["width", "height"], (function(e) {

    var n = e.charAt(0).toUpperCase() + e.slice(1);
    F["outer".concat(n)] = function(n, t) {

        return n  &&  H(n, e, t ? 0 : W)
    };
var t = "width"   == =  e ? ["Left", "Right"] : ["Top", "Bottom"];
F[e] = function(n, r) {

    var a = r;
    return void 0  ! ==   a ? n ? (D(n)  &&  (a  +=  L(n, ["padding", "border"], t)), g(n, e, a)) : void 0 : n  &&  H(n, e, z)
}
}));
var X = {

    getWindow: function(e) {

        if (e  &&  e.document  &&  e.setTimeout) return e;
        var n = e.ownerDocument  ||  e;
        return n.defaultView  ||  n.parentWindow
    },
getDocument: O,
offset: function(e, n, t) {

    if (void 0   == =  n) return x(e);
    ! function(e, n, t) {

        if (t.ignoreShake) {

            var r = x(e),
            a = r.left.toFixed(0),
            o = r.top.toFixed(0),
            i = n.left.toFixed(0),
            l = n.top.toFixed(0);
            if (a   == =  i  &&  o   == =  l) return
        }
    t.useCssRight  ||  t.useCssBottom ? N(e, n, t) : t.useCssTransform  &&  u() in document.body.style ? I(e, n) : N(e, n, t)
}(e, n, t  ||  {
})
},
isWindow: k,
each: T,
css: g,
clone: function(e) {

    var n,
    t = {
    };
for (n in e) e.hasOwnProperty(n)  &&  (t[n] = e[n]);
if (e.overflow)
for (n in e) e.hasOwnProperty(n)  &&  (t.overflow[n] = e.overflow[n]);
return t
},
mix: Y,
getWindowScrollLeft: function(e) {

    return y(e)
},
getWindowScrollTop: function(e) {

    return w(e)
},
merge: function() {

    for (var e = {
    }, n = 0; n < arguments.length; n++) X.mix(e, n < 0  ||  arguments.length  <=  n ? void 0 : arguments[n]);
return e
},
viewportWidth: 0,
viewportHeight: 0
};
Y(X, F);
var q = X.getParent;

function V(e) {

    if (X.isWindow(e)  ||  9   == =  e.nodeType) return null;
    var n,
    t = X.getDocument(e).body,
    r = X.css(e, "position");
    if (!("fixed"   == =  r  ||  "absolute"   == =  r)) return "html"   == =  e.nodeName.toLowerCase() ? null : q(e);
    for (n = q(e); n  &&  n  ! ==   t  &&  9  ! ==   n.nodeType; n = q(n))
    if ("static"  ! ==   (r = X.css(n, "position"))) return n;
    return null
}
var K = X.getParent;

function $(e, n) {

    for (var t = {

        left: 0,
        right: 1 / 0,
        top: 0,
        bottom: 1 / 0
    }, r = V(e), a = X.getDocument(e), o = a.defaultView  ||  a.parentWindow, i = a.body, l = a.documentElement; r;) {

    if (-1  ! ==   navigator.userAgent.indexOf("MSIE")  &&  0   == =  r.clientWidth  ||  r   == =  i  ||  r   == =  l  ||  "visible"   == =  X.css(r, "overflow")) {

        if (r   == =  i  ||  r   == =  l) break
    } else {

    var c = X.offset(r);
    c.left  +=  r.clientLeft,
    c.top  +=  r.clientTop,
    t.top = Math.max(t.top, c.top),
    t.right = Math.min(t.right, c.left + r.clientWidth),
    t.bottom = Math.min(t.bottom, c.top + r.clientHeight),
    t.left = Math.max(t.left, c.left)
}
r = V(r)
}
var s = null;
X.isWindow(e)  ||  9   == =  e.nodeType  ||  (s = e.style.position, "absolute"   == =  X.css(e, "position")  &&  (e.style.position = "fixed"));
var u = X.getWindowScrollLeft(o),
d = X.getWindowScrollTop(o),
f = X.viewportWidth(o),
p = X.viewportHeight(o),
m = l.scrollWidth,
h = l.scrollHeight,
b = window.getComputedStyle(i);
if ("hidden"   == =  b.overflowX  &&  (m = o.innerWidth), "hidden"   == =  b.overflowY  &&  (h = o.innerHeight), e.style  &&  (e.style.position = s), n  ||  function(e) {

    if (X.isWindow(e)  ||  9   == =  e.nodeType) return !1;
    var n = X.getDocument(e),
    t = n.body,
    r = null;
    for (r = K(e); r  &&  r  ! ==   t  &&  r  ! ==   n; r = K(r))
    if ("fixed"   == =  X.css(r, "position")) return !0;
    return !1
}(e)) t.left = Math.max(t.left, u),
t.top = Math.max(t.top, d),
t.right = Math.min(t.right, u + f),
t.bottom = Math.min(t.bottom, d + p);
else {

    var g = Math.max(m, u + f);
    t.right = Math.min(t.right, g);
    var v = Math.max(h, d + p);
    t.bottom = Math.min(t.bottom, v)
}
return t.top  >=  0  &&  t.left  >=  0  &&  t.bottom > t.top  &&  t.right > t.left ? t : null
}

function Z(e) {

    var n,
    t,
    r;
    if (X.isWindow(e)  ||  9   == =  e.nodeType) {

        var a = X.getWindow(e);
        n = {

            left: X.getWindowScrollLeft(a),
            top: X.getWindowScrollTop(a)
        },
    t = X.viewportWidth(a),
    r = X.viewportHeight(a)
} else n = X.offset(e),
t = X.outerWidth(e),
r = X.outerHeight(e);
return n.width = t,
n.height = r,
n
}

function G(e, n) {

    var t = n.charAt(0),
    r = n.charAt(1),
    a = e.width,
    o = e.height,
    i = e.left,
    l = e.top;
    return "c"   == =  t ? l  +=  o / 2 : "b"   == =  t  &&  (l  +=  o),
    "c"   == =  r ? i  +=  a / 2 : "r"   == =  r  &&  (i  +=  a),
    {

        left: i,
        top: l
    }
}

function J(e, n, t, r, a) {

    var o = G(n, t[1]),
    i = G(e, t[0]),
    l = [i.left - o.left,
        i.top - o.top];
    return {

        left: Math.round(e.left - l[0] + r[0] - a[0]),
        top: Math.round(e.top - l[1] + r[1] - a[1])
    }
}

function Q(e, n, t) {

    return e.left < t.left  ||  e.left + n.width > t.right
}

function ee(e, n, t) {

    return e.top < t.top  ||  e.top + n.height > t.bottom
}

function ne(e, n, t) {

    var r = [];
    return X.each(e, (function(e) {

        r.push(e.replace(n, (function(e) {

            return t[e]
        })))
})),
r
}

function te(e, n) {

    return e[n] = -e[n],
    e
}

function re(e, n) {

    return (/%$/.test(e) ? parseInt(e.substring(0, e.length - 1), 10) / 100 * n : parseInt(e, 10))  ||  0
}

function ae(e, n) {

    e[0] = re(e[0], n.width),
    e[1] = re(e[1], n.height)
}

function oe(e, n, t, r) {

    var a = t.points,
    o = t.offset  ||  [0,
        0],
    i = t.targetOffset  ||  [0,
        0],
    l = t.overflow,
    c = t.source  ||  e;
    o = [].concat(o),
    i = [].concat(i);
    var s = {
    },
u = 0,
d = $(c, !(!(l = l  ||  {
})  ||  !l.alwaysByViewport)),
f = Z(c);
ae(o, f),
ae(i, n);
var p = J(f, n, a, o, i),
m = X.merge(f, p);
if (d  &&  (l.adjustX  ||  l.adjustY)  &&  r) {

    if (l.adjustX  &&  Q(p, f, d)) {

        var h = ne(a, /[lr]/gi, {

            l: "r",
            r: "l"
        }),
    b = te(o, 0),
    g = te(i, 0);
    (function(e, n, t) {

        return e.left > t.right  ||  e.left + n.width < t.left
    })(J(f, n, h, b, g), f, d)  ||  (u = 1, a = h, o = b, i = g)
}
if (l.adjustY  &&  ee(p, f, d)) {

    var v = ne(a, /[tb]/gi, {

        t: "b",
        b: "t"
    }),
y = te(o, 1),
w = te(i, 1);
(function(e, n, t) {

    return e.top > t.bottom  ||  e.top + n.height < t.top
})(J(f, n, v, y, w), f, d)  ||  (u = 1, a = v, o = y, i = w)
}
u  &&  (p = J(f, n, a, o, i), X.mix(m, p));
var x = Q(p, f, d),
k = ee(p, f, d);
if (x  ||  k) {

    var O = a;
    x  &&  (O = ne(a, /[lr]/gi, {

        l: "r",
        r: "l"
    })),
k  &&  (O = ne(a, /[tb]/gi, {

    t: "b",
    b: "t"
})),
a = O,
o = t.offset  ||  [0,
    0],
i = t.targetOffset  ||  [0,
    0]
}
s.adjustX = l.adjustX  &&  x,
s.adjustY = l.adjustY  &&  k,
(s.adjustX  ||  s.adjustY)  &&  (m = function(e, n, t, r) {

    var a = X.clone(e),
    o = {

        width: n.width,
        height: n.height
    };
return r.adjustX  &&  a.left < t.left  &&  (a.left = t.left), r.resizeWidth  &&  a.left  >=  t.left  &&  a.left + o.width > t.right  &&  (o.width  -=  a.left + o.width - t.right), r.adjustX  &&  a.left + o.width > t.right  &&  (a.left = Math.max(t.right - o.width, t.left)), r.adjustY  &&  a.top < t.top  &&  (a.top = t.top), r.resizeHeight  &&  a.top  >=  t.top  &&  a.top + o.height > t.bottom  &&  (o.height  -=  a.top + o.height - t.bottom), r.adjustY  &&  a.top + o.height > t.bottom  &&  (a.top = Math.max(t.bottom - o.height, t.top)), X.mix(a, o)
}(p, f, d, s))
}
return m.width  ! ==   f.width  &&  X.css(c, "width", X.width(c) + m.width - f.width),
m.height  ! ==   f.height  &&  X.css(c, "height", X.height(c) + m.height - f.height),
X.offset(c, {

    left: m.left,
    top: m.top
}, {

useCssRight: t.useCssRight,
useCssBottom: t.useCssBottom,
useCssTransform: t.useCssTransform,
ignoreShake: t.ignoreShake
}),
{

    points: a,
    offset: o,
    targetOffset: i,
    overflow: s
}
}

function ie(e, n, t) {

    var r = t.target  ||  n,
    a = Z(r),
    o = ! function(e, n) {

        var t = $(e, n),
        r = Z(e);
        return !t  ||  r.left + r.width  <=  t.left  ||  r.top + r.height  <=  t.top  ||  r.left  >=  t.right  ||  r.top  >=  t.bottom
    }(r, t.overflow  &&  t.overflow.alwaysByViewport);
return oe(e, a, t, o)
}
ie.__getOffsetParent = V,
ie.__getVisibleRectForElement = $;
n.default = ie
}

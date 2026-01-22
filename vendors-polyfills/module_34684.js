/**
 * Module: module_34684
 * Original ID: 34684
 */

function(e, n, t) {

    var r,
    a,
    o,
    i = t(194243);
    /*!
    * Cropper.js v1.0.0-rc.3
    * https://github.com/fengyuanchen/cropperjs
    *
    * Copyright (c) 2017 Fengyuan Chen
    * Released under the MIT license
    *
    * Date: 2017-07-07T12:56:42.462Z
    */
    o = function() {

        "use strict";
        var e = {

            viewMode: 0,
            dragMode: "crop",
            aspectRatio: NaN,
            data: null,
            preview: "",
            responsive: !0,
            restore: !0,
            checkCrossOrigin: !0,
            checkOrientation: !0,
            modal: !0,
            guides: !0,
            center: !0,
            highlight: !0,
            background: !0,
            autoCrop: !0,
            autoCropArea: .8,
            movable: !0,
            rotatable: !0,
            scalable: !0,
            zoomable: !0,
            zoomOnTouch: !0,
            zoomOnWheel: !0,
            wheelZoomRatio: .1,
            cropBoxMovable: !0,
            cropBoxResizable: !0,
            toggleDragModeOnDblclick: !0,
            minCanvasWidth: 0,
            minCanvasHeight: 0,
            minCropBoxWidth: 0,
            minCropBoxHeight: 0,
            minContainerWidth: 200,
            minContainerHeight: 100,
            ready: null,
            cropstart: null,
            cropmove: null,
            cropend: null,
            crop: null,
            zoom: null
        },
    n = "function"  ==  typeof Symbol  &&  "symbol"   == =  i(Symbol.iterator) ? function(e) {

        return i(e)
    } : function(e) {

    return e  &&  "function"  ==  typeof Symbol  &&  e.constructor   == =  Symbol  &&  e  ! ==   Symbol.prototype ? "symbol" : i(e)
},
t = function() {

    function e(e, n) {

        for (var t = 0; t < n.length; t++) {

            var r = n[t];
            r.enumerable = r.enumerable  ||  !1,
            r.configurable = !0,
            "value" in r  &&  (r.writable = !0),
            Object.defineProperty(e, r.key, r)
        }
}
return function(n, t, r) {

    return t  &&  e(n.prototype, t),
    r  &&  e(n, r),
    n
}
}(),
r = /^data:.*,
/,
a = /([a-z\d])([A-Z])/g,
o = /^(https?:)\/\/([^:/?#]+):?(\d*)/i,
l = /\s+/,
c = /^(width|height|left|top|marginLeft|marginTop)$/,
s = /^\s+(.*)\s+$/,
u = "undefined"  !=  typeof window ? window.navigator : null,
d = u  &&  /(Macintosh|iPhone|iPod|iPad).*AppleWebKit/i.test(u.userAgent),
f = Object.prototype,
p = f.toString,
m = f.hasOwnProperty,
h = (Array.prototype.slice, String.fromCharCode);

function b(e) {

    return p.call(e).slice(8, -1).toLowerCase()
}

function g(e) {

    return "number"  ==  typeof e  &&  !isNaN(e)
}

function v(e) {

    return void 0   == =  e
}

function y(e) {

    return "object"   == =  (void 0   == =  e ? "undefined" : n(e))  &&  null  ! ==   e
}

function w(e) {

    if (!y(e)) return !1;
    try {

        var n = e.constructor,
        t = n.prototype;
        return n  &&  t  &&  m.call(t, "isPrototypeOf")
    } catch (e) {

    return !1
}
}

function x(e) {

    return "function"   == =  b(e)
}

function k(e) {

    return "string"  ==  typeof e  &&  (e = e.trim ? e.trim() : e.replace(s, "$1")),
    e
}

function O(e, n) {

    if (e  &&  x(n)) {

        var t = void 0;
        if (a = e, (Array.isArray ? Array.isArray(a) : "array"   == =  b(a))  ||  g(e.length)) {

            var r = e.length;
            for (t = 0; t < r  &&  !1  ! ==   n.call(e, e[t], t, e); t++);
        } else y(e)  &&  Object.keys(e).forEach((function(t) {

        n.call(e, e[t], t, e)
    }))
}
var a;
return e
}

function E(e) {

    for (var n = arguments.length, t = Array(n > 1 ? n - 1 : 0), r = 1; r < n; r++) t[r - 1] = arguments[r];
    if (y(e)  &&  t.length > 0) {

        if (Object.assign) return Object.assign.apply(Object, [e].concat(t));
        t.forEach((function(n) {

            y(n)  &&  Object.keys(n).forEach((function(t) {

                e[t] = n[t]
            }))
    }))
}
return e
}

function C(e, n) {

    for (var t = arguments.length, r = Array(t > 2 ? t - 2 : 0), a = 2; a < t; a++) r[a - 2] = arguments[a];
    return function() {

        for (var t = arguments.length, a = Array(t), o = 0; o < t; o++) a[o] = arguments[o];
        return e.apply(n, r.concat(a))
    }
}

function P(e, n) {

    var t = e.style;
    O(n, (function(e, n) {

        c.test(n)  &&  g(e)  &&  (e  +=  "px"), t[n] = e
    }))
}

function _(e, n) {

    if (n)
    if (g(e.length)) O(e, (function(e) {

        _(e, n)
    }));
else if (e.classList) e.classList.add(n);
else {

    var t = k(e.className);
    t ? t.indexOf(n) < 0  &&  (e.className = t + " " + n) : e.className = n
}
}

function M(e, n) {

    n  &&  (g(e.length) ? O(e, (function(e) {

        M(e, n)
    })) : e.classList ? e.classList.remove(n) : e.className.indexOf(n)  >=  0  &&  (e.className = e.className.replace(n, "")))
}

function j(e, n, t) {

    n  &&  (g(e.length) ? O(e, (function(e) {

        j(e, n, t)
    })) : t ? _(e, n) : M(e, n))
}

function S(e) {

    return e.replace(a, "$1-$2").toLowerCase()
}

function N(e, n) {

    return y(e[n]) ? e[n] : e.dataset ? e.dataset[n] : e.getAttribute("data-" + S(n))
}

function I(e, n, t) {

    y(t) ? e[n] = t : e.dataset ? e.dataset[n] = t : e.setAttribute("data-" + S(n), t)
}

function T(e, n) {

    if (y(e[n])) delete e[n];
    else if (e.dataset) try {

        delete e.dataset[n]
    } catch (t) {

    e.dataset[n] = null
} else e.removeAttribute("data-" + S(n))
}

function D(e, n, t) {

    var r = k(n).split(l);
    r.length > 1 ? O(r, (function(n) {

        D(e, n, t)
    })) : e.removeEventListener ? e.removeEventListener(n, t, !1) : e.detachEvent  &&  e.detachEvent("on" + n, t)
}

function R(e, n, t, r) {

    var a = k(n).split(l),
    o = t;
    a.length > 1 ? O(a, (function(n) {

        R(e, n, t)
    })) : (r  &&  (t = function() {

    for (var r = arguments.length, a = Array(r), i = 0; i < r; i++) a[i] = arguments[i];
    return D(e, n, t), o.apply(e, a)
}), e.addEventListener ? e.addEventListener(n, t, !1) : e.attachEvent  &&  e.attachEvent("on" + n, t))
}

function z(e, n, t) {

    if (e.dispatchEvent) {

        var r = void 0;
        return x(Event)  &&  x(CustomEvent) ? r = v(t) ? new Event(n, {

            bubbles: !0,
            cancelable: !0
        }) : new CustomEvent(n, {

        detail: t,
        bubbles: !0,
        cancelable: !0
    }) : v(t) ? (r = document.createEvent("Event")).initEvent(n, !0, !0) : (r = document.createEvent("CustomEvent")).initCustomEvent(n, !0, !0, t),
e.dispatchEvent(r)
}
return !e.fireEvent  ||  e.fireEvent("on" + n)
}

function A(e) {

    var n = e  ||  window.event;
    if (n.target  ||  (n.target = n.srcElement  ||  document), !g(n.pageX)  &&  g(n.clientX)) {

        var t = e.target.ownerDocument  ||  document,
        r = t.documentElement,
        a = t.body;
        n.pageX = n.clientX + ((r  &&  r.scrollLeft  ||  a  &&  a.scrollLeft  ||  0) - (r  &&  r.clientLeft  ||  a  &&  a.clientLeft  ||  0)),
        n.pageY = n.clientY + ((r  &&  r.scrollTop  ||  a  &&  a.scrollTop  ||  0) - (r  &&  r.clientTop  ||  a  &&  a.clientTop  ||  0))
    }
return n
}

function W(e) {

    var n = document.documentElement,
    t = e.getBoundingClientRect();
    return {

        left: t.left + ((window.scrollX  ||  n  &&  n.scrollLeft  ||  0) - (n  &&  n.clientLeft  ||  0)),
        top: t.top + ((window.scrollY  ||  n  &&  n.scrollTop  ||  0) - (n  &&  n.clientTop  ||  0))
    }
}

function L(e, n) {

    return e.getElementsByTagName(n)
}

function F(e, n) {

    return e.getElementsByClassName ? e.getElementsByClassName(n) : e.querySelectorAll("." + n)
}

function B(e) {

    return document.createElement(e)
}

function U(e, n) {

    e.appendChild(n)
}

function H(e) {

    e.parentNode  &&  e.parentNode.removeChild(e)
}

function Y(e) {

    var n = e.match(o);
    return n  &&  (n[1]  ! ==   location.protocol  ||  n[2]  ! ==   location.hostname  ||  n[3]  ! ==   location.port)
}

function X(e) {

    var n = "timestamp=" + (new Date).getTime();
    return e + (-1   == =  e.indexOf("?") ? "?" : "&") + n
}

function q(e) {

    var n = [],
    t = e.translateX,
    r = e.translateY,
    a = e.rotate,
    o = e.scaleX,
    i = e.scaleY;
    g(t)  &&  0  ! ==   t  &&  n.push("translateX(" + t + "px)"),
    g(r)  &&  0  ! ==   r  &&  n.push("translateY(" + r + "px)"),
    g(a)  &&  0  ! ==   a  &&  n.push("rotate(" + a + "deg)"),
    g(o)  &&  1  ! ==   o  &&  n.push("scaleX(" + o + ")"),
    g(i)  &&  1  ! ==   i  &&  n.push("scaleY(" + i + ")");
    var l = n.length ? n.join(" ") : "none";
    return {

        WebkitTransform: l,
        msTransform: l,
        transform: l
    }
}

function V(e, n) {

    var t = Math.abs(e.degree) % 180,
    r = (t > 90 ? 180 - t : t) * Math.PI / 180,
    a = Math.sin(r),
    o = Math.cos(r),
    i = e.width,
    l = e.height,
    c = e.aspectRatio,
    s = void 0,
    u = void 0;
    return n ? u = (s = i / (o + a / c)) / c : (s = i * o + l * a, u = i * a + l * o),
    {

        width: s,
        height: u
    }
}

function K(e, n, t) {

    var r = B("canvas"),
    a = r.getContext("2d"),
    o = 0,
    i = 0,
    l = n.naturalWidth,
    c = n.naturalHeight,
    s = n.rotate,
    u = n.scaleX,
    d = n.scaleY,
    f = g(u)  &&  g(d)  &&  (1  ! ==   u  ||  1  ! ==   d),
    p = g(s)  &&  0  ! ==   s,
    m = p  ||  f,
    h = l * Math.abs(u  ||  1),
    b = c * Math.abs(d  ||  1),
    v = void 0,
    y = void 0,
    w = void 0;
    return f  &&  (v = h / 2, y = b / 2),
    p  &&  (v = (h = (w = V({

        width: h,
        height: b,
        degree: s
    })).width) / 2, y = (b = w.height) / 2),
r.width = h,
r.height = b,
t.fillColor  &&  (a.fillStyle = t.fillColor, a.fillRect(0, 0, h, b)),
m  &&  (o = -l / 2, i = -c / 2, a.save(), a.translate(v, y)),
p  &&  a.rotate(s * Math.PI / 180),
f  &&  a.scale(u, d),
a.imageSmoothingEnabled = !!t.imageSmoothingEnabled,
t.imageSmoothingQuality  &&  (a.imageSmoothingQuality = t.imageSmoothingQuality),
a.drawImage(e, Math.floor(o), Math.floor(i), Math.floor(l), Math.floor(c)),
m  &&  a.restore(),
r
}

function $(e) {

    var n = new DataView(e),
    t = n.byteLength,
    r = void 0,
    a = void 0,
    o = void 0,
    i = void 0,
    l = void 0,
    c = void 0,
    s = void 0,
    u = void 0,
    f = void 0;
    if (255   == =  n.getUint8(0)  &&  216   == =  n.getUint8(1))
    for (u = 2; u < t;) {

        if (255   == =  n.getUint8(u)  &&  225   == =  n.getUint8(u + 1)) {

            c = u;
            break
        }
    u++
}
if (c  &&  (a = c + 10, "Exif"   == =  function(e, n, t) {

    var r = "",
    a = n;
    for (t  +=  n; a < t; a++) r  +=  h(e.getUint8(a));
    return r
}(n, c + 4, 4)  &&  ((i = 18761   == =  (l = n.getUint16(a)))  ||  19789   == =  l)  &&  42   == =  n.getUint16(a + 2, i)  &&  (o = n.getUint32(a + 4, i))  >=  8  &&  (s = a + o)), s)
for (t = n.getUint16(s, i), f = 0; f < t; f++)
if (u = s + 12 * f + 2, 274   == =  n.getUint16(u, i)) {

    u  +=  8,
    r = n.getUint16(u, i),
    d  &&  n.setUint16(u, 1, i);
    break
}
return r
}
var Z = {

    render: function() {

        var e = this;
        e.initContainer(),
        e.initCanvas(),
        e.initCropBox(),
        e.renderCanvas(),
        e.cropped  &&  e.renderCropBox()
    },
initContainer: function() {

    var e,
    n = this,
    t = n.options,
    r = n.element,
    a = n.container,
    o = n.cropper,
    i = "cropper-hidden";
    _(o, i),
    M(r, i),
    n.containerData = e = {

        width: Math.max(a.offsetWidth, Number(t.minContainerWidth)  ||  200),
        height: Math.max(a.offsetHeight, Number(t.minContainerHeight)  ||  100)
    },
P(o, {

    width: e.width,
    height: e.height
}),
_(r, i),
M(o, i)
},
initCanvas: function() {

    var e = this,
    n = e.options.viewMode,
    t = e.containerData,
    r = e.imageData,
    a = Math.abs(r.rotate) % 180  ==  90,
    o = a ? r.naturalHeight : r.naturalWidth,
    i = a ? r.naturalWidth : r.naturalHeight,
    l = o / i,
    c = t.width,
    s = t.height;
    t.height * l > t.width ? 3   == =  n ? c = t.height * l : s = t.width / l : 3   == =  n ? s = t.width / l : c = t.height * l;
    var u = {

        naturalWidth: o,
        naturalHeight: i,
        aspectRatio: l,
        width: c,
        height: s
    };
u.oldLeft = u.left = (t.width - c) / 2,
u.oldTop = u.top = (t.height - s) / 2,
e.canvasData = u,
e.limited = 1   == =  n  ||  2   == =  n,
e.limitCanvas(!0, !0),
e.initialImageData = E({
}, r),
e.initialCanvasData = E({
}, u)
},
limitCanvas: function(e, n) {

    var t = this,
    r = t.options,
    a = r.viewMode,
    o = t.containerData,
    i = t.canvasData,
    l = i.aspectRatio,
    c = t.cropBoxData,
    s = t.cropped  &&  c;
    if (e) {

        var u = Number(r.minCanvasWidth)  ||  0,
        d = Number(r.minCanvasHeight)  ||  0;
        a > 1 ? (u = Math.max(u, o.width), d = Math.max(d, o.height), 3   == =  a  &&  (d * l > u ? u = d * l : d = u / l)) : a > 0  &&  (u ? u = Math.max(u, s ? c.width : 0) : d ? d = Math.max(d, s ? c.height : 0) : s  &&  (u = c.width, (d = c.height) * l > u ? u = d * l : d = u / l)),
        u  &&  d ? d * l > u ? d = u / l : u = d * l : u ? d = u / l : d  &&  (u = d * l),
        i.minWidth = u,
        i.minHeight = d,
        i.maxWidth = 1 / 0,
        i.maxHeight = 1 / 0
    }
if (n)
if (a) {

    var f = o.width - i.width,
    p = o.height - i.height;
    i.minLeft = Math.min(0, f),
    i.minTop = Math.min(0, p),
    i.maxLeft = Math.max(0, f),
    i.maxTop = Math.max(0, p),
    s  &&  t.limited  &&  (i.minLeft = Math.min(c.left, c.left + (c.width - i.width)), i.minTop = Math.min(c.top, c.top + (c.height - i.height)), i.maxLeft = c.left, i.maxTop = c.top, 2   == =  a  &&  (i.width  >=  o.width  &&  (i.minLeft = Math.min(0, f), i.maxLeft = Math.max(0, f)), i.height  >=  o.height  &&  (i.minTop = Math.min(0, p), i.maxTop = Math.max(0, p))))
} else i.minLeft = -i.width,
i.minTop = -i.height,
i.maxLeft = o.width,
i.maxTop = o.height
},
renderCanvas: function(e) {

    var n = this,
    t = n.canvasData,
    r = n.imageData,
    a = r.rotate;
    if (n.rotated) {

        n.rotated = !1;
        var o = V({

            width: r.width,
            height: r.height,
            degree: a
        }),
    i = o.width / o.height,
    l = 1   == =  r.aspectRatio;
    if (l  ||  i  ! ==   t.aspectRatio) {

        if (t.left  -=  (o.width - t.width) / 2, t.top  -=  (o.height - t.height) / 2, t.width = o.width, t.height = o.height, t.aspectRatio = i, t.naturalWidth = r.naturalWidth, t.naturalHeight = r.naturalHeight, l  &&  a % 90  ||  a % 180) {

            var c = V({

                width: r.naturalWidth,
                height: r.naturalHeight,
                degree: a
            });
        t.naturalWidth = c.width,
        t.naturalHeight = c.height
    }
n.limitCanvas(!0, !1)
}
}(t.width > t.maxWidth  ||  t.width < t.minWidth)  &&  (t.left = t.oldLeft),
(t.height > t.maxHeight  ||  t.height < t.minHeight)  &&  (t.top = t.oldTop),
t.width = Math.min(Math.max(t.width, t.minWidth), t.maxWidth),
t.height = Math.min(Math.max(t.height, t.minHeight), t.maxHeight),
n.limitCanvas(!1, !0),
t.oldLeft = t.left = Math.min(Math.max(t.left, t.minLeft), t.maxLeft),
t.oldTop = t.top = Math.min(Math.max(t.top, t.minTop), t.maxTop),
P(n.canvas, E({

    width: t.width,
    height: t.height
}, q({

translateX: t.left,
translateY: t.top
}))),
n.renderImage(),
n.cropped  &&  n.limited  &&  n.limitCropBox(!0, !0),
e  &&  n.output()
},
renderImage: function(e) {

    var n = this,
    t = n.canvasData,
    r = n.imageData,
    a = void 0,
    o = void 0,
    i = void 0,
    l = void 0;
    r.rotate  &&  (a = {

        width: i = (o = V({

            width: t.width,
            height: t.height,
            degree: r.rotate,
            aspectRatio: r.aspectRatio
        }, !0)).width,
    height: l = o.height,
    left: (t.width - i) / 2,
    top: (t.height - l) / 2
}),
E(r, a  ||  {

    width: t.width,
    height: t.height,
    left: 0,
    top: 0
}),
P(n.image, E({

    width: r.width,
    height: r.height
}, q(E({

translateX: r.left,
translateY: r.top
}, r)))),
e  &&  n.output()
},
initCropBox: function() {

    var e = this,
    n = e.options,
    t = n.aspectRatio,
    r = Number(n.autoCropArea)  ||  .8,
    a = e.canvasData,
    o = {

        width: a.width,
        height: a.height
    };
t  &&  (a.height * t > a.width ? o.height = o.width / t : o.width = o.height * t),
e.cropBoxData = o,
e.limitCropBox(!0, !0),
o.width = Math.min(Math.max(o.width, o.minWidth), o.maxWidth),
o.height = Math.min(Math.max(o.height, o.minHeight), o.maxHeight),
o.width = Math.max(o.minWidth, o.width * r),
o.height = Math.max(o.minHeight, o.height * r),
o.oldLeft = o.left = a.left + (a.width - o.width) / 2,
o.oldTop = o.top = a.top + (a.height - o.height) / 2,
e.initialCropBoxData = E({
}, o)
},
limitCropBox: function(e, n) {

    var t = this,
    r = t.options,
    a = r.aspectRatio,
    o = t.containerData,
    i = t.canvasData,
    l = t.cropBoxData,
    c = t.limited;
    if (e) {

        var s = Number(r.minCropBoxWidth)  ||  0,
        u = Number(r.minCropBoxHeight)  ||  0,
        d = Math.min(o.width, c ? i.width : o.width),
        f = Math.min(o.height, c ? i.height : o.height);
        s = Math.min(s, o.width),
        u = Math.min(u, o.height),
        a  &&  (s  &&  u ? u * a > s ? u = s / a : s = u * a : s ? u = s / a : u  &&  (s = u * a), f * a > d ? f = d / a : d = f * a),
        l.minWidth = Math.min(s, d),
        l.minHeight = Math.min(u, f),
        l.maxWidth = d,
        l.maxHeight = f
    }
n  &&  (c ? (l.minLeft = Math.max(0, i.left), l.minTop = Math.max(0, i.top), l.maxLeft = Math.min(o.width, i.left + i.width) - l.width, l.maxTop = Math.min(o.height, i.top + i.height) - l.height) : (l.minLeft = 0, l.minTop = 0, l.maxLeft = o.width - l.width, l.maxTop = o.height - l.height))
},
renderCropBox: function() {

    var e = this,
    n = e.options,
    t = e.containerData,
    r = e.cropBoxData;
    (r.width > r.maxWidth  ||  r.width < r.minWidth)  &&  (r.left = r.oldLeft),
    (r.height > r.maxHeight  ||  r.height < r.minHeight)  &&  (r.top = r.oldTop),
    r.width = Math.min(Math.max(r.width, r.minWidth), r.maxWidth),
    r.height = Math.min(Math.max(r.height, r.minHeight), r.maxHeight),
    e.limitCropBox(!1, !0),
    r.oldLeft = r.left = Math.min(Math.max(r.left, r.minLeft), r.maxLeft),
    r.oldTop = r.top = Math.min(Math.max(r.top, r.minTop), r.maxTop),
    n.movable  &&  n.cropBoxMovable  &&  I(e.face, "action", r.width   == =  t.width  &&  r.height   == =  t.height ? "move" : "all"),
    P(e.cropBox, E({

        width: r.width,
        height: r.height
    }, q({

    translateX: r.left,
    translateY: r.top
}))),
e.cropped  &&  e.limited  &&  e.limitCanvas(!0, !0),
e.disabled  ||  e.output()
},
output: function() {

    var e = this;
    e.preview(),
    e.complete  &&  z(e.element, "crop", e.getData())
}
},
G = "preview",
J = {

    initPreview: function() {

        var e = this,
        n = e.options.preview,
        t = B("img"),
        r = e.crossOrigin,
        a = r ? e.crossOriginUrl : e.url;
        if (r  &&  (t.crossOrigin = r), t.src = a, U(e.viewBox, t), e.image2 = t, n) {

            var o = n.querySelector ? [n] : document.querySelectorAll(n);
            e.previews = o,
            O(o, (function(e) {

                var n = B("img");
                I(e, G, {

                    width: e.offsetWidth,
                    height: e.offsetHeight,
                    html: e.innerHTML
                }), r  &&  (n.crossOrigin = r), n.src = a, n.style.cssText = 'display:block;
            width:100%;
            height:auto;
            min-width:0!important;
            min-height:0!important;
            max-width:none!important;
            max-height:none!important;
            image-orientation:0deg!important;
            "',
            function(e) {

                for (; e.firstChild;) e.removeChild(e.firstChild)
            }(e), U(e, n)
    }))
}
},
resetPreview: function() {

    O(this.previews, (function(e) {

        var n = N(e, G);
        P(e, {

            width: n.width,
            height: n.height
        }), e.innerHTML = n.html, T(e, G)
}))
},
preview: function() {

    var e = this,
    n = e.imageData,
    t = e.canvasData,
    r = e.cropBoxData,
    a = r.width,
    o = r.height,
    i = n.width,
    l = n.height,
    c = r.left - t.left - n.left,
    s = r.top - t.top - n.top;
    e.cropped  &&  !e.disabled  &&  (P(e.image2, E({

        width: i,
        height: l
    }, q(E({

    translateX: -c,
    translateY: -s
}, n)))), O(e.previews, (function(e) {

var t = N(e, G),
r = t.width,
u = t.height,
d = r,
f = u,
p = 1;
a  &&  (f = o * (p = r / a)), o  &&  f > u  &&  (d = a * (p = u / o), f = u), P(e, {

    width: d,
    height: f
}), P(L(e, "img")[0], E({

width: i * p,
height: l * p
}, q(E({

translateX: -c * p,
translateY: -s * p
}, n))))
})))
}
},
Q = "undefined"  !=  typeof window ? window.PointerEvent : null,
ee = Q ? "pointerdown" : "touchstart mousedown",
ne = Q ? "pointermove" : "touchmove mousemove",
te = Q ? " pointerup pointercancel" : "touchend touchcancel mouseup",
re = "wheel mousewheel DOMMouseScroll",
ae = "dblclick",
oe = "resize",
ie = "cropstart",
le = "cropmove",
ce = "cropend",
se = "crop",
ue = "zoom",
de = {

    bind: function() {

        var e = this,
        n = e.options,
        t = e.element,
        r = e.cropper;
        x(n.cropstart)  &&  R(t, ie, n.cropstart),
        x(n.cropmove)  &&  R(t, le, n.cropmove),
        x(n.cropend)  &&  R(t, ce, n.cropend),
        x(n.crop)  &&  R(t, se, n.crop),
        x(n.zoom)  &&  R(t, ue, n.zoom),
        R(r, ee, e.onCropStart = C(e.cropStart, e)),
        n.zoomable  &&  n.zoomOnWheel  &&  R(r, re, e.onWheel = C(e.wheel, e)),
        n.toggleDragModeOnDblclick  &&  R(r, ae, e.onDblclick = C(e.dblclick, e)),
        R(document, ne, e.onCropMove = C(e.cropMove, e)),
        R(document, te, e.onCropEnd = C(e.cropEnd, e)),
        n.responsive  &&  R(window, oe, e.onResize = C(e.resize, e))
    },
unbind: function() {

    var e = this,
    n = e.options,
    t = e.element,
    r = e.cropper;
    x(n.cropstart)  &&  D(t, ie, n.cropstart),
    x(n.cropmove)  &&  D(t, le, n.cropmove),
    x(n.cropend)  &&  D(t, ce, n.cropend),
    x(n.crop)  &&  D(t, se, n.crop),
    x(n.zoom)  &&  D(t, ue, n.zoom),
    D(r, ee, e.onCropStart),
    n.zoomable  &&  n.zoomOnWheel  &&  D(r, re, e.onWheel),
    n.toggleDragModeOnDblclick  &&  D(r, ae, e.onDblclick),
    D(document, ne, e.onCropMove),
    D(document, te, e.onCropEnd),
    n.responsive  &&  D(window, oe, e.onResize)
}
},
fe = /^(e|w|s|n|se|sw|ne|nw|all|crop|move|zoom)$/;

function pe(e, n) {

    var t = e.pageX,
    r = e.pageY,
    a = {

        endX: t,
        endY: r
    };
return n ? a : E({

    startX: t,
    startY: r
}, a)
}
var me = {

    resize: function() {

        var e = this,
        n = e.options,
        t = e.container,
        r = e.containerData,
        a = Number(n.minContainerWidth)  ||  200,
        o = Number(n.minContainerHeight)  ||  100;
        if (!e.disabled  &&  r.width  ! ==   a  &&  r.height  ! ==   o) {

            var i,
            l,
            c = t.offsetWidth / r.width;
            1   == =  c  &&  t.offsetHeight   == =  r.height  ||  (i = void 0, l = void 0, n.restore  &&  (i = e.getCanvasData(), l = e.getCropBoxData()), e.render(), n.restore  &&  (e.setCanvasData(O(i, (function(e, n) {

                i[n] = e * c
            }))), e.setCropBoxData(O(l, (function(e, n) {

            l[n] = e * c
        })))))
}
},
dblclick: function() {

    var e,
    n,
    t = this;
    t.disabled  ||  "none"   == =  t.options.dragMode  ||  t.setDragMode((e = t.dragBox, n = "cropper-crop", (e.classList ? e.classList.contains(n) : e.className.indexOf(n) > -1) ? "move" : "crop"))
},
wheel: function(e) {

    var n = this,
    t = A(e),
    r = Number(n.options.wheelZoomRatio)  ||  .1,
    a = 1;
    n.disabled  ||  (t.preventDefault(), n.wheeling  ||  (n.wheeling = !0, setTimeout((function() {

        n.wheeling = !1
    }), 50), t.deltaY ? a = t.deltaY > 0 ? 1 : -1 : t.wheelDelta ? a = -t.wheelDelta / 120 : t.detail  &&  (a = t.detail > 0 ? 1 : -1), n.zoom(-a * r, t)))
},
cropStart: function(e) {

    var n = this;
    if (!n.disabled) {

        var t = n.options,
        r = n.pointers,
        a = A(e),
        o = void 0;
        a.changedTouches ? O(a.changedTouches, (function(e) {

            r[e.identifier] = pe(e)
        })) : r[a.pointerId  ||  0] = pe(a),
    o = Object.keys(r).length > 1  &&  t.zoomable  &&  t.zoomOnTouch ? "zoom" : N(a.target, "action"),
    fe.test(o)  &&  !1  ! ==   z(n.element, "cropstart", {

        originalEvent: a,
        action: o
    })  &&  (a.preventDefault(), n.action = o, n.cropping = !1, "crop"   == =  o  &&  (n.cropping = !0, _(n.dragBox, "cropper-modal")))
}
},
cropMove: function(e) {

    var n = this,
    t = n.action;
    if (!n.disabled  &&  t) {

        var r = n.pointers,
        a = A(e);
        a.preventDefault(),
        !1  ! ==   z(n.element, "cropmove", {

            originalEvent: a,
            action: t
        })  &&  (a.changedTouches ? O(a.changedTouches, (function(e) {

        E(r[e.identifier], pe(e, !0))
    })) : E(r[a.pointerId  ||  0], pe(a, !0)), n.change(a))
}
},
cropEnd: function(e) {

    var n = this;
    if (!n.disabled) {

        var t = n.action,
        r = n.pointers,
        a = A(e);
        a.changedTouches ? O(a.changedTouches, (function(e) {

            delete r[e.identifier]
        })) : delete r[a.pointerId  ||  0],
    t  &&  (a.preventDefault(), Object.keys(r).length  ||  (n.action = ""), n.cropping  &&  (n.cropping = !1, j(n.dragBox, "cropper-modal", n.cropped  &&  this.options.modal)), z(n.element, "cropend", {

        originalEvent: a,
        action: t
    }))
}
}
},
he = "se",
be = "sw",
ge = "ne",
ve = "nw",
ye = {

    change: function(e) {

        var n = this,
        t = n.options,
        r = n.containerData,
        a = n.canvasData,
        o = n.cropBoxData,
        i = t.aspectRatio,
        l = n.action,
        c = o.width,
        s = o.height,
        u = o.left,
        d = o.top,
        f = u + c,
        p = d + s,
        m = 0,
        h = 0,
        b = r.width,
        g = r.height,
        v = !0,
        y = void 0;
        !i  &&  e.shiftKey  &&  (i = c  &&  s ? c / s : 1),
        n.limited  &&  (m = o.minLeft, h = o.minTop, b = m + Math.min(r.width, a.width, a.left + a.width), g = h + Math.min(r.height, a.height, a.top + a.height));
        var w = n.pointers,
        x = w[Object.keys(w)[0]],
        k = {

            x: x.endX - x.startX,
            y: x.endY - x.startY
        };
    switch (i  &&  (k.X = k.y * i, k.Y = k.x / i), l) {

        case "all":
        u  +=  k.x,
        d  +=  k.y;
        break;
        case "e":
        if (k.x  >=  0  &&  (f  >=  b  ||  i  &&  (d  <=  h  ||  p  >=  g))) {

            v = !1;
            break
        }
    c  +=  k.x,
    i  &&  (s = c / i, d  -=  k.Y / 2),
    c < 0  &&  (l = "w", c = 0);
    break;
    case "n":
    if (k.y  <=  0  &&  (d  <=  h  ||  i  &&  (u  <=  m  ||  f  >=  b))) {

        v = !1;
        break
    }
s  -=  k.y,
d  +=  k.y,
i  &&  (c = s * i, u  +=  k.X / 2),
s < 0  &&  (l = "s", s = 0);
break;
case "w":
if (k.x  <=  0  &&  (u  <=  m  ||  i  &&  (d  <=  h  ||  p  >=  g))) {

    v = !1;
    break
}
c  -=  k.x,
u  +=  k.x,
i  &&  (s = c / i, d  +=  k.Y / 2),
c < 0  &&  (l = "e", c = 0);
break;
case "s":
if (k.y  >=  0  &&  (p  >=  g  ||  i  &&  (u  <=  m  ||  f  >=  b))) {

    v = !1;
    break
}
s  +=  k.y,
i  &&  (c = s * i, u  -=  k.X / 2),
s < 0  &&  (l = "n", s = 0);
break;
case ge:
if (i) {

    if (k.y  <=  0  &&  (d  <=  h  ||  f  >=  b)) {

        v = !1;
        break
    }
s  -=  k.y,
d  +=  k.y,
c = s * i
} else k.x  >=  0 ? f < b ? c  +=  k.x : k.y  <=  0  &&  d  <=  h  &&  (v = !1) : c  +=  k.x,
k.y  <=  0 ? d > h  &&  (s  -=  k.y, d  +=  k.y) : (s  -=  k.y, d  +=  k.y);
c < 0  &&  s < 0 ? (l = be, s = 0, c = 0) : c < 0 ? (l = ve, c = 0) : s < 0  &&  (l = he, s = 0);
break;
case ve:
if (i) {

    if (k.y  <=  0  &&  (d  <=  h  ||  u  <=  m)) {

        v = !1;
        break
    }
s  -=  k.y,
d  +=  k.y,
c = s * i,
u  +=  k.X
} else k.x  <=  0 ? u > m ? (c  -=  k.x, u  +=  k.x) : k.y  <=  0  &&  d  <=  h  &&  (v = !1) : (c  -=  k.x, u  +=  k.x),
k.y  <=  0 ? d > h  &&  (s  -=  k.y, d  +=  k.y) : (s  -=  k.y, d  +=  k.y);
c < 0  &&  s < 0 ? (l = he, s = 0, c = 0) : c < 0 ? (l = ge, c = 0) : s < 0  &&  (l = be, s = 0);
break;
case be:
if (i) {

    if (k.x  <=  0  &&  (u  <=  m  ||  p  >=  g)) {

        v = !1;
        break
    }
c  -=  k.x,
u  +=  k.x,
s = c / i
} else k.x  <=  0 ? u > m ? (c  -=  k.x, u  +=  k.x) : k.y  >=  0  &&  p  >=  g  &&  (v = !1) : (c  -=  k.x, u  +=  k.x),
k.y  >=  0 ? p < g  &&  (s  +=  k.y) : s  +=  k.y;
c < 0  &&  s < 0 ? (l = ge, s = 0, c = 0) : c < 0 ? (l = he, c = 0) : s < 0  &&  (l = ve, s = 0);
break;
case he:
if (i) {

    if (k.x  >=  0  &&  (f  >=  b  ||  p  >=  g)) {

        v = !1;
        break
    }
s = (c  +=  k.x) / i
} else k.x  >=  0 ? f < b ? c  +=  k.x : k.y  >=  0  &&  p  >=  g  &&  (v = !1) : c  +=  k.x,
k.y  >=  0 ? p < g  &&  (s  +=  k.y) : s  +=  k.y;
c < 0  &&  s < 0 ? (l = ve, s = 0, c = 0) : c < 0 ? (l = be, c = 0) : s < 0  &&  (l = ge, s = 0);
break;
case "move":
n.move(k.x, k.y),
v = !1;
break;
case "zoom":
n.zoom(function(e) {

    var n = E({
    }, e),
t = [];
return O(e, (function(e, r) {

    delete n[r], O(n, (function(n) {

        var r = Math.abs(e.startX - n.startX),
        a = Math.abs(e.startY - n.startY),
        o = Math.abs(e.endX - n.endX),
        i = Math.abs(e.endY - n.endY),
        l = Math.sqrt(r * r + a * a),
        c = (Math.sqrt(o * o + i * i) - l) / l;
        t.push(c)
    }))
})), t.sort((function(e, n) {

return Math.abs(e) < Math.abs(n)
})), t[0]
}(w), e),
v = !1;
break;
case "crop":
if (!k.x  ||  !k.y) {

    v = !1;
    break
}
y = W(n.cropper),
u = x.startX - y.left,
d = x.startY - y.top,
c = o.minWidth,
s = o.minHeight,
k.x > 0 ? l = k.y > 0 ? he : ge : k.x < 0  &&  (u  -=  c, l = k.y > 0 ? be : ve),
k.y < 0  &&  (d  -=  s),
n.cropped  ||  (M(n.cropBox, "cropper-hidden"), n.cropped = !0, n.limited  &&  n.limitCropBox(!0, !0))
}
v  &&  (o.width = c, o.height = s, o.left = u, o.top = d, n.action = l, n.renderCropBox()),
O(w, (function(e) {

    e.startX = e.endX, e.startY = e.endY
}))
}
},
we = {

    crop: function() {

        var e = this;
        return e.ready  &&  !e.disabled  &&  (e.cropped  ||  (e.cropped = !0, e.limitCropBox(!0, !0), e.options.modal  &&  _(e.dragBox, "cropper-modal"), M(e.cropBox, "cropper-hidden")), e.setCropBoxData(e.initialCropBoxData)),
        e
    },
reset: function() {

    var e = this;
    return e.ready  &&  !e.disabled  &&  (e.imageData = E({
    }, e.initialImageData), e.canvasData = E({
}, e.initialCanvasData), e.cropBoxData = E({
}, e.initialCropBoxData), e.renderCanvas(), e.cropped  &&  e.renderCropBox()),
e
},
clear: function() {

    var e = this;
    return e.cropped  &&  !e.disabled  &&  (E(e.cropBoxData, {

        left: 0,
        top: 0,
        width: 0,
        height: 0
    }), e.cropped = !1, e.renderCropBox(), e.limitCanvas(), e.renderCanvas(), M(e.dragBox, "cropper-modal"), _(e.cropBox, "cropper-hidden")),
e
},
replace: function(e, n) {

    var t = this;
    return !t.disabled  &&  e  &&  (t.isImg  &&  (t.element.src = e), n ? (t.url = e, t.image.src = e, t.ready  &&  (t.image2.src = e, O(t.previews, (function(n) {

        L(n, "img")[0].src = e
    })))) : (t.isImg  &&  (t.replaced = !0), t.options.data = null, t.load(e))),
t
},
enable: function() {

    var e = this;
    return e.ready  &&  (e.disabled = !1, M(e.cropper, "cropper-disabled")),
    e
},
disable: function() {

    var e = this;
    return e.ready  &&  (e.disabled = !0, _(e.cropper, "cropper-disabled")),
    e
},
destroy: function() {

    var e = this,
    n = e.element,
    t = e.image;
    return e.loaded ? (e.isImg  &&  e.replaced  &&  (n.src = e.originalUrl), e.unbuild(), M(n, "cropper-hidden")) : e.isImg ? D(n, "load", e.onStart) : t  &&  H(t),
    T(n, "cropper"),
    e
},
move: function(e, n) {

    var t = this.canvasData;
    return this.moveTo(v(e) ? e : t.left + Number(e), v(n) ? n : t.top + Number(n))
},
moveTo: function(e, n) {

    var t = this,
    r = t.canvasData,
    a = !1;
    return v(n)  &&  (n = e),
    e = Number(e),
    n = Number(n),
    t.ready  &&  !t.disabled  &&  t.options.movable  &&  (g(e)  &&  (r.left = e, a = !0), g(n)  &&  (r.top = n, a = !0), a  &&  t.renderCanvas(!0)),
    t
},
zoom: function(e, n) {

    var t = this.canvasData;
    return e = (e = Number(e)) < 0 ? 1 / (1 - e) : 1 + e,
    this.zoomTo(t.width * e / t.naturalWidth, n)
},
zoomTo: function(e, n) {

    var t = this,
    r = t.options,
    a = t.canvasData,
    o = a.width,
    i = a.height,
    l = a.naturalWidth,
    c = a.naturalHeight;
    if ((e = Number(e))  >=  0  &&  t.ready  &&  !t.disabled  &&  r.zoomable) {

        var s = l * e,
        u = c * e;
        if (!1   == =  z(t.element, "zoom", {

            originalEvent: n,
            oldRatio: o / l,
            ratio: s / l
        })) return t;
    if (n) {

        var d = t.pointers,
        f = W(t.cropper),
        p = d  &&  Object.keys(d).length ? function(e) {

            var n = 0,
            t = 0,
            r = 0;
            return O(e, (function(e) {

                var a = e.startX,
                o = e.startY;
                n  +=  a, t  +=  o, r  +=  1
            })),
        {

            pageX: n  /=  r,
            pageY: t  /=  r
        }
}(d) : {

pageX: n.pageX,
pageY: n.pageY
};
a.left  -=  (s - o) * ((p.pageX - f.left - a.left) / o),
a.top  -=  (u - i) * ((p.pageY - f.top - a.top) / i)
} else a.left  -=  (s - o) / 2,
a.top  -=  (u - i) / 2;
a.width = s,
a.height = u,
t.renderCanvas(!0)
}
return t
},
rotate: function(e) {

    return this.rotateTo((this.imageData.rotate  ||  0) + Number(e))
},
rotateTo: function(e) {

    var n = this;
    return g(e = Number(e))  &&  n.ready  &&  !n.disabled  &&  n.options.rotatable  &&  (n.imageData.rotate = e % 360, n.rotated = !0, n.renderCanvas(!0)),
    n
},
scale: function(e, n) {

    var t = this,
    r = t.imageData,
    a = !1;
    return v(n)  &&  (n = e),
    e = Number(e),
    n = Number(n),
    t.ready  &&  !t.disabled  &&  t.options.scalable  &&  (g(e)  &&  (r.scaleX = e, a = !0), g(n)  &&  (r.scaleY = n, a = !0), a  &&  t.renderImage(!0)),
    t
},
scaleX: function(e) {

    var n = this.imageData.scaleY;
    return this.scale(e, g(n) ? n : 1)
},
scaleY: function(e) {

    var n = this.imageData.scaleX;
    return this.scale(g(n) ? n : 1, e)
},
getData: function(e) {

    var n = this,
    t = n.options,
    r = n.imageData,
    a = n.canvasData,
    o = n.cropBoxData,
    i = void 0,
    l = void 0;
    return n.ready  &&  n.cropped ? (l = {

        x: o.left - a.left,
        y: o.top - a.top,
        width: o.width,
        height: o.height
    }, i = r.width / r.naturalWidth, O(l, (function(n, t) {

    n  /=  i, l[t] = e ? Math.round(n) : n
}))) : l = {

x: 0,
y: 0,
width: 0,
height: 0
},
t.rotatable  &&  (l.rotate = r.rotate  ||  0),
t.scalable  &&  (l.scaleX = r.scaleX  ||  1, l.scaleY = r.scaleY  ||  1),
l
},
setData: function(e) {

    var n = this,
    t = n.options,
    r = n.imageData,
    a = n.canvasData,
    o = {
    },
i = void 0,
l = void 0,
c = void 0;
return x(e)  &&  (e = e.call(n.element)),
n.ready  &&  !n.disabled  &&  w(e)  &&  (t.rotatable  &&  g(e.rotate)  &&  e.rotate  ! ==   r.rotate  &&  (r.rotate = e.rotate, n.rotated = i = !0), t.scalable  &&  (g(e.scaleX)  &&  e.scaleX  ! ==   r.scaleX  &&  (r.scaleX = e.scaleX, l = !0), g(e.scaleY)  &&  e.scaleY  ! ==   r.scaleY  &&  (r.scaleY = e.scaleY, l = !0)), i ? n.renderCanvas() : l  &&  n.renderImage(), c = r.width / r.naturalWidth, g(e.x)  &&  (o.left = e.x * c + a.left), g(e.y)  &&  (o.top = e.y * c + a.top), g(e.width)  &&  (o.width = e.width * c), g(e.height)  &&  (o.height = e.height * c), n.setCropBoxData(o)),
n
},
getContainerData: function() {

    return this.ready ? this.containerData : {
    }
},
getImageData: function() {

    return this.loaded ? this.imageData : {
    }
},
getCanvasData: function() {

    var e = this.canvasData,
    n = {
    };
return this.ready  &&  O(["left", "top", "width", "height", "naturalWidth", "naturalHeight"], (function(t) {

    n[t] = e[t]
})),
n
},
setCanvasData: function(e) {

    var n = this,
    t = n.canvasData,
    r = t.aspectRatio;
    return x(e)  &&  (e = e.call(n.element)),
    n.ready  &&  !n.disabled  &&  w(e)  &&  (g(e.left)  &&  (t.left = e.left), g(e.top)  &&  (t.top = e.top), g(e.width) ? (t.width = e.width, t.height = e.width / r) : g(e.height)  &&  (t.height = e.height, t.width = e.height * r), n.renderCanvas(!0)),
    n
},
getCropBoxData: function() {

    var e = this,
    n = e.cropBoxData,
    t = void 0;
    return e.ready  &&  e.cropped  &&  (t = {

        left: n.left,
        top: n.top,
        width: n.width,
        height: n.height
    }),
t  ||  {
}
},
setCropBoxData: function(e) {

    var n = this,
    t = n.cropBoxData,
    r = n.options.aspectRatio,
    a = void 0,
    o = void 0;
    return x(e)  &&  (e = e.call(n.element)),
    n.ready  &&  n.cropped  &&  !n.disabled  &&  w(e)  &&  (g(e.left)  &&  (t.left = e.left), g(e.top)  &&  (t.top = e.top), g(e.width)  &&  e.width  ! ==   t.width  &&  (a = !0, t.width = e.width), g(e.height)  &&  e.height  ! ==   t.height  &&  (o = !0, t.height = e.height), r  &&  (a ? t.height = t.width / r : o  &&  (t.width = t.height * r)), n.renderCropBox()),
    n
},
getCroppedCanvas: function(e) {

    var n = this;
    if (!n.ready  ||  !window.HTMLCanvasElement) return null;
    if (w(e)  ||  (e = {
    }), !n.cropped) return K(n.image, n.imageData, e);
var t = n.getData(),
r = t.width,
a = t.height,
o = r / a,
i = void 0,
l = void 0,
c = void 0;
w(e)  &&  (i = e.width, l = e.height, i ? (l = i / o, c = i / r) : l  &&  (i = l * o, c = l / a));
var s = Math.floor(i  ||  r),
u = Math.floor(l  ||  a),
d = B("canvas"),
f = d.getContext("2d");
d.width = s,
d.height = u,
e.fillColor  &&  (f.fillStyle = e.fillColor, f.fillRect(0, 0, s, u));
var p,
m,
h,
b,
g,
v,
y,
x,
k,
O,
E,
C,
P,
_ = (p = K(n.image, n.imageData, e), m = p.width, h = p.height, b = n.canvasData, g = [p], v = t.x + b.naturalWidth * (Math.abs(t.scaleX  ||  1) - 1) / 2, y = t.y + b.naturalHeight * (Math.abs(t.scaleY  ||  1) - 1) / 2, x = void 0, k = void 0, O = void 0, E = void 0, C = void 0, P = void 0, v  <=  -r  ||  v > m ? v = x = O = C = 0 : v  <=  0 ? (O = -v, v = 0, x = C = Math.min(m, r + v)) : v  <=  m  &&  (O = 0, x = C = Math.min(r, m - v)), x  <=  0  ||  y  <=  -a  ||  y > h ? y = k = E = P = 0 : y  <=  0 ? (E = -y, y = 0, k = P = Math.min(h, a + y)) : y  <=  h  &&  (E = 0, k = P = Math.min(a, h - y)), g.push(Math.floor(v), Math.floor(y), Math.floor(x), Math.floor(k)), c  &&  (O  *=  c, E  *=  c, C  *=  c, P  *=  c), C > 0  &&  P > 0  &&  g.push(Math.floor(O), Math.floor(E), Math.floor(C), Math.floor(P)), g);
return f.imageSmoothingEnabled = !!e.imageSmoothingEnabled,
e.imageSmoothingQuality  &&  (f.imageSmoothingQuality = e.imageSmoothingQuality),
f.drawImage.apply(f, function(e) {

    if (Array.isArray(e)) {

        for (var n = 0, t = Array(e.length); n < e.length; n++) t[n] = e[n];
        return t
    }
return Array.from(e)
}(_)),
d
},
setAspectRatio: function(e) {

    var n = this,
    t = n.options;
    return n.disabled  ||  v(e)  ||  (t.aspectRatio = Math.max(0, e)  ||  NaN, n.ready  &&  (n.initCropBox(), n.cropped  &&  n.renderCropBox())),
    n
},
setDragMode: function(e) {

    var n = this,
    t = n.options,
    r = n.dragBox,
    a = n.face,
    o = void 0,
    i = void 0;
    return n.loaded  &&  !n.disabled  &&  (o = "crop"   == =  e, i = t.movable  &&  "move"   == =  e, I(r, "action", e = o  ||  i ? e : "none"), j(r, "cropper-crop", o), j(r, "cropper-move", i), t.cropBoxMovable  ||  (I(a, "action", e), j(a, "cropper-crop", o), j(a, "cropper-move", i))),
    n
}
},
xe = "cropper",
ke = xe + "-hidden",
Oe = "error",
Ee = "load",
Ce = "ready",
Pe = /^data:/,
_e = /^data:image\/jpeg;
base64,
/,
Me = void 0,
je = function() {

    function n(t, r) {

        ! function(e, n) {

            if (!(e instanceof n)) throw new TypeError("Cannot call a class as a function")
        }(this, n);
    var a = this;
    a.element = t,
    a.options = E({
    }, e, w(r)  &&  r),
a.loaded = !1,
a.ready = !1,
a.complete = !1,
a.rotated = !1,
a.cropped = !1,
a.disabled = !1,
a.replaced = !1,
a.limited = !1,
a.wheeling = !1,
a.isImg = !1,
a.originalUrl = "",
a.canvasData = null,
a.cropBoxData = null,
a.previews = null,
a.pointers = {
},
a.init()
}
return t(n, [{

        key: "init",
        value: function() {

            var e = this,
            n = e.element,
            t = n.tagName.toLowerCase(),
            r = void 0;
            if (!N(n, xe)) {

                if (I(n, xe, e), "img"   == =  t) {

                    if (e.isImg = !0, e.originalUrl = r = n.getAttribute("src"), !r) return;
                    r = n.src
                } else "canvas"   == =  t  &&  window.HTMLCanvasElement  &&  (r = n.toDataURL());
            e.load(r)
        }
}
}, {

key: "load",
value: function(e) {

    var n = this,
    t = n.options,
    a = n.element;
    if (e)
    if (n.url = e, n.imageData = {
    }, t.checkOrientation  &&  window.ArrayBuffer)
if (Pe.test(e)) _e.test(e) ? n.read(function(e) {

    var n = e.replace(r, ""),
    t = atob(n),
    a = t.length,
    o = new ArrayBuffer(a),
    i = new Uint8Array(o),
    l = void 0;
    for (l = 0; l < a; l++) i[l] = t.charCodeAt(l);
    return o
}(e)) : n.clone();
else {

    var o = new XMLHttpRequest;
    o.onerror = o.onabort = function() {

        n.clone()
    }, o.onload = function() {

    n.read(o.response)
}, t.checkCrossOrigin  &&  Y(e)  &&  a.crossOrigin  &&  (e = X(e)), o.open("get", e), o.responseType = "arraybuffer", o.withCredentials = "use-credentials"   == =  a.crossOrigin, o.send()
}
else n.clone()
}
}, {

key: "read",
value: function(e) {

    var n = this,
    t = n.options,
    r = $(e),
    a = n.imageData,
    o = 0,
    i = 1,
    l = 1;
    if (r > 1) switch (n.url = function(e) {

        var n = new Uint8Array(e),
        t = n.length,
        r = "",
        a = void 0;
        for (a = 0; a < t; a++) r  +=  h(n[a]);
        return "data:image/jpeg;
        base64, " + btoa(r)
    }(e), r) {

    case 2:
    i = -1;
    break;
    case 3:
    o = -180;
    break;
    case 4:
    l = -1;
    break;
    case 5:
    o = 90, l = -1;
    break;
    case 6:
    o = 90;
    break;
    case 7:
    o = 90, i = -1;
    break;
    case 8:
    o = -90
}
t.rotatable  &&  (a.rotate = o), t.scalable  &&  (a.scaleX = i, a.scaleY = l), n.clone()
}
}, {

key: "clone",
value: function() {

    var e, n, t = this,
    r = t.element,
    a = t.url,
    o = void 0,
    i = void 0;
    t.options.checkCrossOrigin  &&  Y(a)  &&  ((o = r.crossOrigin) ? i = a : (o = "anonymous", i = X(a))), t.crossOrigin = o, t.crossOriginUrl = i;
    var l = B("img");
    o  &&  (l.crossOrigin = o), l.src = i  ||  a, t.image = l, t.onStart = e = C(t.start, t), t.onStop = n = C(t.stop, t), t.isImg ? r.complete ? t.start() : R(r, Ee, e) : (R(l, Ee, e), R(l, Oe, n), _(l, "cropper-hide"), r.parentNode.insertBefore(l, r.nextSibling))
}
}, {

key: "start",
value: function(e) {

    var n = this,
    t = n.isImg ? n.element : n.image;
    e  &&  (D(t, Ee, n.onStart), D(t, Oe, n.onStop)),
    function(e, n) {

        if (!e.naturalWidth  ||  d) {

            var t = B("img");
            t.onload = function() {

                n(this.width, this.height)
            }, t.src = e.src
    } else n(e.naturalWidth, e.naturalHeight)
}(t, (function(e, t) {

E(n.imageData, {

    naturalWidth: e,
    naturalHeight: t,
    aspectRatio: e / t
}), n.loaded = !0, n.build()
}))
}
}, {

key: "stop",
value: function() {

    var e = this,
    n = e.image;
    D(n, Ee, e.onStart), D(n, Oe, e.onStop), H(n), e.image = null
}
}, {

key: "build",
value: function() {

    var e, n, t, r, a, o = this,
    i = o.options,
    l = o.element,
    c = o.image,
    s = void 0;
    if (o.loaded) {

        o.ready  &&  o.unbuild();
        var u = B("div");
        u.innerHTML = '<div class="cropper-container"><div class="cropper-wrap-box"><div class="cropper-canvas"></div></div><div class="cropper-drag-box"></div><div class="cropper-crop-box"><span class="cropper-view-box"></span><span class="cropper-dashed dashed-h"></span><span class="cropper-dashed dashed-v"></span><span class="cropper-center"></span><span class="cropper-face"></span><span class="cropper-line line-e" data-action="e"></span><span class="cropper-line line-n" data-action="n"></span><span class="cropper-line line-w" data-action="w"></span><span class="cropper-line line-s" data-action="s"></span><span class="cropper-point point-e" data-action="e"></span><span class="cropper-point point-n" data-action="n"></span><span class="cropper-point point-w" data-action="w"></span><span class="cropper-point point-s" data-action="s"></span><span class="cropper-point point-ne" data-action="ne"></span><span class="cropper-point point-nw" data-action="nw"></span><span class="cropper-point point-sw" data-action="sw"></span><span class="cropper-point point-se" data-action="se"></span></div></div>', o.container = s = l.parentNode, o.cropper = e = F(u, "cropper-container")[0], o.canvas = n = F(e, "cropper-canvas")[0], o.dragBox = t = F(e, "cropper-drag-box")[0], o.cropBox = r = F(e, "cropper-crop-box")[0], o.viewBox = F(e, "cropper-view-box")[0], o.face = a = F(r, "cropper-face")[0], U(n, c), _(l, ke), s.insertBefore(e, l.nextSibling), o.isImg  ||  M(c, "cropper-hide"), o.initPreview(), o.bind(), i.aspectRatio = Math.max(0, i.aspectRatio)  ||  NaN, i.viewMode = Math.max(0, Math.min(3, Math.round(i.viewMode)))  ||  0, o.cropped = i.autoCrop, i.autoCrop ? i.modal  &&  _(t, "cropper-modal") : _(r, ke), i.guides  ||  _(F(r, "cropper-dashed"), ke), i.center  ||  _(F(r, "cropper-center"), ke), i.background  &&  _(e, "cropper-bg"), i.highlight  ||  _(a, "cropper-invisible"), i.cropBoxMovable  &&  (_(a, "cropper-move"), I(a, "action", "all")), i.cropBoxResizable  ||  (_(F(r, "cropper-line"), ke), _(F(r, "cropper-point"), ke)), o.setDragMode(i.dragMode), o.render(), o.ready = !0, o.setData(i.data), o.completing = setTimeout((function() {

            x(i.ready)  &&  R(l, Ce, i.ready, !0), z(l, Ce), z(l, "crop", o.getData()), o.complete = !0
        }), 0)
}
}
}, {

key: "unbuild",
value: function() {

    var e = this;
    e.ready  &&  (e.complete  ||  clearTimeout(e.completing), e.ready = !1, e.complete = !1, e.initialImageData = null, e.initialCanvasData = null, e.initialCropBoxData = null, e.containerData = null, e.canvasData = null, e.cropBoxData = null, e.unbind(), e.resetPreview(), e.previews = null, e.viewBox = null, e.cropBox = null, e.dragBox = null, e.canvas = null, e.container = null, H(e.cropper), e.cropper = null)
}
}], [{

key: "noConflict",
value: function() {

    return window.Cropper = Me, n
}
}, {

key: "setDefaults",
value: function(n) {

    E(e, w(n)  &&  n)
}
}]),
n
}();
return E(je.prototype, Z),
E(je.prototype, J),
E(je.prototype, de),
E(je.prototype, me),
E(je.prototype, ye),
E(je.prototype, we),
"undefined"  !=  typeof window  &&  (Me = window.Cropper, window.Cropper = je),
je
},
"object"   == =  i(n) ? e.exports = o() : void 0   == =  (a = "function"  ==  typeof(r = o) ? r.call(n, t, n, e) : r)  ||  (e.exports = a)
}

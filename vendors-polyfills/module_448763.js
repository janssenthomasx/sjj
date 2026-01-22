/**
 * Module: module_448763
 * Original ID: 448763
 */

function(e, n, t) {

    var r,
    a,
    o,
    i = t(194243);
    /*!
    * Cropper.js v1.6.2
    * https://fengyuanchen.github.io/cropperjs
    *
    * Copyright 2015-present Chen Fengyuan
    * Released under the MIT license
    *
    * Date: 2024-04-21T07:43:05.335Z
    */
    o = function() {

        "use strict";

        function e(e, n) {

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

function n(n) {

    for (var r = 1; r < arguments.length; r++) {

        var a = null  !=  arguments[r] ? arguments[r] : {
        };
    r % 2 ? e(Object(a), !0).forEach((function(e) {

        var r, o, i;
        r = n, o = e, i = a[e], (o = t(o)) in r ? Object.defineProperty(r, o, {

            value: i,
            enumerable: !0,
            configurable: !0,
            writable: !0
        }) : r[o] = i
})) : Object.getOwnPropertyDescriptors ? Object.defineProperties(n, Object.getOwnPropertyDescriptors(a)) : e(Object(a)).forEach((function(e) {

Object.defineProperty(n, e, Object.getOwnPropertyDescriptor(a, e))
}))
}
return n
}

function t(e) {

    var n = function(e, n) {

        if ("object"  !=  i(e)  ||  !e) return e;
        var t = e[Symbol.toPrimitive];
        if (void 0  ! ==   t) {

            var r = t.call(e, n  ||  "default");
            if ("object"  !=  i(r)) return r;
            throw new TypeError("@@toPrimitive must return a primitive value.")
        }
    return ("string"   == =  n ? String : Number)(e)
}(e, "string");
return "symbol"  ==  i(n) ? n : n + ""
}

function r(e) {

    return r = "function"  ==  typeof Symbol  &&  "symbol"  ==  typeof Symbol.iterator ? function(e) {

        return typeof e
    } : function(e) {

    return e  &&  "function"  ==  typeof Symbol  &&  e.constructor   == =  Symbol  &&  e  ! ==   Symbol.prototype ? "symbol" : typeof e
},
r(e)
}

function a(e, n) {

    for (var r = 0; r < n.length; r++) {

        var a = n[r];
        a.enumerable = a.enumerable  ||  !1,
        a.configurable = !0,
        "value" in a  &&  (a.writable = !0),
        Object.defineProperty(e, t(a.key), a)
    }
}

function o(e) {

    return function(e) {

        if (Array.isArray(e)) return l(e)
    }(e)  ||  function(e) {

    if ("undefined"  !=  typeof Symbol  &&  null  !=  e[Symbol.iterator]  ||  null  !=  e["@@iterator"]) return Array.from(e)
}(e)  ||  function(e, n) {

if (e) {

    if ("string"  ==  typeof e) return l(e, n);
    var t = Object.prototype.toString.call(e).slice(8, -1);
    return "Object"   == =  t  &&  e.constructor  &&  (t = e.constructor.name),
    "Map"   == =  t  ||  "Set"   == =  t ? Array.from(e) : "Arguments"   == =  t  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? l(e, n) : void 0
}
}(e)  ||  function() {

throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}()
}

function l(e, n) {

    (null  ==  n  ||  n > e.length)  &&  (n = e.length);
    for (var t = 0, r = new Array(n); t < n; t++) r[t] = e[t];
    return r
}
var c = "undefined"  !=  typeof window  &&  void 0  ! ==   window.document,
s = c ? window : {
},
u = !(!c  ||  !s.document.documentElement)  &&  "ontouchstart" in s.document.documentElement,
d = !!c  &&  "PointerEvent" in s,
f = "cropper",
p = "all",
m = "crop",
h = "move",
b = "zoom",
g = "e",
v = "w",
y = "s",
w = "n",
x = "ne",
k = "nw",
O = "se",
E = "sw",
C = "".concat(f, "-crop"),
P = "".concat(f, "-disabled"),
_ = "".concat(f, "-hidden"),
M = "".concat(f, "-hide"),
j = "".concat(f, "-invisible"),
S = "".concat(f, "-modal"),
N = "".concat(f, "-move"),
I = "".concat(f, "Action"),
T = "".concat(f, "Preview"),
D = "crop",
R = "move",
z = "none",
A = "crop",
W = "cropend",
L = "cropmove",
F = "cropstart",
B = "dblclick",
U = d ? "pointerdown" : u ? "touchstart" : "mousedown",
H = d ? "pointermove" : u ? "touchmove" : "mousemove",
Y = d ? "pointerup pointercancel" : u ? "touchend touchcancel" : "mouseup",
X = "ready",
q = "resize",
V = "wheel",
K = "zoom",
$ = "image/jpeg",
Z = /^e|w|s|n|se|sw|ne|nw|all|crop|move|zoom$/,
G = /^data:/,
J = /^data:image\/jpeg;
base64,
/,
Q = /^img|canvas$/i,
ee = {

    viewMode: 0,
    dragMode: D,
    initialAspectRatio: NaN,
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
ne = Number.isNaN  ||  s.isNaN;

function te(e) {

    return "number"  ==  typeof e  &&  !ne(e)
}
var re = function(e) {

    return e > 0  &&  e < 1 / 0
};

function ae(e) {

    return void 0   == =  e
}

function oe(e) {

    return "object"   == =  r(e)  &&  null  ! ==   e
}
var ie = Object.prototype.hasOwnProperty;

function le(e) {

    if (!oe(e)) return !1;
    try {

        var n = e.constructor,
        t = n.prototype;
        return n  &&  t  &&  ie.call(t, "isPrototypeOf")
    } catch (e) {

    return !1
}
}

function ce(e) {

    return "function"  ==  typeof e
}
var se = Array.prototype.slice;

function ue(e) {

    return Array.from ? Array.from(e) : se.call(e)
}

function de(e, n) {

    return e  &&  ce(n)  &&  (Array.isArray(e)  ||  te(e.length) ? ue(e).forEach((function(t, r) {

        n.call(e, t, r, e)
    })) : oe(e)  &&  Object.keys(e).forEach((function(t) {

    n.call(e, e[t], t, e)
}))),
e
}
var fe = Object.assign  ||  function(e) {

    for (var n = arguments.length, t = new Array(n > 1 ? n - 1 : 0), r = 1; r < n; r++) t[r - 1] = arguments[r];
    return oe(e)  &&  t.length > 0  &&  t.forEach((function(n) {

        oe(n)  &&  Object.keys(n).forEach((function(t) {

            e[t] = n[t]
        }))
})),
e
},
pe = /\.\d*(?:0|9){
    12
}\d*$/;

function me(e) {

    var n = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : 1e11;
    return pe.test(e) ? Math.round(e * n) / n : e
}
var he = /^width|height|left|top|marginLeft|marginTop$/;

function be(e, n) {

    var t = e.style;
    de(n, (function(e, n) {

        he.test(n)  &&  te(e)  &&  (e = "".concat(e, "px")), t[n] = e
    }))
}

function ge(e, n) {

    if (n)
    if (te(e.length)) de(e, (function(e) {

        ge(e, n)
    }));
else if (e.classList) e.classList.add(n);
else {

    var t = e.className.trim();
    t ? t.indexOf(n) < 0  &&  (e.className = "".concat(t, " ").concat(n)) : e.className = n
}
}

function ve(e, n) {

    n  &&  (te(e.length) ? de(e, (function(e) {

        ve(e, n)
    })) : e.classList ? e.classList.remove(n) : e.className.indexOf(n)  >=  0  &&  (e.className = e.className.replace(n, "")))
}

function ye(e, n, t) {

    n  &&  (te(e.length) ? de(e, (function(e) {

        ye(e, n, t)
    })) : t ? ge(e, n) : ve(e, n))
}
var we = /([a-z\d])([A-Z])/g;

function xe(e) {

    return e.replace(we, "$1-$2").toLowerCase()
}

function ke(e, n) {

    return oe(e[n]) ? e[n] : e.dataset ? e.dataset[n] : e.getAttribute("data-".concat(xe(n)))
}

function Oe(e, n, t) {

    oe(t) ? e[n] = t : e.dataset ? e.dataset[n] = t : e.setAttribute("data-".concat(xe(n)), t)
}
var Ee = /\s\s*/,
Ce = function() {

    var e = !1;
    if (c) {

        var n = !1,
        t = function() {
        },
    r = Object.defineProperty({
    }, "once", {

    get: function() {

        return e = !0, n
    },
set: function(e) {

    n = e
}
});
s.addEventListener("test", t, r),
s.removeEventListener("test", t, r)
}
return e
}();

function Pe(e, n, t) {

    var r = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : {
    },
a = t;
n.trim().split(Ee).forEach((function(n) {

    if (!Ce) {

        var o = e.listeners;
        o  &&  o[n]  &&  o[n][t]  &&  (a = o[n][t], delete o[n][t], 0   == =  Object.keys(o[n]).length  &&  delete o[n], 0   == =  Object.keys(o).length  &&  delete e.listeners)
    }
e.removeEventListener(n, a, r)
}))
}

function _e(e, n, t) {

    var r = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : {
    },
a = t;
n.trim().split(Ee).forEach((function(n) {

    if (r.once  &&  !Ce) {

        var o = e.listeners,
        i = void 0   == =  o ? {
        } : o;
    a = function() {

        delete i[n][t], e.removeEventListener(n, a, r);
        for (var o = arguments.length, l = new Array(o), c = 0; c < o; c++) l[c] = arguments[c];
        t.apply(e, l)
    }, i[n]  ||  (i[n] = {
}), i[n][t]  &&  e.removeEventListener(n, i[n][t], r), i[n][t] = a, e.listeners = i
}
e.addEventListener(n, a, r)
}))
}

function Me(e, n, t) {

    var r;
    return ce(Event)  &&  ce(CustomEvent) ? r = new CustomEvent(n, {

        detail: t,
        bubbles: !0,
        cancelable: !0
    }) : (r = document.createEvent("CustomEvent")).initCustomEvent(n, !0, !0, t),
e.dispatchEvent(r)
}

function je(e) {

    var n = e.getBoundingClientRect();
    return {

        left: n.left + (window.pageXOffset - document.documentElement.clientLeft),
        top: n.top + (window.pageYOffset - document.documentElement.clientTop)
    }
}
var Se = s.location,
Ne = /^(\w+:)\/\/([^:/?#]*):?(\d*)/i;

function Ie(e) {

    var n = e.match(Ne);
    return null  ! ==   n  &&  (n[1]  ! ==   Se.protocol  ||  n[2]  ! ==   Se.hostname  ||  n[3]  ! ==   Se.port)
}

function Te(e) {

    var n = "timestamp=".concat((new Date).getTime());
    return e + (-1   == =  e.indexOf("?") ? "?" : "&") + n
}

function De(e) {

    var n = e.rotate,
    t = e.scaleX,
    r = e.scaleY,
    a = e.translateX,
    o = e.translateY,
    i = [];
    te(a)  &&  0  ! ==   a  &&  i.push("translateX(".concat(a, "px)")),
    te(o)  &&  0  ! ==   o  &&  i.push("translateY(".concat(o, "px)")),
    te(n)  &&  0  ! ==   n  &&  i.push("rotate(".concat(n, "deg)")),
    te(t)  &&  1  ! ==   t  &&  i.push("scaleX(".concat(t, ")")),
    te(r)  &&  1  ! ==   r  &&  i.push("scaleY(".concat(r, ")"));
    var l = i.length ? i.join(" ") : "none";
    return {

        WebkitTransform: l,
        msTransform: l,
        transform: l
    }
}

function Re(e, t) {

    var r = e.pageX,
    a = e.pageY,
    o = {

        endX: r,
        endY: a
    };
return t ? o : n({

    startX: r,
    startY: a
}, o)
}

function ze(e) {

    var n = e.aspectRatio,
    t = e.height,
    r = e.width,
    a = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : "contain",
    o = re(r),
    i = re(t);
    if (o  &&  i) {

        var l = t * n;
        "contain"   == =  a  &&  l > r  ||  "cover"   == =  a  &&  l < r ? t = r / n : r = t * n
    } else o ? t = r / n : i  &&  (r = t * n);
return {

    width: r,
    height: t
}
}
var Ae = String.fromCharCode,
We = /^data:.*,
/;

function Le(e) {

    var n,
    t = new DataView(e);
    try {

        var r,
        a,
        o;
        if (255   == =  t.getUint8(0)  &&  216   == =  t.getUint8(1))
        for (var i = t.byteLength, l = 2; l + 1 < i;) {

            if (255   == =  t.getUint8(l)  &&  225   == =  t.getUint8(l + 1)) {

                a = l;
                break
            }
        l  +=  1
    }
if (a) {

    var c = a + 10;
    if ("Exif"   == =  function(e, n, t) {

        var r = "";
        t  +=  n;
        for (var a = n; a < t; a  +=  1) r  +=  Ae(e.getUint8(a));
        return r
    }(t, a + 4, 4)) {

    var s = t.getUint16(c);
    if (((r = 18761   == =  s)  ||  19789   == =  s)  &&  42   == =  t.getUint16(c + 2, r)) {

        var u = t.getUint32(c + 4, r);
        u  >=  8  &&  (o = c + u)
    }
}
}
if (o) {

    var d,
    f,
    p = t.getUint16(o, r);
    for (f = 0; f < p; f  +=  1)
    if (d = o + 12 * f + 2, 274   == =  t.getUint16(d, r)) {

        d  +=  8,
        n = t.getUint16(d, r),
        t.setUint16(d, 1, r);
        break
    }
}
} catch (e) {

n = 1
}
return n
}
var Fe = {

    render: function() {

        this.initContainer(),
        this.initCanvas(),
        this.initCropBox(),
        this.renderCanvas(),
        this.cropped  &&  this.renderCropBox()
    },
initContainer: function() {

    var e = this.element,
    n = this.options,
    t = this.container,
    r = this.cropper,
    a = Number(n.minContainerWidth),
    o = Number(n.minContainerHeight);
    ge(r, _),
    ve(e, _);
    var i = {

        width: Math.max(t.offsetWidth, a  >=  0 ? a : 200),
        height: Math.max(t.offsetHeight, o  >=  0 ? o : 100)
    };
this.containerData = i,
be(r, {

    width: i.width,
    height: i.height
}),
ge(e, _),
ve(r, _)
},
initCanvas: function() {

    var e = this.containerData,
    n = this.imageData,
    t = this.options.viewMode,
    r = Math.abs(n.rotate) % 180  ==  90,
    a = r ? n.naturalHeight : n.naturalWidth,
    o = r ? n.naturalWidth : n.naturalHeight,
    i = a / o,
    l = e.width,
    c = e.height;
    e.height * i > e.width ? 3   == =  t ? l = e.height * i : c = e.width / i : 3   == =  t ? c = e.width / i : l = e.height * i;
    var s = {

        aspectRatio: i,
        naturalWidth: a,
        naturalHeight: o,
        width: l,
        height: c
    };
this.canvasData = s,
this.limited = 1   == =  t  ||  2   == =  t,
this.limitCanvas(!0, !0),
s.width = Math.min(Math.max(s.width, s.minWidth), s.maxWidth),
s.height = Math.min(Math.max(s.height, s.minHeight), s.maxHeight),
s.left = (e.width - s.width) / 2,
s.top = (e.height - s.height) / 2,
s.oldLeft = s.left,
s.oldTop = s.top,
this.initialCanvasData = fe({
}, s)
},
limitCanvas: function(e, n) {

    var t = this.options,
    r = this.containerData,
    a = this.canvasData,
    o = this.cropBoxData,
    i = t.viewMode,
    l = a.aspectRatio,
    c = this.cropped  &&  o;
    if (e) {

        var s = Number(t.minCanvasWidth)  ||  0,
        u = Number(t.minCanvasHeight)  ||  0;
        i > 1 ? (s = Math.max(s, r.width), u = Math.max(u, r.height), 3   == =  i  &&  (u * l > s ? s = u * l : u = s / l)) : i > 0  &&  (s ? s = Math.max(s, c ? o.width : 0) : u ? u = Math.max(u, c ? o.height : 0) : c  &&  (s = o.width, (u = o.height) * l > s ? s = u * l : u = s / l));
        var d = ze({

            aspectRatio: l,
            width: s,
            height: u
        });
    s = d.width,
    u = d.height,
    a.minWidth = s,
    a.minHeight = u,
    a.maxWidth = 1 / 0,
    a.maxHeight = 1 / 0
}
if (n)
if (i > (c ? 0 : 1)) {

    var f = r.width - a.width,
    p = r.height - a.height;
    a.minLeft = Math.min(0, f),
    a.minTop = Math.min(0, p),
    a.maxLeft = Math.max(0, f),
    a.maxTop = Math.max(0, p),
    c  &&  this.limited  &&  (a.minLeft = Math.min(o.left, o.left + (o.width - a.width)), a.minTop = Math.min(o.top, o.top + (o.height - a.height)), a.maxLeft = o.left, a.maxTop = o.top, 2   == =  i  &&  (a.width  >=  r.width  &&  (a.minLeft = Math.min(0, f), a.maxLeft = Math.max(0, f)), a.height  >=  r.height  &&  (a.minTop = Math.min(0, p), a.maxTop = Math.max(0, p))))
} else a.minLeft = -a.width,
a.minTop = -a.height,
a.maxLeft = r.width,
a.maxTop = r.height
},
renderCanvas: function(e, n) {

    var t = this.canvasData,
    r = this.imageData;
    if (n) {

        var a = function(e) {

            var n = e.width,
            t = e.height,
            r = e.degree;
            if (90  ==  (r = Math.abs(r) % 180)) return {

                width: t,
                height: n
            };
        var a = r % 90 * Math.PI / 180,
        o = Math.sin(a),
        i = Math.cos(a),
        l = n * i + t * o,
        c = n * o + t * i;
        return r > 90 ? {

            width: c,
            height: l
        } : {

        width: l,
        height: c
    }
}({

width: r.naturalWidth * Math.abs(r.scaleX  ||  1),
height: r.naturalHeight * Math.abs(r.scaleY  ||  1),
degree: r.rotate  ||  0
}),
o = a.width,
i = a.height,
l = t.width * (o / t.naturalWidth),
c = t.height * (i / t.naturalHeight);
t.left  -=  (l - t.width) / 2,
t.top  -=  (c - t.height) / 2,
t.width = l,
t.height = c,
t.aspectRatio = o / i,
t.naturalWidth = o,
t.naturalHeight = i,
this.limitCanvas(!0, !1)
}(t.width > t.maxWidth  ||  t.width < t.minWidth)  &&  (t.left = t.oldLeft),
(t.height > t.maxHeight  ||  t.height < t.minHeight)  &&  (t.top = t.oldTop),
t.width = Math.min(Math.max(t.width, t.minWidth), t.maxWidth),
t.height = Math.min(Math.max(t.height, t.minHeight), t.maxHeight),
this.limitCanvas(!1, !0),
t.left = Math.min(Math.max(t.left, t.minLeft), t.maxLeft),
t.top = Math.min(Math.max(t.top, t.minTop), t.maxTop),
t.oldLeft = t.left,
t.oldTop = t.top,
be(this.canvas, fe({

    width: t.width,
    height: t.height
}, De({

translateX: t.left,
translateY: t.top
}))),
this.renderImage(e),
this.cropped  &&  this.limited  &&  this.limitCropBox(!0, !0)
},
renderImage: function(e) {

    var n = this.canvasData,
    t = this.imageData,
    r = t.naturalWidth * (n.width / n.naturalWidth),
    a = t.naturalHeight * (n.height / n.naturalHeight);
    fe(t, {

        width: r,
        height: a,
        left: (n.width - r) / 2,
        top: (n.height - a) / 2
    }),
be(this.image, fe({

    width: t.width,
    height: t.height
}, De(fe({

translateX: t.left,
translateY: t.top
}, t)))),
e  &&  this.output()
},
initCropBox: function() {

    var e = this.options,
    n = this.canvasData,
    t = e.aspectRatio  ||  e.initialAspectRatio,
    r = Number(e.autoCropArea)  ||  .8,
    a = {

        width: n.width,
        height: n.height
    };
t  &&  (n.height * t > n.width ? a.height = a.width / t : a.width = a.height * t),
this.cropBoxData = a,
this.limitCropBox(!0, !0),
a.width = Math.min(Math.max(a.width, a.minWidth), a.maxWidth),
a.height = Math.min(Math.max(a.height, a.minHeight), a.maxHeight),
a.width = Math.max(a.minWidth, a.width * r),
a.height = Math.max(a.minHeight, a.height * r),
a.left = n.left + (n.width - a.width) / 2,
a.top = n.top + (n.height - a.height) / 2,
a.oldLeft = a.left,
a.oldTop = a.top,
this.initialCropBoxData = fe({
}, a)
},
limitCropBox: function(e, n) {

    var t = this.options,
    r = this.containerData,
    a = this.canvasData,
    o = this.cropBoxData,
    i = this.limited,
    l = t.aspectRatio;
    if (e) {

        var c = Number(t.minCropBoxWidth)  ||  0,
        s = Number(t.minCropBoxHeight)  ||  0,
        u = i ? Math.min(r.width, a.width, a.width + a.left, r.width - a.left) : r.width,
        d = i ? Math.min(r.height, a.height, a.height + a.top, r.height - a.top) : r.height;
        c = Math.min(c, r.width),
        s = Math.min(s, r.height),
        l  &&  (c  &&  s ? s * l > c ? s = c / l : c = s * l : c ? s = c / l : s  &&  (c = s * l), d * l > u ? d = u / l : u = d * l),
        o.minWidth = Math.min(c, u),
        o.minHeight = Math.min(s, d),
        o.maxWidth = u,
        o.maxHeight = d
    }
n  &&  (i ? (o.minLeft = Math.max(0, a.left), o.minTop = Math.max(0, a.top), o.maxLeft = Math.min(r.width, a.left + a.width) - o.width, o.maxTop = Math.min(r.height, a.top + a.height) - o.height) : (o.minLeft = 0, o.minTop = 0, o.maxLeft = r.width - o.width, o.maxTop = r.height - o.height))
},
renderCropBox: function() {

    var e = this.options,
    n = this.containerData,
    t = this.cropBoxData;
    (t.width > t.maxWidth  ||  t.width < t.minWidth)  &&  (t.left = t.oldLeft),
    (t.height > t.maxHeight  ||  t.height < t.minHeight)  &&  (t.top = t.oldTop),
    t.width = Math.min(Math.max(t.width, t.minWidth), t.maxWidth),
    t.height = Math.min(Math.max(t.height, t.minHeight), t.maxHeight),
    this.limitCropBox(!1, !0),
    t.left = Math.min(Math.max(t.left, t.minLeft), t.maxLeft),
    t.top = Math.min(Math.max(t.top, t.minTop), t.maxTop),
    t.oldLeft = t.left,
    t.oldTop = t.top,
    e.movable  &&  e.cropBoxMovable  &&  Oe(this.face, I, t.width  >=  n.width  &&  t.height  >=  n.height ? h : p),
    be(this.cropBox, fe({

        width: t.width,
        height: t.height
    }, De({

    translateX: t.left,
    translateY: t.top
}))),
this.cropped  &&  this.limited  &&  this.limitCanvas(!0, !0),
this.disabled  ||  this.output()
},
output: function() {

    this.preview(),
    Me(this.element, A, this.getData())
}
},
Be = {

    initPreview: function() {

        var e = this.element,
        n = this.crossOrigin,
        t = this.options.preview,
        r = n ? this.crossOriginUrl : this.url,
        a = e.alt  ||  "The image to preview",
        o = document.createElement("img");
        if (n  &&  (o.crossOrigin = n), o.src = r, o.alt = a, this.viewBox.appendChild(o), this.viewBoxImage = o, t) {

            var i = t;
            "string"  ==  typeof t ? i = e.ownerDocument.querySelectorAll(t) : t.querySelector  &&  (i = [t]),
            this.previews = i,
            de(i, (function(e) {

                var t = document.createElement("img");
                Oe(e, T, {

                    width: e.offsetWidth,
                    height: e.offsetHeight,
                    html: e.innerHTML
                }), n  &&  (t.crossOrigin = n), t.src = r, t.alt = a, t.style.cssText = 'display:block;
            width:100%;
            height:auto;
            min-width:0!important;
            min-height:0!important;
            max-width:none!important;
            max-height:none!important;
            image-orientation:0deg!important;
            "', e.innerHTML = "", e.appendChild(t)
        }))
}
},
resetPreview: function() {

    de(this.previews, (function(e) {

        var n = ke(e, T);
        be(e, {

            width: n.width,
            height: n.height
        }), e.innerHTML = n.html,
    function(e, n) {

        if (oe(e[n])) try {

            delete e[n]
        } catch (t) {

        e[n] = void 0
    } else if (e.dataset) try {

    delete e.dataset[n]
} catch (t) {

e.dataset[n] = void 0
} else e.removeAttribute("data-".concat(xe(n)))
}(e, T)
}))
},
preview: function() {

    var e = this.imageData,
    n = this.canvasData,
    t = this.cropBoxData,
    r = t.width,
    a = t.height,
    o = e.width,
    i = e.height,
    l = t.left - n.left - e.left,
    c = t.top - n.top - e.top;
    this.cropped  &&  !this.disabled  &&  (be(this.viewBoxImage, fe({

        width: o,
        height: i
    }, De(fe({

    translateX: -l,
    translateY: -c
}, e)))), de(this.previews, (function(n) {

var t = ke(n, T),
s = t.width,
u = t.height,
d = s,
f = u,
p = 1;
r  &&  (f = a * (p = s / r)), a  &&  f > u  &&  (d = r * (p = u / a), f = u), be(n, {

    width: d,
    height: f
}), be(n.getElementsByTagName("img")[0], fe({

width: o * p,
height: i * p
}, De(fe({

translateX: -l * p,
translateY: -c * p
}, e))))
})))
}
},
Ue = {

    bind: function() {

        var e = this.element,
        n = this.options,
        t = this.cropper;
        ce(n.cropstart)  &&  _e(e, F, n.cropstart),
        ce(n.cropmove)  &&  _e(e, L, n.cropmove),
        ce(n.cropend)  &&  _e(e, W, n.cropend),
        ce(n.crop)  &&  _e(e, A, n.crop),
        ce(n.zoom)  &&  _e(e, K, n.zoom),
        _e(t, U, this.onCropStart = this.cropStart.bind(this)),
        n.zoomable  &&  n.zoomOnWheel  &&  _e(t, V, this.onWheel = this.wheel.bind(this), {

            passive: !1,
            capture: !0
        }),
    n.toggleDragModeOnDblclick  &&  _e(t, B, this.onDblclick = this.dblclick.bind(this)),
    _e(e.ownerDocument, H, this.onCropMove = this.cropMove.bind(this)),
    _e(e.ownerDocument, Y, this.onCropEnd = this.cropEnd.bind(this)),
    n.responsive  &&  _e(window, q, this.onResize = this.resize.bind(this))
},
unbind: function() {

    var e = this.element,
    n = this.options,
    t = this.cropper;
    ce(n.cropstart)  &&  Pe(e, F, n.cropstart),
    ce(n.cropmove)  &&  Pe(e, L, n.cropmove),
    ce(n.cropend)  &&  Pe(e, W, n.cropend),
    ce(n.crop)  &&  Pe(e, A, n.crop),
    ce(n.zoom)  &&  Pe(e, K, n.zoom),
    Pe(t, U, this.onCropStart),
    n.zoomable  &&  n.zoomOnWheel  &&  Pe(t, V, this.onWheel, {

        passive: !1,
        capture: !0
    }),
n.toggleDragModeOnDblclick  &&  Pe(t, B, this.onDblclick),
Pe(e.ownerDocument, H, this.onCropMove),
Pe(e.ownerDocument, Y, this.onCropEnd),
n.responsive  &&  Pe(window, q, this.onResize)
}
},
He = {

    resize: function() {

        if (!this.disabled) {

            var e,
            n,
            t = this.options,
            r = this.container,
            a = this.containerData,
            o = r.offsetWidth / a.width,
            i = r.offsetHeight / a.height,
            l = Math.abs(o - 1) > Math.abs(i - 1) ? o : i;
            1  ! ==   l  &&  (t.restore  &&  (e = this.getCanvasData(), n = this.getCropBoxData()), this.render(), t.restore  &&  (this.setCanvasData(de(e, (function(n, t) {

                e[t] = n * l
            }))), this.setCropBoxData(de(n, (function(e, t) {

            n[t] = e * l
        })))))
}
},
dblclick: function() {

    var e,
    n;
    this.disabled  ||  this.options.dragMode   == =  z  ||  this.setDragMode((e = this.dragBox, n = C, (e.classList ? e.classList.contains(n) : e.className.indexOf(n) > -1) ? R : D))
},
wheel: function(e) {

    var n = this,
    t = Number(this.options.wheelZoomRatio)  ||  .1,
    r = 1;
    this.disabled  ||  (e.preventDefault(), this.wheeling  ||  (this.wheeling = !0, setTimeout((function() {

        n.wheeling = !1
    }), 50), e.deltaY ? r = e.deltaY > 0 ? 1 : -1 : e.wheelDelta ? r = -e.wheelDelta / 120 : e.detail  &&  (r = e.detail > 0 ? 1 : -1), this.zoom(-r * t, e)))
},
cropStart: function(e) {

    var n = e.buttons,
    t = e.button;
    if (!(this.disabled  ||  ("mousedown"   == =  e.type  ||  "pointerdown"   == =  e.type  &&  "mouse"   == =  e.pointerType)  &&  (te(n)  &&  1  ! ==   n  ||  te(t)  &&  0  ! ==   t  ||  e.ctrlKey))) {

        var r,
        a = this.options,
        o = this.pointers;
        e.changedTouches ? de(e.changedTouches, (function(e) {

            o[e.identifier] = Re(e)
        })) : o[e.pointerId  ||  0] = Re(e),
    r = Object.keys(o).length > 1  &&  a.zoomable  &&  a.zoomOnTouch ? b : ke(e.target, I),
    Z.test(r)  &&  !1  ! ==   Me(this.element, F, {

        originalEvent: e,
        action: r
    })  &&  (e.preventDefault(), this.action = r, this.cropping = !1, r   == =  m  &&  (this.cropping = !0, ge(this.dragBox, S)))
}
},
cropMove: function(e) {

    var n = this.action;
    if (!this.disabled  &&  n) {

        var t = this.pointers;
        e.preventDefault(),
        !1  ! ==   Me(this.element, L, {

            originalEvent: e,
            action: n
        })  &&  (e.changedTouches ? de(e.changedTouches, (function(e) {

        fe(t[e.identifier]  ||  {
        }, Re(e, !0))
})) : fe(t[e.pointerId  ||  0]  ||  {
}, Re(e, !0)), this.change(e))
}
},
cropEnd: function(e) {

    if (!this.disabled) {

        var n = this.action,
        t = this.pointers;
        e.changedTouches ? de(e.changedTouches, (function(e) {

            delete t[e.identifier]
        })) : delete t[e.pointerId  ||  0],
    n  &&  (e.preventDefault(), Object.keys(t).length  ||  (this.action = ""), this.cropping  &&  (this.cropping = !1, ye(this.dragBox, S, this.cropped  &&  this.options.modal)), Me(this.element, W, {

        originalEvent: e,
        action: n
    }))
}
}
},
Ye = {

    change: function(e) {

        var t,
        r = this.options,
        a = this.canvasData,
        o = this.containerData,
        i = this.cropBoxData,
        l = this.pointers,
        c = this.action,
        s = r.aspectRatio,
        u = i.left,
        d = i.top,
        f = i.width,
        C = i.height,
        P = u + f,
        M = d + C,
        j = 0,
        S = 0,
        N = o.width,
        I = o.height,
        T = !0;
        !s  &&  e.shiftKey  &&  (s = f  &&  C ? f / C : 1),
        this.limited  &&  (j = i.minLeft, S = i.minTop, N = j + Math.min(o.width, a.width, a.left + a.width), I = S + Math.min(o.height, a.height, a.top + a.height));
        var D = l[Object.keys(l)[0]],
        R = {

            x: D.endX - D.startX,
            y: D.endY - D.startY
        },
    z = function(e) {

        switch (e) {

            case g:
            P + R.x > N  &&  (R.x = N - P);
            break;
            case v:
            u + R.x < j  &&  (R.x = j - u);
            break;
            case w:
            d + R.y < S  &&  (R.y = S - d);
            break;
            case y:
            M + R.y > I  &&  (R.y = I - M)
        }
};
switch (c) {

    case p:
    u  +=  R.x,
    d  +=  R.y;
    break;
    case g:
    if (R.x  >=  0  &&  (P  >=  N  ||  s  &&  (d  <=  S  ||  M  >=  I))) {

        T = !1;
        break
    }
z(g),
(f  +=  R.x) < 0  &&  (c = v, u  -=  f = -f),
s  &&  (C = f / s, d  +=  (i.height - C) / 2);
break;
case w:
if (R.y  <=  0  &&  (d  <=  S  ||  s  &&  (u  <=  j  ||  P  >=  N))) {

    T = !1;
    break
}
z(w),
C  -=  R.y,
d  +=  R.y,
C < 0  &&  (c = y, d  -=  C = -C),
s  &&  (f = C * s, u  +=  (i.width - f) / 2);
break;
case v:
if (R.x  <=  0  &&  (u  <=  j  ||  s  &&  (d  <=  S  ||  M  >=  I))) {

    T = !1;
    break
}
z(v),
f  -=  R.x,
u  +=  R.x,
f < 0  &&  (c = g, u  -=  f = -f),
s  &&  (C = f / s, d  +=  (i.height - C) / 2);
break;
case y:
if (R.y  >=  0  &&  (M  >=  I  ||  s  &&  (u  <=  j  ||  P  >=  N))) {

    T = !1;
    break
}
z(y),
(C  +=  R.y) < 0  &&  (c = w, d  -=  C = -C),
s  &&  (f = C * s, u  +=  (i.width - f) / 2);
break;
case x:
if (s) {

    if (R.y  <=  0  &&  (d  <=  S  ||  P  >=  N)) {

        T = !1;
        break
    }
z(w),
C  -=  R.y,
d  +=  R.y,
f = C * s
} else z(w),
z(g),
R.x  >=  0 ? P < N ? f  +=  R.x : R.y  <=  0  &&  d  <=  S  &&  (T = !1) : f  +=  R.x,
R.y  <=  0 ? d > S  &&  (C  -=  R.y, d  +=  R.y) : (C  -=  R.y, d  +=  R.y);
f < 0  &&  C < 0 ? (c = E, d  -=  C = -C, u  -=  f = -f) : f < 0 ? (c = k, u  -=  f = -f) : C < 0  &&  (c = O, d  -=  C = -C);
break;
case k:
if (s) {

    if (R.y  <=  0  &&  (d  <=  S  ||  u  <=  j)) {

        T = !1;
        break
    }
z(w),
C  -=  R.y,
d  +=  R.y,
f = C * s,
u  +=  i.width - f
} else z(w),
z(v),
R.x  <=  0 ? u > j ? (f  -=  R.x, u  +=  R.x) : R.y  <=  0  &&  d  <=  S  &&  (T = !1) : (f  -=  R.x, u  +=  R.x),
R.y  <=  0 ? d > S  &&  (C  -=  R.y, d  +=  R.y) : (C  -=  R.y, d  +=  R.y);
f < 0  &&  C < 0 ? (c = O, d  -=  C = -C, u  -=  f = -f) : f < 0 ? (c = x, u  -=  f = -f) : C < 0  &&  (c = E, d  -=  C = -C);
break;
case E:
if (s) {

    if (R.x  <=  0  &&  (u  <=  j  ||  M  >=  I)) {

        T = !1;
        break
    }
z(v),
f  -=  R.x,
u  +=  R.x,
C = f / s
} else z(y),
z(v),
R.x  <=  0 ? u > j ? (f  -=  R.x, u  +=  R.x) : R.y  >=  0  &&  M  >=  I  &&  (T = !1) : (f  -=  R.x, u  +=  R.x),
R.y  >=  0 ? M < I  &&  (C  +=  R.y) : C  +=  R.y;
f < 0  &&  C < 0 ? (c = x, d  -=  C = -C, u  -=  f = -f) : f < 0 ? (c = O, u  -=  f = -f) : C < 0  &&  (c = k, d  -=  C = -C);
break;
case O:
if (s) {

    if (R.x  >=  0  &&  (P  >=  N  ||  M  >=  I)) {

        T = !1;
        break
    }
z(g),
C = (f  +=  R.x) / s
} else z(y),
z(g),
R.x  >=  0 ? P < N ? f  +=  R.x : R.y  >=  0  &&  M  >=  I  &&  (T = !1) : f  +=  R.x,
R.y  >=  0 ? M < I  &&  (C  +=  R.y) : C  +=  R.y;
f < 0  &&  C < 0 ? (c = k, d  -=  C = -C, u  -=  f = -f) : f < 0 ? (c = E, u  -=  f = -f) : C < 0  &&  (c = x, d  -=  C = -C);
break;
case h:
this.move(R.x, R.y),
T = !1;
break;
case b:
this.zoom(function(e) {

    var t = n({
    }, e),
r = 0;
return de(e, (function(e, n) {

    delete t[n], de(t, (function(n) {

        var t = Math.abs(e.startX - n.startX),
        a = Math.abs(e.startY - n.startY),
        o = Math.abs(e.endX - n.endX),
        i = Math.abs(e.endY - n.endY),
        l = Math.sqrt(t * t + a * a),
        c = (Math.sqrt(o * o + i * i) - l) / l;
        Math.abs(c) > Math.abs(r)  &&  (r = c)
    }))
})), r
}(l), e),
T = !1;
break;
case m:
if (!R.x  ||  !R.y) {

    T = !1;
    break
}
t = je(this.cropper),
u = D.startX - t.left,
d = D.startY - t.top,
f = i.minWidth,
C = i.minHeight,
R.x > 0 ? c = R.y > 0 ? O : x : R.x < 0  &&  (u  -=  f, c = R.y > 0 ? E : k),
R.y < 0  &&  (d  -=  C),
this.cropped  ||  (ve(this.cropBox, _), this.cropped = !0, this.limited  &&  this.limitCropBox(!0, !0))
}
T  &&  (i.width = f, i.height = C, i.left = u, i.top = d, this.action = c, this.renderCropBox()),
de(l, (function(e) {

    e.startX = e.endX, e.startY = e.endY
}))
}
},
Xe = {

    crop: function() {

        return !this.ready  ||  this.cropped  ||  this.disabled  ||  (this.cropped = !0, this.limitCropBox(!0, !0), this.options.modal  &&  ge(this.dragBox, S), ve(this.cropBox, _), this.setCropBoxData(this.initialCropBoxData)),
        this
    },
reset: function() {

    return this.ready  &&  !this.disabled  &&  (this.imageData = fe({
    }, this.initialImageData), this.canvasData = fe({
}, this.initialCanvasData), this.cropBoxData = fe({
}, this.initialCropBoxData), this.renderCanvas(), this.cropped  &&  this.renderCropBox()),
this
},
clear: function() {

    return this.cropped  &&  !this.disabled  &&  (fe(this.cropBoxData, {

        left: 0,
        top: 0,
        width: 0,
        height: 0
    }), this.cropped = !1, this.renderCropBox(), this.limitCanvas(!0, !0), this.renderCanvas(), ve(this.dragBox, S), ge(this.cropBox, _)),
this
},
replace: function(e) {

    var n = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1];
    return !this.disabled  &&  e  &&  (this.isImg  &&  (this.element.src = e), n ? (this.url = e, this.image.src = e, this.ready  &&  (this.viewBoxImage.src = e, de(this.previews, (function(n) {

        n.getElementsByTagName("img")[0].src = e
    })))) : (this.isImg  &&  (this.replaced = !0), this.options.data = null, this.uncreate(), this.load(e))),
this
},
enable: function() {

    return this.ready  &&  this.disabled  &&  (this.disabled = !1, ve(this.cropper, P)),
    this
},
disable: function() {

    return this.ready  &&  !this.disabled  &&  (this.disabled = !0, ge(this.cropper, P)),
    this
},
destroy: function() {

    var e = this.element;
    return e[f] ? (e[f] = void 0, this.isImg  &&  this.replaced  &&  (e.src = this.originalUrl), this.uncreate(), this) : this
},
move: function(e) {

    var n = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : e,
    t = this.canvasData,
    r = t.left,
    a = t.top;
    return this.moveTo(ae(e) ? e : r + Number(e), ae(n) ? n : a + Number(n))
},
moveTo: function(e) {

    var n = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : e,
    t = this.canvasData,
    r = !1;
    return e = Number(e),
    n = Number(n),
    this.ready  &&  !this.disabled  &&  this.options.movable  &&  (te(e)  &&  (t.left = e, r = !0), te(n)  &&  (t.top = n, r = !0), r  &&  this.renderCanvas(!0)),
    this
},
zoom: function(e, n) {

    var t = this.canvasData;
    return e = (e = Number(e)) < 0 ? 1 / (1 - e) : 1 + e,
    this.zoomTo(t.width * e / t.naturalWidth, null, n)
},
zoomTo: function(e, n, t) {

    var r = this.options,
    a = this.canvasData,
    o = a.width,
    i = a.height,
    l = a.naturalWidth,
    c = a.naturalHeight;
    if ((e = Number(e))  >=  0  &&  this.ready  &&  !this.disabled  &&  r.zoomable) {

        var s = l * e,
        u = c * e;
        if (!1   == =  Me(this.element, K, {

            ratio: e,
            oldRatio: o / l,
            originalEvent: t
        })) return this;
    if (t) {

        var d = this.pointers,
        f = je(this.cropper),
        p = d  &&  Object.keys(d).length ? function(e) {

            var n = 0,
            t = 0,
            r = 0;
            return de(e, (function(e) {

                var a = e.startX,
                o = e.startY;
                n  +=  a, t  +=  o, r  +=  1
            })),
        {

            pageX: n  /=  r,
            pageY: t  /=  r
        }
}(d) : {

pageX: t.pageX,
pageY: t.pageY
};
a.left  -=  (s - o) * ((p.pageX - f.left - a.left) / o),
a.top  -=  (u - i) * ((p.pageY - f.top - a.top) / i)
} else le(n)  &&  te(n.x)  &&  te(n.y) ? (a.left  -=  (s - o) * ((n.x - a.left) / o), a.top  -=  (u - i) * ((n.y - a.top) / i)) : (a.left  -=  (s - o) / 2, a.top  -=  (u - i) / 2);
a.width = s,
a.height = u,
this.renderCanvas(!0)
}
return this
},
rotate: function(e) {

    return this.rotateTo((this.imageData.rotate  ||  0) + Number(e))
},
rotateTo: function(e) {

    return te(e = Number(e))  &&  this.ready  &&  !this.disabled  &&  this.options.rotatable  &&  (this.imageData.rotate = e % 360, this.renderCanvas(!0, !0)),
    this
},
scaleX: function(e) {

    var n = this.imageData.scaleY;
    return this.scale(e, te(n) ? n : 1)
},
scaleY: function(e) {

    var n = this.imageData.scaleX;
    return this.scale(te(n) ? n : 1, e)
},
scale: function(e) {

    var n = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : e,
    t = this.imageData,
    r = !1;
    return e = Number(e),
    n = Number(n),
    this.ready  &&  !this.disabled  &&  this.options.scalable  &&  (te(e)  &&  (t.scaleX = e, r = !0), te(n)  &&  (t.scaleY = n, r = !0), r  &&  this.renderCanvas(!0, !0)),
    this
},
getData: function() {

    var e,
    n = arguments.length > 0  &&  void 0  ! ==   arguments[0]  &&  arguments[0],
    t = this.options,
    r = this.imageData,
    a = this.canvasData,
    o = this.cropBoxData;
    if (this.ready  &&  this.cropped) {

        e = {

            x: o.left - a.left,
            y: o.top - a.top,
            width: o.width,
            height: o.height
        };
    var i = r.width / r.naturalWidth;
    if (de(e, (function(n, t) {

        e[t] = n / i
    })), n) {

    var l = Math.round(e.y + e.height),
    c = Math.round(e.x + e.width);
    e.x = Math.round(e.x),
    e.y = Math.round(e.y),
    e.width = c - e.x,
    e.height = l - e.y
}
} else e = {

x: 0,
y: 0,
width: 0,
height: 0
};
return t.rotatable  &&  (e.rotate = r.rotate  ||  0),
t.scalable  &&  (e.scaleX = r.scaleX  ||  1, e.scaleY = r.scaleY  ||  1),
e
},
setData: function(e) {

    var n = this.options,
    t = this.imageData,
    r = this.canvasData,
    a = {
    };
if (this.ready  &&  !this.disabled  &&  le(e)) {

    var o = !1;
    n.rotatable  &&  te(e.rotate)  &&  e.rotate  ! ==   t.rotate  &&  (t.rotate = e.rotate, o = !0),
    n.scalable  &&  (te(e.scaleX)  &&  e.scaleX  ! ==   t.scaleX  &&  (t.scaleX = e.scaleX, o = !0), te(e.scaleY)  &&  e.scaleY  ! ==   t.scaleY  &&  (t.scaleY = e.scaleY, o = !0)),
    o  &&  this.renderCanvas(!0, !0);
    var i = t.width / t.naturalWidth;
    te(e.x)  &&  (a.left = e.x * i + r.left),
    te(e.y)  &&  (a.top = e.y * i + r.top),
    te(e.width)  &&  (a.width = e.width * i),
    te(e.height)  &&  (a.height = e.height * i),
    this.setCropBoxData(a)
}
return this
},
getContainerData: function() {

    return this.ready ? fe({
    }, this.containerData) : {
}
},
getImageData: function() {

    return this.sized ? fe({
    }, this.imageData) : {
}
},
getCanvasData: function() {

    var e = this.canvasData,
    n = {
    };
return this.ready  &&  de(["left", "top", "width", "height", "naturalWidth", "naturalHeight"], (function(t) {

    n[t] = e[t]
})),
n
},
setCanvasData: function(e) {

    var n = this.canvasData,
    t = n.aspectRatio;
    return this.ready  &&  !this.disabled  &&  le(e)  &&  (te(e.left)  &&  (n.left = e.left), te(e.top)  &&  (n.top = e.top), te(e.width) ? (n.width = e.width, n.height = e.width / t) : te(e.height)  &&  (n.height = e.height, n.width = e.height * t), this.renderCanvas(!0)),
    this
},
getCropBoxData: function() {

    var e,
    n = this.cropBoxData;
    return this.ready  &&  this.cropped  &&  (e = {

        left: n.left,
        top: n.top,
        width: n.width,
        height: n.height
    }),
e  ||  {
}
},
setCropBoxData: function(e) {

    var n,
    t,
    r = this.cropBoxData,
    a = this.options.aspectRatio;
    return this.ready  &&  this.cropped  &&  !this.disabled  &&  le(e)  &&  (te(e.left)  &&  (r.left = e.left), te(e.top)  &&  (r.top = e.top), te(e.width)  &&  e.width  ! ==   r.width  &&  (n = !0, r.width = e.width), te(e.height)  &&  e.height  ! ==   r.height  &&  (t = !0, r.height = e.height), a  &&  (n ? r.height = r.width / a : t  &&  (r.width = r.height * a)), this.renderCropBox()),
    this
},
getCroppedCanvas: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : {
    };
if (!this.ready  ||  !window.HTMLCanvasElement) return null;
var n = this.canvasData,
t = function(e, n, t, r) {

    var a = n.aspectRatio,
    i = n.naturalWidth,
    l = n.naturalHeight,
    c = n.rotate,
    s = void 0   == =  c ? 0 : c,
    u = n.scaleX,
    d = void 0   == =  u ? 1 : u,
    f = n.scaleY,
    p = void 0   == =  f ? 1 : f,
    m = t.aspectRatio,
    h = t.naturalWidth,
    b = t.naturalHeight,
    g = r.fillColor,
    v = void 0   == =  g ? "transparent" : g,
    y = r.imageSmoothingEnabled,
    w = void 0   == =  y  ||  y,
    x = r.imageSmoothingQuality,
    k = void 0   == =  x ? "low" : x,
    O = r.maxWidth,
    E = void 0   == =  O ? 1 / 0 : O,
    C = r.maxHeight,
    P = void 0   == =  C ? 1 / 0 : C,
    _ = r.minWidth,
    M = void 0   == =  _ ? 0 : _,
    j = r.minHeight,
    S = void 0   == =  j ? 0 : j,
    N = document.createElement("canvas"),
    I = N.getContext("2d"),
    T = ze({

        aspectRatio: m,
        width: E,
        height: P
    }),
D = ze({

    aspectRatio: m,
    width: M,
    height: S
}, "cover"),
R = Math.min(T.width, Math.max(D.width, h)),
z = Math.min(T.height, Math.max(D.height, b)),
A = ze({

    aspectRatio: a,
    width: E,
    height: P
}),
W = ze({

    aspectRatio: a,
    width: M,
    height: S
}, "cover"),
L = Math.min(A.width, Math.max(W.width, i)),
F = Math.min(A.height, Math.max(W.height, l)),
B = [-L / 2,
    -F / 2,
    L,
    F];
return N.width = me(R),
N.height = me(z),
I.fillStyle = v,
I.fillRect(0, 0, R, z),
I.save(),
I.translate(R / 2, z / 2),
I.rotate(s * Math.PI / 180),
I.scale(d, p),
I.imageSmoothingEnabled = w,
I.imageSmoothingQuality = k,
I.drawImage.apply(I, [e].concat(o(B.map((function(e) {

    return Math.floor(me(e))
}))))),
I.restore(),
N
}(this.image, this.imageData, n, e);
if (!this.cropped) return t;
var r = this.getData(e.rounded),
a = r.x,
i = r.y,
l = r.width,
c = r.height,
s = t.width / Math.floor(n.naturalWidth);
1  ! ==   s  &&  (a  *=  s, i  *=  s, l  *=  s, c  *=  s);
var u = l / c,
d = ze({

    aspectRatio: u,
    width: e.maxWidth  ||  1 / 0,
    height: e.maxHeight  ||  1 / 0
}),
f = ze({

    aspectRatio: u,
    width: e.minWidth  ||  0,
    height: e.minHeight  ||  0
}, "cover"),
p = ze({

    aspectRatio: u,
    width: e.width  ||  (1  ! ==   s ? t.width : l),
    height: e.height  ||  (1  ! ==   s ? t.height : c)
}),
m = p.width,
h = p.height;
m = Math.min(d.width, Math.max(f.width, m)),
h = Math.min(d.height, Math.max(f.height, h));
var b = document.createElement("canvas"),
g = b.getContext("2d");
b.width = me(m),
b.height = me(h),
g.fillStyle = e.fillColor  ||  "transparent",
g.fillRect(0, 0, m, h);
var v = e.imageSmoothingEnabled,
y = void 0   == =  v  ||  v,
w = e.imageSmoothingQuality;
g.imageSmoothingEnabled = y,
w  &&  (g.imageSmoothingQuality = w);
var x,
k,
O,
E,
C,
P,
_ = t.width,
M = t.height,
j = a,
S = i;
j  <=  -l  ||  j > _ ? (j = 0, x = 0, O = 0, C = 0) : j  <=  0 ? (O = -j, j = 0, C = x = Math.min(_, l + j)) : j  <=  _  &&  (O = 0, C = x = Math.min(l, _ - j)),
x  <=  0  ||  S  <=  -c  ||  S > M ? (S = 0, k = 0, E = 0, P = 0) : S  <=  0 ? (E = -S, S = 0, P = k = Math.min(M, c + S)) : S  <=  M  &&  (E = 0, P = k = Math.min(c, M - S));
var N = [j,
    S,
    x,
    k];
if (C > 0  &&  P > 0) {

    var I = m / l;
    N.push(O * I, E * I, C * I, P * I)
}
return g.drawImage.apply(g, [t].concat(o(N.map((function(e) {

    return Math.floor(me(e))
}))))),
b
},
setAspectRatio: function(e) {

    var n = this.options;
    return this.disabled  ||  ae(e)  ||  (n.aspectRatio = Math.max(0, e)  ||  NaN, this.ready  &&  (this.initCropBox(), this.cropped  &&  this.renderCropBox())),
    this
},
setDragMode: function(e) {

    var n = this.options,
    t = this.dragBox,
    r = this.face;
    if (this.ready  &&  !this.disabled) {

        var a = e   == =  D,
        o = n.movable  &&  e   == =  R;
        e = a  ||  o ? e : z,
        n.dragMode = e,
        Oe(t, I, e),
        ye(t, C, a),
        ye(t, N, o),
        n.cropBoxMovable  ||  (Oe(r, I, e), ye(r, C, a), ye(r, N, o))
    }
return this
}
},
qe = s.Cropper,
Ve = function() {

    function e(n) {

        var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : {
        };
    if (function(e, n) {

        if (!(e instanceof n)) throw new TypeError("Cannot call a class as a function")
    }(this, e), !n  ||  !Q.test(n.tagName)) throw new Error("The first argument is required and must be an <img> or <canvas> element.");
this.element = n,
this.options = fe({
}, ee, le(t)  &&  t),
this.cropped = !1,
this.disabled = !1,
this.pointers = {
},
this.ready = !1,
this.reloading = !1,
this.replaced = !1,
this.sized = !1,
this.sizing = !1,
this.init()
}
return n = e,
r = [{

        key: "noConflict",
        value: function() {

            return window.Cropper = qe,
            e
        }
},
{

    key: "setDefaults",
    value: function(e) {

        fe(ee, le(e)  &&  e)
    }
}],
(t = [{

        key: "init",
        value: function() {

            var e, n = this.element,
            t = n.tagName.toLowerCase();
            if (!n[f]) {

                if (n[f] = this, "img"   == =  t) {

                    if (this.isImg = !0, e = n.getAttribute("src")  ||  "", this.originalUrl = e, !e) return;
                    e = n.src
                } else "canvas"   == =  t  &&  window.HTMLCanvasElement  &&  (e = n.toDataURL());
            this.load(e)
        }
}
}, {

key: "load",
value: function(e) {

    var n = this;
    if (e) {

        this.url = e, this.imageData = {
        };
    var t = this.element,
    r = this.options;
    if (r.rotatable  ||  r.scalable  ||  (r.checkOrientation = !1), r.checkOrientation  &&  window.ArrayBuffer)
    if (G.test(e)) J.test(e) ? this.read((a = e.replace(We, ""), o = atob(a), i = new ArrayBuffer(o.length), de(l = new Uint8Array(i), (function(e, n) {

        l[n] = o.charCodeAt(n)
    })), i)) : this.clone();
else {

    var a, o, i, l, c = new XMLHttpRequest,
    s = this.clone.bind(this);
    this.reloading = !0, this.xhr = c, c.onabort = s, c.onerror = s, c.ontimeout = s, c.onprogress = function() {

        c.getResponseHeader("content-type")  ! ==   $  &&  c.abort()
    }, c.onload = function() {

    n.read(c.response)
}, c.onloadend = function() {

n.reloading = !1, n.xhr = null
}, r.checkCrossOrigin  &&  Ie(e)  &&  t.crossOrigin  &&  (e = Te(e)), c.open("GET", e, !0), c.responseType = "arraybuffer", c.withCredentials = "use-credentials"   == =  t.crossOrigin, c.send()
}
else this.clone()
}
}
}, {

key: "read",
value: function(e) {

    var n = this.options,
    t = this.imageData,
    r = Le(e),
    a = 0,
    o = 1,
    i = 1;
    if (r > 1) {

        this.url = function(e, n) {

            for (var t = [], r = new Uint8Array(e); r.length > 0;) t.push(Ae.apply(null, ue(r.subarray(0, 8192)))), r = r.subarray(8192);
            return "data:".concat(n, ";
            base64, ").concat(btoa(t.join("")))
        }(e, $);
    var l = function(e) {

        var n = 0,
        t = 1,
        r = 1;
        switch (e) {

            case 2:
            t = -1;
            break;
            case 3:
            n = -180;
            break;
            case 4:
            r = -1;
            break;
            case 5:
            n = 90, r = -1;
            break;
            case 6:
            n = 90;
            break;
            case 7:
            n = 90, t = -1;
            break;
            case 8:
            n = -90
        }
    return {

        rotate: n,
        scaleX: t,
        scaleY: r
    }
}(r);
a = l.rotate, o = l.scaleX, i = l.scaleY
}
n.rotatable  &&  (t.rotate = a), n.scalable  &&  (t.scaleX = o, t.scaleY = i), this.clone()
}
}, {

key: "clone",
value: function() {

    var e = this.element,
    n = this.url,
    t = e.crossOrigin,
    r = n;
    this.options.checkCrossOrigin  &&  Ie(n)  &&  (t  ||  (t = "anonymous"), r = Te(n)), this.crossOrigin = t, this.crossOriginUrl = r;
    var a = document.createElement("img");
    t  &&  (a.crossOrigin = t), a.src = r  ||  n, a.alt = e.alt  ||  "The image to crop", this.image = a, a.onload = this.start.bind(this), a.onerror = this.stop.bind(this), ge(a, M), e.parentNode.insertBefore(a, e.nextSibling)
}
}, {

key: "start",
value: function() {

    var e = this,
    n = this.image;
    n.onload = null, n.onerror = null, this.sizing = !0;
    var t = s.navigator  &&  /(?:iPad|iPhone|iPod).*?AppleWebKit/i.test(s.navigator.userAgent),
    r = function(n, t) {

        fe(e.imageData, {

            naturalWidth: n,
            naturalHeight: t,
            aspectRatio: n / t
        }), e.initialImageData = fe({
    }, e.imageData), e.sizing = !1, e.sized = !0, e.build()
};
if (!n.naturalWidth  ||  t) {

    var a = document.createElement("img"),
    o = document.body  ||  document.documentElement;
    this.sizingImage = a, a.onload = function() {

        r(a.width, a.height), t  ||  o.removeChild(a)
    }, a.src = n.src, t  ||  (a.style.cssText = "left:0;
max-height:none!important;
max-width:none!important;
min-height:0!important;
min-width:0!important;
opacity:0;
position:absolute;
top:0;
z-index:-1;
", o.appendChild(a))
} else r(n.naturalWidth, n.naturalHeight)
}
}, {

key: "stop",
value: function() {

    var e = this.image;
    e.onload = null, e.onerror = null, e.parentNode.removeChild(e), this.image = null
}
}, {

key: "build",
value: function() {

    if (this.sized  &&  !this.ready) {

        var e = this.element,
        n = this.options,
        t = this.image,
        r = e.parentNode,
        a = document.createElement("div");
        a.innerHTML = '<div class="cropper-container" touch-action="none"><div class="cropper-wrap-box"><div class="cropper-canvas"></div></div><div class="cropper-drag-box"></div><div class="cropper-crop-box"><span class="cropper-view-box"></span><span class="cropper-dashed dashed-h"></span><span class="cropper-dashed dashed-v"></span><span class="cropper-center"></span><span class="cropper-face"></span><span class="cropper-line line-e" data-cropper-action="e"></span><span class="cropper-line line-n" data-cropper-action="n"></span><span class="cropper-line line-w" data-cropper-action="w"></span><span class="cropper-line line-s" data-cropper-action="s"></span><span class="cropper-point point-e" data-cropper-action="e"></span><span class="cropper-point point-n" data-cropper-action="n"></span><span class="cropper-point point-w" data-cropper-action="w"></span><span class="cropper-point point-s" data-cropper-action="s"></span><span class="cropper-point point-ne" data-cropper-action="ne"></span><span class="cropper-point point-nw" data-cropper-action="nw"></span><span class="cropper-point point-sw" data-cropper-action="sw"></span><span class="cropper-point point-se" data-cropper-action="se"></span></div></div>';
        var o = a.querySelector(".".concat(f, "-container")),
        i = o.querySelector(".".concat(f, "-canvas")),
        l = o.querySelector(".".concat(f, "-drag-box")),
        c = o.querySelector(".".concat(f, "-crop-box")),
        s = c.querySelector(".".concat(f, "-face"));
        this.container = r, this.cropper = o, this.canvas = i, this.dragBox = l, this.cropBox = c, this.viewBox = o.querySelector(".".concat(f, "-view-box")), this.face = s, i.appendChild(t), ge(e, _), r.insertBefore(o, e.nextSibling), ve(t, M), this.initPreview(), this.bind(), n.initialAspectRatio = Math.max(0, n.initialAspectRatio)  ||  NaN, n.aspectRatio = Math.max(0, n.aspectRatio)  ||  NaN, n.viewMode = Math.max(0, Math.min(3, Math.round(n.viewMode)))  ||  0, ge(c, _), n.guides  ||  ge(c.getElementsByClassName("".concat(f, "-dashed")), _), n.center  ||  ge(c.getElementsByClassName("".concat(f, "-center")), _), n.background  &&  ge(o, "".concat(f, "-bg")), n.highlight  ||  ge(s, j), n.cropBoxMovable  &&  (ge(s, N), Oe(s, I, p)), n.cropBoxResizable  ||  (ge(c.getElementsByClassName("".concat(f, "-line")), _), ge(c.getElementsByClassName("".concat(f, "-point")), _)), this.render(), this.ready = !0, this.setDragMode(n.dragMode), n.autoCrop  &&  this.crop(), this.setData(n.data), ce(n.ready)  &&  _e(e, X, n.ready, {

            once: !0
        }), Me(e, X)
}
}
}, {

key: "unbuild",
value: function() {

    if (this.ready) {

        this.ready = !1, this.unbind(), this.resetPreview();
        var e = this.cropper.parentNode;
        e  &&  e.removeChild(this.cropper), ve(this.element, _)
    }
}
}, {

key: "uncreate",
value: function() {

    this.ready ? (this.unbuild(), this.ready = !1, this.cropped = !1) : this.sizing ? (this.sizingImage.onload = null, this.sizing = !1, this.sized = !1) : this.reloading ? (this.xhr.onabort = null, this.xhr.abort()) : this.image  &&  this.stop()
}
}])  &&  a(n.prototype, t),
r  &&  a(n, r),
Object.defineProperty(n, "prototype", {

    writable: !1
}),
n;
var n,
t,
r
}();
return fe(Ve.prototype, Fe, Be, Ue, He, Ye, Xe),
Ve
},
"object"   == =  i(n) ? e.exports = o() : void 0   == =  (a = "function"  ==  typeof(r = o) ? r.call(n, t, n, e) : r)  ||  (e.exports = a)
}

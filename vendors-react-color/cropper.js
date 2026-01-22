/**
 * Module: Cropper
 * Original ID: 99093
 * Exports: Cropper
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = t.Cropper = void 0;
var o = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    r = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? r : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var u in e) "default"  ! ==   u  &&  {
}.hasOwnProperty.call(e, u)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, u))  &&  (i.get  ||  i.set) ? o(l, u, i) : l[u] = e[u]);
return l
}(e, t)
}
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use,
copy,
modify,
and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL,
DIRECT,
INDIRECT,
OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE,
DATA OR PROFITS,
WHETHER IN AN ACTION OF CONTRACT,
NEGLIGENCE OR
OTHER TORTIOUS ACTION,
ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
(n(304883)),
i = r(n(448763));
var l = function() {

    return l = Object.assign  ||  function(e) {

        for (var t, n = 1, r = arguments.length; n < r; n++)
        for (var a in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, a)  &&  (e[a] = t[a]);
        return e
    },
l.apply(this, arguments)
};

function u(e, t) {

    var n = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  t.indexOf(r) < 0  &&  (n[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) t.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (n[r[a]] = e[r[a]])
}
return n
}
var c = t.Cropper = o.default.forwardRef((function(e, t) {

    var n = u(e, []),
    r = n.dragMode,
    a = void 0   == =  r ? "crop" : r,
    c = n.src,
    s = n.style,
    f = n.className,
    d = n.crossOrigin,
    p = n.scaleX,
    v = n.scaleY,
    h = n.enable,
    y = n.zoomTo,
    m = n.rotateTo,
    g = n.alt,
    b = void 0   == =  g ? "picture" : g,
    w = n.ready,
    k = n.onInitialized,
    C = u(n, ["dragMode", "src", "style", "className", "crossOrigin", "scaleX", "scaleY", "enable", "zoomTo", "rotateTo", "alt", "ready", "onInitialized"]),
    E = {

        scaleY: v,
        scaleX: p,
        enable: h,
        zoomTo: y,
        rotateTo: m
    },
x = function() {

    for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
    var n = (0, o.useRef)(null);
    return o.default.useEffect((function() {

        e.forEach((function(e) {

            e  &&  ("function"  ==  typeof e ? e(n.current) : e.current = n.current)
        }))
}), [e]), n
}(t, (0, o.useRef)(null));
return (0, o.useEffect)((function() {

    var e;
    (null   == =  (e = x.current)  ||  void 0   == =  e ? void 0 : e.cropper)  &&  "number"  ==  typeof y  &&  x.current.cropper.zoomTo(y)
}), [n.zoomTo]), (0, o.useEffect)((function() {

var e;
(null   == =  (e = x.current)  ||  void 0   == =  e ? void 0 : e.cropper)  &&  void 0  ! ==   c  &&  x.current.cropper.reset().clear().replace(c)
}), [c]), (0, o.useEffect)((function() {

if (null  ! ==   x.current) {

    var e = new i.default(x.current, l(l({

        dragMode: a
    }, C), {

    ready: function(e) {

        null  ! ==   e.currentTarget  &&  function(e, t) {

            void 0   == =  t  &&  (t = {
            });
        var n = t.enable,
        r = void 0   == =  n  ||  n,
        a = t.scaleX,
        o = void 0   == =  a ? 1 : a,
        i = t.scaleY,
        l = void 0   == =  i ? 1 : i,
        u = t.zoomTo,
        c = void 0   == =  u ? 0 : u,
        s = t.rotateTo;
        r ? e.enable() : e.disable(), e.scaleX(o), e.scaleY(l), void 0  ! ==   s  &&  e.rotateTo(s), c > 0  &&  e.zoomTo(c)
    }(e.currentTarget.cropper, E), w  &&  w(e)
}
}));
k  &&  k(e)
}
return function() {

    var e, t;
    null   == =  (t = null   == =  (e = x.current)  ||  void 0   == =  e ? void 0 : e.cropper)  ||  void 0   == =  t  ||  t.destroy()
}
}), [x]), o.default.createElement("div", {

style: s,
className: f
}, o.default.createElement("img", {

crossOrigin: d,
src: c,
alt: b,
style: {

    opacity: 0,
    maxWidth: "100%"
},
ref: x
}))
}));
t.default = c
}

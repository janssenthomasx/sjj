/**
 * Module: ImageCropper
 * Original ID: 902098
 * Exports: ImageCropper
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ImageCropper = void 0;
var o = i(n(684190)),
r = i(n(999944)),
l = i(n(126007)),
s = i(n(474653)),
c = i(n(690294)),
u = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? i : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? o(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(304883)),
d = i(n(465040));

function p(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
t.ImageCropper = function(e) {

    function t(e) {

        return (0, o.default)(this, t),
        p(this, t, [e])
    }
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "render",
        value: function() {

            var e = this;
            return u.default.createElement("div", {

                className: "cropper-bg-wrapper"
            }, u.default.createElement(d.default, {

            style: {

                height: 428,
                width: 840
            },
        guides: !1,
        ref: function(t) {

            e.cropper = t
        },
    src: this.props.data.src,
    autoCrop: !0,
    viewMode: 1,
    scalable: !1,
    zoomable: !1,
    autoCropArea: 1,
    dragMode: "none",
    zoomOnTouch: !1,
    modal: !0
}))
}
}])
}(u.default.Component)
}

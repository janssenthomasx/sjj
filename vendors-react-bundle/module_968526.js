/**
 * Module: module_968526
 * Original ID: 968526
 */

(e, t, r) => {

    "use strict";
    var n = r(283673),
    i = r(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = n(r(332541)),
a = n(r(751224)),
s = n(r(796219)),
u = function(e, t) {

    if ("function"  ==  typeof WeakMap) var r = new WeakMap,
    n = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        a,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  i(e)  &&  "function"  !=  typeof e) return s;
    if (o = t ? n : r) {

        if (o.has(e)) return o.get(e);
        o.set(e, s)
    }
for (var u in e) "default"  ! ==   u  &&  {
}.hasOwnProperty.call(e, u)  &&  ((a = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, u))  &&  (a.get  ||  a.set) ? o(s, u, a) : s[u] = e[u]);
return s
}(e, t)
}(r(304883)),
c = n(r(99093)),
l = n(r(587071));
r(761658);
var p = n(r(42653));
t.default = function(e) {

    var t = e.imageSrc,
    r = e.parentContainerClass,
    n = e.onCropComplete,
    i = e.onClose,
    f = e.quality,
    d = void 0   == =  f ? .95 : f,
    h = e.outputType,
    m = void 0   == =  h ? "png" : h,
    _ = e.showCropper,
    y = void 0  ! ==   _  &&  _,
    b = e.isMobile,
    g = void 0  ! ==   b  &&  b,
    T = (0, u.useRef)(null),
    S = (0, u.useRef)(null),
    R = (0, u.useState)({
    }),
v = R[0],
w = R[1];
(0, u.useEffect)((function() {

    if (g) w({

        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 1e4
    });
else {

    if (r) {

        var e = document.querySelector("." + r),
        t = e.getBoundingClientRect();
        w({

            position: "fixed",
            top: t.top + "px",
            left: t.right + 12 + "px",
            zIndex: 20989
        });
    var n = function() {

        var t = e.getBoundingClientRect();
        w({

            position: "fixed",
            top: t.top + "px",
            left: t.right + 12 + "px",
            zIndex: 20989
        })
};
return window.addEventListener("resize", n),
function() {

    return window.removeEventListener("resize", n)
}
}
w({

    position: "fixed",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    zIndex: 10990
})
}
}), [r, g]),
(0, u.useEffect)((function() {

    if (y  &&  g) {

        var e = document.body.style.overflow,
        t = document.body.style.position;
        return document.body.style.overflow = "hidden", document.body.style.position = "fixed", document.body.style.width = "100%",
        function() {

            g  &&  (document.body.style.overflow = e, document.body.style.position = t, document.body.style.width = "")
        }
}
}), [y, g]);
var I = function() {

    var e = (0, a.default)(s.default.mark((function e(t, r) {

        return s.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return e.abrupt("return", new Promise((function(e) {

                    var n = {

                        png: "image/png",
                        jpeg: "image/jpeg",
                        webp: "image/webp"
                    }[m],
                i = t.toDataURL(n, d);
                t.toBlob((function(t) {

                    e({

                        base64Data: i,
                        blob: t,
                        cropData: {

                            x: r.x,
                            y: r.y,
                            width: r.width,
                            height: r.height
                        },
                    mimeType: n
                })
        }), n, d)
})));
case 1:
case "end":
return e.stop()
}
}), e)
})));
return function(t, r) {

    return e.apply(this, arguments)
}
}(),
x = function() {

    var e,
    t = null   == =  (e = T.current)  ||  void 0   == =  e ? void 0 : e.cropper;
    if (t  &&  n) {

        var r = t.getCroppedCanvas(),
        i = t.getData();
        r  &&  I(r, i).then(n)
    }
},
P = function() {

    var e = (0, a.default)(s.default.mark((function e() {

        var t, r, o, a, u;
        return s.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                if (r = null   == =  (t = T.current)  ||  void 0   == =  t ? void 0 : t.cropper) {

                    e.next = 1;
                    break
                }
            return e.abrupt("return");
            case 1:
            if (o = r.getCroppedCanvas(), a = r.getData(), !o  ||  !n) {

                e.next = 3;
                break
            }
        return e.next = 2, I(o, a);
        case 2:
        u = e.sent, n(u);
        case 3:
        i  &&  i();
        case 4:
        case "end":
        return e.stop()
    }
}), e)
})));
return function() {

    return e.apply(this, arguments)
}
}(),
E = function(e) {

    e.preventDefault(),
    e.stopPropagation(),
    i  &&  i()
},
M = function() {

    var e = (0, a.default)(s.default.mark((function e(t) {

        return s.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return t.preventDefault(), t.stopPropagation(), e.next = 1, P();
                case 1:
                case "end":
                return e.stop()
            }
    }), e)
})));
return function(t) {

    return e.apply(this, arguments)
}
}();
return u.default.createElement("div", {

    ref: S,
    style: (0, o.default)({
    }, v),
className: "aimaterial-cropper-container " + (y ? "show" : "hidden") + " " + (g ? "mobile" : "desktop")
}, !g  &&  u.default.createElement("div", {

className: "image-cropper-header"
}, u.default.createElement("div", {

className: "image-cropper-title"
}, l.default.t("inspiration_image_search_recognize_region")), u.default.createElement("div", {

onClick: i,
className: "close-button",
"aria-label": "关闭裁剪器"
}, u.default.createElement(p.default, {

type: "iconhs_xian_guanbimulu",
style: {

    fontSize: "16px",
    marginRight: "4px"
}
}), l.default.t("inspiration_image_search_shrink_panel"))), u.default.createElement("div", {

className: "cropper-wrapper"
}, u.default.createElement(c.default, {

ref: T,
src: t,
viewMode: 1,
background: !1,
autoCropArea: .6,
guides: !1,
center: !1,
cropend: x,
ready: function() {

    x()
},
minCropBoxWidth: g ? 48 : 24,
minCropBoxHeight: g ? 48 : 24
})), g  &&  u.default.createElement("div", {

className: "mobile-action-buttons"
}, u.default.createElement("div", {

onClick: E,
onTouchStart: function(e) {

    return e.stopPropagation()
},
onTouchEnd: E,
className: "cancel-button"
}, l.default.t("operate_cancel")), u.default.createElement("div", {

onClick: M,
onTouchStart: function(e) {

    return e.stopPropagation()
},
onTouchEnd: M,
className: "complete-button"
}, l.default.t("imageSelect.confirmButton"))))
}
}

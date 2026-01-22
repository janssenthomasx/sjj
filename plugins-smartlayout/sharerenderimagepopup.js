/**
 * Module: ShareRenderImagePopup
 * Original ID: 951679
 * Exports: ShareRenderImagePopup
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ShareRenderImagePopup = void 0;
var i = o(n(684190)),
r = o(n(999944)),
l = o(n(126007)),
s = o(n(474653)),
c = o(n(690294)),
u = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    o = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var i,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (i = t ? o : n) {

        if (i.has(e)) return i.get(e);
        i.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(304883)),
d = n(538639),
p = n(500992),
g = o(n(681439));
n(560774);
var m = n(497514);

function h(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}
t.ShareRenderImagePopup = function(e) {

    function t() {

        var e;
        (0, i.default)(this, t);
        for (var n = arguments.length, o = new Array(n), a = 0; a < n; a++) o[a] = arguments[a];
        return (e = h(this, t, [].concat(o))).downloadQrcode = function() {

            e.downloadQRCodeV2("#qrcodeCanvasWrapper canvas", "image/jpeg", "".concat(document.title, "-qrcode.jpg")),
            d.message.success(ResourceManager.getString("plugin_render_qrcode_download_success"))
        },
    e.copyUrl = function(e) {

        m.ClipboardUtil.copyText(e) ? d.message.success(ResourceManager.getString("plugin_render_qrcode_copy_success")) : d.message.error(ResourceManager.getString("plugin_render_qrcode_copy_fail"))
    },
e
}
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "downloadQRCodeV2",
        value: function(e, t, n) {

            var o, a = document.querySelector(e).toDataURL(t);
            ! function(e, t) {

                var n = document.createElement("a");
                n.href = e, n.download = t;
                var o = document.createEvent("MouseEvents");
                o.initMouseEvent("click", !0, !1, window, 0, 0, 0, 0, 0, !1, !1, !1, !1, 0, null), n.dispatchEvent(o)
            }(a = a.replace((o = t.toLocaleLowerCase().replace(/jpg/i, "jpeg").match(/png|jpeg|bmp|gif/)[0], "image/".concat(o)), "image/octet-stream"), n)
    }
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props.bindedShareImageInfo,
    n = 640 / (window.devicePixelRatio  ||  1);
    return u.default.createElement(u.default.Fragment, null, u.default.createElement("div", {

        className: "ribpShareVendorHeader"
    }, ResourceManager.getString("plugin_render_qrcode_header")), u.default.createElement("div", {

    className: "ribpQrCode",
    id: "qrcodeCanvasWrapper"
}, u.default.createElement(g.default, {

value: t.url,
size: n
})), u.default.createElement("div", {

className: "ribpShareVendorBtns"
}, u.default.createElement("span", {

onClick: function(t) {

    return e.downloadQrcode()
}
}, ResourceManager.getString("plugin_render_qrcode_download")), u.default.createElement("span", {

onClick: function(n) {

    return e.copyUrl(t.url)
}
}, ResourceManager.getString("plugin_render_qrcode_copy"))), "ezhome"   == =  HSApp.Config.TENANT  &&  u.default.createElement("div", {

className: "ribpShareOtherPlatformTitle"
}, u.default.createElement("span", {

className: "left-divider"
}), u.default.createElement("span", null, ResourceManager.getString("render_ribp_share_to_other_vendor")), u.default.createElement("span", {

className: "right-divider"
})), "ezhome"   == =  HSApp.Config.TENANT  &&  u.default.createElement("div", {

className: "ribpShareOtherPlatformItems"
}, u.default.createElement("a", {

href: t.shareData.weibo,
className: "ribpShareVendor",
target: "_blank",
rel: "noopener noreferrer"
}, u.default.createElement(p.IconfontView, {

showType: "hs_mian_xinlang",
customStyle: {

    fontSize: "22px",
    color: "#fff"
}
})), u.default.createElement("a", {

href: t.shareData.qq,
className: "ribpShareVendor",
target: "_blank",
rel: "noopener noreferrer"
}, u.default.createElement(p.IconfontView, {

showType: "hs_mian_qq",
customStyle: {

    fontSize: "22px",
    color: "#fff"
}
})), u.default.createElement("a", {

href: t.shareData.qzone,
className: "ribpShareVendor",
style: {

    marginRight: 0
},
target: "_blank",
rel: "noopener noreferrer"
}, u.default.createElement(p.IconfontView, {

showType: "hs_mian_kongjian",
customStyle: {

    fontSize: "22px",
    color: "#fff"
}
}))))
}
}])
}(u.PureComponent)
}

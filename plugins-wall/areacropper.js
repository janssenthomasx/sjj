/**
 * Module: AreaCropper
 * Original ID: 559250
 * Exports: AreaCropper
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.AreaCropper = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(690294)),
c = i(n(304883)),
u = n(902098),
d = n(500992);

function p(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
n(112827);
t.AreaCropper = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = p(this, t, [e])).state = {

            rotate: n.props.NS.UI.rotate % 360
        },
    n.rotateImage = n.rotateImage.bind(n),
    n
}
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "rotateImage",
        value: function() {

            this.setState({

                rotate: (this.state.rotate + 270) % 360
            })
    }
}, {

key: "applyImageUnderlay",
value: function(e) {

    this.props.NS.UI.isAiDraw = e, this.props.onApplyUnderlay()
}
}, {

key: "render",
value: function() {

    var e = this.props.NS,
    t = this.state.rotate,
    n = {

        src: e.UI.imgurl + "?x-oss-process=image/resize, m_lfit, h_2000, w_2000, /rotate, ".concat(t)
    };
return c.default.createElement("div", {

    className: "area-cropper-container"
}, c.default.createElement(u.ImageCropper, {

data: n,
ref: function(t) {

    e.UI.imageCropper = t
}
}), c.default.createElement("div", {

className: "area-cropper-footer"
}, c.default.createElement("span", {

onClick: this.rotateImage
}, c.default.createElement(d.IconfontView, {

showType: "hs_shuxingmianban_xuanzhuan90",
customStyle: {

    color: "#000"
},
customBgStyle: {

    background: "#F2F2F2"
},
hoverBgColor: "#e9e9e9",
hoverColor: "#1C1C1C",
clickColor: "#396EFE",
bgExtendSize: 26
})), c.default.createElement(d.Tooltip, {

getPopupContainer: function(e) {

    return e.parentElement
},
animation: !0,
color: "dark",
placement: "top",
title: ResourceManager.getString("plugin_imageunderlay_import_tooltip")
}, c.default.createElement(d.Button, {

className: "area-cropper-btn",
type: "default",
onClick: this.applyImageUnderlay.bind(this, !1)
}, ResourceManager.getString("plugin_imageunderlay_import"))), c.default.createElement(d.Tooltip, {

getPopupContainer: function(e) {

    return e.parentElement
},
animation: !0,
color: "dark",
placement: "top",
title: ResourceManager.getString("plugin_imageunderlay_ai_import_tooltip")
}, c.default.createElement(d.Button, {

className: "area-cropper-btn",
type: "primary",
onClick: this.applyImageUnderlay.bind(this, !0)
}, ResourceManager.getString("plugin_imageunderlay_ai_import")))))
}
}])
}(c.default.Component)
}

/**
 * Module: RoofChooseLayer
 * Original ID: 13417
 * Exports: RoofChooseLayer
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RoofChooseLayer = void 0;
var o = a(n(416996)),
i = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  r(e)  &&  "function"  !=  typeof e) return s;
    if (o = t ? a : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (i.get  ||  i.set) ? o(s, l, i) : s[l] = e[l]);
return s
}(e, t)
}(n(304883)),
s = n(500992);
n(906061);
t.RoofChooseLayer = function(e) {

    var t = e.onClose,
    n = e.onEnter,
    a = e.blackTheme,
    r = e.layers,
    l = e.selectedLayer,
    u = (0, i.useState)(l),
    c = (0, o.default)(u, 2),
    d = c[0],
    p = c[1],
    f = function() {

        HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Roof, "dialog_layer_close_event"),
        t()
    };
return i.default.createElement("div", {

    className: "roof-dialog-wrapper"
}, i.default.createElement("div", {

className: "roof-dialog-overLay",
onClick: function() {

    return f()
}
}), i.default.createElement("div", {

className: "roof-dialog-main"
}, i.default.createElement("div", {

className: "roof-dialog-head"
}, i.default.createElement("span", {

className: "roof-dialog-title"
}, ResourceManager.getString("category_manually_draw_roof")), i.default.createElement("span", {

onClick: function() {

    return f()
}
}, i.default.createElement(s.IconfontView, {

customClass: "roof-dialog-close-btn",
showType: "hs_xian_guanbi",
clickColor: "#396EFE",
hoverBgColor: a ? "#f5f5f5" : "transparent",
bgExtendSize: 10
}))), i.default.createElement("div", {

className: "roof-choose-container"
}, i.default.createElement("div", {

className: "roof-sub-title"
}, i.default.createElement("span", {

className: "roof-choose-name"
}, ResourceManager.getString("plugin_roof_subtitle"))), i.default.createElement("div", {

className: "roof-checkbox-container"
}, r.map((function(e, t) {

return i.default.createElement("div", {

    className: "checkbox-item"
}, i.default.createElement(s.CheckBox, {

className: "roof-checkbox",
checked: d  ==  e,
onChange: function() {

    return t = e, HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Roof, "dialog_layer_choose_event"), void p(t);
    var t
}
}, "".concat(t + 1, "F")))
})).reverse())), i.default.createElement("div", {

className: "roof-dialog-footer"
}, i.default.createElement(s.Button, {

className: "roof-dialog-save-button",
type: "primary",
onClick: function() {

    return HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Roof, "dialog_layer_enter_event"), void n(d)
}
}, ResourceManager.getString("plugin_draw_roof")))))
}
}

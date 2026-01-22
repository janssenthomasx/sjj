/**
 * Module: UserGuideFinisPopup
 * Original ID: 912603
 * Exports: UserGuideFinisPopup
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.UserGuideFinisPopup = function(e) {

    var t = (0, r.useState)(!0),
    n = (0, a.default)(t, 2),
    i = n[0],
    o = n[1],
    l = function() {

        o(!1),
        setTimeout((function() {

            e.exitGuide()
        }), 10)
};
return r.default.createElement("div", {

    className: "guide-popup-mask ".concat(i ? "" : "hidden")
}, r.default.createElement("div", {

className: "guide-popup-container"
}, r.default.createElement("div", {

className: "top-bg"
}), r.default.createElement("div", {

className: "words-container"
}, r.default.createElement("div", {

className: "congratul"
}, ResourceManager.getString("userguide_congratul")), r.default.createElement("div", {

className: "desc"
}, ResourceManager.getString("userguide_desc"))), r.default.createElement("div", {

className: "card-wrapper"
}, r.default.createElement("div", {

className: "card",
onClick: function() {

    window.open("https://".concat(HSApp.Config.EZHOME_HOST), "_blank").opener = null
}
}, r.default.createElement("div", {

className: "card-img home"
}), r.default.createElement("div", {

className: "desc-words"
}, r.default.createElement("span", {

className: "words"
}, ResourceManager.getString("userguide_go_to_homestyler")), r.default.createElement(s.IconfontView, {

customClass: "iconfontview",
showType: "hs_xian_go",
customStyle: {

    fontSize: "18px"
}
}), r.default.createElement(s.IconfontView, {

customClass: "iconfontview hover",
showType: "hs_xian_go",
customStyle: {

    fontSize: "18px",
    color: "white"
}
}))), r.default.createElement("div", {

className: "card second",
onClick: function() {

    return function() {

        var e = HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.render.Plugin");
        e  &&  "render"   == =  HSApp.App.getApp().environmentManager.activeEnvironment.id  &&  e.exitRenderEnvironment();
        var t = HSApp.Util.Url.getQueryStrings();
        t = Object.assign(t, {

            hasAssetId: "",
            guide: "",
            guidetype: ""
        });
    var n = HSApp.Util.Url.replaceParamsInUrl(t);
    HSApp.Util.Url.addWindowHistoryState("hasAssetId", "", n), HSApp.Util.Url.addWindowHistoryState("guide", "", n), HSApp.Util.Url.addWindowHistoryState("guidetype", "", n), HSApp.App.getApp().newDocument(), l()
}()
}
}, r.default.createElement("div", {

className: "card-img design"
}), r.default.createElement("div", {

className: "desc-words"
}, r.default.createElement("span", {

className: "words"
}, ResourceManager.getString("userguide_create_design")), r.default.createElement(s.IconfontView, {

customClass: "iconfontview",
showType: "hs_xian_go",
customStyle: {

    fontSize: "18px"
}
}), r.default.createElement(s.IconfontView, {

customClass: "iconfontview hover",
showType: "hs_xian_go",
customStyle: {

    fontSize: "18px",
    color: "white"
}
})))), r.default.createElement(s.IconfontView, {

iconOnclick: function() {

    return l()
},
customClass: "guanbi-in-guide-popup",
showType: "hs_xian_guanbi",
customBgStyle: {

    color: "#1c1c1c",
    fontSize: "20px"
}
})))
};
var a = i(n(416996)),
r = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var a,
        r,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return s;
    if (a = t ? i : n) {

        if (a.has(e)) return a.get(e);
        a.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((r = (a = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (r.get  ||  r.set) ? a(s, l, r) : s[l] = e[l]);
return s
}(e, t)
}(n(304883));
n(221159);
var s = n(500992)
}

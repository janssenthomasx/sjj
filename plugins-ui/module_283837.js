/**
 * Module: module_283837
 * Original ID: 283837
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(304883)),
a = n(678797);
n(40007);
t.default = function(e) {

    var t = e.exitGuide,
    n = function() {

        t(),
        HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.NewUserGuide, "close_new_user_guide_event")
    };
return o.default.createElement("div", {

    className: "popup"
}, o.default.createElement("div", {

className: "guide-pop"
}, o.default.createElement("div", {

className: "guide-pop-top-header-label"
}, ResourceManager.getString("plugin_guide_end_popup_content")), o.default.createElement("div", {

className: "guide-pop-top-dialog-close",
onClick: n
}, o.default.createElement(a.IconfontView, {

showType: "hs_xian_guanbi",
customStyle: {

    color: "black",
    fontSize: "18px"
}
})), o.default.createElement("div", {

className: "guide-pop-top-qrcode"
}, o.default.createElement("img", {

src: "https://img.alicdn.com/imgextra/i4/O1CN01EpqSxJ1KShdE0DXzj_!!6000000001163-0-tps-278-271.jpg"
})), o.default.createElement("div", {

className: "guide-pop-bottom-chat"
}, ResourceManager.getString("plugin_guide_end_popup_contact")), o.default.createElement("div", {

className: "guide-pop-bottom-ok",
onClick: function() {

    var e = HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.render.Plugin");
    e  &&  "render"   == =  HSApp.App.getApp().environmentManager.activeEnvironment.id  &&  e.exitRenderEnvironment();
    var t = HSApp.Util.Url.getQueryStrings();
    t = Object.assign(t, {

        hasAssetId: "",
        guide: "",
        guidetype: "",
        assetId: ""
    });
var i = HSApp.Util.Url.replaceParamsInUrl(t);
HSApp.Util.Url.addWindowHistoryState("hasAssetId", "", i), HSApp.Util.Url.addWindowHistoryState("guide", "", i), HSApp.Util.Url.addWindowHistoryState("guidetype", "", i), HSApp.Util.Url.addWindowHistoryState("assetId", "", i), HSApp.App.getApp().newDocument(), n()
}
}, ResourceManager.getString("plugin_guide_end_popup_btn"))))
}
}

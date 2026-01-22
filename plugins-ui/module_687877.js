/**
 * Module: module_687877
 * Original ID: 687877
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(304883));
n(807970);
t.default = function(e) {

    var t = e.exitGuide,
    n = e.showGuide,
    i = "fp"   == =  HSApp.Config.TENANT ? "guide-fp" : "guide-ezhome";
    return o.default.createElement("div", {

        className: "guide-global"
    }, o.default.createElement("div", {

    className: "popup"
}, o.default.createElement("div", {

className: "content"
}, o.default.createElement("div", {

className: "guidebg ".concat(i)
}, o.default.createElement("div", {

className: "guidebg-close-btn",
onClick: function() {

    t(), HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.NewUserGuide, "new_user_guide_finish_to_design_event")
}
}), o.default.createElement("div", {

className: "guidebtn",
onClick: function() {

    HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Guide).copyDesign(), n()
}
}, ResourceManager.getString("plugin_guide_launch"))))))
}
}

/**
 * Module: module_338968
 * Original ID: 338968
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
a(n(193809));
var r = {

    setParams: function(e) {

        this.eventTrack = HSApp.Util.EventTrack.instance(),
        this.userInputPlugin = e.userInputPlugin
    },
toolBar_quickguide_Click: function() {

    var e = HSApp.App.getApp(),
    t = "fp"   == =  HSApp.Config.TENANT,
    n = function() {

        var t = e.pluginManager.getPlugin(HSFPConstants.PluginType.Guide);
        if (t) {

            localStorage.designCount = 0,
            document.querySelector(".welcomecontainer").style.display = "none",
            t.firstStepGuide();
            var n = HSApp.Util.EventTrack.instance(),
            a = adskUser.uid;
            n.track(HSApp.Util.EventGroupEnum.Pageheader, "newguide_restart_new_user_guide_event", {

                userID: "".concat(a)
            })
    }
},
a = function() {

    var e = window.location;
    e.replace("".concat(e.origin, "/?guide=restart"))
};
e.isFloorplanDirty ? e.pluginManager.getPlugin(HSFPConstants.PluginType.Persistence).execteActionWithCheckSavingStatus((function(e) {

    e  &&  (t ? a() : n())
})) : t ? a() : n()
},
toolBar_operateguide_Click: function() {

    this.eventTrack.track(HSApp.Util.EventGroupEnum.Toolbar, "toolbar_help_active_tips_event");
    var e = HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.userguide.Plugin");
    e.resetGuideStorage(),
    e.showCardViewer()
},
toolBar_guidNewVideo_Click: function() {

    var e = HSApp.PartnerConfig.EZHOME_HELP_CENTER_VIDEOS;
    "fp"   == =  HSApp.Config.TENANT  &&  (new HSApp.Util.Storage("hsw.ezhome.plugin.persistence").set("helpbarTutorialRedDot", "hide"), e = "".concat(HSApp.PartnerConfig.USERCENTER_URL, "/learn/get-started"));
    e  &&  window.open(e, "_blank", "noopener=yes, noreferrer=yes")
},
toolBar_guidfordiy_Click: function() {

    HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Toolbar, "help_update_log_event");
    var e = HSApp.PartnerConfig.EZHOME_HELP_CENTER  ||  "https://learn.homestyler.com/video/";
    window.open(e, "_blank", "noopener=yes, noreferrer=yes")
},
toolBar_aboutus_Click: function() {

    MessageBox.create("<div>\n <p className='about-us-content'>".concat(ResourceManager.getString("toolbar_help_aboutus_description"), "</p>\n <p className='about-us-content'>").concat(ResourceManager.getString("toolbar_help_aboutus_copyright"), "</p>\n </div>"), [ResourceManager.getString("toolbar_help_aboutus_close")], 0, {

        title: ResourceManager.getString("toolbar_help_aboutus"),
        disablemask: !1
    }).show()
},
toolBar_shortcut_Click: function() {

    HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.hotkeyModel.Plugin").showModel("light")
},
toolBar_help_Click: function() {

    HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.UserSetting).show(0)
}
};
t.default = r
}

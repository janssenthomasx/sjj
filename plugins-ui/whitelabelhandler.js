/**
 * Module: WhiteLabelHandler
 * Original ID: 134421
 * Exports: WhiteLabelHandler
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WhiteLabelHandler = void 0;
var o = i(n(684190)),
a = i(n(999944));
t.WhiteLabelHandler = function() {

    return (0, a.default)((function e() {

        (0, o.default)(this, e)
    }), [{

        key: "getWhiteLabelSetting",
        value: function() {

            return "fp"   == =  HSApp.Config.TENANT ? NWTK.mtop.User.whiteLabelSetting().then((function(e) {

                var t, n, i = (null   == =  (t = e.data)  ||  void 0   == =  t  ||  null   == =  (t = t.data)  ||  void 0   == =  t ? void 0 : t.groupInfo)  ||  {
                },
            o = i.customTitle,
            a = i.customWbDomain,
            r = i.logoUrl,
            s = i.favIconUrl,
            l = null   == =  (n = adskUser.benefits.whiteLabel)  ||  void 0   == =  n ? void 0 : n.group,
            c = l.hideInbox,
            u = l.hideFeedback,
            d = l.hidePersonModel,
            p = l.hideOfficialCourse,
            h = l.watermark,
            f = l.divCustomFont;
            return {

                logoSetting: {

                    pageHeaderLogo: {

                        logo: r,
                        link: a
                    },
                favIcon: {

                    logo: s,
                    text: o
                },
            hideWatermark: !1   == =  (null  ==  h ? void 0 : h.useful)
        },
    operationSetting: {

        hideInbox: null  ==  c ? void 0 : c.useful,
        hideFeedback: null  ==  u ? void 0 : u.useful,
        hidePersonModel: null  ==  d ? void 0 : d.useful,
        hideOfficialCourse: null  ==  p ? void 0 : p.useful,
        divCustomFont: f,
        watermark: h
    },
materialSetting: {
}
}
})) : Promise.resolve({

logoSetting: {

    pageHeaderLogo: {

        logo: "https://s41.shejijia.com/i/e29fc9a5-e74a-442a-8972-8d1698f2025f/iso.jpg?x-oss-process=style/iso-normal"
    },
favIcon: {

    logo: "https://s41.shejijia.com/i/e29fc9a5-e74a-442a-8972-8d1698f2025f/iso.jpg?x-oss-process=style/iso-normal",
    text: "测试一下"
},
largeViewDefaultLogo: "https://s41.shejijia.com/i/e29fc9a5-e74a-442a-8972-8d1698f2025f/iso.jpg?x-oss-process=style/iso-normal"
},
operationSetting: {

    hideWalkThrough: !0,
    hideFeedback: !0
},
materialSetting: {
}
})
}
}, {

key: "setWhiteLabel",
value: function(e) {

    var t = e.logoSetting,
    n = e.operationSetting;
    adskUser.largeViewDefaultLogo = t.largeViewDefaultLogo, adskUser.hideWatermark = t.hideWatermark, adskUser.hideInbox = n.hideInbox, adskUser.hideFeedback = n.hideFeedback, adskUser.hidePersonModel = n.hidePersonModel, adskUser.hideOfficialCourse = n.hideOfficialCourse, adskUser.divCustomFont = n.divCustomFont, adskUser.watermark = n.watermark, adskUser.logoSetting = t, this.updateFavTab(t.favIcon), this.updateFeedBackEntry(n.hideFeedback), this.updateWalkthrough(n.hideWalkThrough)
}
}, {

key: "updateFavTab",
value: function(e) {

    if (e) {

        var t = e.logo,
        n = e.text;
        n  &&  (document.title = n), t  &&  (document.querySelector('link[rel="shortcut icon"]').href = t)
    }
}
}, {

key: "updateFeedBackEntry",
value: function(e) {

    if (e) {

        var t = HSApp.App.getApp();
        t.pluginManager.getPlugin("hsw.brand.ezhome.feedback.Plugin").onDeactive(), t.pluginManager.getPlugin(HSFPConstants.PluginType.PageHeader).getHelpItem("toolBar_help").remove("toolBar_feedback")
    }
}
}, {

key: "updateWalkthrough",
value: function(e) {

    e  &&  HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Welcome).disableWalkthrough()
}
}])
}()
}

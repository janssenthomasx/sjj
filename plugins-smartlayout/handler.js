/**
 * Module: Handler
 * Original ID: 992972
 * Exports: Handler
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Handler = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(204388));
t.Handler = function() {

    return (0, i.default)((function e() {

        (0, a.default)(this, e)
    }), [{

        key: "hideShareCaseView",
        value: function() {

            try {

                ReactDOM.unmountComponentAtNode(document.querySelector(".popupcontainer"))
            } catch (e) {

            Util.logger.error(e)
        }
}
}, {

key: "showShareCaseView",
value: function() {

    ReactDOM.render(React.createElement(r.default, null), document.querySelector(".popupcontainer"))
}
}, {

key: "shareCase",
value: function() {

    if ("fp"   == =  HSApp.Config.TENANT) HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.PageHeader).updateState("privacy", {

        isHover: !0
    });
else {

    var e = HSApp.App.getApp(),
    t = e.pluginManager.getPlugin(HSFPConstants.PluginType.Persistence),
    n = e.appParams.assetId;
    n ? t.execteActionWithCheckSavingStatus((function(t) {

        (t  ||  n)  &&  e.pluginManager.getPlugin(HSFPConstants.PluginType.ShareCase).showShareCaseDialog()
    })) : t.save().then((function(t) {

    t  &&  e.pluginManager.getPlugin(HSFPConstants.PluginType.ShareCase).showShareCaseDialog()
}))
}
}
}])
}()
}

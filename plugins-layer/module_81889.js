/**
 * Module: module_81889
 * Original ID: 81889
 */

(e, t, n) => {

    var i = n(684190),
    a = n(999944),
    r = n(126007),
    o = n(474653),
    s = n(690294);

    function l(e, t, n) {

        return t = o(t),
        r(e, u() ? Reflect.construct(t, n  ||  [], o(e).constructor) : t.apply(e, n))
    }

function u() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (u = function() {

    return !!e
})()
}
var c = "hsw.plugin.loadingfeedback",
d = HSApp.Util.Core.define(c),
p = function(e) {

    "use strict";

    function t() {

        return i(this, t),
        l(this, t, [{

                name: "Loading Feeback Plugin",
                description: "Loading Feedback"
            }])
}
return s(t, e),
a(t, [{

        key: "onActive",
        value: function(e) {

            d.Handler.init(e.app)
        }
}, {

key: "onDeactive",
value: function() {
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(c + ".Plugin", p),
d.Handler = {

    _openDesignFromFloorplanLib: !1,
    init: function(e) {

        this._signalHook = new HSCore.Util.SignalHook(this),
        this._signalHook.listen(e.signalDocumentOpened, this.onDocumentOpened),
        this._signalHook.listen(e.signalOpenDocumentResourceLoaded, this.onDocumentResourceLoaded);
        var t = HSApp.View.Base.LoadingTaskManager.instance();
        this._signalHook.listen(t.signalFlushEnd, this.onTaskFlushed),
        this.signalHideLoading = new HSCore.Util.Signal(this)
    },
onTaskFlushed: function() {

    HSApp.View.Base.LoadingTaskManager.instance().getFailedTasks().length > 0  &&  this.designloading(!0, "contenterror")
},
designloading: function(e, t, n) {

    if (e) {

        var i = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Persistence);
        switch ("start"  ! ==   t  &&  0   == =  i.OpenDesignHandler.migrateParams.stage  &&  (HSApp.UI.FullScreenLoading.hide(), this.signalHideLoading.dispatch({

            type: t
        })), t) {

        case "start":
        HSApp.UI.FullScreenLoading.show(ResourceManager.getString("load_product_start"));
        break;
        case "completed":
        var a = ResourceManager.getString("load_product_complete");
        LiveHint.show(a, 3e3, void 0, {

            status: LiveHint.statusEnum.completed
        });
    break;
    case "contenterror":
    var r = ResourceManager.getString("load_contents_error");
    LiveHint.show(r, void 0, (function() {

        LiveHint.hide()
    }), {

    canclose: !0
});
break;
case "designerror":
var o = n  ||  ResourceManager.getString("load_design_error");
LiveHint.show(o, void 0, void 0, {

    status: LiveHint.statusEnum.warning,
    canclose: !0
});
break;
case "designerror_deleted":
var s = ResourceManager.getString("load_design_error_deleted");
LiveHint.show(s, void 0, void 0, {

    status: LiveHint.statusEnum.warning,
    canclose: !0
});
break;
case "opened":
var l = ResourceManager.getString("load_opened");
LiveHint.show(l, 3e3, void 0, {

    status: LiveHint.statusEnum.completed
});
var u = HSApp.Util.Url.getQueryStrings().assetId,
c = this.getFromStorage("currentAssetId", !0);
(!u  ||  c  &&  c  ! ==   u)  &&  (this.setToStorage("currentSelectedHdr", null, !0), this.setToStorage("beforeSelectedHdr", null, !0));
var d = this.getFromStorage("currentSelectedHdr", !0),
p = HSApp.App.getApp().floorplan.skybox;
d  &&  (d.enabled = !1, p.set(d)),
p.initialSet = !0,
this.setToStorage("currentAssetId", u, !0);
break;
case "openreadonly":
var f = ResourceManager.getString("open_readonly_design_livehint");
LiveHint.show(f, 5e3, void 0, {

    canclose: !0
})
}
} else LiveHint.hide(),
HSApp.UI.FullScreenLoading.hide()
},
getFromStorage: function(e) {

    return e ? new HSApp.Util.Storage("render-plugins-common", {

        temp: !0
    }).get(e) : null
},
setToStorage: function(e, t) {

    if (e) {

        var n = new HSApp.Util.Storage("render-plugins-common", {

            temp: !0
        });
    t ? n.set(e, "string"  ==  typeof t ? t : JSON.stringify(t)) : n.clear(e)
}
},
onDocumentOpened: function() {

    var e = HSApp.App.getApp(),
    t = e.designMetadata.get("designId");
    if (t) {

        if (HSApp.Util.Design.isReadOnly()) this.designloading(!0, "openreadonly");
        else {

            var n = e.designMetadata.get("designName"),
            i = HSApp.Util.EventTrack.instance();
            "精选案例1-轻奢北欧风"   == =  n ? i.track(HSApp.Util.EventGroupEnum.NewUserGuide, "special_design_1_for_user_event") : "精选案例2-现代工业风"   == =  n  &&  i.track(HSApp.Util.EventGroupEnum.NewUserGuide, "special_design_2_for_user_event")
        }
    e.appParams.getParam("import")  &&  !this._openDesignFromFloorplanLib  &&  (this._openDesignFromFloorplanLib = !0, this.showUnderlayImage(t))
}
},
onDocumentResourceLoaded: function() {

    var e;
    null  ! ==   (e = HSApp.App.getApp())  &&  void 0  ! ==   e  &&  null  ! ==   (e = e.pluginManager)  &&  void 0  ! ==   e  &&  null  ! ==   (e = e.getPlugin("hsw.plugin.persistence.Plugin"))  &&  void 0  ! ==   e  &&  null  ! ==   (e = e.OpenDesignHandler)  &&  void 0  ! ==   e  &&  e.loading  ||  this.designloading(!0, "opened")
},
showUnderlayImage: function(e) {

    return NWTK.ajax.get("".concat(HSApp.PartnerConfig.EZHOME_SSJ_API_SERVER, "roommgr/api/rest/v1.0/design/").concat(e), {

        xhrFields: {

            withCredentials: !0
        }
}).then((function(e) {

e.data  &&  e.data.item  &&  e.data.item.thumbnail  &&  HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.underlayimg.Plugin").LoadWebImage(e.data.item.thumbnail)
})).catch((function(e) {
}))
}
}
}

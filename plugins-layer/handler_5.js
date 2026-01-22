/**
 * Module: Handler
 * Original ID: 750796
 * Exports: Handler
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Handler = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = n(518193),
s = n(635589),
l = n(925178);
t.Handler = function() {

    return (0, r.default)((function e() {

        (0, a.default)(this, e), this.signalHook = void 0, this.toolbarPlugin = void 0, this.catalogPlugin = void 0, this.pageHeaderPlugin = void 0, this.app = void 0, this.layoutModeMgr = void 0, this.resizeWidget = void 0, this.propertyBar = void 0, this.signalHook = new s.HSCore.Util.SignalHook(this)
    }), [{

        key: "init",
        value: function(e) {

            var t = this;
            this.toolbarPlugin = e[HSFPConstants.PluginType.Toolbar], this.catalogPlugin = e[HSFPConstants.PluginType.Catalog], this.pageHeaderPlugin = e[HSFPConstants.PluginType.PageHeader], this.resizeWidget = e[HSFPConstants.PluginType.ResizeWidget], this.propertyBar = e[HSFPConstants.PluginType.PropertyBar];
            var n = e["hsw.brand.ezhome.firstlogin.Plugin"];
            this.app = o.HSApp.App.getApp(), this.layoutModeMgr = o.HSApp.LayoutMode.LayoutModeManager.getInstance(), this.signalHook.listen(n.signalCheckPermissionsCompleted, (function(e) {

                t.handleLayoutModeChanged(e)
            }))
    }
}, {

key: "handleLayoutModeChanged",
value: function(e) {

    if (e.data.hasChecked) {

        switch (!0) {

            case adskUser.apartmentCustomizedUI:
            this.layoutModeMgr.mode = "tianmaohaofang", "fp"   == =  o.HSApp.Config.TENANT  &&  (this.layoutModeMgr.mode = "houseme");
            break;
            case adskUser.kanfangCustomizedUI:
            this.layoutModeMgr.mode = "kanfang";
            break;
            case adskUser.storeSmartLayout:
            this.layoutModeMgr.mode = "apple"
        }
    var t = l.UIConfig[this.layoutModeMgr.mode];
    t  &&  (this.layoutModeMgr.config = t, this.handleAutoSave(), this.handlePluginChanged(), this.handleToolbarChanged(), this.handlePageHeaderChanged(), this.catalogPlugin.showCatalog(!0), this.handleResizeWidget(), this.handlePropertyBar())
}
}
}, {

key: "handlePluginChanged",
value: function() {

    if (this.layoutModeMgr.config[o.HSApp.LayoutMode.ConfigKey.plugin]) {

        var e = this.layoutModeMgr.config[o.HSApp.LayoutMode.ConfigKey.plugin].exclude;
        e.length  &&  e.forEach((function(e) {

            return o.HSApp.App.getApp().pluginManager.unload(e)
        }))
}
}
}, {

key: "handleToolbarChanged",
value: function() {

    var e, t = this;
    if (this.layoutModeMgr.config[o.HSApp.LayoutMode.ConfigKey.toolbar]) {

        var n = this.layoutModeMgr.config[o.HSApp.LayoutMode.ConfigKey.toolbar].item;
        null  !=  n  &&  null  ! ==   (e = n.exclude)  &&  void 0  ! ==   e  &&  e.length  &&  n.exclude.forEach((function(e) {

            t.toolbarPlugin.removeItem(e, "default")
        }))
}
}
}, {

key: "handlePageHeaderChanged",
value: function() {

    var e = this;
    if (this.layoutModeMgr.config.pageheader) {

        var t = this.layoutModeMgr.config.pageheader.item;
        t.exclude.length  &&  t.exclude.forEach((function(t) {

            e.pageHeaderPlugin.removeItemById(t)
        }))
}
}
}, {

key: "handleAutoSave",
value: function() {

    if (this.layoutModeMgr.config.autoSave) {

        var e = this.layoutModeMgr.config.autoSave.time;
        this.app.appSettings.signalValueChanged.dispatch({

            fieldName: "autoSaveInterval",
            value: e / 60
        })
}
}
}, {

key: "handleResizeWidget",
value: function() {

    this.layoutModeMgr.config.resizeWidget  &&  (this.layoutModeMgr.config.resizeWidget.isFold  &&  this.resizeWidget.foldResizeWidget())
}
}, {

key: "handlePropertyBar",
value: function() {

    this.layoutModeMgr.config.propertyBar  &&  ((this.layoutModeMgr.config.propertyBar  ||  {
    }).isFold  &&  this.propertyBar.foldPropertybar())
}
}])
}()
}

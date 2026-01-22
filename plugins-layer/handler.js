/**
 * Module: Handler
 * Original ID: 15886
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
s = n(635589);
t.Handler = function() {

    return (0, r.default)((function e() {

        (0, a.default)(this, e), this.signalHook = void 0, this.app = void 0, this.toolbarPlugin = void 0, this.propertybarPlugin = void 0, this.currentRenderingMode = void 0, this.signalHook = new s.HSCore.Util.SignalHook(this)
    }), [{

        key: "init",
        value: function(e) {

            this.app = e.app, this.toolbarPlugin = e.dependencies[HSFPConstants.PluginType.Toolbar], this.propertybarPlugin = e.dependencies[HSFPConstants.PluginType.PropertyBar];
            var t = o.HSApp.Catalog.CatalogSignalManager.getInstance();
            this.signalHook.listen(t.signalMenuItemClick, this.handleClick).listen(this.app.environmentManager.signalEnvironmentActivating, this.handleEnvironmentActivating)
        }
}, {

key: "handleClick",
value: function(e) {

    var t, n = null   == =  (t = e.data.subMenu)  ||  void 0   == =  t ? void 0 : t.id;
    if (n) {

        var i = n   == =  o.HSApp.Catalog.DataConfig.MenuIdEnum.layoutDesign;
        this.app.appSettings.layoutDesignMode  ! ==   i  &&  (this.app.appSettings.layoutDesignMode = i, this.propertybarPlugin.update(), i ? (this.toolbarPlugin.disableItem("toolBar_assistant/toolBar_material_brush"), this.currentRenderingMode = this.app.appSettings.renderingMode, this.app.appSettings.renderingMode = o.HSApp.App.RenderingMode.ShadingWithEdges) : (this.toolbarPlugin.enableItem("toolBar_assistant/toolBar_material_brush"), this.app.appSettings.renderingMode = this.currentRenderingMode))
    }
}
}, {

key: "handleEnvironmentActivating",
value: function() {

    this.app.appSettings.layoutDesignMode  &&  o.HSApp.Catalog.Manager.showPageByCategoryId({

        categoryId: o.HSApp.Catalog.DataConfig.MenuIdEnum.draw,
        menuId: o.HSApp.Catalog.DataConfig.MenuIdEnum.draw
    })
}
}])
}()
}

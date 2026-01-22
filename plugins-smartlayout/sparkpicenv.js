/**
 * Module: SparkPicEnv
 * Original ID: 841756
 * Exports: SparkPicEnv
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SparkPicEnv = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(713688)),
c = o(n(690294)),
u = n(270669),
d = n(32071),
p = n(554926);

function g(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}
t.SparkPicEnv = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = g(this, t, [e.app]))._catalogPlugin = void 0,
        n._menuPlugin = void 0,
        n._pageHeaderPlugin = void 0,
        n._contextualToolsPlugin = void 0,
        n._propertyBarPlugin = void 0,
        n._toolbarPlugin = void 0,
        n._resizeWidget = void 0,
        n._compassPlugin = void 0,
        n._activateFilter = void 0,
        n._viewModel = void 0,
        n._menuPlugin = e.dependencies[HSFPConstants.PluginType.LeftMenu],
        n._catalogPlugin = e.dependencies[HSFPConstants.PluginType.Catalog],
        n._propertyBarPlugin = e.dependencies[HSFPConstants.PluginType.PropertyBar],
        n._pageHeaderPlugin = e.dependencies[HSFPConstants.PluginType.PageHeader],
        n._contextualToolsPlugin = e.dependencies[HSFPConstants.PluginType.ContextualTools],
        n._toolbarPlugin = e.dependencies[HSFPConstants.PluginType.Toolbar],
        n._compassPlugin = e.dependencies[HSFPConstants.PluginType.Compass],
        n._resizeWidget = document.querySelector(".resizewidgetcontainer"),
        n
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onActivate",
        value: function(e) {

            var t;
            this._viewModel = this._app.primaryViewMode, this._app.switchPrimaryViewMode(HSFPConstants.ViewModeEnum.FirstPerson);
            var n = this._app.selectionManager;
            n  &&  !this._activateFilter  &&  (n.unselectAll(), this._activateFilter = n.getCurrentFilter(), n.activateFilter(new u.SparkPicFilter)), (0, d.controlWalls)(this._app, !0), this._catalogPlugin.toggleCatalog(!1), this._menuPlugin.disableLeftMenu(), this._contextualToolsPlugin  &&  this._contextualToolsPlugin.hideStatusBar(), this._propertyBarPlugin  &&  this._propertyBarPlugin.hide();
            var o = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Guide);
            null  !=  o  &&  o.showGuide()  ||  this._pageHeaderPlugin.hide(), this._compassPlugin.hide(), this._compassPlugin.setAutoShowHide(!1), this._activateToolbar(), null   == =  (t = this._resizeWidget)  ||  void 0   == =  t  ||  null   == =  (t = t.classList)  ||  void 0   == =  t  ||  t.add(p.SPARK_PIC_RESIZE_WIDGET_CLASS_NAME)
        }
}, {

key: "onViewMode3DChanged",
value: function() {

    var e, n, o, a, i;
    (e = t, n = "onViewMode3DChanged", o = this, a = 3, i = (0, s.default)((0, l.default)(1 & a ? e.prototype : e), n, o), 2 & a  &&  "function"  ==  typeof i ? function(e) {

        return i.apply(o, e)
    } : i)([]), this._adjustFirstPersonCamera();
var r = HSApp.Environment.CommonEnvironment.viewMode2CameraType(this.viewMode3D);
this._app.designMetadata.set("cameraMode3d", r)
}
}, {

key: "onDeactivate",
value: function() {

    var e, t;
    this._app.switchPrimaryViewMode(this._viewModel);
    var n = this._app.selectionManager;
    n  &&  this._activateFilter  &&  (n.activateFilter(this._activateFilter), this._activateFilter = void 0), (0, d.controlWalls)(this._app, !1), this._catalogPlugin.toggleCatalog(!0), this._menuPlugin.enableLeftMenu(), this._contextualToolsPlugin  &&  (this._contextualToolsPlugin.showStatusBar(), this._app.signalContextualtoolRefresh.dispatch()), this._propertyBarPlugin  &&  this._propertyBarPlugin.show(), this._pageHeaderPlugin.show(), this._toolbarPlugin.show(), this._compassPlugin.show(), this._compassPlugin.setAutoShowHide(!0), null   == =  (e = this._resizeWidget)  ||  void 0   == =  e  ||  null   == =  (e = e.classList)  ||  void 0   == =  e  ||  e.remove(p.SPARK_PIC_RESIZE_WIDGET_CLASS_NAME), null   == =  (t = this._resizeWidget)  ||  void 0   == =  t  ||  null   == =  (t = t.classList)  ||  void 0   == =  t  ||  t.remove(p.SPARK_PIC_RESIZE_WIDGET_EXTRA)
}
}, {

key: "_activateToolbar",
value: function() {

    this._toolbarPlugin.addLinkedToolbar("sparkPicEnv", "default", {

        addItems: [],
        includeItems: []
    }), this._toolbarPlugin.activateToolbar("sparkPicEnv"), this._toolbarPlugin.hide()
}
}])
}(HSApp.Environment.CommonEnvironment)
}

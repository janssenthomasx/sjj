/**
 * Module: SlabEditEnv
 * Original ID: 831793
 * Exports: SlabEditEnv
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = t.SlabEditEnv = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
u = n(827854),
c = i(n(381151)),
d = n(635589),
p = n(518193),
f = n(947003),
h = n(644034);

function g(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, y() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function y() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (y = function() {

    return !!e
})()
}
var v = t.SlabEditEnv = function(e) {

    function t(e) {

        var n;
        (0, a.default)(this, t);
        var i = e.app,
        r = e.handler,
        o = e.dependencies;
        return (n = g(this, t, [i])).toolbar = void 0,
        n.handler = void 0,
        n.layer = void 0,
        n.modeController = void 0,
        n.catalogPlugin = void 0,
        n.resizeWidgetPlugin = void 0,
        n.viewSwitchPlugin = void 0,
        n.propertyBar = void 0,
        n._session = void 0,
        n.oldToolbarId = void 0,
        n.gizmo = void 0,
        n.sketchBuilder = void 0,
        n._sketchView = void 0,
        n._gizmoFactory = void 0,
        n.handler = r,
        n.toolbar = new u.SlabEditToolbar(o),
        n.modeController = new c.default,
        n.catalogPlugin = i.pluginManager.getPlugin(HSFPConstants.PluginType.Catalog),
        n.resizeWidgetPlugin = i.pluginManager.getPlugin(HSFPConstants.PluginType.ResizeWidget),
        n.viewSwitchPlugin = i.pluginManager.getPlugin(HSFPConstants.PluginType.ViewSwitch),
        n.propertyBar = o[HSFPConstants.PluginType.PropertyBar],
        n
    }
return (0, l.default)(t, e),
(0, r.default)(t, [{

        key: "onActivate",
        value: function() {

            var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : {

                layer: void 0
            };
        this.layer = e.layer  ||  this._app.floorplan.scene.activeLayer, this._session = this._app.transManager.startSession(), this.modeController.on(), this.sketchBuilder = new d.HSCore.Model.LayerSketch2dBuilder(this.layer), this._initUI(), this._createSketchView(), this._hidePanels(), this._registerHotkeys()
    }
}, {

key: "onDeactivate",
value: function() {

    this._app.selectionManager.unselectAll(), this.onApplySave(), this.onCompleteEdit(), this.modeController.off(), this._destroySketchView(), this._unregisterHotkeys(), this._restorePanels(), this.toolbar.sketchBuilder = void 0, this.layer.slabSketch2dGuildLines = this.sketchBuilder.getSketch().guidelines, this.layer.slabeditor = void 0, this.sketchBuilder = void 0
}
}, {

key: "getSketchView",
value: function() {

    return this._sketchView
}
}, {

key: "_createSketchView",
value: function() {

    var e = this._app.getActive2DView(),
    t = this.sketchBuilder.getSketch(),
    n = e.getDisplayObjectByID(this.layer.id),
    i = new p.HSApp.ExtraordinarySketch2d.InteractiveSketch(t, this.sketchBuilder),
    a = new f.Sketch(e.context, n, e.displayLayers.mask, i);
    a.init(this.layer), n.addChild(a), a.dirtyGraph(), this._sketchView = a, this._gizmoFactory = new h.GizmoFactory(e, this._app), e.registerGizmoFactory(this._gizmoFactory)
}
}, {

key: "_destroySketchView",
value: function() {

    if (this._sketchView) {

        var e = this._app.getActive2DView(),
        t = e.getDisplayObjectByID(this.layer.id);
        t  &&  (t.removeChild(this._sketchView), e.removeDisplayObject(this._sketchView)), this._sketchView = void 0, e.unregisterGizmoFactory(this._gizmoFactory), this._gizmoFactory = void 0
    }
}
}, {

key: "_initUI",
value: function() {

    var e = this.layer   == =  this._app.floorplan.scene.outdoorLayer;
    this.oldToolbarId = this.toolbar.activate(this, e, this.sketchBuilder), this.toolbar.init(e)
}
}, {

key: "supportSingleRoomMode",
value: function() {

    return !1
}
}, {

key: "onMeasureTool",
value: function() {

    var e = this._app.cmdManager.createCommand(HSFPConstants.CommandType.MeasureTool);
    this._app.cmdManager.execute(e)
}
}, {

key: "onAddGuideLine",
value: function() {

    var e = this._app.cmdManager.createCommand(HSFPConstants.CommandType.SlabEdit.AddGuideLines, [this.sketchBuilder]);
    this._app.cmdManager.execute(e)
}
}, {

key: "onClearGuideLines",
value: function() {

    var e = this._app.cmdManager.createCommand(HSFPConstants.CommandType.SlabEdit.ClearGuideLines, [this.sketchBuilder]);
    this._app.cmdManager.execute(e)
}
}, {

key: "onApplySave",
value: function() {
}
}, {

key: "onResetChanges",
value: function() {

    this._session.abort(), this._session = this._app.transManager.startSession()
}
}, {

key: "onCompleteEdit",
value: function() {

    d.HSCore.Util.Layer.extendsCrossLayerOpenings(this.layer.prev, this.layer), this._app.cmdManager.complete(), this._session  &&  (this._session.commit(), this._session = void 0)
}
}, {

key: "_hidePanels",
value: function() {

    this.viewSwitchPlugin.hide(), this.resizeWidgetPlugin.enterSimpleMode(), this.catalogPlugin.toggleCatalog(!1), this.propertyBar.hide(), this._app.appSettings.setViewItem("cameraVisible", !1, this.id)
}
}, {

key: "_restorePanels",
value: function() {

    this.toolbar.restore(this.oldToolbarId), this.resizeWidgetPlugin.exitSimpleMode(), this.catalogPlugin.toggleCatalog(!0), this.viewSwitchPlugin.show(), this.propertyBar.show(), this._app.appSettings.setViewItem("cameraVisible", !0, this.id)
}
}, {

key: "_registerHotkeys",
value: function() {

    this._app.hotkey.registerHotkey("backspace", this.onDelete.bind(this)), this._app.hotkey.registerHotkey("delete", this.onDelete.bind(this))
}
}, {

key: "_unregisterHotkeys",
value: function() {

    this._app.hotkey.unregisterHotkey("backspace", "delete")
}
}, {

key: "onDelete",
value: function() {

    var e = this._app.selectionManager.selected();
    if (e.length  &&  e[0] instanceof p.HSApp.ExtraordinarySketch2d.InteractiveModel) {

        var t = e[0];
        if (t.srcModel instanceof d.HSCore.Model.ExtraordinaryGuideline  ||  t.srcModel instanceof d.HSCore.Model.ExtraordinaryFace2d) {

            var n = this._app.cmdManager,
            i = n.createCommand(HSFPConstants.CommandType.ExtraordinarySketch2d.Delete, [t]);
            n.execute(i), n.complete()
        }
}
}
}, {

key: "onFillet",
value: function() {

    var e = this._app.cmdManager.createCommand(HSFPConstants.CommandType.SlabEdit.DrawFillet, [this.sketchBuilder]);
    this._app.cmdManager.execute(e)
}
}, {

key: "onAddLine",
value: function() {

    var e = this._app.cmdManager.createCommand(HSFPConstants.CommandType.SlabEdit.DrawPolygons, [this.sketchBuilder]);
    this._app.cmdManager.execute(e)
}
}, {

key: "onAddRect",
value: function() {

    var e = this._app.cmdManager.createCommand(HSFPConstants.CommandType.SlabEdit.DrawRectangle, [this.sketchBuilder]);
    this._app.cmdManager.execute(e)
}
}, {

key: "onAddPolygon",
value: function() {

    var e = this._app.cmdManager.createCommand(HSFPConstants.CommandType.SlabEdit.DrawRegularPolygon, [this.sketchBuilder]);
    this._app.cmdManager.execute(e)
}
}, {

key: "onAddCircle",
value: function() {

    var e = this._app.cmdManager.createCommand(HSFPConstants.CommandType.SlabEdit.DrawCircle, [this.sketchBuilder]);
    this._app.cmdManager.execute(e)
}
}])
}(p.HSApp.Environment.CommonEnvironment);
t.default = {

    SlabEditEnv: v
}
}

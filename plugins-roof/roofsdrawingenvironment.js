/**
 * Module: RoofsDrawingEnvironment
 * Original ID: 113922
 * Exports: RoofsDrawingEnvironment
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RoofsDrawingEnvironment = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(690294)),
u = n(443e3),
c = n(768583),
d = n(635589),
p = n(518193),
f = n(127085),
g = n(691447),
h = n(603766),
v = n(592687),
m = n(145091);

function y(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, S() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function S() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (S = function() {

    return !!e
})()
}
t.RoofsDrawingEnvironment = function(e) {

    function t(e) {

        var n;
        (0, r.default)(this, t);
        var a = e.app,
        o = e.handler,
        i = e.dependencies;
        return (n = y(this, t, [a])).toolbar = void 0,
        n.handler = void 0,
        n.layer = void 0,
        n._previousLayer = void 0,
        n.modeController = void 0,
        n.catalogPlugin = void 0,
        n.resizeWidgetPlugin = void 0,
        n.viewSwitchPlugin = void 0,
        n.propertyBar = void 0,
        n.oldToolbarId = void 0,
        n.gizmo = void 0,
        n._sketchView = void 0,
        n._sketchGizmoFactory = void 0,
        n._app = void 0,
        n._signalHook = void 0,
        n._ui = void 0,
        n._canvasWrapper = void 0,
        n._transaction = void 0,
        n._originalRoofIds = void 0,
        n._app = a,
        n.handler = o,
        n.catalogPlugin = a.pluginManager.getPlugin(HSFPConstants.PluginType.Catalog),
        n.resizeWidgetPlugin = a.pluginManager.getPlugin(HSFPConstants.PluginType.ResizeWidget),
        n.viewSwitchPlugin = a.pluginManager.getPlugin(HSFPConstants.PluginType.ViewSwitch),
        n.propertyBar = i[HSFPConstants.PluginType.PropertyBar],
        n
    }
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "onActivate",
        value: function(e) {

            this._signalHook = new d.HSCore.Util.SignalHook(this), this._initUI(), this.layer = this._app.floorplan.scene.activeLayer, this._clearRoofsDrawing(this.layer), this._createRoofsDrawing(), this._listenSignals(), this.modeController = new c.ModeController, this.modeController.on(), this._app.getActive2DView().freeze(), this._app.getActive2DView().hide(), this._createCanvas(this._ui.aux2DContainer), this._createSketchView(), this.handler.registerHotkeys();
            var t = this._canvasWrapper.aux2DCanvas;
            this.handler.registerLeftMenuMouseEvent(t.mouse), this._originalRoofIds = this._getAllRoofIds(), this._transaction = new m.RoofsDrawingTransaction, this._transaction.enter(), this.handler.onAddRect()
        }
}, {

key: "onDeactivate",
value: function() {

    var e;
    null   == =  (e = this._signalHook)  ||  void 0   == =  e  ||  e.dispose(), this._signalHook = void 0, this._app.selectionManager.unselectAll(), this.modeController.off();
    var t = this._canvasWrapper.aux2DCanvas;
    this.handler.unregisterLeftMenuMouseEvent(t.mouse), this._destroySketchView(), this._destroyCanvas(), this._app.getActive2DView().unfreeze(), this._app.getActive2DView().show(), this.handler.unregisterHotkeys(), this._destroyUI(), this._clearRoofsDrawing(this.layer), this._transaction.exit(), this._transaction = void 0, this._trackRoofDrawCount(), this._originalRoofIds = void 0
}
}, {

key: "_createRoofsDrawing",
value: function() {

    var e = this.layer.roofsDrawing;
    e  ||  (e = new d.HSCore.Model.RoofsDrawing, this.layer.addChild(e));
    var t = [];
    this.layer.forEachRoof((function(e) {

        e.generatedType   == =  d.HSCore.Model.ParametricRoofGeneratedTypeEnum.DRAW  &&  t.push(e)
    })), e.initDrawingRegionsByRoofs(t)
}
}, {

key: "_clearRoofsDrawing",
value: function(e) {

    var t = null  ==  e ? void 0 : e.roofsDrawing;
    t  &&  (t.clearBuilder(), t.removeAllChildren(), t.isValid()  ||  e.removeChild(t))
}
}, {

key: "_listenSignals",
value: function() {

    this._signalHook.listen(this._app.floorplan.scene.signalActiveLayerChanged, this._onActiveLayerChanged), this._signalHook.listen(this._app.cmdManager.signalCommandStarting, this._onCommandStarting), this._signalHook.listen(this._app.cmdManager.signalCommandTerminated, this._onCommandTerminated)
}
}, {

key: "_onActiveLayerChanged",
value: function(e) {

    this.layer = this._app.floorplan.scene.activeLayer, this._previousLayer = e.data.oldValue
}
}, {

key: "_onSwitchLayer",
value: function() {

    var e, t;
    this._destroySketchView(), null   == =  (e = this._canvasWrapper)  ||  void 0   == =  e  ||  e.updatelayer(this.layer), this._updateAllLayers2d(), this._clearRoofsDrawing(this._previousLayer), this._createRoofsDrawing(), this._createSketchView(), null   == =  (t = this._transaction)  ||  void 0   == =  t  ||  t.enter()
}
}, {

key: "_onCommandStarting",
value: function(e) {

    var t;
    e.data  &&  e.data.cmd  &&  (e.data.cmd.type   == =  HSFPConstants.CommandType.ActiveLayer  &&  (null   == =  (t = this._transaction)  ||  void 0   == =  t  ||  t.abort()))
}
}, {

key: "_onCommandTerminated",
value: function(e) {

    e.data  &&  e.data.cmd  &&  (e.data.cmd.type   == =  HSFPConstants.CommandType.ToggleLayerVisibility  &&  this._onSwitchLayer())
}
}, {

key: "_createCanvas",
value: function(e) {

    if (!this._canvasWrapper) {

        this._canvasWrapper = new v.CanvasWrapper(e, this.layer), this._canvasWrapper.createAux2D();
        var t = this._canvasWrapper.aux2DCanvas;
        this._sketchGizmoFactory = new f.GizmoFactory(t, this._app), t.registerGizmoFactory(this._sketchGizmoFactory)
    }
}
}, {

key: "_destroyCanvas",
value: function() {

    var e;
    this._canvasWrapper.aux2DCanvas.unregisterGizmoFactory(this._sketchGizmoFactory), this._sketchGizmoFactory = void 0, null   == =  (e = this._canvasWrapper)  ||  void 0   == =  e  ||  e.destroyAux2D(), this._canvasWrapper = void 0
}
}, {

key: "_updateAllLayers2d",
value: function() {

    var e = this._canvasWrapper.aux2DCanvas;
    this._app.floorplan.scene.getLayersInOrder().forEach((function(t) {

        var n = e.getDisplayObjectByID(t.id);
        n  &&  (n.reCreateAllChildren(), n.dirtyGraph())
    }))
}
}, {

key: "_createSketchView",
value: function() {

    var e = this._canvasWrapper.aux2DCanvas,
    t = e.getDisplayObjectByID(this.layer.id),
    n = this.layer.roofsDrawing,
    a = new h.RoofsDrawing(e.context, t, e.displayLayers.mask, n);
    a.init(), t.addChild(a), a.dirtyGraph(), this._sketchView = a
}
}, {

key: "_destroySketchView",
value: function() {

    if (this._sketchView) {

        var e = this._canvasWrapper.aux2DCanvas,
        t = e.getDisplayObjectByID(this.layer.id);
        t  &&  (t.removeChild(this._sketchView), e.removeDisplayObject(this._sketchView)), this._sketchView = void 0
    }
}
}, {

key: "_initUI",
value: function() {

    this._ui  ||  (this._ui = new g.UI(this), this._ui.renderAux2D()), this._initPanels()
}
}, {

key: "_destroyUI",
value: function() {

    var e;
    null   == =  (e = this._ui)  ||  void 0   == =  e  ||  e.destroy(), this._ui = void 0, this._restorePanels()
}
}, {

key: "supportSingleRoomMode",
value: function() {

    return !1
}
}, {

key: "supportViewOptions",
value: function() {

    return !0
}
}, {

key: "_initPanels",
value: function() {

    var e = this;
    this.toolbar = new u.Toolbar(this, this.handler, this.handler.dependencies), this.oldToolbarId = this.toolbar.activate(), this.catalogPlugin.toggleCatalog(!1);
    var t = this._app.floorplan.scene.getActualLayersOnGround(),
    n = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.LayerEdit);
    null  ==  n  ||  n.setlayerEditBarParams({

        includedLayers: t,
        switchLayerConfirm: function() {

            var t;
            return !e._app.transManager.canUndo()  ||  (null   == =  (t = e._ui)  ||  void 0   == =  t ? void 0 : t.showSwitchLayerConfirm())
        }
}), null  ==  n  ||  n.show()
}
}, {

key: "_restorePanels",
value: function() {

    this.toolbar.restore(this.oldToolbarId), this.toolbar = void 0, this.catalogPlugin.toggleCatalog(!0);
    var e = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.LayerEdit);
    null  ==  e  ||  e.setlayerEditBarParams(void 0), null  ==  e  ||  e.show()
}
}, {

key: "get2DViewOptions",
value: function() {

    var e = this._app.primaryViewMode;
    return [{

            type: "toplevel",
            id: "viewModeDropdown",
            order: 50,
            data: {

                options: [{

                        id: p.HSApp.View.ViewModeEnum.RCP,
                        icons: [{

                                id: "rcpIcon",
                                fieldName: "icon"
                            }, {

                            id: "rcpActiveIcon",
                            fieldName: "iconActive"
                        }],
                strings: [{

                        id: "plugin_customizedModeling_2d_view",
                        fieldName: "label",
                        hotKey: "1"
                    }]
        }],
defaultKey: e
}
}]
}
}, {

key: "getCanvas2d",
value: function() {

    return this._canvasWrapper.aux2DCanvas
}
}, {

key: "onRecoverAll",
value: function() {

    var e;
    this._app.cmdManager.cancel(), null   == =  (e = this._transaction)  ||  void 0   == =  e  ||  e.recover()
}
}, {

key: "showAutoGeneratePlaneRoofsConfirm",
value: function() {

    var e;
    return null   == =  (e = this._ui)  ||  void 0   == =  e ? void 0 : e.showAutoGeneratePlaneRoofsConfirm()
}
}, {

key: "_getAllRoofIds",
value: function() {

    var e = [];
    return this._app.floorplan.scene.forEachLayer((function(t) {

        t.forEachRoof((function(t) {

            t.generatedType   == =  d.HSCore.Model.ParametricRoofGeneratedTypeEnum.DRAW  &&  e.push(t.id)
        }))
})), e
}
}, {

key: "_trackRoofDrawCount",
value: function() {

    var e = this;
    if (this._originalRoofIds) {

        var t = this._getAllRoofIds(),
        n = 0,
        a = 0;
        t.forEach((function(t) {

            return !e._originalRoofIds.includes(t)  &&  n++
        })), this._originalRoofIds.forEach((function(e) {

        return !t.includes(e)  &&  a++
    })), p.HSApp.Util.EventTrack.instance().track(p.HSApp.Util.EventGroupEnum.Roof, "draw_env_generate_roof_event", {

    delete: a,
    create: n
})
}
}
}])
}(p.HSApp.Environment.CommonEnvironment)
}

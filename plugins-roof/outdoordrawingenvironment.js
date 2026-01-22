/**
 * Module: OutdoorDrawingEnvironment
 * Original ID: 558351
 * Exports: OutdoorDrawingEnvironment
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.OutdoorDrawingEnvironment = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(690294)),
u = n(904150),
c = n(898925),
d = n(635589),
p = n(518193),
f = n(32655),
g = n(214977),
h = n(18253),
v = n(860310),
m = n(657138);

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
t.OutdoorDrawingEnvironment = function(e) {

    function t(e) {

        var n;
        (0, r.default)(this, t);
        var a = e.app,
        o = e.handler,
        i = e.dependencies;
        return (n = y(this, t, [a])).toolbar = void 0,
        n.handler = void 0,
        n.layer = void 0,
        n.modeController = void 0,
        n.catalogPlugin = void 0,
        n.resizeWidgetPlugin = void 0,
        n.viewSwitchPlugin = void 0,
        n.propertyBar = void 0,
        n.oldToolbarId = void 0,
        n.gizmo = void 0,
        n._sketchView = void 0,
        n._sketchBuilder = void 0,
        n._sketchGizmoFactory = void 0,
        n._app = void 0,
        n._signalHook = void 0,
        n._ui = void 0,
        n._canvasWrapper = void 0,
        n._transaction = void 0,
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

            this._signalHook = new d.HSCore.Util.SignalHook(this), this._initUI(), this.layer = this._app.floorplan.scene.outdoorLayer, this._createSketch(), this._listenSignals(), this.modeController = new c.ModeController, this.modeController.on(), this._app.getActive2DView().freeze(), this._app.getActive2DView().hide(), this._createCanvas(this._ui.aux2DContainer), this._createSketchView(), this.handler.registerHotkeys();
            var t = this._canvasWrapper.aux2DCanvas;
            this.handler.registerLeftMenuMouseEvent(t.mouse), this._transaction = new v.OutdoorDrawingTransaction, this._transaction.enter()
        }
}, {

key: "onDeactivate",
value: function() {

    var e;
    null   == =  (e = this._signalHook)  ||  void 0   == =  e  ||  e.dispose(), this._signalHook = void 0, this._app.selectionManager.unselectAll(), this.modeController.off();
    var t = this._canvasWrapper.aux2DCanvas;
    this.handler.unregisterLeftMenuMouseEvent(t.mouse), this._destroySketchView(), this._destroyCanvas(), this._app.getActive2DView().unfreeze(), this._app.getActive2DView().show(), this.handler.unregisterHotkeys(), this._destroyUI(), this._clearSketch(), this._transaction.exit(), this._transaction = void 0
}
}, {

key: "getSketchView",
value: function() {

    return this._sketchView
}
}, {

key: "_createSketch",
value: function() {

    this._sketchBuilder = new d.HSCore.Model.OutdoorDrawingSketch2dBuilder(this.layer)
}
}, {

key: "_clearSketch",
value: function() {

    this.layer.slabeditor = void 0, this._sketchBuilder = void 0
}
}, {

key: "getSketchBuilder",
value: function() {

    return this._sketchBuilder
}
}, {

key: "_listenSignals",
value: function() {
}
}, {

key: "_createCanvas",
value: function(e) {

    if (!this._canvasWrapper) {

        this._canvasWrapper = new h.CanvasWrapper(e, this.layer), this._canvasWrapper.createAux2D();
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

key: "_createSketchView",
value: function() {

    var e = this._canvasWrapper.aux2DCanvas,
    t = e.getDisplayObjectByID(this.layer.id),
    n = this._sketchBuilder.getSketch(),
    a = new p.HSApp.ExtraordinarySketch2d.InteractiveSketch(n, this._sketchBuilder),
    r = new m.Sketch(e.context, t, e.displayLayers.mask, a);
    r.init(this.layer), t.addChild(r), r.dirtyGraph(), this._sketchView = r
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

    this.toolbar = new u.Toolbar(this, this.handler, this.handler.dependencies), this.oldToolbarId = this.toolbar.activate(), this.catalogPlugin.toggleCatalog(!1)
}
}, {

key: "_restorePanels",
value: function() {

    this.toolbar.restore(this.oldToolbarId), this.toolbar = void 0, this.catalogPlugin.toggleCatalog(!0)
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

                        id: p.HSApp.View.ViewModeEnum.Plane,
                        icons: [{

                                id: "planeIcon",
                                fieldName: "icon"
                            }, {

                            id: "planeActiveIcon",
                            fieldName: "iconActive"
                        }],
                strings: [{

                        id: "contextmenu_viewmode_plane",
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
}])
}(p.HSApp.Environment.CommonEnvironment)
}

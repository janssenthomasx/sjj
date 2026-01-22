/**
 * Module: Handler
 * Original ID: 350938
 * Exports: Handler
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Handler = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = n(84580),
s = n(720198),
l = n(523832),
u = n(774693),
c = n(809979),
d = n(633105),
p = n(596224),
f = n(839204),
g = n(887979),
h = n(635589),
v = n(558351),
m = n(518193),
y = n(365109),
S = n(920423),
b = n(622887),
_ = n(545507),
C = n(635208),
k = n(580273),
P = n(201124),
w = n(711935),
M = n(856262),
x = n(850023),
H = n(697305),
R = n(914520),
E = n(378394),
T = n(961160);
t.Handler = function() {

    return (0, o.default)((function e() {

        (0, r.default)(this, e), this._signalHook = void 0, this._app = void 0, this._dependencies = void 0, this._fromEnvironmentId = void 0, this._prevEnv2DViewMode = void 0
    }), [{

        key: "dependencies",
        get: function() {

            return this._dependencies
        }
}, {

key: "init",
value: function(e, t) {

    this._app = e, this._dependencies = t, this.registerCommands(), this.registerRequests()
}
}, {

key: "registerCommands",
value: function() {

    this._app.cmdManager.register([
        [HSFPConstants.CommandType.OutdoorDrawing.DrawLines, i.CmdDrawLines],
        [HSFPConstants.CommandType.OutdoorDrawing.DrawRectangle, s.CmdDrawRectangle],
        [HSFPConstants.CommandType.OutdoorDrawing.DrawRegularPolygon, y.CmdDrawRegularPolygon],
        [HSFPConstants.CommandType.OutdoorDrawing.DrawCircle, S.CmdDrawCircle],
        [HSFPConstants.CommandType.OutdoorDrawing.AddSplitPoints, b.CmdAddSplitPoints],
        [HSFPConstants.CommandType.OutdoorDrawing.AddGuideLines, u.CmdAddGuideLines],
        [HSFPConstants.CommandType.OutdoorDrawing.ClearGuideLines, c.CmdClearGuideLines],
        [HSFPConstants.CommandType.OutdoorDrawing.DrawFillet, _.CmdDrawFillet],
        [HSFPConstants.CommandType.OutdoorDrawing.DeleteVertex, C.CmdDeleteVertex],
        [HSFPConstants.CommandType.OutdoorDrawing.MovePoint, f.CmdMovePoint],
        [HSFPConstants.CommandType.OutdoorDrawing.MoveCurve, d.CmdMoveCurve],
        [HSFPConstants.CommandType.OutdoorDrawing.MoveFaces, T.CmdMoveFaces]
    ])
}
}, {

key: "registerRequests",
value: function() {

    this._app.transManager.register([
        [HSFPConstants.RequestType.OutdoorDrawing.DrawLines, P.DrawLineRequest],
        [HSFPConstants.RequestType.OutdoorDrawing.DrawRectangle, k.DrawRectangleRequest],
        [HSFPConstants.RequestType.OutdoorDrawing.DrawPolygon, l.DrawPolygonsRequest],
        [HSFPConstants.RequestType.OutdoorDrawing.DrawRegularPolygon, k.DrawRegularPolygonRequest],
        [HSFPConstants.RequestType.OutdoorDrawing.DrawCircle, k.DrawCircleRequest],
        [HSFPConstants.RequestType.OutdoorDrawing.AddSplitPoint, w.AddSplitPointRequest],
        [HSFPConstants.RequestType.OutdoorDrawing.AddGuideLine, H.AddGuideLineRequest],
        [HSFPConstants.RequestType.OutdoorDrawing.DeleteGuideLine, R.DeleteGuideLineRequest],
        [HSFPConstants.RequestType.OutdoorDrawing.DrawFillet, M.DrawFilletRequest],
        [HSFPConstants.RequestType.OutdoorDrawing.DeleteVertex, x.DeleteVertexRequest],
        [HSFPConstants.RequestType.OutdoorDrawing.MovePoint, g.MovePointRequest],
        [HSFPConstants.RequestType.OutdoorDrawing.MoveCurve, p.MoveCurveRequest]
    ])
}
}, {

key: "_onSelectionChanged",
value: function(e) {

    if (!this._app.is3DViewActive()) {

        var t = e.data.event,
        n = m.HSApp.App.getApp().selectionManager.selected(!0),
        a = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.LeftMenu);
        if (1   == =  n.length  &&  n[0] instanceof m.HSApp.ExtraordinarySketch2d.InteractiveModel) {

            var r = m.HSApp.Util.StorageUtil.getUserSettingContextMenu();
            t  &&  (2   == =  t.button  &&  0   == =  r  ||  0   == =  t.button  &&  1   == =  r)  &&  a  &&  a.refreshMenuItems()
        } else a  &&  a.hideLeftMenu()
}
}
}, {

key: "_initEnviroment",
value: function() {

    var e = new v.OutdoorDrawingEnvironment({

        app: this._app,
        handler: this,
        dependencies: this._dependencies
    });
this._app.registerEnvironment(HSFPConstants.Environment.OutdoorDrawing, e)
}
}, {

key: "enterEnvironment",
value: function(e) {

    this._app.cmdManager.cancel(), this._initEnviroment();
    var t = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.SingleRoom);
    (null  ==  t  ||  t.cancelSingleRoom(), this._fromEnvironmentId = this._app.activeEnvironmentId, this._prevEnv2DViewMode = this._app.activeEnvironment.viewMode2D, this._prevEnv2DViewMode   == =  m.HSApp.View.ViewModeEnum.Plane  &&  this._app.is2DViewActive()  ||  this._switchTo2DViewPlane(), this._app.floorplan.scene.activeLayer  ! ==   e)  &&  m.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.LayerEdit).activateLayer(e);
    this._InitUIs(), this._app.activateEnvironment(HSFPConstants.Environment.OutdoorDrawing, {

        layer: e
    });
var n = this._dependencies[HSFPConstants.PluginType.LeftMenu],
a = this._dependencies[HSFPConstants.PluginType.PropertyBar],
r = this._dependencies[HSFPConstants.PluginType.ContextualTools];
this._signalHook = new h.HSCore.Util.SignalHook(this), this._signalHook.listen(n.signalPopulateCustomizedItems, this._onPopulateRightmenuCustomized).listen(this._app.selectionManager.signalSelectionChanged, this._onSelectionChanged).listen(a.signalPopulatePropertyBar, this._onPopulatePropertyBar).listen(r.signalPopulateStatusBar, this._onPopulateStatusBar), this._listenStateChanged()
}
}, {

key: "exitEnvironment",
value: function() {

    this._app.cmdManager.cancel(), this._signalHook.dispose(), this._signalHook = void 0, this._destroyUIs(), this._app.activateEnvironment(this._fromEnvironmentId), this._prevEnv2DViewMode  ! ==   m.HSApp.View.ViewModeEnum.Plane  &&  this._app.switchPrimaryViewMode(this._prevEnv2DViewMode), this._app.unregisterEnvironment(HSFPConstants.Environment.OutdoorDrawing), this._fromEnvironmentId = void 0, this._prevEnv2DViewMode = void 0
}
}, {

key: "_onPopulateRightmenuCustomized",
value: function(e) {

    var t = this,
    n = e.data,
    a = this._app.selectionManager.selected();
    if (1   == =  a.length) {

        var r = a[0],
        o = m.HSApp.App.getApp().environmentManager.activeEnvironment;
        if (o instanceof v.OutdoorDrawingEnvironment)
        if (r instanceof m.HSApp.ExtraordinarySketch2d.InteractiveModel) {

            var i = o.getSketchBuilder(),
            s = r.srcModel;
            if (n.defaultItems = [], s instanceof h.HSCore.Model.ExtraordinaryGuideline) return void(n.customizedItems = [{

                    label: ResourceManager.getString("content_contextmenu_dete_title"),
                    id: "delete",
                    src: "delete",
                    order: 166,
                    uiMode: [HSFPConstants.UIMode.layoutDesignMode],
                    disable: void 0,
                    onClick: function() {

                        t.deleteSketchModel(r)
                    }
            }]);
    if (s instanceof h.HSCore.Model.ExtraordinaryFace2d) {

        if (!E.OutdoorDrawingUtil.couldDeleteFace(r.builder, r.srcModel)) return;
        return void(n.customizedItems = [{

                label: ResourceManager.getString("content_contextmenu_dete_title"),
                id: "delete",
                src: "delete",
                order: 166,
                uiMode: [HSFPConstants.UIMode.layoutDesignMode],
                disable: void 0,
                onClick: function() {

                    t.deleteSketchModel(r)
                }
        }])
}
if (s instanceof h.HSCore.Model.ExtraordinaryEdge) return void(n.customizedItems = [{

        label: ResourceManager.getString("slab_profile_add_vertex"),
        id: "add_vertex",
        src: "add",
        order: 166,
        uiMode: [HSFPConstants.UIMode.layoutDesignMode],
        disable: void 0,
        onClick: function() {

            m.HSApp.Util.EventTrack.instance().track(m.HSApp.Util.EventGroupEnum.Outdoor, "draw_env_add_point_event", {

                src: "leftMenu"
            });
        var e = t._app.cmdManager,
        n = e.createCommand(HSFPConstants.CommandType.OutdoorDrawing.AddSplitPoints, [i, r.sketch, s]);
        e.execute(n)
    }
}, {

label: ResourceManager.getString("content_contextmenu_line2arc"),
id: "line2arc",
src: "line2arc",
order: 167,
uiMode: [HSFPConstants.UIMode.layoutDesignMode],
disable: !(s.curve instanceof h.HSCore.Model.ExtraordinaryLine2d),
onClick: function() {

    m.HSApp.Util.EventTrack.instance().track(m.HSApp.Util.EventGroupEnum.Outdoor, "draw_env_line_to_arc_event");
    var e = t._app.cmdManager,
    n = s.curve;
    if (n instanceof h.HSCore.Model.ExtraordinaryLine2d) {

        var a = n.toMathCurve().getLength() / 2,
        r = e.createCommand(HSFPConstants.CommandType.ExtraordinarySketch2d.ConvertLineToArc, [i, s, a]);
        e.execute(r), e.complete()
    }
}
}]);
if (s instanceof h.HSCore.Model.ExtraordinaryPoint2d) {

    if (!E.OutdoorDrawingUtil.couldDeleteVertex(i, s)) return;
    return void(n.customizedItems = [{

            label: ResourceManager.getString("content_contextmenu_dete_title"),
            id: "delete",
            src: "delete",
            order: 166,
            uiMode: [HSFPConstants.UIMode.layoutDesignMode],
            disable: void 0,
            onClick: function() {

                t.deleteSketchModel(r, !1)
            }
    }])
}
} else n.customizedItems = []
}
}
}, {

key: "_onPopulatePropertyBar",
value: function(e) {

    if (m.HSApp.App.getApp().activeEnvironmentId   == =  HSFPConstants.Environment.OutdoorDrawing) e.data
}
}, {

key: "_onPopulateStatusBar",
value: function(e) {

    e.data.ignoredItemIds.push(PropertyBarControlTypeEnum.cameraSwitchWidget)
}
}, {

key: "_listenStateChanged",
value: function() {

    var e = this._app.transManager,
    t = function(e) {

        e.data.request instanceof m.HSApp.ExtraordinarySketch2d.Request.SketchBaseRequest  &&  m.HSApp.ExtraordinarySketch2d.Util.reselectInteractiveModel()
    };
this._signalHook.listen(e.signalCommitted, t).listen(e.signalUndone, t).listen(e.signalRedone, t), this._signalHook.listen(e.signalUndoing, this._cancelCmdOnRootTransSession).listen(e.signalRedoing, this._cancelCmdOnRootTransSession)
}
}, {

key: "_cancelCmdOnRootTransSession",
value: function() {

    var e, t, n = this._app.cmdManager;
    null  ! ==   (e = n.current)  &&  void 0  ! ==   e  &&  e.canUndoRedoInCommand()  ||  (null   == =  (t = n.current)  ||  void 0   == =  t ? void 0 : t.type)  ! ==   HSFPConstants.CommandType.ActiveLayer  &&  n.cancel()
}
}, {

key: "_switchTo2DViewPlane",
value: function() {

    this._app.switchPrimaryViewMode(m.HSApp.View.ViewModeEnum.Plane)
}
}, {

key: "registerHotkeys",
value: function() {

    this._app.hotkey.registerHotkey("backspace", this.onDelete.bind(this)), this._app.hotkey.registerHotkey("delete", this.onDelete.bind(this))
}
}, {

key: "unregisterHotkeys",
value: function() {

    this._app.hotkey.unregisterHotkey("backspace", this.onDelete.bind(this)), this._app.hotkey.unregisterHotkey("delete", this.onDelete.bind(this))
}
}, {

key: "registerLeftMenuMouseEvent",
value: function(e) {

    var t = this._dependencies[HSFPConstants.PluginType.LeftMenu];
    null  ==  t  ||  t.registerMouseEventCallBack(e)
}
}, {

key: "unregisterLeftMenuMouseEvent",
value: function(e) {

    var t = this._dependencies[HSFPConstants.PluginType.LeftMenu];
    null  ==  t  ||  t.unregisterMouseEventCallBack(e)
}
}, {

key: "onApplySave",
value: function() {

    var e = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.Persistence);
    null  ==  e  ||  e.save()
}
}, {

key: "onDelete",
value: function() {

    var e = this._app.selectionManager.selected();
    e.length  &&  e[0] instanceof m.HSApp.ExtraordinarySketch2d.InteractiveModel  &&  this.deleteSketchModel(e[0])
}
}, {

key: "deleteSketchModel",
value: function(e) {

    var t = !(arguments.length > 1  &&  void 0  ! ==   arguments[1])  ||  arguments[1],
    n = this._app.cmdManager;
    if (e.srcModel instanceof h.HSCore.Model.ExtraordinaryGuideline) {

        var a = n.createCommand(HSFPConstants.CommandType.ExtraordinarySketch2d.Delete, [e]);
        n.execute(a), n.complete()
    } else if (e.srcModel instanceof h.HSCore.Model.ExtraordinaryFace2d) {

    if (t  &&  !E.OutdoorDrawingUtil.couldDeleteFace(e.builder, e.srcModel)) return;
    var r = n.createCommand(HSFPConstants.CommandType.ExtraordinarySketch2d.Delete, [e]);
    n.execute(r), n.complete()
} else if (e.srcModel instanceof h.HSCore.Model.ExtraordinaryPoint2d) {

if (t  &&  !E.OutdoorDrawingUtil.couldDeleteVertex(e.builder, e.srcModel)) return;
var o = n.createCommand(HSFPConstants.CommandType.OutdoorDrawing.DeleteVertex, [e.builder, e.srcModel]);
n.execute(o), n.complete()
}
}
}, {

key: "onAddLine",
value: function() {

    this._switchTo2DViewPlane();
    var e = this._app.activeEnvironment.getSketchBuilder(),
    t = this._app.cmdManager.createCommand(HSFPConstants.CommandType.OutdoorDrawing.DrawLines, [e]);
    this._app.cmdManager.execute(t)
}
}, {

key: "onAddRect",
value: function() {

    this._switchTo2DViewPlane();
    var e = this._app.activeEnvironment.getSketchBuilder(),
    t = this._app.cmdManager.createCommand(HSFPConstants.CommandType.OutdoorDrawing.DrawRectangle, [e]);
    this._app.cmdManager.execute(t)
}
}, {

key: "onAddPolygon",
value: function() {

    this._switchTo2DViewPlane();
    var e = this._app.activeEnvironment.getSketchBuilder(),
    t = this._app.cmdManager.createCommand(HSFPConstants.CommandType.OutdoorDrawing.DrawRegularPolygon, [e]);
    this._app.cmdManager.execute(t)
}
}, {

key: "onAddCircle",
value: function() {

    this._switchTo2DViewPlane();
    var e = this._app.activeEnvironment.getSketchBuilder(),
    t = this._app.cmdManager.createCommand(HSFPConstants.CommandType.OutdoorDrawing.DrawCircle, [e]);
    this._app.cmdManager.execute(t)
}
}, {

key: "onFillet",
value: function() {

    this._switchTo2DViewPlane();
    var e = this._app.activeEnvironment.getSketchBuilder(),
    t = this._app.cmdManager.createCommand(HSFPConstants.CommandType.OutdoorDrawing.DrawFillet, [e]);
    this._app.cmdManager.execute(t)
}
}, {

key: "onAddGuideLine",
value: function() {

    this._switchTo2DViewPlane();
    var e = this._app.activeEnvironment.getSketchBuilder(),
    t = this._app.cmdManager.createCommand(HSFPConstants.CommandType.OutdoorDrawing.AddGuideLines, [e]);
    this._app.cmdManager.execute(t)
}
}, {

key: "onClearGuideLines",
value: function() {

    var e = this._app.activeEnvironment.getSketchBuilder(),
    t = this._app.cmdManager.createCommand(HSFPConstants.CommandType.OutdoorDrawing.ClearGuideLines, [e]);
    this._app.cmdManager.execute(t)
}
}, {

key: "onMeasureTool",
value: function() {

    var e = this._app.cmdManager;
    if (this._app.is2DViewActive()) {

        var t = this._app.cmdManager.createCommand(HSFPConstants.CommandType.MeasureTool);
        this._app.cmdManager.execute(t)
    } else {

    var n = e.createCommand(HSFPConstants.CommandType.MeasureTool3D);
    e.execute(n)
}
}
}, {

key: "_InitUIs",
value: function() {

    var e = m.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.LayerEdit);
    null  ==  e  ||  e.hide();
    var t = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.StatusBar);
    null  ==  t  ||  t.showStatusBar("left", !1)
}
}, {

key: "_destroyUIs",
value: function() {

    var e = m.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.LayerEdit);
    null  ==  e  ||  e.show();
    var t = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.StatusBar);
    null  ==  t  ||  t.showStatusBar("left", !0)
}
}])
}()
}

/**
 * Module: Handler
 * Original ID: 593780
 * Exports: Handler
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Handler = void 0;
var r = a(n(420799)),
o = a(n(684190)),
i = a(n(999944)),
s = a(n(304883)),
l = a(n(276033)),
u = n(950232),
c = n(3042),
d = n(449818),
p = n(45399),
f = n(550611),
g = n(959601),
h = n(231018),
v = n(469759),
m = n(203390),
y = n(739622),
S = n(428701),
b = n(635589),
_ = n(113922),
C = n(518193),
k = n(13417),
P = n(615603),
w = n(65942),
M = n(248192),
x = n(353282),
H = n(227389),
R = n(739819),
E = n(174705);
t.Handler = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e), this._signalHook = void 0, this._app = void 0, this._dependencies = void 0, this._fromEnvironmentId = void 0, this._prevEnv2DViewMode = void 0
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
        [HSFPConstants.CommandType.RoofsDrawing.DrawRectangle, u.CmdDrawRectangle],
        [HSFPConstants.CommandType.RoofsDrawing.DrawPolygons, c.CmdDrawPolygons],
        [HSFPConstants.CommandType.RoofsDrawing.AddGuideLines, f.CmdAddGuideLines],
        [HSFPConstants.CommandType.RoofsDrawing.ClearGuideLines, g.CmdClearGuideLines],
        [HSFPConstants.CommandType.RoofsDrawing.MovePoint, y.CmdMovePoint],
        [HSFPConstants.CommandType.RoofsDrawing.MoveCurve, v.CmdMoveCurve],
        [HSFPConstants.CommandType.RoofsDrawing.AddRoofByDrawing, M.CmdAddRoofByDrawing],
        [HSFPConstants.CommandType.RoofsDrawing.DeleteRoofRegion, R.CmdDeleteRoofRegion]
    ])
}
}, {

key: "registerRequests",
value: function() {

    this._app.transManager.register([
        [HSFPConstants.RequestType.RoofsDrawing.DrawRectangle, P.DrawRectangleRequest],
        [HSFPConstants.RequestType.RoofsDrawing.DrawPolygon, d.DrawPolygonsRequest],
        [HSFPConstants.RequestType.RoofsDrawing.AddGuideLine, p.AddGuideLineRequest],
        [HSFPConstants.RequestType.RoofsDrawing.DeleteGuideLine, h.DeleteGuideLineRequest],
        [HSFPConstants.RequestType.RoofsDrawing.MovePoint, S.MovePointRequest],
        [HSFPConstants.RequestType.RoofsDrawing.MoveCurve, m.MoveCurveRequest],
        [HSFPConstants.RequestType.RoofsDrawing.UpdateRoofRelation, x.UpdateRoofRelationRequest],
        [HSFPConstants.RequestType.RoofsDrawing.DeleteRoofRegion, H.DeleteRoofRegionRequest]
    ])
}
}, {

key: "_onSelectionChanged",
value: function(e) {

    if (this._app.is3DViewActive()) this._selectRoofRegionByRoof(e.data);
    else {

        if (e.data.newEntities  &&  e.data.newEntities[0] instanceof C.HSApp.ExtraordinarySketch2d.InteractiveModel) {

            var t = e.data.newEntities[0];
            t.srcModel instanceof b.HSCore.Model.ExtraordinaryFace2d  &&  this._selectRoofByRoofRegion(t)
        } else this._selectRoofRegionByRoof(e.data);
    var n = e.data.event,
    a = C.HSApp.App.getApp().selectionManager.selected(!0),
    r = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.LeftMenu);
    if (1   == =  a.length  &&  a[0] instanceof C.HSApp.ExtraordinarySketch2d.InteractiveModel) {

        var o = C.HSApp.Util.StorageUtil.getUserSettingContextMenu();
        n  &&  (2   == =  n.button  &&  0   == =  o  ||  0   == =  n.button  &&  1   == =  o)  &&  r  &&  r.refreshMenuItems()
    } else r  &&  r.hideLeftMenu()
}
}
}, {

key: "_selectRoofByRoofRegion",
value: function(e) {

    var t = e.builder.sketchable;
    t.roof  &&  requestAnimationFrame((function() {

        C.HSApp.App.getApp().selectionManager.select(t.roof)
    }))
}
}, {

key: "_selectRoofRegionByRoof",
value: function(e) {

    if (e.newEntities  &&  e.newEntities[0] instanceof b.HSCore.Model.NCustomizedParametricRoof) {

        var t = e.newEntities[0],
        n = this._app.floorplan.scene.activeLayer.roofsDrawing.getDrawingRegionByRoofId(t.id);
        if (n) {

            var a = C.HSApp.App.getApp().selectionManager,
            r = this._app.activeEnvironment.getCanvas2d().getDisplayObjectByID(n.id),
            o = null  ==  r ? void 0 : r.getFaceInteractiveModel();
            o  &&  !a.hasSelected(o)  &&  requestAnimationFrame((function() {

                a.unselect(t), a.select([o, t])
            }))
    }
}
}
}, {

key: "_initEnviroment",
value: function() {

    var e = new _.RoofsDrawingEnvironment({

        app: this._app,
        handler: this,
        dependencies: this._dependencies
    });
this._app.registerEnvironment(HSFPConstants.Environment.RoofsDrawing, e)
}
}, {

key: "enterEnvironment",
value: function(e) {

    this._app.cmdManager.cancel(), this._initEnviroment();
    var t = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.SingleRoom);
    (null  ==  t  ||  t.cancelSingleRoom(), this._fromEnvironmentId = this._app.activeEnvironmentId, this._prevEnv2DViewMode = this._app.activeEnvironment.viewMode2D, this._prevEnv2DViewMode  ! ==   C.HSApp.View.ViewModeEnum.RCP  &&  this._app.switchPrimaryViewMode(C.HSApp.View.ViewModeEnum.RCP), this._app.floorplan.scene.activeLayer  ! ==   e)  &&  C.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.LayerEdit).activateLayer(e);
    this._InitRoofUIs(), this._app.activateEnvironment(HSFPConstants.Environment.RoofsDrawing, {

        layer: e
    });
var n = this._dependencies[HSFPConstants.PluginType.LeftMenu],
a = this._dependencies[HSFPConstants.PluginType.PropertyBar],
r = this._dependencies[HSFPConstants.PluginType.ContextualTools];
this._signalHook = new b.HSCore.Util.SignalHook(this), this._signalHook.listen(n.signalPopulateCustomizedItems, this._onPopulateRightmenuCustomized).listen(this._app.selectionManager.signalSelectionChanged, this._onSelectionChanged).listen(a.signalPopulatePropertyBar, this._onPopulatePropertyBar).listen(r.signalPopulateStatusBar, this._onPopulateStatusBar), this._listenStateChanged()
}
}, {

key: "exitEnvironment",
value: function() {

    this._app.cmdManager.cancel(), this._signalHook.dispose(), this._signalHook = void 0, this._destroyRoofUIs(), this._app.activateEnvironment(this._fromEnvironmentId), this._prevEnv2DViewMode  ! ==   C.HSApp.View.ViewModeEnum.RCP  &&  this._app.switchPrimaryViewMode(this._prevEnv2DViewMode), this._app.unregisterEnvironment(HSFPConstants.Environment.RoofsDrawing), this._fromEnvironmentId = void 0, this._prevEnv2DViewMode = void 0
}
}, {

key: "_onPopulateRightmenuCustomized",
value: function(e) {

    var t = this,
    n = e.data,
    a = this._app.selectionManager.selected();
    if (1   == =  a.length) {

        var r = a[0];
        if (C.HSApp.App.getApp().environmentManager.activeEnvironment instanceof _.RoofsDrawingEnvironment)
        if (r instanceof C.HSApp.ExtraordinarySketch2d.InteractiveModel) {

            var o = r.srcModel;
            if (n.defaultItems = [], o instanceof b.HSCore.Model.ExtraordinaryGuideline) return void(n.customizedItems = [{

                    label: ResourceManager.getString("content_contextmenu_dete_title"),
                    id: "delete",
                    src: "delete",
                    order: 166,
                    uiMode: [HSFPConstants.UIMode.layoutDesignMode],
                    disable: void 0,
                    onClick: function() {

                        var e = t._app.cmdManager,
                        n = e.createCommand(HSFPConstants.CommandType.ExtraordinarySketch2d.Delete, [r]);
                        e.execute(n), e.complete()
                    }
            }]);
    if (o instanceof b.HSCore.Model.ExtraordinaryFace2d) return void(n.customizedItems = [{

            label: ResourceManager.getString("content_contextmenu_dete_title"),
            id: "delete",
            src: "delete",
            order: 166,
            uiMode: [HSFPConstants.UIMode.layoutDesignMode],
            disable: void 0,
            onClick: function() {

                var e = r.builder.sketchable,
                n = t._app.cmdManager,
                a = n.createCommand(HSFPConstants.CommandType.RoofsDrawing.DeleteRoofRegion, [e]);
                n.execute(a), n.complete()
            }
    }])
} else n.customizedItems = []
}
}
}, {

key: "_onPopulatePropertyBar",
value: function(e) {

    var t = C.HSApp.App.getApp();
    if (t.activeEnvironmentId   == =  HSFPConstants.Environment.RoofsDrawing) {

        var n = this._dependencies[HSFPConstants.PluginType.ParametricRoof];
        if (n) {

            var a = t.selectionManager.selected(!0).find((function(e) {

                return e instanceof b.HSCore.Model.NCustomizedParametricRoof
            }));
        n.refreshViewController(a);
        var o, i = e.data,
        s = this.getSelectedRoofRegion();
        if (s) return (o = n.generateRoofRegionProperty(s))  &&  Array.isArray(o) ? void i.push.apply(i, (0, r.default)(o)) : void 0;
        var l = this.getSelectedRoof();
        l  &&  (o = n.generateRoofProperty(l))  &&  Array.isArray(o)  &&  i.push.apply(i, (0, r.default)(o))
    }
}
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

        e.data.request instanceof C.HSApp.ExtraordinarySketch2d.Request.SketchBaseRequest  &&  C.HSApp.ExtraordinarySketch2d.Util.reselectInteractiveModel()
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
    if (e.length  &&  e[0] instanceof C.HSApp.ExtraordinarySketch2d.InteractiveModel) {

        var t = e[0];
        if (t.srcModel instanceof b.HSCore.Model.ExtraordinaryGuideline) {

            var n = this._app.cmdManager,
            a = n.createCommand(HSFPConstants.CommandType.ExtraordinarySketch2d.Delete, [t]);
            n.execute(a), n.complete()
        } else if (t.srcModel instanceof b.HSCore.Model.ExtraordinaryFace2d) {

        var r = t.builder.sketchable,
        o = this._app.cmdManager,
        i = o.createCommand(HSFPConstants.CommandType.RoofsDrawing.DeleteRoofRegion, [r]);
        o.execute(i), o.complete()
    }
}
}
}, {

key: "onAddLine",
value: function() {

    C.HSApp.Util.EventTrack.instance().track(C.HSApp.Util.EventGroupEnum.Roof, "draw_env_draw_line_event"), this._app.switchPrimaryViewMode(C.HSApp.View.ViewModeEnum.RCP);
    var e = new b.HSCore.Model.RoofsDrawingSketch2dBuilder(new w.InteractiveExSketchable),
    t = this._app.cmdManager.createCommand(HSFPConstants.CommandType.RoofsDrawing.DrawPolygons, [e]);
    this._app.cmdManager.execute(t)
}
}, {

key: "onAddRect",
value: function() {

    C.HSApp.Util.EventTrack.instance().track(C.HSApp.Util.EventGroupEnum.Roof, "draw_env_draw_rect_event"), this._app.switchPrimaryViewMode(C.HSApp.View.ViewModeEnum.RCP);
    var e = new b.HSCore.Model.RoofsDrawingSketch2dBuilder(new w.InteractiveExSketchable),
    t = this._app.cmdManager.createCommand(HSFPConstants.CommandType.RoofsDrawing.DrawRectangle, [e]);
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

key: "onAddGuideLine",
value: function() {

    var e;
    this._app.switchPrimaryViewMode(C.HSApp.View.ViewModeEnum.RCP);
    var t = null   == =  (e = this._app.floorplan.scene.activeLayer.roofsDrawing)  ||  void 0   == =  e ? void 0 : e.getBuilder();
    if (t) {

        var n = this._app.cmdManager.createCommand(HSFPConstants.CommandType.RoofsDrawing.AddGuideLines, [t]);
        this._app.cmdManager.execute(n)
    }
}
}, {

key: "onClearGuideLines",
value: function() {

    var e, t = null   == =  (e = this._app.floorplan.scene.activeLayer.roofsDrawing)  ||  void 0   == =  e ? void 0 : e.getBuilder();
    if (t) {

        var n = this._app.cmdManager.createCommand(HSFPConstants.CommandType.RoofsDrawing.ClearGuideLines, [t]);
        this._app.cmdManager.execute(n)
    }
}
}, {

key: "isAllDrawingRegionsValid",
value: function() {

    var e = this._app.floorplan.scene.activeLayer.roofsDrawing;
    return null  ==  e ? void 0 : e.drawingRegions.every((function(e) {

        return e.roof
    }))
}
}, {

key: "autoGeneratePlaneRoofs",
value: function() {

    var e = this._app.floorplan.scene.activeLayer,
    t = e.roofsDrawing,
    n = null  ==  t ? void 0 : t.drawingRegions.filter((function(e) {

        return !e.roof
    }));
if (null  !=  n  &&  n.length) {

    var a = C.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.ParametricRoof),
    r = null  ==  a ? void 0 : a.getPlaneRoofMetaInfo();
    if (null  !=  r  &&  r.meta) {

        var o = {

            roofs: n.map((function(t) {

                return {

                    drawingRegion: t,
                    meta: r.meta,
                    layer: e
                }
        }))
},
i = this._app.cmdManager.createCommand(HSFPConstants.CommandType.RoofsDrawing.AddRoofByDrawing, [o]);
this._app.cmdManager.execute(i)
}
}
}
}, {

key: "canDrawRoofs",
value: function() {

    return !!b.HSCore.Util.Roof.getOvergroundLayers().some((function(e) {

        return e.slabBuilder.getGlobalPathInfos().length > 0
    }))  ||  (LiveHint.show(ResourceManager.getString("category_roof_can_not_add_tip"), 3e3, null, {

    status: "warning"
}), !1)
}
}, {

key: "_InitRoofUIs",
value: function() {

    var e = this._dependencies[HSFPConstants.PluginType.LeftMenu];
    e  &&  e.registerStrategy(E.RoofsDrawingLeftMenu);
    var t = C.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.LayerEdit);
    t  &&  (t.setEditMode(!1), t.setPosition(46, 50))
}
}, {

key: "_destroyRoofUIs",
value: function() {

    var e = this._dependencies[HSFPConstants.PluginType.LeftMenu];
    e  &&  e.unregisterStrategy(E.RoofsDrawingLeftMenu);
    var t = C.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.LayerEdit);
    t  &&  t.setEditMode(!0)
}
}, {

key: "showLayerChooseDialog",
value: function() {

    var e = this;
    if (document.getElementById("roof-layer-choose-container")) return !1;
    var t = document.querySelector("#plugin-container"),
    n = document.createElement("div");
    n.id = "roof-layer-choose-container", t.appendChild(n);
    var a = C.HSApp.App.getApp().floorplan.scene.getActualLayersOnGround();
    return new Promise((function(t, r) {

        l.default.render(s.default.createElement(k.RoofChooseLayer, {

            onClose: function() {

                r(!1), e.closeChooseDialog()
            },
        blackTheme: !1,
        layers: a,
        selectedLayer: a[a.length - 1],
        onEnter: function(n) {

            t(!0), e.OnClickEnterBtn(n)
        }
}), n)
}))
}
}, {

key: "closeChooseDialog",
value: function() {

    var e = document.getElementById("roof-layer-choose-container");
    e  &&  (l.default.unmountComponentAtNode(e), e.remove())
}
}, {

key: "OnClickEnterBtn",
value: function(e) {

    this.closeChooseDialog(), this.enterEnvironment(e)
}
}, {

key: "getSelectedRoofRegion",
value: function() {

    var e = C.HSApp.App.getApp().selectionManager.selected(!0);
    if (0  ! ==   e.length) {

        var t = e[0];
        return t instanceof C.HSApp.ExtraordinarySketch2d.InteractiveModel  &&  t.srcModel instanceof b.HSCore.Model.ExtraordinaryFace2d ? t.builder.sketchable : void 0
    }
}
}, {

key: "getSelectedRoof",
value: function() {

    var e = C.HSApp.App.getApp().selectionManager.selected(!0);
    if (0  ! ==   e.length) {

        var t = e[0];
        return t instanceof b.HSCore.Model.NCustomizedParametricRoof ? t : void 0
    }
}
}])
}()
}

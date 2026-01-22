/**
 * Module: module_401378
 * Original ID: 401378
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
Object.defineProperty(t, "ILayerEditBarParams", {

    enumerable: !0,
    get: function() {

        return s.ILayerEditBarParams
    }
}),
t.default = void 0;
var r = i(n(684190)),
o = i(n(999944)),
s = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var r,
        o,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return s;
    if (r = t ? i : n) {

        if (r.has(e)) return r.get(e);
        r.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((o = (r = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (o.get  ||  o.set) ? r(s, l, o) : s[l] = e[l]);
return s
}(e, t)
}(n(188897)),
l = n(271726),
u = n(831793),
c = n(129746),
d = n(975927),
p = n(968188),
f = n(471298),
h = n(902182),
g = n(22053),
y = n(585417),
v = n(763100),
m = n(703125),
S = n(794218),
C = n(260032),
_ = n(887287),
M = n(351561),
P = n(508019),
k = n(618106),
b = n(377064),
H = n(967466),
w = n(832242),
E = n(680198),
x = n(186391),
L = n(179560),
T = n(601983),
A = n(647592),
D = n(836141),
I = n(992909),
R = n(562007),
O = n(572391),
F = n(988810),
U = n(351819),
B = n(646384),
V = n(337139),
z = n(193830),
N = n(957),
j = n(271887),
G = n(135824),
W = n(119682),
q = n(94623),
K = n(283908),
J = n(441931),
Y = n(766217),
X = n(766002),
Z = n(681801),
$ = n(186070),
Q = n(294003),
ee = n(762374),
te = n(361123),
ne = n(579416),
ie = n(413746),
ae = n(193957),
re = n(241338),
oe = n(227245),
se = n(674844),
le = n(386316),
ue = n(702041),
ce = n(451555),
de = n(889323),
pe = n(706003),
fe = n(615909),
he = n(353521),
ge = n(409015),
ye = n(567476),
ve = n(145159),
me = n(706498),
Se = n(403054),
Ce = n(190036),
_e = n(295419),
Me = n(298541),
Pe = n(99716),
ke = n(486592),
be = n(456399),
He = n(635589),
we = n(804488),
Ee = n(895937),
xe = n(537446);
t.default = function() {

    return (0, o.default)((function e() {

        (0, r.default)(this, e), this._signalHook = void 0, this.layerEditBar = void 0, this._manualDisable = void 0, this._app = void 0, this._fromEnvironmentId = void 0, this._prevEnv2DViewMode = void 0, this._contextualToolsPlugin = void 0, this._menuPlugin = void 0, this.offsetBottom = void 0, this.layerEditBar = new s.default, this._signalHook = new He.HSCore.Util.SignalHook(this), this._manualDisable = !1
    }), [{

        key: "init",
        value: function(e, t) {

            this._app = e, this._fromEnvironmentId = void 0, this.registerCommands(), this.registerRequests(), this.registerEnvironments(t);
            var n = e.getMain2DView();
            n.registerGizmoFactory(new c.Factory(n));
            var i = e.getAux2DView  &&  e.getAux2DView();
            i  &&  i.registerGizmoFactory(new c.Factory(i)), this._signalHook.listen(this._app.signalViewActivated, this.onViewChanged).listen(this._app.signalEnvironmentActivated, this._onEnvironmentActivated.bind(this)), this._contextualToolsPlugin = t[HSFPConstants.PluginType.ContextualTools], this._menuPlugin = t[HSFPConstants.PluginType.LeftMenu], this._contextualToolsPlugin  &&  this._contextualToolsPlugin.signalPopulateStatusBar.listen(this._onPopulateStatusBar, this), this.initLayerEditor(), this._prevEnv2DViewMode = HSApp.View.ViewModeEnum.Plane
        }
}, {

key: "_listenSlabEditSignals",
value: function() {

    this._signalHook.listen(this._menuPlugin.signalPopulateCustomizedItems, this.onPopulateRightmenuCustomized).listen(this._app.selectionManager.signalSelectionChanged, this._onSelectionChanged)
}
}, {

key: "_unListenSlabEditSignals",
value: function() {

    this._signalHook.unlisten(this._menuPlugin.signalPopulateCustomizedItems).unlisten(this._app.selectionManager.signalSelectionChanged)
}
}, {

key: "registerCommands",
value: function() {

    this._app.cmdManager.register([
        ["hsw.cmd.layer.CmdActiveLayer", d.CmdActiveLayer],
        ["hsw.cmd.layer.CmdInsertLayer", v.CmdInsertLayer],
        [HSFPConstants.CommandType.ResetLayerIndex, S.CmdResetLayerIndex],
        ["hsw.cmd.layer.CmdAddLayer", f.CmdAddLayer],
        ["hsw.cmd.layer.CmdDeleteLayer", h.CmdDeleteLayer],
        ["hsw.cmd.layer.CmdDeleteLayers", g.CmdDeleteLayers],
        ["hsw.cmd.layer.CmdChangeLayerVisibility3d", H.CmdChangeLayerVisibility3d],
        [HSFPConstants.CommandType.DivideSpace, M.CmdDivideSpace],
        [HSFPConstants.CommandType.DeleteNGSpace, P.CmdDeleteSpace],
        ["hsw.cmd.layer.CmdMoveSplitEdge", k.CmdMoveSplitEdge],
        ["hsw.cmd.layer.CmdDeleteSplitEdge", b.CmdDeleteSplitEdge],
        [HSFPConstants.CommandType.ChangeLayerHeight, E.CmdChangeLayerHeight],
        ["hsw.cmd.layer.CmdChangeLayerThickness", T.CmdChangeLayerThickness],
        [HSFPConstants.CommandType.CreateOutdoorSpace, L.CmdCreateOutdoorSpace],
        ["hsw.cmd.layer.CmdMoveSlabProfileEdge", j.CmdMoveSlabProfileEdge],
        ["hsw.cmd.layer.CmdMoveSlabProfileVertex", G.CmdMoveSlabProfileVertex],
        ["hsw.cmd.layer.CmdChangeSlabThickness", W.CmdChangeSlabThickness],
        [HSFPConstants.CommandType.CleanupLayer, J.CmdCleanupLayer],
        [HSFPConstants.CommandType.ToggleLayerVisibility, Y.CmdToggleLayerVisibility],
        [HSFPConstants.CommandType.DeleteNGRoom, Z.CmdDeleteNGRoom],
        [HSFPConstants.CommandType.DeleteOutdoorSpace, Q.CmdDeleteOutdoorSpace],
        [HSFPConstants.CommandType.AlignLayers, te.CmdAlignLayers],
        [HSFPConstants.CommandType.RenameLayer, ae.CmdRenameLayer],
        [HSFPConstants.CommandType.SlabEdit.DrawRectangle, re.CmdDrawRectangle],
        [HSFPConstants.CommandType.SlabEdit.DrawPolygons, se.CmdDrawPolygons],
        [HSFPConstants.CommandType.SlabEdit.DrawRegularPolygon, ue.CmdDrawRegularPolygon],
        [HSFPConstants.CommandType.SlabEdit.DrawCircle, ce.CmdDrawCircle],
        [HSFPConstants.CommandType.SlabEdit.AddSplitPoints, de.CmdAddSplitPoints],
        [HSFPConstants.CommandType.SlabEdit.AddGuideLines, he.CmdAddGuideLines],
        [HSFPConstants.CommandType.SlabEdit.ClearGuideLines, ge.CmdClearGuideLines],
        [HSFPConstants.CommandType.SlabEdit.DrawFillet, ve.CmdDrawFillet],
        [HSFPConstants.CommandType.SlabEdit.DeleteVertex, Ce.CmdDeleteVertex],
        [HSFPConstants.CommandType.SlabEdit.MovePoint, ke.CmdMovePoint],
        [HSFPConstants.CommandType.SlabEdit.MoveCurve, Me.CmdMoveCurve],
        [HSFPConstants.CommandType.CopyPasteRooms, we.CmdCopyPasteRooms]
    ])
}
}, {

key: "registerRequests",
value: function() {

    this._app.transManager.register([
        [HSFPConstants.RequestType.ActiveLayer, p.ActiveLayerRequest],
        [HSFPConstants.RequestType.InsertNewLayer, m.InsertNewLayerRequest],
        [HSFPConstants.RequestType.ResetLayerIndex, C.ResetLayerIndexRequest],
        [HSFPConstants.RequestType.AddNewLayer, y.AddNewLayerRequest],
        [HSFPConstants.RequestType.DeleteLayer, _.DeleteLayerRequest],
        [HSFPConstants.RequestType.ChangeLayerVisibility, w.ChangeLayerVisibilityRequest],
        [HSFPConstants.RequestType.ChangeLayerHeight, x.ChangeLayerHeightRequest],
        [HSFPConstants.RequestType.ChangeLayerThickness, A.ChangeLayerThicknessRequest],
        [HSFPConstants.RequestType.DeleteSlabProfilePoint, D.DeleteSlabProfilePointRequest],
        [HSFPConstants.RequestType.SplitSlabProfileEdge, R.SplitSlabProfileEdgeRequest],
        [HSFPConstants.RequestType.ChangeLayerSlabs, I.ChangeLayerSlabsRequest],
        [HSFPConstants.RequestType.ChangeSlab, O.ChangeSlabRequest],
        [HSFPConstants.RequestType.MoveSlabProfileEdge, F.MoveSlabProfileEdgeRequest],
        [HSFPConstants.RequestType.MoveSlabProfileVertex, U.MoveSlabProfileVertexRequest],
        [HSFPConstants.RequestType.RenameLayer, ie.RenameLayerRequest],
        [HSFPConstants.RequestType.ResetSpace, B.ResetSpaceRequest],
        [HSFPConstants.RequestType.SplitSpace, V.SplitSpaceRequest],
        [HSFPConstants.RequestType.DeleteSpace, z.DeleteSpaceRequest],
        [HSFPConstants.RequestType.CopyPasteRooms, Ee.CopyPasteRoomsRequest],
        [HSFPConstants.RequestType.CreateOutdoorSpace, N.CreateOutdoorSpaceRequest],
        [HSFPConstants.RequestType.ChangeSlabThickness, q.ChangeSlabThicknessRequest],
        [HSFPConstants.RequestType.CleanupLayer, K.CleanupLayerRequest],
        [HSFPConstants.RequestType.ToggleLayerVisibility, X.ToggleLayerVisibilityRequest],
        [HSFPConstants.RequestType.DeleteSlab, $.DeleteSlabRequest],
        [HSFPConstants.RequestType.TranslateLayer, ne.TranslateLayerRequest],
        [HSFPConstants.RequestType.SlabEdit.DrawRectangle, oe.DrawRectangleRequest],
        [HSFPConstants.RequestType.SlabEdit.DrawPolygon, le.DrawPolygonsRequest],
        [HSFPConstants.RequestType.SlabEdit.DrawRegularPolygon, oe.DrawRegularPolygonRequest],
        [HSFPConstants.RequestType.SlabEdit.DrawCircle, oe.DrawCircleRequest],
        [HSFPConstants.RequestType.SlabEdit.AddSplitPoint, pe.AddSplitPointRequest],
        [HSFPConstants.RequestType.SlabEdit.AddGuideLine, fe.AddGuideLineRequest],
        [HSFPConstants.RequestType.SlabEdit.DeleteGuideLine, ye.DeleteGuideLineRequest],
        [HSFPConstants.RequestType.SlabEdit.DrawFillet, me.DrawFilletRequest],
        [HSFPConstants.RequestType.SlabEdit.DeleteLayerSlabHoles, Se.DeleteLayerSlabHoles],
        [HSFPConstants.RequestType.SlabEdit.DeleteVertex, _e.DeleteVertexRequest],
        [HSFPConstants.RequestType.SlabEdit.MovePoint, be.MovePointRequest],
        [HSFPConstants.RequestType.SlabEdit.MoveCurve, Pe.MoveCurveRequest]
    ])
}
}, {

key: "registerEnvironments",
value: function(e) {

    var t = new u.SlabEditEnv({

        app: this._app,
        handler: this,
        dependencies: e
    });
this._app.registerEnvironment(HSFPConstants.Environment.SlabEdit, t)
}
}, {

key: "_onSelectionChanged",
value: function(e) {

    if (!this._app.is3DViewActive()) {

        var t = e.data.event,
        n = HSApp.App.getApp().selectionManager.selected(!0),
        i = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.LeftMenu);
        if (1   == =  n.length  &&  n[0] instanceof HSApp.ExtraordinarySketch2d.InteractiveModel) {

            var a = HSApp.Util.StorageUtil.getUserSettingContextMenu();
            t  &&  (2   == =  t.button  &&  0   == =  a  ||  0   == =  t.button  &&  1   == =  a)  &&  i  &&  i.refreshMenuItems()
        } else i  &&  i.hideLeftMenu()
}
}
}, {

key: "enterSlabEdit",
value: function(e) {

    this._fromEnvironmentId = this._app.activeEnvironmentId, this._prevEnv2DViewMode = this._app.activeEnvironment.viewMode2D, this._prevEnv2DViewMode  ! ==   HSApp.View.ViewModeEnum.Plane  &&  this._switch2DViewMode(HSApp.View.ViewModeEnum.Plane), this._app.activateEnvironment(HSFPConstants.Environment.SlabEdit, {

        layer: e
    }), this._listenSlabEditSignals(), this._app.getActive2DView().gizmoManager.getTypeGizmo(ee.WallDimension).forEach((function(e) {

    return e.setInvalid(!0)
}))
}
}, {

key: "exitSlabEdit",
value: function() {

    this._app.activateEnvironment(this._fromEnvironmentId), this._prevEnv2DViewMode  ! ==   HSApp.View.ViewModeEnum.Plane  &&  this._switch2DViewMode(this._prevEnv2DViewMode), this._fromEnvironmentId = void 0, this._unListenSlabEditSignals(), this._app.getActive2DView().gizmoManager.getTypeGizmo(ee.WallDimension).forEach((function(e) {

        return e.setInvalid(!1)
    }))
}
}, {

key: "setlayerEditBarParams",
value: function(e) {

    this.layerEditBar.setlayerEditBarParams(e)
}
}, {

key: "show",
value: function() {

    this.layerEditBar.show()
}
}, {

key: "hide",
value: function() {

    this.layerEditBar.hide()
}
}, {

key: "setPosition",
value: function(e, t) {

    this.layerEditBar.changeMultiLayerPosition({

        updateLeft: void 0  ! ==   e,
        left: e,
        updateBottom: void 0  ! ==   t,
        bottom: t
    })
}
}, {

key: "resetPosition",
value: function() {

    this.layerEditBar.resetMultiLayerPosition()
}
}, {

key: "setEditMode",
value: function(e) {

    this.layerEditBar.setEditMode(e)
}
}, {

key: "setDarkMode",
value: function(e) {

    this.layerEditBar.setDarkMode(e)
}
}, {

key: "disableLayerEdit",
value: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0]  &&  arguments[0];
    this._manualDisable = e, this.layerEditBar.disableLayerEdit()
}
}, {

key: "setLayerEditReadonlyMode",
value: function() {

    this.layerEditBar.setReadonlyMode(!0)
}
}, {

key: "setLayerEditEditMode",
value: function() {

    this.layerEditBar.setReadonlyMode(!1)
}
}, {

key: "enableLayerEdit",
value: function() {

    this._manualDisable = !1, this.layerEditBar.enableLayerEdit()
}
}, {

key: "initLayerEditor",
value: function() {

    this.layerEditBar.init(this._app)
}
}, {

key: "onViewChanged",
value: function() {

    this.updateVisibility()
}
}, {

key: "_onEnvironmentActivated",
value: function(e) {

    var t = e.data.newEnvironmentId;
    this._getShowEnvironments().includes(t)  &&  this.layerEditBar.show()
}
}, {

key: "_canShow",
value: function() {

    if (this._manualDisable) return !1;
    var e = this._app.cmdManager.current,
    t = this._app.cmdManager.getRunningCommands(),
    n = t.some((function(e) {

        return e.type   == =  HSFPConstants.CommandType.AddMaterial
    })),
i = t.some((function(e) {

    return e.type   == =  HSFPConstants.CommandType.CustomizedTiles
})),
a = this._getShowEnvironments().includes(this._app.activeEnvironmentId),
r = e  &&  e.hideRightPropertyBar  &&  e.hideRightPropertyBar();
return !n  &&  !i  &&  a  &&  !r
}
}, {

key: "_switch2DViewMode",
value: function(e) {

    this._app.getActive2DView().pixiContext.dirty = !0, this._app.switchPrimaryViewMode(e)
}
}, {

key: "updateVisibility",
value: function() {

    this._canShow() ? (this.layerEditBar.show(), this.offsetBottom = 46, this.isInEditSlabEnv()  &&  (this.offsetBottom = 15), this.layerEditBar.updateMultiLayerPos()) : this.layerEditBar.hide()
}
}, {

key: "isInEditSlabEnv",
value: function() {

    return this._app.environmentManager.activeEnvironmentId   == =  HSFPConstants.Environment.SlabEdit
}
}, {

key: "_onPopulateStatusBar",
value: function(e) {

    var t = e.data;
    if (t) {

        var n = t.option;
        if (n  &&  !1   == =  n.refreshLayerEditBar) return
    }
if (this._app.activeEnvironmentId  ! ==   HSFPConstants.Environment.OpeningStyler) {

    var i = HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.underlayimg.Plugin");
    i  &&  i.isSettingUnderlay()  ||  this.updateVisibility()
}
}
}, {

key: "onPopulateRightmenuCustomized",
value: function(e) {

    var t = this,
    n = e.data,
    i = this._app.selectionManager.selected();
    if (1   == =  i.length) {

        var a = i[0],
        r = HSApp.App.getApp().environmentManager.activeEnvironment;
        if (r instanceof u.SlabEditEnv) {

            var o = r.sketchBuilder;
            if (a instanceof HSApp.ExtraordinarySketch2d.InteractiveModel) {

                var s = a.srcModel;
                if (n.defaultItems = [], s instanceof He.HSCore.Model.ExtraordinaryGuideline) return void(n.customizedItems = [{

                        label: ResourceManager.getString("content_contextmenu_dete_title"),
                        id: "delete",
                        src: "delete",
                        order: 166,
                        uiMode: [HSFPConstants.UIMode.layoutDesignMode],
                        disable: void 0,
                        onClick: function() {

                            var e = t._app.cmdManager,
                            n = e.createCommand(HSFPConstants.CommandType.ExtraordinarySketch2d.Delete, [a]);
                            e.execute(n), e.complete()
                        }
                }]);
        if (s instanceof He.HSCore.Model.ExtraordinaryFace2d  &&  s.topos.includes("slabhole")) return void(n.customizedItems = [{

                label: ResourceManager.getString("content_contextmenu_dete_title"),
                id: "delete",
                src: "delete",
                order: 166,
                uiMode: [HSFPConstants.UIMode.layoutDesignMode],
                disable: void 0,
                onClick: function() {

                    var e = t._app.cmdManager,
                    n = e.createCommand(HSFPConstants.CommandType.ExtraordinarySketch2d.Delete, [a]);
                    e.execute(n), e.complete()
                }
        }]);
if (s instanceof He.HSCore.Model.ExtraordinaryEdge) return void(n.customizedItems = [{

        label: ResourceManager.getString("slab_profile_add_vertex"),
        id: "add_vertex",
        src: "add",
        order: 166,
        uiMode: [HSFPConstants.UIMode.layoutDesignMode],
        disable: void 0,
        onClick: function() {

            var e = t._app.cmdManager,
            n = e.createCommand(HSFPConstants.CommandType.SlabEdit.AddSplitPoints, [o, a.sketch, s]);
            e.execute(n)
        }
}, {

label: ResourceManager.getString("content_contextmenu_line2arc"),
id: "line2arc",
src: "line2arc",
order: 166,
uiMode: [HSFPConstants.UIMode.layoutDesignMode],
disable: !(s.curve instanceof He.HSCore.Model.ExtraordinaryLine2d),
onClick: function() {

    var e = t._app.cmdManager,
    n = s.curve;
    if (n instanceof He.HSCore.Model.ExtraordinaryLine2d) {

        var i = n.toMathCurve().getLength() / 2,
        a = e.createCommand(HSFPConstants.CommandType.ExtraordinarySketch2d.ConvertLineToArc, [o, s, i]);
        e.execute(a), e.complete()
    }
}
}]);
if (s instanceof He.HSCore.Model.ExtraordinaryPoint2d) {

    if (!(0, l.couldDeleteVertex)(o, s)) return;
    return void(n.customizedItems = [{

            label: ResourceManager.getString("content_contextmenu_dete_title"),
            id: "delete",
            src: "delete",
            order: 166,
            uiMode: [HSFPConstants.UIMode.layoutDesignMode],
            disable: void 0,
            onClick: function() {

                var e = t._app.cmdManager,
                n = e.createCommand(HSFPConstants.CommandType.SlabEdit.DeleteVertex, [o, s]);
                e.execute(n), e.complete()
            }
    }])
}
}
}
}
}
}, {

key: "getLayersEditData",
value: function(e) {

    var t = [],
    n = {
    };
return this.layerEditBar.getSlabData(t, n), null  !=  e  &&  e.includedLayers  &&  (t = t.filter((function(t) {

    return e.includedLayers.includes(t.layer)
}))), {

allLayersData: t,
activeLayerData: n
}
}
}, {

key: "activateLayer",
value: function(e) {

    this.layerEditBar.onActivateLayer(e)
}
}, {

key: "_getShowEnvironments",
value: function() {

    var e = [HSFPConstants.Environment.Default, HSFPConstants.Environment.TPZZ, HSFPConstants.Environment.TPZZCabinet, HSFPConstants.Environment.Render, HSFPConstants.Environment.ManualLighting, HSFPConstants.Environment.AddRoofEnv, HSFPConstants.Environment.RoofsDrawing, HSFPConstants.Environment.ConcealedWorkV2];
    return "fp"   == =  HSApp.Config.TENANT  &&  e.push(HSFPConstants.Environment.CadEditorEnv), e
}
}, {

key: "exportFloorplanModificationData",
value: function(e) {

    var t = HSApp.App.getApp().floorplan.designMetadata,
    n = HSApp.App.getApp().floorplan.scene.activeLayer,
    i = {

        design_id: t  &&  t.get("designId")  ||  "",
        design_version: t  &&  t.get("designVersion")  ||  "",
        activeLayerIndex: He.HSCore.Util.Layer.getLayerIndex(n),
        layersData: []
    };
return HSApp.App.getApp().floorplan.scene.forEachLayer((function(t) {

    t  ! ==   HSApp.App.getApp().floorplan.scene.ceilingLayer  &&  t  ! ==   HSApp.App.getApp().floorplan.scene.outdoorLayer  &&  i.layersData.push({

        layerIndex: He.HSCore.Util.Layer.getLayerIndex(t),
        data: (0, xe.exportFloorplanModificationTarget)(t, e)
    })
})), i
}
}])
}()
}

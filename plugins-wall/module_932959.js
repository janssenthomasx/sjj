/**
 * Module: module_932959
 * Original ID: 932959
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = n(635589),
l = n(518193);
i(n(829660)),
t.default = function() {

    return (0, o.default)((function e(t) {

        (0, a.default)(this, e), this._app = l.HSApp.App.getApp(), this._enable = !0, this.deleteSelectedItems = this.deleteSelectedItems.bind(this), this.deleteSelectedFurniture = this.deleteSelectedFurniture.bind(this), this.duplicate = this.duplicate.bind(this), this.zoomIn = this.zoomIn.bind(this), this.zoomOut = this.zoomOut.bind(this), this.fitDes = this.fitDes.bind(this), this.fitEntity = this.fitEntity.bind(this), this.quit = this.quit.bind(this), this.switchActiveView = this.switchActiveView.bind(this), this.switch3DViewMode = this.switch3DViewMode.bind(this), this.fitCameraToEntity = this.fitCameraToEntity.bind(this), this.rotateCamera = this.rotateCamera.bind(this), this.signalItemDeleting = t.signalItemDeleting, this.signalActionQuitting = t.signalActionQuitting
    }), [{

        key: "enabled",
        value: function() {

            return this._enable
        }
}, {

key: "_cancelCommand",
value: function() {

    var e = this._app.cmdManager;
    return !!e.current  &&  (e.cancel(), !0)
}
}, {

key: "_getContentsInRoom",
value: function(e, t) {

    var n = [];

    function i(t) {

        if (!e) return !0;
        var n = r.HSCore.Util.Room.getRoomContentIn(t);
        return n  &&  n.ID   == =  e.ID
    }
return t.forEachContent((function(e) {

    !(e.instanceOf(HSConstants.ModelClass.NgContent)  ||  e instanceof r.HSCore.Model.Content)  ||  e.instanceOf(HSConstants.ModelClass.NgOpening)  ||  e.group  ||  e.instanceOf(HSConstants.ModelClass.NgCornerWindow)  ||  e.instanceOf(HSConstants.ModelClass.NgBeam)  ||  e.instanceOf(HSConstants.ModelClass.NgObstacle)  ||  i(e)  &&  n.push(e)
})), t.forEachGroup((function(e) {

i(e)  &&  !e.group  &&  n.push(e)
})), n
}
}, {

key: "isReplaceable",
value: function(e) {

    return !!e.instanceOf(HSConstants.ModelClass.NgContent)  &&  ((!e.instanceOf(HSConstants.ModelClass.NgCustomizedModel)  ||  e instanceof r.HSCore.Model.Obstacle)  &&  !(e instanceof r.HSCore.Model.PAssembly))
}
}, {

key: "deleteSelectedItems",
value: function() {

    this.signalItemDeleting.dispatch();
    var e = this._app.selectionManager.selected();
    if (e  &&  0  ! ==   e.length) {

        var t = this._app.cmdManager.current;
        if (t  &&  t.current  &&  (t = t.current), t  &&  t.type   == =  HSFPConstants.CommandType.MoveContents) this._cancelCommand();
        else {

            var n = e[0];
            if (!(n instanceof r.HSCore.Model.Entity  &&  (new r.HSCore.Model.WallFaceAssemblyDecorator).getWallFaceAssemblyParent(n))) {

                var i;
                if (n instanceof r.HSCore.Model.MixPaint) l.HSApp.PaintPluginHelper.Kernel.MixPaintPluginHandler.onDelete();
                else if (n instanceof r.HSCore.Model.Content  ||  n instanceof r.HSCore.Model.Light) i = HSFPConstants.CommandType.DeleteSelection;
                else if (n instanceof r.HSCore.Model.Wall) i = 1   == =  e.length ? HSFPConstants.CommandType.DeleteNGWall : HSFPConstants.CommandType.DeleteNGWalls;
                else if (n instanceof r.HSCore.Model.Floor  ||  n instanceof r.HSCore.Model.Ceiling) {

                    if (this._app.is3DViewActive()) return l.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.WallDecoration).handler.clearMaterial(), !0;
                    l.HSApp.Util.Face.isOutdoorSpace(n)  ||  l.HSApp.Util.Face.canDeleteWithWalls(n) ? i = HSFPConstants.CommandType.DeleteSelection : n instanceof r.HSCore.Model.Floor  &&  (i = HSFPConstants.CommandType.DeleteNGSpace)
                } else if (n instanceof r.HSCore.Model.Face) {

                if (this._app.is3DViewActive()) return l.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.WallDecoration).handler.clearMaterial(), !0
            } else {

            if (n instanceof r.HSCore.Model.NCustomizedStructure) {

                var a = this._app.cmdManager,
                o = a.createCommand(HSFPConstants.CommandType.DeleteStructure, [n]);
                return a.execute(o), a.complete(), !0
            }
        if (n instanceof r.HSCore.Model.NCustomizedBeam) {

            var s = this._app.cmdManager,
            c = s.createCommand(HSFPConstants.CommandType.DeleteBeam, [n]);
            return s.execute(c), s.complete(), !0
        }
    if (n instanceof r.HSCore.Model.Edge) n.isSplitEdge  &&  (i = "hsw.cmd.layer.CmdDeleteSplitEdge");
    else {

        if (n  &&  n.getRoot  &&  n.getRoot() instanceof r.HSCore.Model.Sketch2d) {

            var u = this._app.cmdManager,
            d = l.HSApp.Util.Sketch2d.getRemovingCurves(e),
            p = u.createCommand(HSFPConstants.CommandType.Sketch2d.Delete, [d  ||  n, n.getRoot()]);
            return u.execute(p), u.complete(), !0
        }
    if (n instanceof r.HSCore.Model.Cornice  ||  n instanceof r.HSCore.Model.Baseboard) {

        var g = this._app.cmdManager,
        h = g.createCommand(HSFPConstants.CommandType.DeleteFaceMolding, [
            [n]
        ]);
    return g.execute(h), g.complete(), !0
}
if (n instanceof r.HSCore.Model.Mitre) {

    var f = this._app.cmdManager,
    m = f.createCommand(HSFPConstants.CommandType.DeleteMitreMolding, [n]);
    return f.execute(m), f.complete(), !0
}
if (n instanceof r.HSCore.Model.CustomizedModelMolding) {

    var v = n.moldingId  &&  n.moldingId.includes("manualAddMolding"),
    y = n.getUniqueParent(),
    A = y  &&  y.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedCeiling)  &&  !v,
    C = this._app.cmdManager;
    if (A) {

        var S = C.createCommand(HSFPConstants.CommandType.EditParametricCeiling, [y]);
        C.execute(S), C.receive("deletesmartmolding", {

            moldingId: n.moldingId
        }), C.complete()
} else {

var w = C.createCommand(HSFPConstants.CommandType.DeleteCustomizedModelMolding, [n]);
C.execute(w), C.complete()
}
return !0
}
if (n instanceof r.HSCore.Model.CustomizedModelLightSlot) {

    var _ = n.lightSlotId  &&  n.lightSlotId.includes("manualAddLightSlot"),
    M = n.getUniqueParent(),
    b = M  &&  M.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedCeiling)  &&  !_,
    P = this._app.cmdManager;
    if (b) {

        var x = P.createCommand(HSFPConstants.CommandType.EditParametricCeiling, [M]);
        P.execute(x), P.receive("deletesmartlightslot", {

            lightSlotId: n.lightSlotId
        }), P.complete()
} else {

var E = this._app.cmdManager,
k = E.createCommand(HSFPConstants.CommandType.DeleteCustomizedModelLightSlot, [n]);
E.execute(k), E.complete()
}
return !0
}
if (n instanceof r.HSCore.Model.CustomizedModelLightBand) {

    if (n.lightBandId  &&  n.lightBandId.includes("manualAddLightBand")) {

        var H = this._app.cmdManager,
        T = H.createCommand(HSFPConstants.CommandType.DeleteCustomizedModelLightBand, [n]);
        H.execute(T), H.complete()
    }
return !0
}
if (n instanceof r.HSCore.Model.NCustomizedModelMolding) {

    var I = n.getUniqueParent(),
    R = [n];
    I.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedPMCeiling)  &&  JSON.parse(I.metadata.parametricMeta).parametricCeilingType   == =  r.HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.GridCeiling  &&  n.moldingId.includes("parametricCeilingAddMolding")  &&  (R = I.getAllParametricSelfMoldings());
    var F = this._app.cmdManager,
    L = F.createCommand(HSFPConstants.CommandType.DeleteNCustomizedModelMolding, [R]);
    return F.execute(L), F.complete(), !0
}
if (n instanceof r.HSCore.Model.NCustomizedModelLightSlot) {

    var D = n.getUniqueParent(),
    B = [n];
    D.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedPMCeiling)  &&  JSON.parse(D.metadata.parametricMeta).parametricCeilingType   == =  r.HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.AisleGridCeiling  &&  n.lightSlotId.includes("parametricCeilingAddSlot")  &&  (B = D.getAllParametricSelfLightSlots());
    var W = this._app.cmdManager,
    U = W.createCommand(HSFPConstants.CommandType.DeleteNCustomizedModelLightSlot, [B]);
    return W.execute(U), W.complete(), !0
}
if (n instanceof r.HSCore.Model.NCustomizedModelLightBand) {

    var O = this._app.cmdManager,
    N = O.createCommand(HSFPConstants.CommandType.DeleteNCustomizedModelLightBand, [n]);
    return O.execute(N), O.complete(), !0
}
if (n instanceof r.HSCore.Model.CustomizedPMInstanceModel) {

    var z = [n];
    e.every((function(e) {

        return e instanceof r.HSCore.Model.CustomizedPMInstanceModel
    }))  &&  (z = e);
var V = this._app.cmdManager,
G = V.createCommand(HSFPConstants.CommandType.DeleteCustomizedPMInstanceModel, [z]);
return V.execute(G), V.complete(), !0
}
}
}
if (n instanceof r.HSCore.Model.AuxiliaryLine  &&  (i = HSFPConstants.CommandType.RemoveAuxiliaryLines), n instanceof r.HSCore.Model.NCustomizedStructure) {

    var j = this._app.cmdManager,
    q = j.createCommand(HSFPConstants.CommandType.DeleteStructure, [n]);
    return j.execute(q), j.complete(), !0
}
if (n instanceof r.HSCore.Model.NCustomizedBeam) {

    var Q = this._app.cmdManager,
    K = Q.createCommand(HSFPConstants.CommandType.DeleteBeam, [n]);
    return Q.execute(K), Q.complete(), !0
}
if (i) {

    var Y = 1   == =  e.length ? n : e;
    try {

        if (Y instanceof r.HSCore.Model.Content) {

            var J = this._app.designMetadata.get("designId"),
            X = Y.seekId,
            Z = r.HSCore.Util.Room.getRoomContentIn(Y),
            $ = Z ? Z.id : "",
            ee = l.HSApp.Util.EventTrack.instance(),
            te = l.HSApp.Util.Url.getQueryStrings().env,
            ne = te  ||  "shejijia";
            ee.track(l.HSApp.Util.EventGroupEnum.Command, "command_delete_model_event", {

                designID: "".concat(J),
                roomId: $,
                modelId: X,
                env: ne,
                timestamp: Date.now()
            })
    }
} catch (e) {
}
if (i   == =  HSFPConstants.CommandType.DeleteSelection  &&  (Y instanceof r.HSCore.Model.Light  ||  Y instanceof Array)) l.HSApp.App.getApp().environmentManager.activeEnvironmentId   == =  HSFPConstants.Environment.ManualLighting  &&  l.HSApp.Util.EventTrack.instance().track(l.HSApp.Util.EventGroupEnum.Render, "plugin_render_virtual_light_delete", {

    sLightName: Y instanceof Array ? "多选" : l.HSApp.Util.Light.getLightTypeNameInCHN(Y),
    sTrigger: "快捷键"
});
var ie = this._app.cmdManager,
ae = ie.createCommand(i, [Y]);
return ie.execute(ae), this._app.pluginManager.getPlugin(HSFPConstants.PluginType.Toolbar).updateHiddenModels(), !0
}
}
}
}
}
}, {

key: "clearFurnitures",
value: function(e, t) {

    var n = this,
    i = arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2],
    a = ResourceManager.getString("toolBar_edit_ensure_emptyFurniture"),
    o = ResourceManager.getString("toolBar_edit_emptyFurniture_hint");
    MessageBox.create(o, [ResourceManager.getString("cancel"), ResourceManager.getString("confirm")], 1, {

        title: a
    }, !1).show((function(a) {

    0   == =  a ? n.deleteSelectedFurniture(e, t, i) : n._app.userTrackLogger.push("clearContent", {

        description: "工具栏-取消清空家具操作",
        validOperation: 0   == =  a,
        group: HSFPConstants.LogGroupTypes.ContentOperation
    })
}))
}
}, {

key: "clearHardDecorations",
value: function(e, t) {

    var n = this,
    i = arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2],
    a = ResourceManager.getString("toolBar_edit_ensure_emptyHardDecoration"),
    o = ResourceManager.getString("toolBar_edit_emptyHardDecoration_hint");
    MessageBox.create(o, [ResourceManager.getString("cancel"), ResourceManager.getString("confirm")], 1, {

        title: a
    }, !1).show((function(a) {

    0   == =  a ? n.deleteHardDecorations(e, t, i) : n._app.userTrackLogger.push("clearHardDecorations", {

        description: "工具栏-取消清空硬装操作",
        validOperation: !1,
        group: HSFPConstants.LogGroupTypes.HardOperation
    })
}))
}
}, {

key: "clearDecorations",
value: function(e, t) {

    var n = this,
    i = arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2],
    a = ResourceManager.getString("toolBar_edit_ensure_emptyDecoration"),
    o = ResourceManager.getString("toolBar_edit_emptyDecoration_hint");
    MessageBox.create(o, [ResourceManager.getString("cancel"), ResourceManager.getString("confirm")], 1, {

        title: a
    }, !1).show((function(a) {

    0   == =  a ? n.deleteDecorations(e, t, i) : n._app.userTrackLogger.push("clearAllDecorations", {

        description: "工具栏-取消清空装修操作",
        validOperation: !1,
        group: HSFPConstants.LogGroupTypes.ContentOperation
    })
}))
}
}, {

key: "deleteSelectedFurniture",
value: function(e, t, n) {

    this._app.userTrackLogger.push("clearContent", {

        description: "工具栏-清空家具",
        validOperation: !0,
        group: HSFPConstants.LogGroupTypes.ContentOperation
    });
var i = this._app.cmdManager,
a = i.createCommand(HSFPConstants.CommandType.CmdClearFurniture, [e, t, n]);
return i.execute(a), i.complete(a), this._app.pluginManager.getPlugin(HSFPConstants.PluginType.Toolbar).updateHiddenModels(), !0
}
}, {

key: "deleteHardDecorations",
value: function(e, t, n) {

    this._app.userTrackLogger.push("clearHardDecorations", {

        description: "工具栏-清空硬装",
        validOperation: !0,
        group: HSFPConstants.LogGroupTypes.HardOperation
    });
var i = this._app.cmdManager,
a = i.createCommand(HSFPConstants.CommandType.CmdClearHardDecorations, [e, t, n]);
return i.execute(a), i.complete(a), this._app.pluginManager.getPlugin(HSFPConstants.PluginType.Toolbar).updateHiddenModels(), !0
}
}, {

key: "deleteDecorations",
value: function(e, t, n) {

    this._app.userTrackLogger.push("clearAllDecorations", {

        description: "工具栏-清空装修",
        validOperation: !0,
        group: HSFPConstants.LogGroupTypes.ContentOperation
    });
var i = this._app.cmdManager,
a = i.createCommand(HSFPConstants.CommandType.CmdClearDecorations, [e, t, !0, n]);
return i.execute(a), i.complete(a), this._app.pluginManager.getPlugin(HSFPConstants.PluginType.Toolbar).updateHiddenModels(), !0
}
}, {

key: "duplicate",
value: function() {

    var e = this._app.cmdManager,
    t = e.createCommand(HSFPConstants.CommandType.Duplicate, [{
        }]);
return e.execute(t), !0
}
}, {

key: "zoomIn",
value: function() {

    var e = $(this._app.getActive2DView().domElement);
    return this._app.getActive2DView().zoom(1, e.width() / 2, e.height() / 2), !0
}
}, {

key: "zoomOut",
value: function() {

    var e = $(this._app.getActive2DView().domElement);
    return this._app.getActive2DView().zoom(-1, e.width() / 2, e.height() / 2), !0
}
}, {

key: "fitDes",
value: function() {

    if (this._app.is3DViewActive()) {

        var e = this._app.pluginManager.getPlugin("hsw.plugin.orbitview.Plugin");
        e  &&  e.onFitCenterClick()
    } else this._app.getActive2DView().fit();
return !0
}
}, {

key: "fitEntity",
value: function() {

    var e = this._app.floorplan.active_camera;
    if (e.type   == =  r.HSCore.Model.CameraTypeEnum.OrbitView  &&  this._app.is3DViewActive()) {

        e.horizontal_fov   == =  HSConstants.Constants.FIRSTPERSON_CAMERA_HORIZONTAL_FOV  &&  (e.horizontal_fov = HSConstants.Constants.ORBITVIEW_CAMERA_HORIZONTAL_FOV);
        var t = this._app.cmdManager;
        if (t) {

            var n = t.createCommand(HSFPConstants.CommandType.MoveCamera3D, [e]);
            t.execute(n), t.receive("fitEntity")
        }
}
var i = this._app.selectionManager.selected();
return i  &&  i.length > 0  &&  this._app.is2DViewActive() ? this._app.getActive2DView().fit(void 0, i[0]) : this._app.getActive2DView().fit(), !0
}
}, {

key: "fitCameraToEntity",
value: function() {

    var e = this._app.floorplan.active_camera,
    t = this._app.cmdManager;
    if (t) {

        var n = t.createCommand(HSFPConstants.CommandType.MoveCamera3D, [e]);
        t.execute(n), t.receive("fitCameraToEntity"), t.complete()
    }
}
}, {

key: "quit",
value: function() {

    (this.signalActionQuitting.dispatch(), this._cancelCommand())  ||  this._app.selectionManager.unselectAll();
    return !0
}
}, {

key: "switchActiveView",
value: function() {

    var e = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.ViewSwitch);
    return e  &&  e.switchActiveView(), !0
}
}, {

key: "switch3DViewMode",
value: function() {

    this._app.isUnderDefaultEnvironment()  &&  this._app.switch3DViewMode()
}
}, {

key: "rotateCamera",
value: function() {

    var e = this._app.selectionManager.selected(),
    t = e  &&  0   == =  e.length,
    n = l.HSApp.Cmd.Manager.instance(),
    i = n.current  &&  [HSFPConstants.CommandType.CreateTgWall, HSFPConstants.CommandType.CreateRectTgWall, HSFPConstants.CommandType.CreatePolygonTgWall, HSFPConstants.CommandType.CreateFreeformNGWall].includes(n.current.type);
    if (t  &&  !i) {

        var a = this._app.floorplan.active_camera,
        o = a.type   == =  r.HSCore.Model.CameraTypeEnum.OrbitView ? HSFPConstants.CommandType.MoveCamera3D : HSFPConstants.CommandType.MoveCameraTarget,
        s = n.createCommand(o, [a]);
        n.execute(s), n.receive("rotateByDeltaDegree", {

            degree: 45
        })
}
}
}, {

key: "rotatePattern",
value: function() {

    var e, t = l.HSApp.App.getApp(),
    n = t.selectionManager.selected(!0);
    if (n.length  &&  n[0] instanceof r.HSCore.Model.Face) {

        var i = n[0],
        a = r.HSCore.Material.Util.getEntityMaterial(i),
        o = null  ==  a  ||  null   == =  (e = a.mixpaint)  ||  void 0   == =  e ? void 0 : e.mixPave.getUniqueRegion();
        if (o) {

            var s = t.transManager,
            c = s.createRequest(HSFPConstants.RequestType.EditPavingOption, [o, {

                    appendRotation: 45
                }, {

                entity: i
            }]);
    s.commit(c), t.signalPropertyBarRefresh.dispatch()
}
}
}
}])
}()
}

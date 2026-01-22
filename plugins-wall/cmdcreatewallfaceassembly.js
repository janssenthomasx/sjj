/**
 * Module: CmdCreateWallFaceAssembly
 * Original ID: 82690
 * Exports: CmdCreateWallFaceAssembly
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdCreateWallFaceAssembly = void 0;
var a = i(n(420799)),
o = i(n(684190)),
r = i(n(999944)),
l = i(n(126007)),
s = i(n(474653)),
c = i(n(713688)),
u = i(n(690294)),
d = n(635589),
p = n(518193);

function g(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}

function f(e, t, n, i) {

    var a = (0, c.default)((0, s.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.CmdCreateWallFaceAssembly = function(e) {

    function t(e, n) {

        var i;
        return (0, o.default)(this, t),
        (i = g(this, t))._entity = e,
        i._defaultEvent = n,
        i._app = void 0,
        i._wfaDecorator = void 0,
        i._leftMenuPlugin = void 0,
        i._previewCtrl = void 0,
        i._tipHasShown = void 0,
        i._selectionMgr = void 0,
        i._signalHook = void 0,
        i._hostFace = void 0,
        i._hiddenEntities = void 0,
        i._freezeEntities = void 0,
        i.assemblyUnits = void 0,
        i._hostFace = i._getHostedFace(),
        i._tipHasShown = !1,
        i._selectionMgr = p.HSApp.Selection.Manager,
        i._signalHook = new d.HSCore.Util.SignalHook(i),
        i.assemblyUnits = [],
        i._hiddenEntities = [],
        i._freezeEntities = [],
        i._wfaDecorator = new d.HSCore.Model.WallFaceAssemblyDecorator,
        i._app = p.HSApp.App.getApp(),
        i._leftMenuPlugin = i._app.pluginManager.getPlugin(HSFPConstants.PluginType.LeftMenu),
        i
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "_getHostedFace",
        value: function() {

            var e;
            return e = this._entity instanceof d.HSCore.Model.WallFaceAssembly ? this._entity.backgroundWalls[0] : this._entity, d.HSCore.Util.Content.getHostedFace(e)
        }
}, {

key: "showLiveHint",
value: function(e) {

    var t = new p.HSApp.Util.Storage(HSFPConstants.PluginType.ContentManipulation);
    if (!t.get(e)) {

        if ("plugin_wallface_assembly_livehint_click_again_deselect"   == =  e) {

            if (this._tipHasShown) return;
            this._tipHasShown = !0
        }
    LiveHint.show(ResourceManager.getString(e), 5e3, (function() {

        LiveHint.hide(), t.set(e, !0)
    }), {

    append: ResourceManager.getString("mixpaint_livehint_connect_faces_append"),
    canclose: !0
})
}
}
}, {

key: "_destroyTitlePreview",
value: function() {

    this._previewCtrl  &&  (this._previewCtrl.destroy(), this._previewCtrl = void 0)
}
}, {

key: "_createTitlePreview",
value: function(e) {

    if (this._previewCtrl  ||  (this._previewCtrl = new MiniImagePreviewCtrl(e), this._previewCtrl.init()), this._previewCtrl  &&  e  &&  e.event) {

        this._previewCtrl.title = e.title;
        var t = e.event,
        n = {

            x: t.clientX,
            y: t.clientY
        };
    return this._previewCtrl.render(n), !0
}
return !1
}
}, {

key: "doAssemble",
value: function(e) {

    var t = null  !=  e ? e : [].concat((0, a.default)(this.assemblyUnits), [this._entity]),
    n = this._app.transManager,
    i = [this._hostFace, t],
    o = n.commit(n.createRequest(HSFPConstants.RequestType.CreateWallFaceAssembly, i));
    return this._onComplete(), this._selectionMgr.select(o, {

        selectionType: p.HSApp.View.GizmoSelectionType.Select
    }), !0
}
}, {

key: "_onPopulateRightMenuItems",
value: function(e) {

    var t = this,
    n = e.data;
    n.defaultItems.length = 0, n.customizedItems.length = 0, n.customizedItems.push({

        label: ResourceManager.getString("setting_ok"),
        src: "confirm",
        id: "confirm_select_faces",
        unusable: !this.assemblyUnits.length,
        showHotKey: !1,
        onClick: function() {

            t.doAssemble()
        }
}, {

label: ResourceManager.getString("cancel"),
src: "cancel",
id: "cancel_select_faces",
showHotKey: !1,
onClick: function() {

    t._onCancel()
}
}, {

label: ResourceManager.getString("plugin_wallface_assembly_group_all_wall_contents"),
src: "hs_mian_zhengqiangzuhe",
id: "group_all",
showHotKey: !1,
onClick: function() {

    var e = t._getAllValidUnitsOnWall();
    t.doAssemble(e)
}
})
}
}, {

key: "_onViewModeChange",
value: function(e) {

    var t;
    (null   == =  (t = e.data)  ||  void 0   == =  t ? void 0 : t.newViewMode)  ! ==   p.HSApp.View.ViewModeEnum.Elevation  &&  this._onCancel()
}
}, {

key: "_selectWallFaceAssemblyUnit",
value: function(e) {

    if (e instanceof d.HSCore.Model.WallFaceAssembly) {

        var t = [].concat((0, a.default)(e.associatedContents), [e]);
        this._selectionMgr.select(t, {

            selectionType: p.HSApp.View.GizmoSelectionType.Select
        })
} else this._selectionMgr.select(e, {

selectionType: p.HSApp.View.GizmoSelectionType.Select
})
}
}, {

key: "_deSelectWallFaceAssemblyUnit",
value: function(e) {

    if (e instanceof d.HSCore.Model.WallFaceAssembly) {

        var t = [].concat((0, a.default)(e.associatedContents), [e]);
        this._selectionMgr.unselect(t)
    } else this._selectionMgr.unselect(e)
}
}, {

key: "_enterElevationMode",
value: function() {

    var e = this,
    t = d.HSCore.Util.SameLineFace.getSameLineConnectedFaces(this._hostFace);
    this._app.switchPrimaryViewMode(p.HSApp.View.ViewModeEnum.Elevation, {

        faces: t
    }), t.forEach((function(t) {

    Object.values(t.contents).forEach((function(t) {

        t instanceof d.HSCore.Model.NCPBackgroundWallBase  ||  (t.setFlagOn(d.HSCore.Model.EntityFlagEnum.hidden), e._hiddenEntities.push(t))
    })), t.openings.forEach((function(t) {

    e._wfaDecorator.isValidChild(t)  ||  (t.setFlagOn(d.HSCore.Model.EntityFlagEnum.unselectable), e._freezeEntities.push(t))
})), t.parametricOpenings.forEach((function(t) {

e._wfaDecorator.isValidChild(t)  ||  (t.setFlagOn(d.HSCore.Model.EntityFlagEnum.unselectable), e._freezeEntities.push(t))
}))
})), this._selectionMgr.unselectAll(), this._selectWallFaceAssemblyUnit(this._entity), this._signalHook.listen(this._app.signalPrimaryViewModeChanged, this._onViewModeChange)
}
}, {

key: "_exitElevationMode",
value: function() {

    this._hiddenEntities.forEach((function(e) {

        e.setFlagOff(d.HSCore.Model.EntityFlagEnum.hidden)
    })), this._freezeEntities.forEach((function(e) {

    e.setFlagOff(d.HSCore.Model.EntityFlagEnum.unselectable)
})), this._app.primaryViewMode   == =  p.HSApp.View.ViewModeEnum.Elevation  &&  this._app.switchPrimaryViewMode(p.HSApp.View.ViewModeEnum.OrbitView, void 0)
}
}, {

key: "onExecute",
value: function() {

    var e, t;
    this._entity instanceof d.HSCore.Model.NCPBackgroundWallBase  ||  this._entity instanceof d.HSCore.Model.WallFaceAssembly ? (this._enterElevationMode(), this._leftMenuPlugin  &&  (this._signalHook.listen(this._leftMenuPlugin.signalPopulateCustomizedItems, this._onPopulateRightMenuItems), this._leftMenuPlugin.showLeftMenuBar({

        x: null   == =  (e = this._defaultEvent)  ||  void 0   == =  e ? void 0 : e.clientX,
        y: null   == =  (t = this._defaultEvent)  ||  void 0   == =  t ? void 0 : t.clientY
    }))) : this.mgr.cancel(this)
}
}, {

key: "_isValidEntity",
value: function(e) {

    return e  ! ==   this._entity  &&  (e instanceof d.HSCore.Model.WallFaceAssembly  ||  this._wfaDecorator.isValidChild(e))
}
}, {

key: "_getAllValidUnitsOnWall",
value: function() {

    var e = [];
    return this._hostFace  &&  p.HSApp.Util.WallFaceAssembly.getAllValidChildrenOnSameLineConnectedFaces(this._hostFace).forEach((function(t) {

        e.push(p.HSApp.Util.WallFaceAssembly.getRootContent(t))
    })), Array.from(new Set(e))
}
}, {

key: "onReceive",
value: function(e, n) {

    var i = n.event,
    a = p.HSApp.Util.WallFaceAssembly.getRootContent(n.entity);
    switch (e) {

        case "mousemove":
        return this._isValidEntity(a)  &&  !this.assemblyUnits.includes(a) ? (n.title = ResourceManager.getString("plugin_wallface_assembly_livehint_connect_models_tip"), this._createTitlePreview(n)) : (this._destroyTitlePreview(), !0);
        case "click":
        return this._isValidEntity(a)  &&  (this._onClick(a), this._destroyTitlePreview()), this._leftMenuPlugin  &&  this._leftMenuPlugin.showLeftMenuBar({

            x: i.clientX,
            y: i.clientY
        }), !0;
    case "keydown":
    return n  &&  n.keyCode  &&  27   == =  n.keyCode  &&  this._onCancel(), !0;
    default:
    return f(t, "onReceive", this, 3)([e, n])
}
}
}, {

key: "_onClick",
value: function(e) {

    var t = this.assemblyUnits.indexOf(e);
    t  >=  0 ? (this.assemblyUnits.splice(t, 1), this._deSelectWallFaceAssemblyUnit(e)) : (this._selectWallFaceAssemblyUnit(e), this.assemblyUnits.push(e), this.showLiveHint("plugin_wallface_assembly_livehint_click_again_deselect"))
}
}, {

key: "_onComplete",
value: function() {

    this.mgr.complete()
}
}, {

key: "_onCancel",
value: function() {

    this.mgr.cancel()
}
}, {

key: "onCleanup",
value: function() {

    this._selectionMgr.unselectAll(), this._leftMenuPlugin  &&  this._leftMenuPlugin.hideLeftMenu(), this._signalHook.unlistenAll(), this._destroyTitlePreview(), this._exitElevationMode(), this._hiddenEntities = void 0, this._freezeEntities = void 0, f(t, "onCleanup", this, 3)([])
}
}, {

key: "getDescription",
value: function() {

    return "创建墙面组合"
}
}, {

key: "canSuspend",
value: function() {

    return !1
}
}])
}(p.HSApp.Cmd.Command)
}

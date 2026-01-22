/**
 * Module: module_802748
 * Original ID: 802748
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(420799)),
o = i(n(684190)),
r = i(n(999944)),
l = i(n(189947)),
s = n(518193),
c = n(635589),
u = n(12294),
d = n(82690),
p = n(105140),
g = n(744834),
h = n(458316),
f = n(918604),
m = n(705768),
v = n(996171),
y = n(447817),
A = n(724410),
C = n(798404),
S = n(82652);
t.default = function() {

    return (0, r.default)((function e() {

        (0, o.default)(this, e), this._signalHook = void 0, this._contentPropertyBarHandler = void 0, this._catalogPlugin = void 0, this._parametricOpeningHandler = void 0, this._signalHook = new c.HSCore.Util.SignalHook(this)
    }), [{

        key: "init",
        value: function(e) {

            this._registerCmd(), this._registerReq(), this._catalogPlugin = e.dependencies[HSFPConstants.PluginType.Catalog];
            var t = e.dependencies[HSFPConstants.PluginType.LeftMenu],
            n = e.dependencies[HSFPConstants.PluginType.PropertyBar],
            i = e.dependencies[HSFPConstants.PluginType.ContentManipulation];
            this._contentPropertyBarHandler = i._handler;
            var a = e.dependencies[HSFPConstants.PluginType.ParametricOpening];
            this._parametricOpeningHandler = a.handler, this._signalHook.listen(t.signalPopulateCustomizedItems, this._onPopulateLeftmenu), this._signalHook.listen(n.signalPopulatePropertyBar, this._onPopulatePropertyBar), this._initMetaProcess()
        }
}, {

key: "_initMetaProcess",
value: function() {

    var e = new A.MetaProcess;
    this._catalogPlugin.addMiniMetaProcessor(e.processMiniMeta)
}
}, {

key: "_registerCmd",
value: function() {

    var e = [
        [HSFPConstants.CommandType.CreateWallFaceAssembly, d.CmdCreateWallFaceAssembly],
        [HSFPConstants.CommandType.ApplyWallFaceAssembly, u.CmdApplyWallFaceAssembly],
        [HSFPConstants.CommandType.MoveWFAOpening, g.CmdMoveWFAOpening]
    ];
s.HSApp.App.getApp().cmdManager.register(e)
}
}, {

key: "_registerReq",
value: function() {

    var e = [
        [HSFPConstants.RequestType.CreateWallFaceAssembly, h.CreateWallFaceAssemblyRequest],
        [HSFPConstants.RequestType.RemoveWallFaceAssembly, f.RemoveWallFaceAssemblyRequest],
        [HSFPConstants.RequestType.MoveWFAOpening, m.MoveWFAOpeningRequest],
        [HSFPConstants.RequestType.UpdateDoorWindowInWFA, v.UpdateDoorWindowInWFARequest],
        [HSFPConstants.RequestType.CreateNCPBgWallsInWFA, y.CreateNCPBgWallsInWFARequest]
    ];
s.HSApp.App.getApp().transManager.register(e)
}
}, {

key: "_getWfAssemblyItems",
value: function(e, t, n) {

    var i = this,
    a = s.HSApp.Selection.Manager;
    t.push({

        id: "moveWallBoard",
        type: PropertyBarControlTypeEnum.imageButton,
        order: 11,
        src: S.SvgMap.move,
        disable: e.is2DViewActive(),
        label: ResourceManager.getString("plugin_wallface_assembly_leftmenu_move_wallboard"),
        children: [{

                id: "moveWallBoard",
                label: ResourceManager.getString("plugin_wallface_assembly_leftmenu_move_wallboard"),
                onClick: function(e) {

                    a.unselectAll(), a.select(n, {

                        selectionType: s.HSApp.View.GizmoSelectionType.RotateAndMove
                    })
            }
    }, {

    id: "scaleWallBoard",
    label: ResourceManager.getString("plugin_wallface_assembly_leftmenu_scale_wallboard"),
    onClick: function(e) {

        n.backgroundWalls.forEach((function(e) {

            e.parameters.isAutoFit = !1, e.isScalable = !0
        })), a.unselectAll(), a.select(n, {

        selectionType: s.HSApp.View.GizmoSelectionType.Scale
    })
}
}]
}, {

id: "removeWfa",
type: PropertyBarControlTypeEnum.imageButton,
order: 51,
src: S.SvgMap.ungroup,
label: ResourceManager.getString("group_contextmenu_ungroup_title"),
onClick: function(t) {

    var i = e.transManager.createRequest(HSFPConstants.RequestType.RemoveWallFaceAssembly, [n]);
    e.transManager.commit(i), e.selectionManager.unselectAll()
}
}, {

id: "clearWfa",
type: PropertyBarControlTypeEnum.imageButton,
order: 151,
src: S.SvgMap.del,
label: ResourceManager.getString("plugin_wallface_assembly_leftmenu_clear_all"),
onClick: function(t) {

    var i = e.transManager.createRequest(HSFPConstants.RequestType.RemoveWallFaceAssembly, [n, !0]);
    e.transManager.commit(i), e.selectionManager.unselectAll()
}
}), !adskUser.isLogin()  ||  n  &&  n.metadata  &&  n.metadata.categories  &&  n.metadata.categories.length > 0  ||  t.push({

id: "uploadGroupButton",
type: PropertyBarControlTypeEnum.imageButton,
src: S.SvgMap.favRemove,
order: 162,
label: ResourceManager.getString("plugin_favoritelist_add"),
onClick: function() {

    i.uploadWallFaceAssembly(n)
}
})
}
}, {

key: "_onPopulateLeftmenu",
value: function(e) {

    var t = e.data,
    n = s.HSApp.App.getApp(),
    i = n.selectionManager.selected(),
    a = 1   == =  i.length ? i[0] : void 0;
    if (a  &&  a instanceof c.HSCore.Model.Entity  &&  (new c.HSCore.Model.WallFaceAssemblyDecorator).getWallFaceAssemblyParent(a)) return t.defaultItems.length = 0, void(t.customizedItems.length = 0);
    if (!n.environmentManager.isWallCeilingPlatformEnv()  &&  a  &&  (a instanceof c.HSCore.Model.WallFaceAssembly  &&  (t.defaultItems = t.defaultItems.filter((function(e) {

        return "delete"  ! ==   e.id
    })), this._getWfAssemblyItems(n, t.customizedItems, a)), a instanceof c.HSCore.Model.NCPBackgroundWallBase  ||  a instanceof c.HSCore.Model.WallFaceAssembly)) {

    var o = a instanceof c.HSCore.Model.WallFaceAssembly ? s.HSApp.Util.WallFaceAssembly.allContentsGrouped(a) : s.HSApp.Util.WallFaceAssembly.isOnlyChildOnFace(a);
    t.defaultItems.push({

        id: "createWfa",
        type: PropertyBarControlTypeEnum.imageButton,
        order: 141,
        src: S.SvgMap.group,
        unusable: o,
        disable: n.is2DViewActive(),
        label: ResourceManager.getString("plugin_wallface_assembly_leftmenu_group_all"),
        onClick: function(e) {

            var t = n.cmdManager.createCommand(HSFPConstants.CommandType.CreateWallFaceAssembly, [a, e]);
            n.cmdManager.execute(t)
        }
})
}
}
}, {

key: "_onPopulatePropertyBar",
value: function(e) {

    var t = e.data,
    n = s.HSApp.App.getApp().selectionManager.selected();
    if (n  &&  n.length > 0  &&  n[0] instanceof c.HSCore.Model.Entity) {

        var i = n[0],
        o = (new c.HSCore.Model.WallFaceAssemblyDecorator).getWallFaceAssemblyParent(i);
        if (i instanceof c.HSCore.Model.WallFaceAssembly) {

            if ((s.HSApp.App.getApp().getActive3DView().gizmoManager.getSelectionType()  ||  0) & (s.HSApp.View.GizmoSelectionType.Scale | s.HSApp.View.GizmoSelectionType.Move)) {

                t.length = 0;
                var r = new p.PropertyBarHandler(i.backgroundWalls, i).getNcpBgwPropertyBarItems();
                return void t.push.apply(t, (0, a.default)(r))
            }
        t.length = 0;
        var l = (new p.PropertyBarHandler).getWfaPropertyBarItems(i);
        return void t.push.apply(t, (0, a.default)(l))
    }
if (o) {

    if (n.every((function(e) {

        return e instanceof c.HSCore.Model.NCPBackgroundWallBase
    }))) {

    t.length = 0;
    var u = new p.PropertyBarHandler(n, o).getNcpBgwPropertyBarItems();
    return void t.push.apply(t, (0, a.default)(u))
}
if (1   == =  n.length  &&  i instanceof c.HSCore.Model.Opening) return t.length = 0, void this._contentPropertyBarHandler._onPopulatePropertyBar(e);
if (1   == =  n.length  &&  i instanceof c.HSCore.Model.ParametricOpening) {

    t.length = 0;
    var d = this._parametricOpeningHandler.hookSizePropertyBar(n[0]);
    return void t.push.apply(t, (0, a.default)(d))
}
}
}
}
}, {

key: "uploadWallFaceAssembly",
value: function(e) {

    LiveHint.show(ResourceManager.getString("plugin_mygroup_adding_to_mygroup"), 3e4, null, {

        status: "loading"
    }), C.WFAUploadUtil.uploadWallFaceAssembly(e).then((function(e) {

    return LiveHint.hide(), C.WFAUploadUtil.addToFavorite(e)
})).then((function() {

setTimeout((function() {

    s.HSApp.Catalog.Manager.signalToCatalog(l.default.EventBusType.refreshMaterialProductPage)
}), 400)
}))
}
}])
}()
}

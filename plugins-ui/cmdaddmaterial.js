/**
 * Module: CmdAddMaterial
 * Original ID: 602883
 * Exports: CmdAddMaterial
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdAddMaterial = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
c = i(n(690294)),
u = n(101165),
d = n(635589),
p = i(n(873185));

function h(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}
var g = "CmdAddMaterial.EnterMaterialEditMode.doNotShowLivehint";
t.CmdAddMaterial = function(e) {

    function t(e, n) {

        var i;
        return (0, o.default)(this, t),
        (i = h(this, t))._handler = e,
        i._meshHandler = n,
        i.app = void 0,
        i.canvas = void 0,
        i.type = HSFPConstants.CommandType.AddMaterial,
        i.miniImagePreviewCtrl = void 0,
        i._localStorage = void 0,
        i._onCmdSelectedMaterialDataChanged = function(e) {

            i._meshHandler.isCmdActive  &&  (e  &&  e.data  &&  e.data.refresh  &&  (i._handler.sliderX = 0, i._handler.sliderY = 0), i.contextualToolsPlugin  &&  i.contextualToolsPlugin.refresh(), i.propertyBarPlugin  &&  i.propertyBarPlugin.update(), i.materialImagePlugin  &&  i.materialImagePlugin.resetMaterialUrlCache())
        },
    i.app = HSApp.App.getApp(),
    i.canvas = i.app.getActive3DView(),
    i._localStorage = new HSApp.Util.Storage(HSFPConstants.CommandType.AddMaterial),
    i
}
return (0, c.default)(t, e),
(0, a.default)(t, [{

        key: "contextualToolsPlugin",
        get: function() {

            return this.app.pluginManager.getPlugin(HSFPConstants.PluginType.ContextualTools)
        }
}, {

key: "propertyBarPlugin",
get: function() {

    return this.app.pluginManager.getPlugin(HSFPConstants.PluginType.PropertyBar)
}
}, {

key: "materialImagePlugin",
get: function() {

    return this.app.pluginManager.getPlugin(HSFPConstants.PluginType.MaterialImage)
}
}, {

key: "onExecute",
value: function() {

    var e = this;
    this._addListener(), this.app.selectionManager.unselectAll(), !this._localStorage.get(g)  &&  this._meshHandler.isSelectedContainsGroup  &&  LiveHint.show(ResourceManager.getString("plugin_facematerial_materialEditHint"), 5e3, (function() {

        e._localStorage.set(g, !0), LiveHint.hide()
    }), {

    canclose: !0
})
}
}, {

key: "canSuspendExplicitly",
value: function() {

    return !0
}
}, {

key: "canSuspend",
value: function() {

    return !0
}
}, {

key: "onCleanup",
value: function() {

    this._removeListener(), this._destroyMiniImagePreview(), this.updateCursor(HSApp.View.CursorEnum.default), this._meshHandler.onCleanup()
}
}, {

key: "onSuspend",
value: function() {

    this._removeListener()
}
}, {

key: "onResume",
value: function() {

    this._addListener()
}
}, {

key: "updateCursor",
value: function(e) {

    this.canvas  &&  this.canvas.context.cursorStatus.setCurrentStatus(e)
}
}, {

key: "autoClickFaceGroup",
value: function(e) {

    var t = e.entity,
    n = (e.meshId, e.meshName),
    i = e.event;
    if (!(t instanceof d.HSCore.Model.CustomizedModel)) return this.onMouseClick(e);
    var o = t.getFaceMaterial(n),
    a = o  &&  o.mixpaint  &&  o.mixpaint.getFaceIds()  ||  [];
    if (!a.length  ||  !this._meshHandler.entity3d) return this.onMouseClick(e);
    var r = this._meshHandler.entity3d,
    s = r.getMeshIdsByMeshNames(a);
    r.selectMesh(null, HSApp.Util.Selection.isMultiSelectKey(i));
    for (var l = 0; l < s.length; l++) {

        var c = r.getMeshNamesByIds([s[l]]),
        u = {

            entity: t,
            meshId: s[l],
            meshName: c[0],
            event: i,
            pickResults: e.pickResults,
            selectGroupFace: 0  ! ==   l
        };
    e.pickResults.length > 0  &&  (e.pickResults[0].meshId = s[l], e.pickResults[0].meshName = c[0]), this.onMouseClick(u)
}
return !1
}
}, {

key: "onReceive",
value: function(e, n) {

    switch (e) {

        case "mousemove":
        return this.onMouseMove(n);
        case "mouseout":
        return this.onMouseOut(n);
        case "click":
        return this.autoClickFaceGroup(n);
        case "dblclick":
        return this.onMouseDblClick();
        case "keydown":
        return this.onKeyDown(e, n);
        case "keyup":
        return this.onKeyUp(e, n);
        case HSFPConstants.CommandMessage.Content:
        return this._onReceiveMaterial(n);
        case "mousedown":
        return this.onMouseDown(n), !1;
        case "dragStart":
        return this._createMiniImagePreview(n), !0;
        case "dragMove":
        return this._renderMiniImagePreview(n), !0;
        case "dragEnd":
        return this.addMaterialToMesh(), !0;
        default:
        return !!(i = t, o = "onReceive", a = this, r = 3, c = (0, l.default)((0, s.default)(1 & r ? i.prototype : i), o, a), 2 & r  &&  "function"  ==  typeof c ? function(e) {

            return c.apply(a, e)
        } : c)([e, n])
}
var i, o, a, r, c
}
}, {

key: "onMouseDown",
value: function(e) {

    this.currentMaterial  &&  (3   == =  e.event.which ? this._onDragAddMaterialCancel() : (this.onMouseMove(e), this.addMaterialToMesh()))
}
}, {

key: "addMaterialToMesh",
value: function() {

    if (this._meshHandler.isMaterialReplaceByDragging) {

        var e = this.currentMaterial,
        t = this._meshHandler,
        n = t.entity3d,
        i = t.highlightChildEntities;
        e  &&  n  &&  (n.highlightedMeshIds.length  ||  i.size)  &&  (this.onCatalogItemClicked(e), this._destroyMiniImagePreview(), this.currentMaterial = void 0)
    }
}
}, {

key: "_onReceiveMaterial",
value: function(e) {

    return !(e.productType  ! ==   d.HSCatalog.ProductTypeEnum.Material  &&  !HSApp.PaintPluginHelper.Util.MixPaintUtil.isOriginPatternMeta(e))  &&  (this._meshHandler.isMaterialReplaceByDragging ? (this.currentMaterial = p.default.cloneDeep(e), this._meshHandler.removeMultiMaterialsOrder()) : this.onCatalogItemClicked(e), !0)
}
}, {

key: "onMouseMove",
value: function(e) {

    var t = this;
    this.miniImagePreviewCtrl  &&  this._renderMiniImagePreview(e);
    var n = this._filterPickResult(e),
    i = n  &&  n.viewObject  &&  n.viewObject.entity,
    o = n  &&  n.meshId,
    a = this._meshHandler,
    r = a.editMode,
    s = a.entity3d,
    l = a.entity,
    c = a.highlightChildEntities;
    if (!s) return !1;
    if (n  &&  n.viewObject   == =  s  &&  s.meshMap.get(o)) {

        var d;
        if (r   == =  u.EditModeEnum.editSameFace) this._meshHandler.highLightSameMaterialByMeshId(o);
        else null   == =  (d = s.highlightMesh)  ||  void 0   == =  d  ||  d.call(s, o);
        this.updateCursor(HSApp.View.CursorEnum.pointer)
    } else if (n  &&  i  &&  l.children[i.id]) {

    if (r   == =  u.EditModeEnum.editSameFace) this._meshHandler.highLightSameMaterialByMeshId(o);
    else {

        var p;
        null   == =  (p = s.highlightMesh)  ||  void 0   == =  p  ||  p.call(s);
        var h = this.canvas.displayList[i.id];
        h.highlightMesh ? h.highlightMesh(o) : h.updateSelectOutlineMesh(void 0, !0), c.set(i.id, i)
    }
this.updateCursor(HSApp.View.CursorEnum.pointer)
} else {

var f;
if (this._meshHandler.clearHighlightChildEntities(), r   == =  u.EditModeEnum.editSameFace) s.highlightMeshs([]);
else null   == =  (f = s.highlightMesh)  ||  void 0   == =  f  ||  f.call(s);
l.forEachChild((function(e) {

    var n = t.canvas.displayList[e.id];
    n  &&  (n.highlightMesh ? n.highlightMesh() : n.updateSelectOutlineMesh(void 0, !1))
}))
}
return !1
}
}, {

key: "onMouseOut",
value: function(e) {

    return this.onMouseMove(e)
}
}, {

key: "onMouseClick",
value: function(e) {

    var t = this,
    n = this._meshHandler,
    i = n.editMode,
    o = n.entity3d,
    a = n.entity,
    r = n.selectedChildEntities,
    s = n.meshValidateNormalMap,
    l = this._filterPickResult(e),
    c = l  &&  l.viewObject  &&  l.viewObject.entity,
    p = l  ||  e,
    h = p.meshId,
    f = p.meshName,
    g = e.event,
    m = !!e.selectGroupFace  ||  HSApp.Util.Selection.isMultiSelectKey(g);
    if (m) {

        var v = this._meshHandler.getSelectedMeshNames();
        if (v.length  &&  a.isFaceSupportPaintMaterial(v[0])  ! ==   a.isFaceSupportPaintMaterial(f)) return
    } else s.clear(), c  &&  !c.instanceOf(d.HSConstants.ModelClass.CustomizedModelLightSlot) ? r.forEach((function(e) {

    e.instanceOf(d.HSConstants.ModelClass.CustomizedModelLightSlot)  &&  (t.canvas.displayList[e.id].hasEditInGroup = !1)
})) : r.forEach((function(e) {

e.instanceOf(d.HSConstants.ModelClass.CustomizedModelLightSlot)  &&  e  !=  c  &&  (t.canvas.displayList[e.id].hasEditInGroup = !1)
})), this._meshHandler.unSelectChilds();
if (c   == =  a  &&  o.meshMap.get(h)) {

    var y = o.getValidateMeshNormal(h);
    if (y) {

        var b = o.meshMap.get(h);
        s.set(HSApp.View.T3d.Util.getMeshName(b), y)
    }
i   == =  u.EditModeEnum.editSameFace ? this._meshHandler.selectSameMaterialByMeshId(h) : o.selectMesh(h, m)
} else if (c  &&  (c.instanceOf(d.HSConstants.ModelClass.CustomizedModelMolding)  ||  c.instanceOf(d.HSConstants.ModelClass.CustomizedModelLightSlot)))
if (i   == =  u.EditModeEnum.editSameFace) this._meshHandler.selectSameMaterialByMeshName(f);
else {

    m  ||  o.selectMesh(null, m);
    var _ = this.canvas.displayList[c.id];
    _.selectMesh ? _.selectMesh(h, m) : _.updateSelectOutlineMesh(!0)
}
else i   == =  u.EditModeEnum.editSameFace ? o.selectMeshs() : o.selectMesh(null, m);
return this._meshHandler.removeMultiMaterialsOrder(), this._meshHandler.editMode = u.EditModeEnum.editFace, this._meshHandler.dispatchSelectedMaterialChanged(), o.isRootSelectionContext()  ||  f  &&  -1  ! ==   f.indexOf(o.selectionContext)  ||  this._meshHandler.onESC(), 1  ! ==   g.which
}
}, {

key: "onMouseDblClick",
value: function() {

    return this._meshHandler.unGroup(), !0
}
}, {

key: "onKeyDown",
value: function(e, t) {

    return this._isCtrl(null  ==  t ? void 0 : t.keyCode)  &&  this._meshHandler.editMode   == =  u.EditModeEnum.editFace  &&  this._meshHandler.setEditMode(u.EditModeEnum.editSameFace), !0
}
}, {

key: "onKeyUp",
value: function(e, t) {

    if (this._meshHandler.editMode   == =  u.EditModeEnum.editSameFace) {

        var n, i = this._meshHandler.entity3d;
        return null   == =  (n = i.highlightMesh)  ||  void 0   == =  n  ||  n.call(i), this._meshHandler.removeMultiMaterialsOrder(), !0
    }
return !1
}
}, {

key: "onCatalogItemClicked",
value: function(e) {

    return this._meshHandler.onCatalogItemClicked(e), !0
}
}, {

key: "_onEsc",
value: function() {

    this._meshHandler.onESC(), this._onDragAddMaterialCancel()
}
}, {

key: "_onDragAddMaterialCancel",
value: function() {

    this._meshHandler.isMaterialReplaceByDragging  &&  this.currentMaterial  &&  (this.currentMaterial = void 0, this._destroyMiniImagePreview())
}
}, {

key: "_addListener",
value: function() {

    var e = this;
    this._meshHandler.signalSelectedMaterialChanged.listen(this._onCmdSelectedMaterialDataChanged), this.app.hotkey.registerHotkey("esc", (function() {

        return e._onEsc()
    }), this.type), this.app.hotkey.registerHotkey("ctrl+b", (function() {

    return e.app.pluginManager.getPlugin(HSFPConstants.PluginType.MaterialBrush).execute()
}), this.type)
}
}, {

key: "_removeListener",
value: function() {

    this._meshHandler.signalSelectedMaterialChanged.unlisten(this._onCmdSelectedMaterialDataChanged), this.app.hotkey.unregisterCmdHotkey("esc", this.type), this.app.hotkey.unregisterCmdHotkey("ctrl+b", this.type)
}
}, {

key: "_isCtrl",
value: function(e) {

    return HSApp.Util.UserAgent.isMAC() ? e   == =  HSApp.Util.Keyboard.KeyCodes.MAC_WK_CMD_LEFT  ||  e   == =  HSApp.Util.Keyboard.KeyCodes.MAC_WK_CMD_RIGHT : e   == =  HSApp.Util.Keyboard.KeyCodes.CTRL
}
}, {

key: "_createMiniImagePreview",
value: function(e) {

    this._meshHandler.isMaterialReplaceByDragging  &&  (this._meshHandler.unselectMeshes(), this._destroyMiniImagePreview(), e.title = this._getHintString(), this.miniImagePreviewCtrl = new MiniImagePreviewCtrl(e), this.miniImagePreviewCtrl.init())
}
}, {

key: "_renderMiniImagePreview",
value: function(e) {

    if (this._meshHandler.isMaterialReplaceByDragging) {

        if (this.miniImagePreviewCtrl  &&  e  &&  e.event) {

            e.title = this._getHintString(), this.miniImagePreviewCtrl.title = e.title;
            var t = e.event,
            n = {

                x: t.clientX,
                y: t.clientY
            };
        return this.miniImagePreviewCtrl.render(n), !0
    }
return !1
}
}
}, {

key: "_destroyMiniImagePreview",
value: function() {

    this.miniImagePreviewCtrl  &&  (this.miniImagePreviewCtrl.destroy(), this.miniImagePreviewCtrl = null)
}
}, {

key: "_getHintString",
value: function() {

    return ResourceManager.getString("plugin_faceMaterial_replace_same_material")
}
}, {

key: "_filterPickResult",
value: function(e) {

    var t = e.pickResults;
    if (t  &&  0  ! ==   t.length)
    for (var n = 0, i = t.length; n < i; ++n) {

        var o = t[n],
        a = o.viewObject  &&  o.viewObject.entity;
        if (a  &&  !(a instanceof d.HSCore.Model.GussetSurface)) return o
    }
}
}])
}(HSApp.Cmd.CompositeCommand)
}

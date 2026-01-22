/**
 * Module: CmdAddDIYMaterial
 * Original ID: 66039
 * Exports: CmdAddDIYMaterial
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdAddDIYMaterial = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
c = i(n(690294)),
u = i(n(873185)),
d = n(518193),
p = n(635589);

function h(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return f(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? f(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var i = 0,
o = function() {
};
return {

    s: o,
    n: function() {

        return i  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[i++]
    }
},
e: function(e) {

    throw e
},
f: o
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var a,
r = !0,
s = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return r = e.done,
    e
},
e: function(e) {

    s = !0,
    a = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw a
}
}
}
}

function f(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}

function g(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}
t.CmdAddDIYMaterial = function(e) {

    function t(e, n) {

        var i;
        return (0, o.default)(this, t),
        (i = g(this, t, [
            []
        ]))._handler = e,
    i._meshHandler = n,
    i.app = void 0,
    i.canvas = void 0,
    i.type = HSFPConstants.CommandType.AddDIYMaterial,
    i.miniImagePreviewCtrl = void 0,
    i.currentMaterial = void 0,
    i.highlightMeshEntity = void 0,
    i.isReplacePanelMode = void 0,
    i.isFaceSupportPaintMaterial = void 0,
    i.nCustomizedParametricBackgroundWalls = void 0,
    i.onCmdSelectedMaterialDataChanged = function(e) {

        i._meshHandler.isCmdActive  &&  (e  &&  e.data  &&  e.data.refresh  &&  (i._handler.sliderX = 0, i._handler.sliderY = 0), i.contextualToolsPlugin  &&  i.contextualToolsPlugin.refresh(), i.propertyBarPlugin  &&  i.propertyBarPlugin.update(), i.materialImagePlugin  &&  i.materialImagePlugin.resetMaterialUrlCache())
    },
i.app = d.HSApp.App.getApp(),
i.canvas = i.app.getActive3DView(),
i.isReplacePanelMode = d.HSApp.Catalog.BaseApiManager.getInstance().getIndependentMode(),
i.isFaceSupportPaintMaterial = !0,
i.nCustomizedParametricBackgroundWalls = [],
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

    this.addListener(), !!d.HSApp.Util.NCustomizedFeatureModel.isNCustomizedEnv()  &&  d.HSApp.App.getApp().activeEnvironment.getEditViewModel()   == =  HSFPConstants.EditViewModels.EDIT_VIEW_MODEL_ELEVATION  ||  this.app.selectionManager.unselectAll()
}
}, {

key: "onCleanup",
value: function() {

    this.removeListener(), this.destroyMiniImagePreview(), this.updateCursor(d.HSApp.View.CursorEnum.default), this._meshHandler.clearHighlightSameMaterialEntities(), this.nCustomizedParametricBackgroundWalls.length  &&  (this.nCustomizedParametricBackgroundWalls.forEach((function(e) {

        d.HSApp.App.getApp().getActive3DView().displayList[e.id].enableAllMesh = !1
    })), this.nCustomizedParametricBackgroundWalls.length = 0), this.isReplacePanelMode  ||  this._meshHandler.onCleanup(), !!d.HSApp.Util.NCustomizedFeatureModel.isNCustomizedEnv()  &&  d.HSApp.App.getApp().activeEnvironment.getEditViewModel()   == =  HSFPConstants.EditViewModels.EDIT_VIEW_MODEL_ELEVATION  &&  this._meshHandler.entity3d.selectMesh()
}
}, {

key: "updateCursor",
value: function(e) {

    var t;
    null   == =  (t = this.canvas)  ||  void 0   == =  t  ||  t.context.cursorStatus.setCurrentStatus(e)
}
}, {

key: "onReceive",
value: function(e, n) {

    switch (e) {

        case "mousemove":
        return !d.HSApp.Catalog.BaseApiManager.getInstance().getIndependentMode()  &&  this.onMouseMove(n);
        case "click":
        return !d.HSApp.Catalog.BaseApiManager.getInstance().getIndependentMode()  &&  (this.onMouseDown(n), !0);
        case HSFPConstants.CommandMessage.Content:
        if (this.currentMaterial = u.default.cloneDeep(n), d.HSApp.Catalog.BaseApiManager.getInstance().getIndependentMode()) {

            var i = this.app.activeEnvironment.selectedEntity;
            !!d.HSApp.Util.NCustomizedFeatureModel.isNCustomizedEnv()  &&  d.HSApp.App.getApp().activeEnvironment.getEditViewModel()   == =  HSFPConstants.EditViewModels.EDIT_VIEW_MODEL_ELEVATION  &&  (i instanceof p.HSCore.Model.Line2d  ||  i instanceof p.HSCore.Model.Circle2d  ||  i instanceof p.HSCore.Model.CircleArc2d)  &&  (i = d.HSApp.App.getApp().activeEnvironment.face.customizedFeatureModel), this.onCatalogItemClicked(n, i, !0)
        }
    return !0;
    case "dragStart":
    return d.HSApp.Catalog.BaseApiManager.getInstance().getIndependentMode()  ||  this.createMiniImagePreview(n), !0;
    case "dragMove":
    return this.renderMiniImagePreview(n), !0;
    case "dragEnd":
    return this.addMaterialToMesh(n), !0;
    default:
    return !!(o = t, a = "onReceive", r = this, c = 3, h = (0, l.default)((0, s.default)(1 & c ? o.prototype : o), a, r), 2 & c  &&  "function"  ==  typeof h ? function(e) {

        return h.apply(r, e)
    } : h)([e, n])
}
var o, a, r, c, h
}
}, {

key: "onMouseDown",
value: function(e) {

    e.entity  &&  this._isNCParametricBackgroundWall(e.entity)  ||  this.currentMaterial  &&  (3   == =  e.event.which ? this.clearData() : (this.onMouseMove(e), this.addMaterialToMesh(e)))
}
}, {

key: "addMaterialToMesh",
value: function(e) {

    var t;
    if (this._meshHandler.isMaterialReplaceByDragging) {

        var n = e.entity,
        i = void 0   == =  n ? null   == =  (t = this.highlightMeshEntity)  ||  void 0   == =  t ? void 0 : t.entity : n,
        o = this.currentMaterial,
        a = this._meshHandler.highlightChildEntities,
        r = e.event.altKey;
        if (o  &&  (this.highlightMeshEntity  ||  a.size  ||  i  &&  this.app.is2DViewActive())) {

            var s, l, c = e.position,
            u = null  ==  e  ||  null   == =  (s = e.pickResults)  ||  void 0   == =  s  ||  null   == =  (s = s[0])  ||  void 0   == =  s ? void 0 : s.meshName;
            if (u) {

                var p = d.HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.canDoLightSlotAutoFaceGroup({

                    entity: i,
                    faceType: u
                }),
            h = d.HSApp.Util.UserAgent.isMAC() ? e.event.metaKey : e.event.ctrlKey;
            l = p  &&  !h ? {

                autoGroupLightSlotId: u
            } : void 0
    }
this.onCatalogItemClicked(o, i, r, c, l), this._meshHandler.unselectMeshes()
}
}
}
}, {

key: "_getLightSlotBottomFace",
value: function(e) {

    var t;
    if (e) {

        var n = d.HSApp.App.getApp().activeEnvironment.face,
        i = n.getOuterLoopPolygon().map((function(e) {

            return new THREE.Vector3(e.x, e.y, e.z)
        })),
    o = GeLib.PolygonUtils.getPolygonNormal(i);
    n instanceof p.HSCore.Model.Ceiling  &&  (o = new THREE.Vector3(0, 0, -1));
    var a = null   == =  (t = e.getBrep())  ||  void 0   == =  t ? void 0 : t.getFaces();
    if (a) {

        var r, s, l = h(a);
        try {

            for (l.s(); !(s = l.n()).done;) {

                var c = s.value;
                if (!c.tag  ||  "2"  ! ==   c.tag.slice(0, 1))
                if (c.getSurface().isPlane())
                if (c.getCenterNorm().isSameDirection(o)) {

                    r = c;
                    break
                }
        }
} catch (e) {

l.e(e)
} finally {

l.f()
}
return r
}
}
}
}, {

key: "onMouseMove",
value: function(e) {

    var t, n, i, o = this;
    this.miniImagePreviewCtrl  &&  this.renderMiniImagePreview(e), this.clearHighlightMeshEntity();
    var a = "",
    r = this.filterPickResult(e),
    s = null  ==  r  ||  null   == =  (t = r.viewObject)  ||  void 0   == =  t ? void 0 : t.entity,
    l = r  &&  r.meshId,
    c = r  &&  r.meshName,
    u = this._meshHandler,
    h = u.entity,
    f = u.highlightChildEntities,
    g = s  &&  this.canvas.displayList[null  ==  s ? void 0 : s.id];
    if (s instanceof p.HSCore.Model.NCustomizedParametricBackgroundWall  &&  g  &&  !g.enableAllMesh  &&  (g.enableAllMesh = !0, this.nCustomizedParametricBackgroundWalls.push(s)), e.entity  &&  this._isNCParametricBackgroundWall(e.entity)) return a = ResourceManager.getString("customizedtiles_limit_material"), this._updateMiniImagePreview(e, a), this.updateCursor(d.HSApp.View.CursorEnum.notallowed), !0;
    if (this.isFaceSupportPaintMaterial = !s  ||  s instanceof p.HSCore.Model.NCustomizedModelMolding  ||  c  &&  !(null   == =  (n = s.isFaceSupportPaintMaterialByMeshKey)  ||  void 0   == =  n  ||  !n.call(s, c)), a = this.isFaceSupportPaintMaterial ? ResourceManager.getString("plugin_diy_faceMaterial_replace_same_material") : "", this._updateMiniImagePreview(e, a), d.HSApp.Util.NCustomizedFeatureModel.isNCustomizedEnv()  &&  this.app.is2DViewActive()  &&  s instanceof p.HSCore.Model.NCustomizedModelLightSlot) {

        var m = this._getLightSlotBottomFace(s);
        null  ==  g  ||  g.meshMap.forEach((function(e, t) {

            e.mName.includes(m.tag)  &&  "NCustomizedModelLightSlot"   == =  e.mName.substring(0, 25)  &&  (l = t, c = e.mName)
        }))
}
if (null  !=  g  &&  null  ! ==   (i = g.meshMap)  &&  void 0  ! ==   i  &&  i.get(l)) {

    var v = d.HSApp.Util.UserAgent.isMAC() ? e.event.metaKey : e.event.ctrlKey;
    if (d.HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.canDoLightSlotAutoFaceGroup({

        entity: s,
        faceType: c
    })  &&  !v) {

    if (a = ResourceManager.getString("plugin_faceMaterial_replace_face_material"), !this.checkReplaceSameMaterial(e, s, c)) {

        var y, b, _, C, k = d.HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.getContinousLightSlotItemsCanAutoGroup({

            entity: s,
            faceType: c
        }),
    x = this.canvas.displayList[null   == =  (y = k.lightSlotFaces)  ||  void 0   == =  y  ||  null   == =  (y = y.entity)  ||  void 0   == =  y ? void 0 : y.id],
    S = x.getMeshIdsByMeshNames(null   == =  (b = k.lightSlotFaces)  ||  void 0   == =  b ? void 0 : b.meshKeys);
    x.highlightMeshs(S);
    var w = this.canvas.displayList[null   == =  (_ = k.relyerFaces)  ||  void 0   == =  _  ||  null   == =  (_ = _.entity)  ||  void 0   == =  _ ? void 0 : _.id],
    T = w.getMeshIdsByMeshNames(null   == =  (C = k.relyerFaces)  ||  void 0   == =  C ? void 0 : C.meshKeys);
    w.highlightMeshs(T)
}
this._updateMiniImagePreview(e, a)
} else this.checkReplaceSameMaterial(e, s, c)  ||  this._meshHandler.highlightFaceGroupByMeshId(c, s);
this.highlightMeshEntity = g
} else if (h.children[null  ==  s ? void 0 : s.id]) {

var M;
null   == =  (M = g.highlightMesh)  ||  void 0   == =  M  ||  M.call(g);
var P = this.canvas.displayList[s.id];
this.highlightMeshEntity = P, this.checkReplaceSameMaterial(e, s, c)  ||  (P.highlightMesh ? P.highlightMesh(l) : P.updateSelectOutlineMesh(void 0, !0)), f.set(s.id, s)
} else(null  ==  s ? void 0 : s.parent) instanceof p.HSCore.Model.NCustomizedParametricCeiling ? (this.highlightMeshEntity = g, this.checkReplaceSameMaterial(e, s, c)  ||  (g.highlightMesh ? g.highlightMesh(l) : g.updateSelectOutlineMesh(void 0, !0)), f.set(s.id, s)) : (this._meshHandler.clearHighlightChildEntities(), this.checkReplaceSameMaterial(e, s, c)  ||  h.forEachChild((function(e) {

var t = o.canvas.displayList[e.id];
t  &&  (t.highlightMesh ? t.highlightMesh() : t.updateSelectOutlineMesh(void 0, !1), o.highlightMeshEntity = t)
})));
return this.updateCursor(d.HSApp.View.CursorEnum.pointer), !0
}
}, {

key: "checkReplaceSameMaterial",
value: function(e, t, n) {

    return !!(e.event.altKey  &&  this.isFaceSupportPaintMaterial  &&  n)  &&  (this._meshHandler.highlightAllFeatureModelSameMaterial(t, n), !0)
}
}, {

key: "_updateMiniImagePreview",
value: function(e, t) {

    if (this.miniImagePreviewCtrl) {

        this.miniImagePreviewCtrl.title = t;
        var n = e.event,
        i = {

            x: n.clientX,
            y: n.clientY
        };
    this.miniImagePreviewCtrl.render(i)
}
}
}, {

key: "onCatalogItemClicked",
value: function(e, t) {

    var n = arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2],
    i = arguments.length > 3 ? arguments[3] : void 0,
    o = arguments.length > 4 ? arguments[4] : void 0;
    return this._meshHandler.onCatalogItemClicked(e, t, n  &&  this.isFaceSupportPaintMaterial, i, o), !0
}
}, {

key: "onEsc",
value: function() {

    this._meshHandler.onESC(), this.clearData()
}
}, {

key: "clearData",
value: function() {

    this.currentMaterial = void 0, this.clearHighlightMeshEntity(), this.destroyMiniImagePreview(), this.removeListener(), this.app.cmdManager.complete(this)
}
}, {

key: "addListener",
value: function() {

    var e = this;
    this._meshHandler.signalSelectedMaterialChanged.listen(this.onCmdSelectedMaterialDataChanged), this.app.hotkey.registerHotkey("esc", (function() {

        return e.onEsc()
    }), this.type)
}
}, {

key: "removeListener",
value: function() {

    this._meshHandler.signalSelectedMaterialChanged.unlisten(this.onCmdSelectedMaterialDataChanged), this.app.hotkey.unregisterCmdHotkey("esc", this.type)
}
}, {

key: "createMiniImagePreview",
value: function(e) {

    this._meshHandler.isMaterialReplaceByDragging  &&  (this._meshHandler.unselectMeshes(), this.destroyMiniImagePreview(), this.miniImagePreviewCtrl = new window.MiniImagePreviewCtrl(e), this.miniImagePreviewCtrl.init())
}
}, {

key: "renderMiniImagePreview",
value: function(e) {

    if (!this._meshHandler.isMaterialReplaceByDragging) return !1;
    if (this.miniImagePreviewCtrl  &&  e  &&  e.event) {

        var t = e.event,
        n = {

            x: t.clientX,
            y: t.clientY
        };
    return this.miniImagePreviewCtrl.render(n), !0
}
return !1
}
}, {

key: "destroyMiniImagePreview",
value: function() {

    var e;
    null   == =  (e = this.miniImagePreviewCtrl)  ||  void 0   == =  e  ||  e.destroy(), this.miniImagePreviewCtrl = null
}
}, {

key: "getHintString",
value: function() {

    return ResourceManager.getString("plugin_faceMaterial_replace_same_material")
}
}, {

key: "filterPickResult",
value: function(e) {

    var t = e.pickResults;
    if (t  &&  0  ! ==   t.length)
    for (var n = 0, i = t.length; n < i; ++n) {

        var o, a = t[n],
        r = null  ==  a  ||  null   == =  (o = a.viewObject)  ||  void 0   == =  o ? void 0 : o.entity;
        if (r  &&  !(r instanceof p.HSCore.Model.GussetSurface)  &&  this.isDIYModels(r)) return a
    }
}
}, {

key: "isDIYModels",
value: function(e) {

    return e instanceof p.HSCore.Model.NCustomizedModelMolding  ||  e instanceof p.HSCore.Model.NCustomizedFeatureModel  ||  e instanceof p.HSCore.Model.NCustomizedModelLightSlot  ||  e instanceof p.HSCore.Model.NCustomizedParametricCeiling
}
}, {

key: "_isNCParametricBackgroundWall",
value: function(e) {

    if ((e instanceof p.HSCore.Model.NCustomizedParametricBackgroundWall  ||  e instanceof p.HSCore.Model.NCPBackgroundWallUnit)  &&  e.metadata.isFromEnterprise) return !0;
    var t = d.HSApp.View.Util.getParentByEntityType(e, HSConstants.ModelClass.NCustomizedParametricBackgroundWall)  ||  d.HSApp.View.Util.getParentByEntityType(e, HSConstants.ModelClass.NCPBackgroundWallUnit);
    return !(!t  ||  !t.metadata.isFromEnterprise)
}
}, {

key: "clearHighlightMeshEntity",
value: function() {

    var e, t, n, i;
    null   == =  (e = this.highlightMeshEntity)  ||  void 0   == =  e  ||  null   == =  (t = e.highlightMeshs)  ||  void 0   == =  t  ||  t.call(e, []), null   == =  (n = this.highlightMeshEntity)  ||  void 0   == =  n  ||  null   == =  (i = n.updateSelectOutlineMesh)  ||  void 0   == =  i  ||  i.call(n, !1, !1), this.highlightMeshEntity = void 0, this._meshHandler.clearHighlightSameMaterialEntities()
}
}])
}(d.HSApp.Cmd.CompositeCommand)
}

/**
 * Module: CmdMaterialBrush
 * Original ID: 917361
 * Exports: MaterialBrushRequest, CmdMaterialBrush
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MaterialBrushRequest = t.CmdMaterialBrush = void 0;
var a = i(n(796219)),
r = i(n(420799)),
o = i(n(713688)),
s = i(n(751224)),
l = i(n(684190)),
u = i(n(999944)),
c = i(n(126007)),
d = i(n(474653)),
p = i(n(690294)),
f = n(457101),
h = i(n(356033)),
g = i(n(175531)),
y = i(n(626289)),
v = i(n(621027)),
m = i(n(370541)),
S = i(n(946203)),
C = i(n(696070)),
_ = i(n(464701)),
M = i(n(352222)),
P = i(n(184662)),
k = n(477096),
b = n(635589),
H = n(857121);

function w(e, t, n, i) {

    var a = (0, o.default)((0, d.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}

function E(e, t, n) {

    return t = (0, d.default)(t),
    (0, c.default)(e, x() ? Reflect.construct(t, n  ||  [], (0, d.default)(e).constructor) : t.apply(e, n))
}

function x() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (x = function() {

    return !!e
})()
}
t.MaterialBrushRequest = function(e) {

    function t(e, n, i) {

        var a;
        return (0, l.default)(this, t),
        (a = E(this, t))._strategy = a.getStrategy(e),
        a._targetInfo = n,
        a._materialData = i,
        a.isAyncUpdate = !0,
        a
    }
return (0, p.default)(t, e),
(0, u.default)(t, [{

        key: "onCommit",
        value: (n = (0, s.default)(a.default.mark((function e() {

            return a.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    return this._undoData = this._strategy.getUndoData(this._targetInfo), e.next = 1, this._strategy.apply(this._targetInfo, this._materialData);
                    case 1:
                    this._redoData = this._strategy.getRedoData(this._targetInfo);
                    case 2:
                    case "end":
                    return e.stop()
                }
        }), e, this)
}))), function() {

return n.apply(this, arguments)
})
}, {

key: "getStrategy",
value: function(e) {

    switch (e) {

        case "DIYStrategy":
        return new h.default;
        case "NCustomizedModelStrategy":
        return new S.default;
        case "NCustomizedFace2dStrategy":
        return new m.default;
        case "NewDiyStrategy":
        return new f.NewDiyStrategy;
        case "CabinetMaterialStrategy":
        return new M.default;
        case "OpeningStrategy":
        return new g.default;
        case "CurtainStrategy":
        return new y.default;
        case "PAssemblyStrategy":
        return new v.default;
        case "ContentStrategy":
        return new C.default;
        case "WindowStrategy":
        return new _.default;
        case "FaceStrategy":
        return new P.default
    }
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "onUndo",
value: function() {

    this._strategy.undo(this._targetInfo, this._undoData)
}
}, {

key: "onRedo",
value: function() {

    this._strategy.redo(this._targetInfo, this._redoData)
}
}, {

key: "getDescription",
value: function() {

    return "材质刷"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.FaceOperation
}
}]);
var n
}(b.HSCore.Transaction.Request);
var L = t.CmdMaterialBrush = function(e) {

    function t(e, n, i) {

        var a;
        (0, l.default)(this, t),
        (a = E(this, t))._leftMenuStrategy = {

            name: "CmdMaterialBrush",
            isApplied: function() {

                return !0
            },
        getItems: function() {

            var e = [{

                    label: ResourceManager.getString("contextmenu_cancel"),
                    src: "cancel",
                    id: "cancel_material_brush",
                    showHotKey: !0,
                    onClick: function() {

                        a.mgr.complete()
                    }
            }];
    return a._cmdState   == =  t.StateEnum.Brush  &&  e.push({

        label: ResourceManager.getString("plugin_materialbrush_resuck"),
        src: "resuck_icon",
        id: "resuck_material",
        showHotKey: !0,
        onClick: function() {

            a._switchToNextState(t.StateEnum.Suck)
        }
}),
e
}
},
a._destroyMiniImagePreview = function() {

    a.miniImagePreviewCtrl  &&  (a.miniImagePreviewCtrl.destroy(), a.miniImagePreviewCtrl = null)
},
a._createMiniImagePreview = function(e) {

    var n = e.suckMaterialInfo,
    i = n.paint  &&  n.paint.pattern,
    r = n.materialData;
    r = i  &&  i.template ? {

        textureURI: i.template.metadata.iconSmallURI  ||  "",
        color: n.materialData.color,
        colorMode: n.materialData.colorMode
    } : {

    textureURI: n.materialData.textureURI  ||  "",
    color: n.materialData.color,
    colorMode: n.materialData.colorMode
};
var o = HSApp.Util.ColorModeUtil.getIconPreviewData(r);
a._cmdState   == =  t.StateEnum.Brush  &&  e.entity instanceof b.HSCore.Model.CustomizedModel  &&  o.title  &&  (o.title = ResourceManager.getString("livehint_muti_faces")),
a._destroyMiniImagePreview(),
a.miniImagePreviewCtrl = new MiniImagePreviewCtrl(o),
a.miniImagePreviewCtrl.init()
},
a._renderMiniImagePreview = function(e) {

    var n = a._cmdState   == =  t.StateEnum.Brush  &&  e  &&  e.entity instanceof b.HSCore.Model.CustomizedModel;
    if (a.miniImagePreviewCtrl  &&  e  &&  e.event) {

        var i = e.event,
        r = {

            x: i.clientX,
            y: i.clientY
        },
    o = "";
    n  &&  (o = ResourceManager.getString("livehint_muti_faces")),
    a.miniImagePreviewCtrl.render(r, o)
}
},
a.app = HSApp.App.getApp();
var r = a.app.floorplan;
return a.output = r.findRoom((function() {

    return !0
})),
a._dependencies = e,
a._handler = n,
a._cmdState = void 0,
a._strategies = [],
a._signalHook = new b.HSCore.Util.SignalHook(a),
a.signalSuckedMaterialChanged = new b.HSCore.Util.Signal(a),
a._cursors = {

    suck_cursor: "cursor: url(".concat(HSConstants.Resources.svgs.mat_suck_cursor, ") 0 24, auto;
    "),
    suck_disable_cursor: "cursor: url(".concat(HSConstants.Resources.svgs.mat_suck_disable_cursor, ") 0 24, auto;
    "),
    brush_cursor: "cursor: url(".concat(HSConstants.Resources.svgs.mat_brush_cursor, ") 0 0, auto;
    "),
    brush_disable_cursor: "cursor: url(".concat(HSConstants.Resources.svgs.mat_brush_disable_cursor, ") 0 0, auto;
    ")
},
a._cursorEnabled = !0,
a._context = i,
a._localStorage = new HSApp.Util.Storage("hsw.plugin.materialbrush"),
a.miniImagePreviewCtrl = null,
a.isMixpaintEnv()  &&  (a.cmdIsEnd = new b.HSCore.Util.Signal(a)),
a.MaterialBrushUtil = HSApp.PaintPluginHelper.Util.MaterialBrushUtil,
a.MixPaintUtil = HSApp.PaintPluginHelper.Util.MixPaintUtil,
a
}
return (0, p.default)(t, e),
(0, u.default)(t, [{

        key: "onExecute",
        value: function() {

            this.app.selectionManager.unselectAll();
            var e = this._dependencies[HSFPConstants.PluginType.LeftMenu];
            e  &&  e.registerStrategy(this._leftMenuStrategy), this._initStrategies(), this._switchToNextState(t.StateEnum.Suck)
        }
}, {

key: "onReceive",
value: function(e, n) {

    switch (e) {

        case "mousemove":
        return this._renderMiniImagePreview(n), this.isMixpaintEnv()  &&  "3d"   == =  n.viewType ? !0 : n.event.currentTarget   == =  window ? (this._strategies.forEach((function(e) {

            e.stopPreview  &&  e.stopPreview()
        })), !1) : (this._makeCanvasFocused(), this._onEntityHovered(n), this._keyCodeData = n, !0);
    case "click":
    return !(!n  ||  !n.event)  &&  (3   == =  n.event.which ? (this.mgr.cancel(), !1) : !!n.entity  &&  (0  ! ==   n.event.button  ||  n.event.ctrlKey  ||  this._onEntitySelected(n), this._keyCodeData = null, !1));
    case "keydown":
    if (18   == =  (null  ==  n ? void 0 : n.keyCode)) this._dependencies[HSFPConstants.PluginType.LeftMenu].hideLeftMenu(), this._switchToNextState(t.StateEnum.Suck), n.event.preventDefault();
    else if ((null  ==  n ? void 0 : n.keyCode)   == =  HSApp.Util.Keyboard.KeyCodes.CTRL  &&  this._keyCodeData) {

        if (!(this._cmdState   == =  t.StateEnum.Brush  &&  this._keyCodeData.entity instanceof b.HSCore.Model.CustomizedModel)) return;
        this._onEntityCtrl(this._keyCodeData, !0)
    }
return !0;
case "keyup":
if (n.keyCode   == =  HSApp.Util.Keyboard.KeyCodes.CTRL  &&  this._keyCodeData) {

    if (!(this._cmdState   == =  t.StateEnum.Brush  &&  this._keyCodeData.entity instanceof b.HSCore.Model.CustomizedModel)) return;
    this._onEntityCtrl(this._keyCodeData, !1)
}
return !0;
case "mouseup":
if (!n  ||  !n.event) return !1;
if (3  ! ==   n.event.which)
if (n.event  &&  n.event.ctrlKey) this._onEntitiesSelected(n), this._dependencies[HSFPConstants.PluginType.LeftMenu].displayLeftMenu();
return this._keyCodeData = null, !1;
case HSFPConstants.CommandMessage.ViewActivating:
case HSFPConstants.CommandMessage.ViewActivated:
return !this.is2DViewValidEnvironment(this.app.activeEnvironmentId)  &&  !!w(t, "onReceive", this, 3)([e, n]);
default:
return !!w(t, "onReceive", this, 3)([e, n])
}
}
}, {

key: "onCleanup",
value: function() {

    this._dependencies[HSFPConstants.PluginType.LeftMenu].hideLeftMenu(), this._handler.suckedMaterial = void 0, this._signalHook.unlistenAll(), this._updateViewCursor(HSApp.View.CursorEnum.default), this._destroyMiniImagePreview(), this._strategies.forEach((function(e) {

        e.stopPreview  &&  e.stopPreview()
    }));
var e = this._dependencies[HSFPConstants.PluginType.LeftMenu];
e  &&  e.unregisterStrategy(this._leftMenuStrategy)
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "onResume",
value: function() {

    this._updateCursor(), this._updateHint()
}
}, {

key: "_ungroupDIYModelMeshs",
value: function() {

    for (var e = this._getAllDIYEntity3ds(), t = 0, n = e.length; t < n; t++) e[t].groupMesh = !1
}
}, {

key: "_groupDIYModelMeshes",
value: function() {

    for (var e = this._getAllDIYEntity3ds(), t = 0, n = e.length; t < n; t++) e[t].groupMesh = !0
}
}, {

key: "_getAllDIYEntity3ds",
value: function() {

    var e = [],
    t = this.app.floorplan,
    n = this.app.getActive3DView();
    return t.forEachContent((function(t) {

        if (t instanceof b.HSCore.Model.CustomizedModel) {

            var i = n.displayList[t.ID];
            e.push(i)
        }
})), e
}
}, {

key: "_initStrategies",
value: function() {

    var e;
    this._strategies = [new h.default, new S.default, new f.NewDiyStrategy, new M.default, new g.default(this._dependencies), new y.default, new v.default, new C.default, new _.default], this.is2DViewValidEnvironment(this.app.activeEnvironmentId)  &&  this._strategies.push(new m.default), (e = this._strategies).splice.apply(e, [2, 0].concat((0, r.default)(this._handler.getStrategies())))
}
}, {

key: "isSuckState",
value: function() {

    return this._cmdState   == =  t.StateEnum.Suck
}
}, {

key: "isBrushState",
value: function() {

    return this._cmdState   == =  t.StateEnum.Brush
}
}, {

key: "switchToSuckState",
value: function() {

    this._switchToNextState(t.StateEnum.Suck), this._destroyMiniImagePreview()
}
}, {

key: "switchToBrushState",
value: function() {

    this._switchToNextState(t.StateEnum.Brush)
}
}, {

key: "_switchToNextState",
value: function(e) {

    this._cmdState  ! ==   e  &&  (this._cmdState = e, this._updateCursor(), this._updateHint(), this._destroyMiniImagePreview(), this._strategies.forEach((function(e) {

        e.stopPreview  &&  e.stopPreview()
    })), this._context  &&  this._context.onMaterialBrushStatusChanged  &&  this._context.onMaterialBrushStatusChanged(this._cmdState, this._cursorEnabled))
}
}, {

key: "_switchToEnableState",
value: function(e) {

    this._cursorEnabled  ! ==   e  &&  (this._cursorEnabled = e, this._updateCursor(), this._updateHint()), this._context  &&  this._context.onMaterialBrushStatusChanged  &&  this._context.onMaterialBrushStatusChanged(this._cmdState, this._cursorEnabled)
}
}, {

key: "_updateCursor",
value: function() {

    var e;
    e = this._cmdState   == =  t.StateEnum.Brush ? this._cursorEnabled ? this._cursors.brush_cursor : this._cursors.brush_disable_cursor : this._cursorEnabled ? this._cursors.suck_cursor : this._cursors.suck_disable_cursor, this._updateViewCursor(e)
}
}, {

key: "_updateHint",
value: function() {

    var e = this;
    this._cmdState   == =  t.StateEnum.Brush  &&  (!this._localStorage.get(t.SUCK_AGAIN_NOT_SHOW_LIVEHINT)  &&  t._firstTime  &&  (t._firstTime = !1, LiveHint.show(ResourceManager.getString("plugin_materialbrush_brush_hint_live"), void 0, (function() {

        e._localStorage.set(t.SUCK_AGAIN_NOT_SHOW_LIVEHINT, !0), LiveHint.hide()
    }), {

    append: ResourceManager.getString("plugin_materialbrush_brush_hint_live_append"),
    canclose: !0
})))
}
}, {

key: "_updateViewCursor",
value: function(e) {

    var t = this.app.activeView;
    t  &&  t.context.cursorStatus.setCurrentStatus(e)
}
}, {

key: "_showTip",
value: function(e) {

    if (this.miniImagePreviewCtrl  &&  null  !=  e  &&  e.event) {

        var t = e.event,
        n = {

            x: t.clientX + 23,
            y: t.clientY - 15
        },
    i = ResourceManager.getString("plugin_customized_product_brush_material_tips");
    this.miniImagePreviewCtrl.render(n, i)
}
}
}, {

key: "_makeCanvasFocused",
value: function() {

    var e = this.app.getActive3DView();
    e  &&  document.activeElement  ! ==   e.context.domElement  &&  e.context.domElement.focus(), this._updateCursor()
}
}, {

key: "_onEntityHovered",
value: function(e) {

    var n = this;
    if (this.isMixpaintEnv()) {

        var i = HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.canHoverInMaterialBrush(e.entity, this._cmdState);
        this._switchToEnableState(i)
    } else if (this.app.is2DViewActive()  &&  this.is2DViewValidEnvironment(this.app.activeEnvironmentId)) {

    var a;
    this._cmdState   == =  t.StateEnum.Suck ? a = this._strategies.some((function(t) {

        return t.isSuckable(e)
    })) : this._strategies.forEach((function(t) {

    var i = t.isAppliable(e, n._handler.suckedMaterial);
    i  &&  (a = i)
})), this._switchToEnableState(a)
} else {

if (!e  ||  !e.mouseOver  ||  e.mouseOver.length  <=  0  ||  !HSApp.PaintPluginHelper.Util.BlockUtil.isSuckableBlock(e)) return void this._switchToEnableState(!1);
var r, o = this._viewObjectHasHole(e.mouseOver),
s = e.mouseOver[0];
if (o) {

    var l = this._pickFaceInHole(e.mouseOver);
    l  &&  (s = l[0])
}
if (!s.viewObject) return;
if (s.entity = s.viewObject.entity, s.modelPos = e.modelPos, s.meshId = e.meshId, s.meshName = e.meshName, s  &&  s.entity) r = this._cmdState   == =  t.StateEnum.Suck ? this._strategies.some((function(t) {

    return n.app.isAux3DViewActive  &&  n.app.isAux3DViewActive() ? t.isSuckable(e) : t.isSuckable(s)
})) : this._strategies.some((function(e) {

return e.isAppliable(s, n._handler.suckedMaterial)
})), this._switchToEnableState(r), this._cmdState  ! ==   t.StateEnum.Brush  ||  r  ||  this._showTip(e)
}
}
}, {

key: "_onEntityCtrl",
value: function(e, t) {

    if (this.isMixpaintEnv()) e.entity ? this._switchToEnableState(!0) : this._switchToEnableState(!1);
    else {

        if (!e  ||  !e.mouseOver  ||  e.mouseOver.length  <=  0) return void this._switchToEnableState(!1);
        var n = this._viewObjectHasHole(e.mouseOver),
        i = e.mouseOver[0];
        if (n) {

            var a = this._pickFaceInHole(e.mouseOver);
            a  &&  (i = a[0])
        }
    if (!i.viewObject) return;
    var r = i.viewObject.entity,
    o = e.meshId,
    s = this.app.getActive3DView(),
    l = s.displayList[r.ID];
    if (t) {

        var u = r instanceof b.HSCore.Model.CustomizedModelLightSlot ? r.getUniqueParent() : r,
        c = s.displayList[u.ID],
        d = this._getMeshName(l, o),
        p = this.MaterialBrushUtil.getSameMaterialFaceIds(u, d),
        f = c.getMeshIdsByMeshNames(p);
        c.highlightMeshIds(f)
    } else l.highlightMeshs([]), l.highlightMesh(o)
}
}
}, {

key: "_getMeshName",
value: function(e, t) {

    var n;
    if (e  &&  (e.meshMap ? n = e.meshMap.get(t) : e.allMeshes  &&  (n = e.allMeshes.find((function(e) {

        return e.getRuntimeID()   == =  t
    }))), n)) return HSApp.View.T3d.Util.getMeshName(n)
}
}, {

key: "_onEntitySelected",
value: function(e) {

    if (e  &&  e.entity)
    if (this._cmdState   == =  t.StateEnum.Suck) {

        if (!this.isMixpaintEnv()) {

            var n = this._viewObjectHasHole(e.pickResults);
            if (e.pickResults[0].viewObject.entity instanceof b.HSCore.Model.Pocket) e.entity = e.pickResults[0].viewObject.entity;
            else if (n) {

                var i = this._pickFaceInHole(e.pickResults);
                i  &&  0  ! ==   i.length  &&  (e.entity = i[0].viewObject.entity)
            }
    }
var a = this._suckMaterialFromMesh(e);
a  &&  (this._handler.suckedMaterial = a, this.signalSuckedMaterialChanged.dispatch({

    material: a
}), this._switchToNextState(t.StateEnum.Brush), this._createMiniImagePreview({

suckMaterialInfo: a,
entity: e.entity
}))
} else this.MixPaintUtil.enterMixPaintEnvWithPrompt([e.entity])  ||  this._applyMaterialDataForMesh(e)
}
}, {

key: "_onEntitiesSelected",
value: function(e) {

    e  &&  e.entity  &&  this._cmdState   == =  t.StateEnum.Brush  &&  this._applyMaterialDataForMesh(e)
}
}, {

key: "_suckMaterialFromMesh",
value: function(e) {

    if (!(0, k.isSuckableEntity)(e)) return !1;
    for (var t = 0, n = this._strategies.length; t < n; t++) {

        var i = this._strategies[t];
        if (i.isSuckable(e)) {

            var a = i.suck(e);
            if (a) {

                HSApp.Util.Material.getMaterialMetaData(a.materialData.seekId);
                var r = HSApp.Util.EventTrack.instance(),
                o = this.app.activeEnvironmentId;
                r.track(HSApp.Util.EventGroupEnum.Toolbar, "toolBar_material_brush_suck_event", {

                    sEnvironment: o,
                    seekId: a.materialData.seekId  ||  ""
                })
        }
    return a
}
}
return !1
}
}, {

key: "_applyMaterialDataForMesh",
value: (i = (0, s.default)(a.default.mark((function e(t) {

    var n, i, r, o, s, l, u, c, d, p;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (this._isMaterialMetaReady(this.getSuckedMaterial().seekId)) {

                e.next = 1;
                break
            }
        return HSApp.Util.Material.getMaterialMetaData(this.getSuckedMaterial().seekId), LiveHint.show(ResourceManager.getString("plugin_materilabrush_brush_materialnotready"), 3e3, void 0, {

            canclose: !0
        }), e.abrupt("return");
    case 1:
    if (this.isMixpaintEnv()) {

        e.next = 3;
        break
    }
if (0  ! ==   t.pickResults.length) {

    e.next = 2;
    break
}
return e.abrupt("return");
case 2:
i = this._viewObjectHasHole(t.pickResults), t.pickResults[0].viewObject.entity instanceof b.HSCore.Model.Pocket ? t.entity = t.pickResults[0].viewObject.entity : i  &&  (r = this._pickFaceInHole(t.pickResults))  &&  0  ! ==   r.length  &&  (t.entity = r[0].viewObject.entity);
case 3:
if ((0, k.isSuckableEntity)(t)) {

    e.next = 4;
    break
}
return e.abrupt("return", !1);
case 4:
o = 0, s = this._strategies.length;
case 5:
if (!(o < s)) {

    e.next = 7;
    break
}
if (!(l = this._strategies[o]).isAppliable(t, this._handler.suckedMaterial)) {

    e.next = 6;
    break
}
return n = l, e.abrupt("continue", 7);
case 6:
o++, e.next = 5;
break;
case 7:
if (n  &&  void 0  ! ==   this._handler.suckedMaterial) {

    e.next = 8;
    break
}
return e.abrupt("return", !1);
case 8:
if (u = t.entity, c = this.app.getActive3DView().displayList[u.ID], !(u instanceof b.HSCore.Model.CustomizedModel  ||  u instanceof b.HSCore.Model.CustomizedModelLightSlot)) {

    e.next = 9;
    break
}
if (d = u instanceof b.HSCore.Model.CustomizedModelLightSlot ? u.getUniqueParent() : u, p = this._getMeshName(c, t.meshId), !d.isFaceSupportPaintMaterial(p)) {

    e.next = 9;
    break
}
return n.commitRequest(t, this._handler.suckedMaterial), e.abrupt("return", !0);
case 9:
if (!this.isMixpaintEnv()) {

    e.next = 11;
    break
}
return e.next = 10, this._applyMaterialDataForMixPaintEnv(n, t, this._handler.suckedMaterial);
case 10:
e.next = 12;
break;
case 11:
n.commitRequest(t, this._handler.suckedMaterial);
case 12:
return e.abrupt("return", !0);
case 13:
case "end":
return e.stop()
}
}), e, this)
}))), function(e) {

return i.apply(this, arguments)
})
}, {

key: "_applyMaterialDataForMixPaintEnv",
value: (n = (0, s.default)(a.default.mark((function e(t, n, i) {

    var r, o, s, l, u, c, d;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (r = i.materialData.seekId, o = H.MiscManager.ins.getMeta(r), !(s = new H.MetaDecorator(o)).needConvertPavePattern()) {

                e.next = 1;
                break
            }
        if (!(l = s.getTemplateMetaSeekId())  ||  H.MiscManager.ins.getMeta(l)) {

            e.next = 1;
            break
        }
    return e.next = 1, b.HSCatalog.Manager.instance().getProductBySeekId(l);
    case 1:
    u = HSApp.App.getApp(), c = u.transManager, d = c.createRequest(HSFPConstants.RequestType.PaveMaterialBrush, [t, n, i]), c.commit(d);
    case 2:
    case "end":
    return e.stop()
}
}), e)
}))), function(e, t, i) {

return n.apply(this, arguments)
})
}, {

key: "getSuckedMaterial",
value: function() {

    return this._handler.suckedMaterial.materialData
}
}, {

key: "_viewObjectHasPocket",
value: function() {

    return (arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : []).find((function(e) {

        return e.viewObject.entity instanceof b.HSCore.Model.Pocket
    }))
}
}, {

key: "_viewObjectHasHole",
value: function() {

    return (arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : []).find((function(e) {

        return e.viewObject.entity instanceof b.HSCore.Model.Hole
    }))
}
}, {

key: "_pickFaceInHole",
value: function() {

    var e, t = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : [],
    n = t.filter((function(e) {

        return !(e.viewObject.entity instanceof b.HSCore.Model.Hole)
    }));
if (n  &&  n[0]  &&  n[0].viewObject  &&  (e = n[0].viewObject.entity), e  &&  e.parents) {

    var i = Object.values(e.parents)[0];
    if (i  &&  i instanceof b.HSCore.Model.Hole) return n;
    if (e instanceof b.HSCore.Model.Face) {

        var a = e.getMaster();
        if (a  &&  a instanceof b.HSCore.Model.Hole) return n
    }
return t
}
return t
}
}, {

key: "isMixpaintEnv",
value: function() {

    return this.app.activeEnvironmentId   == =  HSFPConstants.Environment.MixPaint
}
}, {

key: "complete",
value: function() {

    this.cmdIsEnd  &&  this.cmdIsEnd.dispatch(), this._destroyMiniImagePreview(), this.onCleanup()
}
}, {

key: "cancel",
value: function() {

    this.cmdIsEnd  &&  this.cmdIsEnd.dispatch(), this._destroyMiniImagePreview(), this.onCleanup()
}
}, {

key: "_isMaterialMetaReady",
value: function(e) {

    return !b.HSCore.Util.Entity.isValidSeekId(e)  ||  !!b.HSCore.Material.Manager.instance().getMetaData(e)
}
}, {

key: "getDescription",
value: function() {

    return "材质刷"
}
}, {

key: "isInteractive",
value: function() {

    return !0
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.FaceOperation
}
}, {

key: "is2DViewValidEnvironment",
value: function(e) {

    return [HSFPConstants.Environment.NCustomizedBackgroundWall, HSFPConstants.Environment.NCustomizedCeilingModel, HSFPConstants.Environment.NCustomizedPlatform].includes(e)
}
}, {

key: "getMode",
value: function() {

    return HSApp.App.getApp().activeEnvironmentId
}
}]);
var n,
i
}(HSApp.Cmd.Command);
L.StateEnum = {

    Suck: "Suck",
    Brush: "Brush"
},
L.SUCK_AGAIN_NOT_SHOW_LIVEHINT = "materialbrush.suckagain.notshowlivehint",
L._firstTime = !0
}

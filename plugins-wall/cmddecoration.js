/**
 * Module: CmdDecoration
 * Original ID: 476056
 * Exports: CmdDecoration
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdDecoration = void 0;
var a = i(n(796219)),
o = i(n(751224)),
r = i(n(684190)),
l = i(n(999944)),
s = i(n(126007)),
c = i(n(474653)),
u = i(n(713688)),
d = i(n(690294)),
p = i(n(817756)),
g = n(10448),
h = n(518193),
f = n(635589);

function m(e, t, n) {

    return t = (0, c.default)(t),
    (0, s.default)(e, v() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
}

function v() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (v = function() {

    return !!e
})()
}

function y(e, t, n, i) {

    var a = (0, u.default)((0, c.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
var A = h.HSApp.Util.Core.define("".concat("hsw.plugin.walldecoration", ".cmd")),
C = t.CmdDecoration = function(e) {

    function t(e, n, i) {

        var a;
        return (0, r.default)(this, t),
        (a = m(this, t))._materialMeta = e,
        a._catalogPlugin = n,
        a._isPaste = i,
        a.applyToAll = !0,
        a._mouseStateChangedHandler = void 0,
        a._drawOutlineHandler = void 0,
        a._drawOutlineHandler = void 0,
        a._lastHoveredFace = void 0,
        a._lastHoveredEntity = void 0,
        a._lastOriginEntity = void 0,
        a._applyToAllFaces = [],
        a._previewPaintObjs = [],
        a.miniImagePreviewCtrl = null,
        a.isNeedPreviewMaterial = !1,
        a.isPreviewMaterial = !1,
        a.MixPaintUtil = h.HSApp.PaintPluginHelper.Util.MixPaintUtil,
        a
    }
return (0, d.default)(t, e),
(0, l.default)(t, [{

        key: "currentMaterial",
        get: function() {

            return this._materialMeta
        },
    set: function(e) {

        this._materialMeta = e
    }
}, {

key: "onCleanup",
value: function() {

    this.onMouseStateChanged(void 0), this.onDrawOutline(void 0), this._hideOutlineHandler  &&  (this._hideOutlineHandler(), this.onHideOutline(void 0))
}
}, {

key: "onExecute",
value: function() {

    this.onMouseStateChanged(g.MouseStateEnum.Paint)
}
}, {

key: "initParams",
value: function(e) {

    if (!e.icon  ||  !e.color) {

        if (f.HSCore.Util.PaintMaterial.isMixPaintMaterial(this.currentMaterial)  ||  h.HSApp.Util.Material.isParamPaintOfMaterialData(this.currentMaterial)) {

            if (!h.HSApp.PaintPluginHelper.Pave.CustomizedTilesPluginHelper.isSingleMaterial(this.currentMaterial)) return void(e.icon = p.default);
            var t = h.HSApp.PaintPluginHelper.Pave.CustomizedTilesPluginHelper.getSingleMaterial(this.currentMaterial);
            if (t.textureUrl) e.icon = h.HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.getThumbnail(t);
            else {

                var n = "000000".concat(t.color.toString(16)).slice(-6);
                e.color = "#".concat(n)
            }
        return
    }
var i = this.currentMaterial.textureUrl  ||  this.currentMaterial.textureURI  ||  this.currentMaterial.textureURIDefault;
if (i) h.HSApp.Util.Url.isDataUrl(i) ? e.icon = h.HSApp.Util.Material.getThumbnail(this.currentMaterial) : this.currentMaterial.contentType  &&  this.currentMaterial.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedTiles)  &&  this.currentMaterial.templateData ? e.icon = this.currentMaterial.thumbnail : e.icon = i;
else if (this.currentMaterial.color) {

    var a = "000000".concat(this.currentMaterial.color.toString(16)).slice(-6);
    e.color = "#".concat(a)
}
}
}
}, {

key: "destroyMiniImagePreview",
value: function() {

    this.miniImagePreviewCtrl  &&  (this.miniImagePreviewCtrl.destroy(), this.miniImagePreviewCtrl = null)
}
}, {

key: "createMiniImagePreview",
value: function(e) {

    var t = h.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Guide);
    t  &&  t.showGuide()  ||  (this.destroyMiniImagePreview(), this.initParams(e), this.miniImagePreviewCtrl = new MiniImagePreviewCtrl(e), this.miniImagePreviewCtrl.init())
}
}, {

key: "renderMiniImagePreview",
value: function(e) {

    var t = h.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Guide);
    if (t  &&  t.showGuide()) return !1;
    if (this.miniImagePreviewCtrl  ||  (this.initParams(e), this.miniImagePreviewCtrl = new MiniImagePreviewCtrl(e), this.miniImagePreviewCtrl.init()), this.miniImagePreviewCtrl  &&  e  &&  e.event) {

        this.miniImagePreviewCtrl.title = e.title;
        var n = e.event,
        i = {

            x: n.clientX,
            y: n.clientY
        };
    return this.miniImagePreviewCtrl.render(i), !0
}
return !1
}
}, {

key: "_onReceiveMessageContent",
value: function(e) {

    return e.productType   == =  HSCatalog.ProductTypeEnum.Material  &&  (this.currentMaterial = e, !0)
}
}, {

key: "_getFaceFromEntityData",
value: function(e) {

    var t = e.entity,
    n = e.entity;
    if (e.entity instanceof f.HSCore.Model.Opening  ||  e.entity instanceof f.HSCore.Model.ParametricOpening) {

        var i, a = null  ==  e  ||  null   == =  (i = e.pickResults)  ||  void 0   == =  i ? void 0 : i.find((function(e) {

            var t;
            return (null  ==  e  ||  null   == =  (t = e.viewObject)  ||  void 0   == =  t ? void 0 : t.entity) instanceof f.HSCore.Model.Face
        }));
    n = a ? a.viewObject.entity : n
}
return {

    originEntity: t,
    entity: n
}
}
}, {

key: "onReceive",
value: function(e, n) {

    switch (e) {

        case HSFPConstants.CommandMessage.Content:
        return this._onReceiveMessageContent(n);
        case "mouseClick":
        return n.title = this._stringFace(n.entity), this.createMiniImagePreview(n);
        case "mousemove":
        var i = this._getFaceFromEntityData(n),
        a = i.entity,
        o = i.originEntity,
        r = this._getEntityFaceWhenMouseOn(a),
        l = h.HSApp.App.getApp().getActive3DView().camera.entity.type   == =  f.HSCore.Model.CameraTypeEnum.OrthView,
        s = n.event  &&  (h.HSApp.Util.UserAgent.isMAC() ? n.event.ctrlKey  ||  n.event.metaKey : n.event.ctrlKey),
        c = !l  &&  !s;
        return !a  ||  this._lastHoveredEntity   == =  a  &&  this._lastOriginEntity   == =  o ? this.stopPreviewMaterial() : (this._applyToAllFaces = r ? this._getApplyToAllFaces(a) : [], this._highlightFace(r, a, c), this.updateCursorStatus(a, r)), this._lastHoveredFace = r, this._lastHoveredEntity = a, this._lastOriginEntity = o, n.title = this._stringFace(a), this.renderMiniImagePreview(n);
        case "mouseout":
        return this._hideOutlineHandler(), !0;
        case "dragStart":
        n.title = this._stringFace(n.entity), this.createMiniImagePreview(n);
        break;
        case "dragMove":
        return n.title = this._stringFace(n.entity), this.renderMiniImagePreview(n);
        case "dragEnd":
        this._previewPaintObjs.length > 0 ? this._execute(this._previewPaintObjs[0]) : this.mgr.cancel(this);
        break;
        case "keydown":
        var u = this._lastHoveredFace,
        d = this._lastHoveredEntity;
        return n.keyCode  ! ==   h.HSApp.Util.Keyboard.KeyCodes.CTRL  &&  n.keyCode  ! ==   h.HSApp.Util.Keyboard.KeyCodes.META  ||  this._highlightFace(u, d, !1), n.keyCode   == =  h.HSApp.Util.Keyboard.KeyCodes.ESC  &&  this.mgr.cancel(this), !0;
        case "keyup":
        var p = this._lastHoveredFace,
        g = this._lastHoveredEntity;
        return n.keyCode  ! ==   h.HSApp.Util.Keyboard.KeyCodes.CTRL  &&  n.keyCode  ! ==   h.HSApp.Util.Keyboard.KeyCodes.META  ||  this._highlightFace(p, g, !0), n.keyCode   == =  h.HSApp.Util.Keyboard.KeyCodes.ESC  &&  this.mgr.cancel(this), !0;
        case "click":
        var m = n.event;
        if (m  &&  2   == =  m.button) return this.mgr.cancel(this), !0;
        if (this._previewPaintObjs.length > 0) return this._execute(this._previewPaintObjs[0]), !0;
        case h.HSApp.PaintPluginHelper.Enum.PaintCmdMessageEnum.options:
        return void 0  ! ==   n.applytoall  &&  (this.applyToAll = n.applytoall), !0;
        default:
        return !!y(t, "onReceive", this, 3)([e, n])
    }
return !0
}
}, {

key: "_executeImpl",
value: function(e, t) {

    var n = this,
    i = h.HSApp.App.getApp(),
    a = [this.currentMaterial, e, t, !0];
    if (this._isPaste) {

        var o = i.transManager.createRequest(HSFPConstants.RequestType.PasteMaterialRequest, a);
        i.transManager.commit(o), i.selectionManager.unselectAll()
    } else {

    var r = i.transManager.startSession();
    if (e.length > 0) {

        var l = i.transManager.createRequest(HSFPConstants.RequestType.ApplyAutoFaceGroupMixPaint, [e]);
        i.transManager.commit(l)
    }
var s = i.transManager.createRequest(HSFPConstants.RequestType.Decorate, a);
i.transManager.commit(s), r.commit(), i.selectionManager.select(this._lastHoveredEntity)
}
this.isPreviewMaterial  &&  (this.stopPreviewTimer = setTimeout((function() {

    n.stopPreviewMaterial()
}), 1e3))
}
}, {

key: "_execute",
value: (n = (0, o.default)(a.default.mark((function e(t) {

    var n, i;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            this.miniImagePreviewCtrl  &&  (this.miniImagePreviewCtrl.destroy(), this.miniImagePreviewCtrl = null), n = [], this.applyToAll  &&  t instanceof f.HSCore.Model.Face  &&  (n = this._getApplyToAllFaces(t)), n.includes(t)  ||  n.push(t), i = {

                catalogPlugin: this._catalogPlugin
            }, this._executeImpl(n, i), this._hideOutlineHandler  &&  this._hideOutlineHandler();
        case 1:
        case "end":
        return e.stop()
    }
}), e, this)
}))), function(e) {

return n.apply(this, arguments)
})
}, {

key: "_stringFace",
value: function(e) {

    var t, n = this._getEntityFaceWhenMouseOn(e),
    i = n  &&  e.getMaster();
    if (i instanceof f.HSCore.Model.Opening  ||  i instanceof f.HSCore.Model.ParametricOpening  ||  f.HSCore.Model.NCustomizedBeam) t = ResourceManager.getString("plugin_openingdecoration_default_all_faces");
    else switch (n) {

        case f.HSCore.Model.WallFaceType.left:
        case f.HSCore.Model.WallFaceType.right:
        case f.HSCore.Model.WallFaceType.front:
        case f.HSCore.Model.WallFaceType.back:
        case f.HSCore.Model.StructureFaceType.circle:
        t = ResourceManager.getString("plugin_walldecoration_default_paint_all_walls");
        break;
        case f.HSCore.Model.SlabFaceType.top:
        t = ResourceManager.getString("plugin_walldecoration_default_paint_floor");
        break;
        case f.HSCore.Model.SlabFaceType.bottom:
        t = ResourceManager.getString("plugin_walldecoration_default_paint_ceiling")
    }
return h.HSApp.App.getApp().getActive3DView().camera.entity.type   == =  f.HSCore.Model.CameraTypeEnum.OrthView  &&  (t = ""), t
}
}, {

key: "_getApplyToAllFaces",
value: function(e) {

    var t, n, i = e.getMaster();
    if (i instanceof f.HSCore.Model.Opening) return Object.values(i.faces);
    if (i instanceof f.HSCore.Model.ParametricOpening) {

        if (i.isSplitFace) {

            var a = new f.HSCore.Model.ParametricOpeningDecorator(i).getSplitABFacePairs(),
            o = a.aFaces,
            r = a.bFaces;
            return o.includes(e) ? o : r.includes(e) ? r : []
        }
    var l = f.HSCore.Util.Opening.getInsideFaces(i);
    return l.length ? l : i.faceList
}
return i instanceof f.HSCore.Model.NCustomizedBeam ? i.faceList : null  ! ==   (t = null  ==  e  ||  null   == =  (n = e.roomInfo)  ||  void 0   == =  n ? void 0 : n.faces)  &&  void 0  ! ==   t ? t : [e]
}
}, {

key: "_highlightFace",
value: function(e, t) {

    var n = !(arguments.length > 2  &&  void 0  ! ==   arguments[2])  ||  arguments[2],
    i = e  &&  t.getMaster();
    if (i instanceof f.HSCore.Model.Opening  ||  i instanceof f.HSCore.Model.ParametricOpening  ||  i instanceof f.HSCore.Model.NCustomizedBeam) n ? (this.applyToAll = !0, this._previewPaintObjs = [].concat(this._applyToAllFaces)) : (this.applyToAll = !1, this._previewPaintObjs = t ? [t] : []), this._drawOutlineHandler  &&  this._drawOutlineHandler(this._previewPaintObjs, e);
    else switch (e) {

        case f.HSCore.Model.RoomSurfaceTypeEnum.ceiling:
        case f.HSCore.Model.RoomSurfaceTypeEnum.floor:
        case f.HSCore.Model.SlabFaceType.top:
        case f.HSCore.Model.SlabFaceType.bottom:
        this.applyToAll = !1, this._previewPaintObjs = t ? [t] : [], this._drawOutlineHandler  &&  this._drawOutlineHandler(this._previewPaintObjs, e);
        break;
        case f.HSCore.Model.WallSurfaceTypeEnum.inner:
        case f.HSCore.Model.WallSurfaceTypeEnum.outer:
        case f.HSCore.Model.WallFaceType.left:
        case f.HSCore.Model.WallFaceType.right:
        case f.HSCore.Model.WallFaceType.front:
        case f.HSCore.Model.WallFaceType.back:
        case f.HSCore.Model.StructureFaceType.circle:
        n ? (this.applyToAll = !0, this._previewPaintObjs = [].concat(this._applyToAllFaces)) : (this.applyToAll = !1, this._previewPaintObjs = t ? [t] : []), this._drawOutlineHandler  &&  this._drawOutlineHandler(this._previewPaintObjs, e);
        break;
        default:
        this._hideOutlineHandler  &&  this._hideOutlineHandler()
    }
this.isNeedPreviewMaterial  &&  this.startPreviewMaterial()
}
}, {

key: "stopPreviewMaterial",
value: function() {

    if (this.isPreviewMaterial) {

        var e, t = h.HSApp.App.getApp();
        t.is2DViewActive()  &&  (e = t.getActive2DView());
        var n = t.getActive3DView();
        n  &&  (this._previewPaintObjs.forEach((function(t) {

            var i = n.displayList[t.id];
            if (e) {

                var a = e.displayList[t.id];
                a  &&  a.stopPreview2DMaterial()
            }
        i  &&  i.stopPreviewMaterial()
    })), this._previewPaintObjs = [], this.isPreviewMaterial = !1)
}
}
}, {

key: "startPreviewMaterial",
value: function() {

    var e = this;
    this.stopPreviewTimer  &&  clearTimeout(this.stopPreviewTimer);
    var t, n = h.HSApp.App.getApp();
    n.is2DViewActive()  &&  (t = n.getActive2DView());
    var i = n.getActive3DView();
    i  &&  (h.HSApp.Util.Material.isParamPaint(this.currentMaterial)  ||  (this._applyToAllFaces.forEach((function(n) {

        var a, o = i.displayList[n.id];
        (t  &&  (a = t.displayList[n.id]), o)  &&  (-1  ! ==   e._previewPaintObjs.findIndex((function(e) {

            return e.id   == =  n.id
        })) ? (o.startPreviewMaterial(e.currentMaterial, (function() {

        return e._previewPaintObjs.some((function(e) {

            return e.id   == =  o.entity.id
        }))
})), a  &&  a.startPreview2DMaterial(e.currentMaterial)) : o.stopPreviewMaterial())
})), this.isPreviewMaterial = !0))
}
}, {

key: "onDrawOutline",
value: function(e) {

    this._drawOutlineHandler = e
}
}, {

key: "onHideOutline",
value: function(e) {

    this._hideOutlineHandler = e
}
}, {

key: "onMouseStateChanged",
value: function(e) {

    this._mouseStateChangedHandler = e
}
}, {

key: "updateCursorStatus",
value: function(e, t) {

    if (this._mouseStateChangedHandler)
    if (this.canPaint(e, t)) {

        var n = this.currentMaterial.contentType.isTypeOf(HSCatalog.ContentTypeEnum.KitchenCeiling) ? g.MouseStateEnum.Ceiling : g.MouseStateEnum.Paint;
        this._mouseStateChangedHandler(n)
    } else this._mouseStateChangedHandler(g.MouseStateEnum.Disabled)
}
}, {

key: "canPaint",
value: function(e, t) {

    return this.currentMaterial.productType   == =  HSCatalog.ProductTypeEnum.Material  &&  (e instanceof f.HSCore.Model.Face  &&  (!this.currentMaterial.contentType.isTypeOf(HSCatalog.ContentTypeEnum.KitchenCeiling)  ||  t   == =  f.HSCore.Model.RoomSurfaceTypeEnum.ceiling))
}
}, {

key: "_getEntityFaceWhenMouseOn",
value: function(e) {

    if (e instanceof f.HSCore.Model.Face) return f.HSCore.Util.Face.getFaceType(e)
}
}, {

key: "cancel",
value: function() {

    y(t, "cancel", this, 3)([]), this.miniImagePreviewCtrl  &&  (this.miniImagePreviewCtrl.destroy(), this.miniImagePreviewCtrl = null), this.isPreviewMaterial  &&  this.stopPreviewMaterial()
}
}, {

key: "complete",
value: function() {

    y(t, "complete", this, 3)([]), this.miniImagePreviewCtrl  &&  (this.miniImagePreviewCtrl.destroy(), this.miniImagePreviewCtrl = null), this.isPreviewMaterial  &&  this.stopPreviewMaterial()
}
}]);
var n
}(h.HSApp.Cmd.Command);
A.CmdDecoration = C
}

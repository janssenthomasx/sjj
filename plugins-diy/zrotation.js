/**
 * Module: ZRotation
 * Original ID: 321312
 * Exports: ZRotation
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243),
    i = a(n(684190)),
    r = a(n(999944)),
    l = a(n(126007)),
    s = a(n(474653)),
    c = a(n(713688)),
    d = a(n(690294)),
    u = function(e, t) {

        if ("function"  ==  typeof WeakMap) var n = new WeakMap,
        a = new WeakMap;
        return function(e, t) {

            if (!t  &&  e  &&  e.__esModule) return e;
            var i,
            r,
            l = {

                __proto__: null,
                default: e
            };
        if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return l;
        if (i = t ? a : n) {

            if (i.has(e)) return i.get(e);
            i.set(e, l)
        }
    for (var s in e) "default"  ! ==   s  &&  {
    }.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(545743)),
p = n(837936);

function g(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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

function h(e, t, n, a) {

    var o = (0, c.default)((0, s.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
var m = "hsw.plugin.customizedmodeling",
y = HSApp.Util.Core.define(m),
_ = HSApp.Util.Core.define(m + ".cmd");

function v(e, t) {

    HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.persistence.Plugin").autoSave(e, t)
}

function C(e, t, n, a, o) {

    if (!t.webCADDocument) return e.mgr.complete(e),
    void(e.subs.length > 0  &&  v(!0));
    var i = HSApp.Util.EventTrack.instance(),
    r = !!t.isDocumentValid;
    i.api("/action/exitDIYDocumentCheck", {

        success: r,
        time: t.consumedTime  ||  0,
        code: r ? "SUCCESS" : "ERROR"
    });
var l = t.triggeredByDIYSave,
s = t.triggeredByDIYAutoSave,
c = HSApp.App.getApp().catalogManager;
c.getAttribute("isScalable").then((function(e) {

    var a = e.values.find((function(e) {

        return "true"   == =  e.value
    })),
o = Object.assign({
}, e, {

values: [a]
}),
i = {

    id: "attr-createdBy",
    free: [adskUser.uid]
},
r = {

    model3d: t.webCADDocument,
    modelInfo: {

        unit: t.unit,
        XLength: t.XLength,
        YLength: t.YLength,
        ZLength: t.ZLength
    }
},
l = HSCore.Util.String.randomGUID(),
s = {

    id: l,
    productType: HSCatalog.ProductTypeEnum.Model,
    contentType: "".concat(HSCatalog.ContentTypeEnum.CustomizedContent, "/").concat(n),
    attributes: [o, i],
    free: JSON.stringify(r)
};
return c.getProductBySeekId(l, {

    data: s
}, HSCatalog.OriginalMetaCreatorType.Local, HSCatalog.MetaCreatorType.Generic)
})).then((function(i) {

var r = {

    x: t.x,
    y: t.y,
    z: t.z
},
c = t.rotation;
i.defineExtendedFields({

    sizeRangeType: o
});
var d = e.mgr.createCommand(HSFPConstants.CommandType.AddProduct, [i, r, c, void 0, a]);
d.execute(), e.subs.push(d);
var u = d.output;
u.setFlagOn(HSCore.Model.EntityFlagEnum.freezed), HSCore.Util.CustomizedModel.syncChildrenByWebCADDocument(u);
var p = HSApp.Selection.Manager;
if (p.unselectAll(), p.select(u), e.onModelCreated(u), e.mgr.complete(e), l) HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.persistence.Plugin").save().then((function() {

    var t = e.mgr.createCommand(HSFPConstants.CommandType.EditCustomizedModel, [u, a, n, o, !0]);
    e.mgr.execute(t)
}));
else if (s) {

    var g = e.mgr.createCommand(HSFPConstants.CommandType.EditCustomizedModel, [u, a, n, o, !0]);
    e.mgr.execute(g), v(!0, !0)
} else v(!0, !0)
}))
}
var b = function(e) {

    function t(e, n) {

        var a;
        return (0, i.default)(this, t),
        (a = g(this, t))._customizedModel = e,
        a._modelingHost = n,
        a._contentType = void 0,
        a._floorFace = void 0,
        a
    }
return (0, d.default)(t, e),
(0, r.default)(t, [{

        key: "onModelCreated",
        value: function(e) {

            this._customizedModel = e
        }
}, {

key: "complete",
value: function(e) {

    return this._customizedModel  &&  this._customizedModel.dirtyChildModels(!0), h(t, "complete", this, 3)([e])
}
}])
}(HSApp.Cmd.CompositeCommand),
S = function(e) {

    function t() {

        return (0, i.default)(this, t),
        g(this, t, arguments)
    }
return (0, d.default)(t, e),
(0, r.default)(t, [{

        key: "onExecute",
        value: function() {

            HSApp.App.getApp().getActive2DView()
        }
}, {

key: "onUndo",
value: function() {

    HSApp.Selection.Manager.unselectAll(), h(t, "onUndo", this, 3)([])
}
}, {

key: "onCleanup",
value: function() {

    y.UI.hideLoadingIcon()
}
}, {

key: "complete",
value: function(e) {

    return h(t, "complete", this, 3)([e])
}
}, {

key: "onDataChanged",
value: function(e) {

    this._dataChangedHandler = e
}
}, {

key: "_notifyDataChange",
value: function(e, t) {

    this._dataChangedHandler  &&  this._dataChangedHandler(e, t)
}
}, {

key: "_judgeStart",
value: function() {

    this._customizedModel ? (this.mgr.cancel(), HSApp.Selection.Manager.select(this._customizedModel), y.Handler.onStartEditCustomizedModel(this._customizedModel, this._modelingHost, this._contentType, this._sizeRangeType)) : (y.Handler.clearEntity(), y.UI.setModelingHost(this._modelingHost, this._contentType, !1, this._floorFace))
}
}])
}(b),
w = function(e) {

    function t(e, n) {

        var a;
        return (0, i.default)(this, t),
        (a = g(this, t))._contentType = e,
        a._sizeRangeType = n,
        a
    }
return (0, d.default)(t, e),
(0, r.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = HSApp.App.getApp().getActive2DView();
            if (e) {

                var t = e.context;
                if (!e.findDisplayObject(this)) {

                    var n = new y.WallAttchedGizmo(t, e.displayLayers.temp, this);
                    e.registerDisplayObject(this, n)
                }
            t  &&  t.cursorStatus.setCurrentStatus(HSApp.View.CursorEnum.default);
            var a = "";
            switch (this._contentType) {

                case HSCatalog.ContentTypeEnum.CustomizedFeaturewall:
                a = ResourceManager.getString("plugin_customizedModeling_livehint_customized_space");
                break;
                case HSCatalog.ContentTypeEnum.CustomizedFloor:
                a = ResourceManager.getString("plugin_customizedModeling_livehint_customized_floor");
                break;
                case HSCatalog.ContentTypeEnum.CustomizedFixedFurniture:
                a = ResourceManager.getString("plugin_customizedModeling_livehint_customized_space")
            }
        y.UI.showLiveHint(a)
    }
}
}, {

key: "_canStartEditor3d",
value: function(e) {

    if (!e) return !1;
    if (e.instanceOf(HSConstants.ModelClass.NgWall)) return !0;
    var t = e.getUniqueParent();
    return !!(e instanceof HSCore.Model.Face  &&  t.instanceOf(HSConstants.ModelClass.NgWall))
}
}, {

key: "onReceive",
value: function(e, n) {

    var a = this;
    switch (e) {

        case "gizmo.click":
        return !!a._canStartEditor3d(n.cowall)  &&  (a.startEditor3d(n.cowall, n.room, n.face), !0);
        case "click":
        if (!HSApp.App.getApp().is3DViewActive()) return !1;
        var o = n.entity,
        i = void 0;
        if (o.instanceOf(HSConstants.ModelClass.NgContent)  &&  o.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)) {

            var r = HSCore.Util.Content.getCoWall(o);
            r.coWall  &&  (o = r.coWall)
        } else o.instanceOf(HSConstants.ModelClass.NgFace)  &&  (i = HSCore.Util.Wall.getFloorWallFaceIn(o));
    return !!a._canStartEditor3d(o)  &&  (a.startEditor3d(o, i), !0);
    case "modeling.end":
    return C(this, n, this._contentType, this._modelingHost, this._sizeRangeType), !0;
    case "content":
    return y.ModelingMsgHandler.onCatalogItemClicked(n), !0;
    case HSFPConstants.CommandMessage.ViewActivating:
    case HSFPConstants.CommandMessage.ViewActivated:
    return !0;
    default:
    return !!h(t, "onReceive", this, 3)([e, n])
}
}
}, {

key: "startEditor3d",
value: function(e, t, n) {

    var a = e  ||  n;
    if (a.instanceOf(HSConstants.ModelClass.NgWall)) this._modelingHost = a;
    else if (a instanceof HSCore.Model.Face) {

        var o = Object.values(a.parents).filter((function(e) {

            return e.instanceOf(HSConstants.ModelClass.NgWall)
        }));
    o.length > 0  &&  (this._modelingHost = o[0])
}
this._floorFace = t, this._customizedModel = y.Handler.findCustomizedModel(e, this._contentType), this._judgeStart()
}
}])
}(S),
I = function(e) {

    function t(e) {

        var n;
        return (0, i.default)(this, t),
        (n = g(this, t)).entities = e,
        n._contentType = "",
        n._sizeRangeType = "",
        n
    }
return (0, d.default)(t, e),
(0, r.default)(t, [{

        key: "onExecute",
        value: function() {

            if (1   == =  this.entities.length  &&  this.entities[0] instanceof HSCore.Model.Floor) {

                var e = HSCore.Util.Floor.getFloorCeiling(this.entities[0]);
                this.startEditor3d(e)
            } else {

            var t = HSApp.App.getApp().getActive2DView();
            if (!t) return;
            var n = t.context;
            if (!t.findDisplayObject(this)) {

                var a = new y.RoomAttachedGizmo(n, t.displayLayers.temp, this);
                t.registerDisplayObject(this, a)
            }
        n  &&  n.cursorStatus.setCurrentStatus(HSApp.View.CursorEnum.default), y.UI.showLiveHint(ResourceManager.getString("plugin_customizedModeling_livehint_customized_space"), 3e3)
    }
}
}, {

key: "onReceive",
value: function(e, n) {

    switch (e) {

        case "gizmo.click":
        if (!n.room) return;
        return this.startEditor3d(n.room), !0;
        case "modeling.end":
        return C(this, n, this._contentType, this._modelingHost, this._sizeRangeType), !0;
        case "content":
        return y.ModelingMsgHandler.onCatalogItemClicked(n), !0;
        case HSFPConstants.CommandMessage.ViewActivating:
        case HSFPConstants.CommandMessage.ViewActivated:
        return !0;
        default:
        return !!h(t, "onReceive", this, 3)([e, n])
    }
}
}, {

key: "startEditor3d",
value: function(e) {

    var t = this;
    (new u.default).show((function(n) {

        n  &&  n.modelContentType  &&  (t._contentType = n.modelContentType, t._sizeRangeType = n.modelSizeRange, t._modelingHost = e, (t._contentType   == =  HSCatalog.ContentTypeEnum.CustomizedCeiling  ||  t._contentType   == =  HSCatalog.ContentTypeEnum.SmartCustomizedCeiling)  &&  t._modelingHost instanceof HSCore.Model.Floor  &&  (t._modelingHost = HSCore.Util.Floor.getFloorCeiling(t._modelingHost)), t._customizedModel = y.Handler.findCustomizedModel(t._modelingHost, t._contentType), t._judgeStart())
    }))
}
}])
}(S),
M = function(e) {

    function t(e, n, a, o, r) {

        var l;
        return (0, i.default)(this, t),
        (l = g(this, t, [e, n]))._customizedModelMeta = e.metadata.clone(),
        l._customizedModelInfo = {

            x: e.x,
            y: e.y,
            z: e.z,
            rotation: e.rotation
        },
    l._contentType = a,
    l._sizeRangeType = o,
    l._inDIYSave = r,
    l
}
return (0, d.default)(t, e),
(0, r.default)(t, [{

        key: "onExecute",
        value: function() {

            y.UI.setModelingHost(this._modelingHost, this._contentType, this._inDIYSave), y.Handler.entity = this._customizedModel
        }
}, {

key: "onReceive",
value: function(e, n) {

    switch (e) {

        case "modeling.end":
        return this.onModelingComplete(n), !0;
        case "content":
        return y.ModelingMsgHandler.onCatalogItemClicked(n), !0;
        case HSFPConstants.CommandMessage.ViewActivating:
        case HSFPConstants.CommandMessage.ViewActivated:
        return !0;
        default:
        return !!h(t, "onReceive", this, 3)([e, n])
    }
}
}, {

key: "onUndo",
value: function() {

    this._customizedModel.initByMeta(this._customizedModelMeta), this._customizedModel.x = this._customizedModelInfo.x, this._customizedModel.y = this._customizedModelInfo.y, this._customizedModel.z = this._customizedModelInfo.z, this._customizedModel.rotation = this._customizedModelInfo.rotation, this._customizedModel.signalWebCADDocChanged.dispatch()
}
}, {

key: "onRedo",
value: function() {

    this._customizedModel.initByMeta(this._committedMetaData), this._customizedModel.x = this._committedInfo.x, this._customizedModel.y = this._committedInfo.y, this._customizedModel.z = this._committedInfo.z, this._customizedModel.rotation = this._committedInfo.rotation, this._customizedModel.signalWebCADDocChanged.dispatch()
}
}, {

key: "commit",
value: function() {

    h(t, "commit", this, 3)([]), this._committedMetaData = this._customizedModel.metadata.clone(), this._committedInfo = {

        x: this._customizedModel.x,
        y: this._customizedModel.y,
        z: this._customizedModel.z,
        rotation: this._customizedModel.rotation
    }
}
}, {

key: "onCleanup",
value: function() {

    y.UI.hideLoadingIcon()
}
}, {

key: "onModelingComplete",
value: function(e) {

    var t = this._customizedModel;
    if (t)
    if (this._sizeRangeType = this._sizeRangeType  ||  t.sizeRangeType, HSApp.Selection.Manager.unselectAll(), null   == =  e.webCADDocument) {

        var n = this.mgr.createCommand(HSFPConstants.CommandType.DeleteContent, [t]);
        n.onExecute(), this.subs.push(n), this.mgr.complete(this), v(!0)
    } else {

    this._attachedContents = [], this._customizedModel.forEachContent((function(e) {

        this._attachedContents.push(e)
    }), this), this._attachedContents.forEach((function(e) {

    e.assignTo(null)
}), this);
var a = this._contentType;
a   == =  HSCatalog.ContentTypeEnum.SmartCustomizedCeiling  &&  (a = HSCatalog.ContentTypeEnum.CustomizedCeiling),
function(e, t, n, a, o, i) {

    if (!n.webCADDocument) return e.mgr.complete(e), void(e.subs.length > 0  &&  v(!0));
    var r = HSApp.Util.EventTrack.instance(),
    l = !!n.isDocumentValid;
    r.api("/action/exitDIYDocumentCheck", {

        success: l,
        time: n.consumedTime  ||  0,
        code: l ? "SUCCESS" : "ERROR"
    }), t  &&  t.dirtyGeometry();
var s = n.triggeredByDIYSave,
c = n.triggeredByDIYAutoSave,
d = HSApp.App.getApp().catalogManager;
d.getAttribute("isScalable").then((function(e) {

    var t = e.values.find((function(e) {

        return "true"   == =  e.value
    })),
o = Object.assign({
}, e, {

values: [t]
}),
i = {

    id: "attr-createdBy",
    free: [adskUser.uid]
},
r = {

    model3d: n.webCADDocument,
    modelInfo: {

        unit: n.unit,
        XLength: n.XLength,
        YLength: n.YLength,
        ZLength: n.ZLength
    }
},
l = HSCore.Util.String.randomGUID(),
s = {

    id: l,
    productType: HSCatalog.ProductTypeEnum.Model,
    contentType: "".concat(HSCatalog.ContentTypeEnum.CustomizedContent, "/").concat(a),
    attributes: [o, i],
    free: JSON.stringify(r)
};
return d.getProductBySeekId(l, {

    data: s
}, HSCatalog.OriginalMetaCreatorType.Local, HSCatalog.MetaCreatorType.Generic)
})).then((function(r) {

if (t.initByMeta(r), null  !=  n.x  &&  null  !=  n.y  &&  null  !=  n.z  &&  (t.x = n.x, t.y = n.y, t.z = n.z), null  !=  n.rotation  &&  (t.rotation = n.rotation, t.ZRotation = n.rotation), HSCore.Util.CustomizedModel.syncChildrenByWebCADDocument(t), t.signalWebCADDocChanged.dispatch(), e.mgr.complete(e), s) HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.persistence.Plugin").save().then((function() {

    var n = e.mgr.createCommand(HSFPConstants.CommandType.EditCustomizedModel, [t, o, a, i, !0]);
    e.mgr.execute(n)
}));
else if (c) {

    var l = e.mgr.createCommand(HSFPConstants.CommandType.EditCustomizedModel, [t, o, a, i, !0]);
    e.mgr.execute(l), v(!0, !0)
} else v(!0, !0)
}))
}(this, this._customizedModel, e, a, this._modelingHost, this._sizeRangeType)
}
}
}, {

key: "onModelCreated",
value: function(e) {

    h(t, "onModelCreated", this, 3)([e]), this.updateAttachedContentHost()
}
}, {

key: "updateAttachedContentHost",
value: function(e, t) {

    !this._customizedModel  ||  !this._attachedContents  ||  this._attachedContents.length  <=  0  ||  this._attachedContents.forEach((function(e) {

        e.isFlagOn(HSCore.Model.EntityFlagEnum.removed)  ||  e.assignTo(this._customizedModel)
    }), this)
}
}])
}(b),
A = function(e) {

    function t(e, n, a) {

        var o;
        return (0, i.default)(this, t),
        (o = g(this, t, [e, e.getHost()]))._isRoom = n,
        o._strContentType = a,
        o._contentType = e.contentType,
        o._newHost = null,
        o
    }
return (0, d.default)(t, e),
(0, r.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this._makeContentType(this._strContentType);
            this._updateModel(e), this.mgr.complete(this), HSApp.Selection.Manager.select(this._customizedModel)
        }
}, {

key: "onUndo",
value: function() {

    this._updateModel(this._contentType)
}
}, {

key: "onRedo",
value: function() {

    var e = this._makeContentType(this._strContentType);
    this._updateModel(e)
}
}, {

key: "onCleanup",
value: function() {

    y.UI.hideLoadingIcon()
}
}, {

key: "_updateModel",
value: function(e) {

    this._customizedModel  &&  (this._customizedModel.contentType = e)
}
}, {

key: "_makeContentType",
value: function(e) {

    return new HSCatalog.ContentType("".concat(HSCatalog.ContentTypeEnum.CustomizedContent, "/").concat(e))
}
}, {

key: "getDescription",
value: function() {

    return "修改自由造型类型"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}], [{

key: "edit",
value: function() {

    var e = HSApp.Selection.Manager.selected();
    if (1  ==  e.length) {

        var t = e[0];
        if (t instanceof HSCore.Model.CustomizedModel) {

            var n = new HSCatalog.ContentType(t.contentType._types),
            a = (0, p.ContentTypeToPlugin)(n);
            new u.ModifyCustomizedModelDialog(a).show((function(e) {

                var n = !1;
                if (e  &&  e.modelContentType) {

                    var a = e.modelContentType;
                    if (a   == =  HSCatalog.ContentTypeEnum.CustomizedFeaturewall  ||  a   == =  HSCatalog.ContentTypeEnum.CustomizedFloor  ||  a   == =  HSCatalog.ContentTypeEnum.CustomizedFixedFurniture) n = !1;
                    else {

                        if (a  ! ==   HSCatalog.ContentTypeEnum.CustomizedCeiling  &&  a  ! ==   HSCatalog.ContentTypeEnum.SmartCustomizedCeiling  &&  a  ! ==   HSCatalog.ContentTypeEnum.CustomizedPlatform  &&  a  ! ==   HSCatalog.ContentTypeEnum.CustomizedFurniture  &&  a  ! ==   HSCatalog.ContentTypeEnum.CustomizedPersonalizedModel) return;
                        n = !0
                    }
                var o = HSApp.App.getApp().cmdManager,
                i = o.createCommand(HSFPConstants.CommandType.EditCustomizedModelType, [t, n, a]);
                i  &&  o.execute(i)
            }
    }))
}
}
}
}])
}(b);
_.CmdCustomizedModel = b,
_.CmdCreateCustomizedModel = S,
_.CmdCreateWallAttachedCustomizedModel = w,
_.CmdCreateRoomAttachedCustomizedModel = I,
_.CmdEditCustomizedModel = M,
_.CmdEditCustomizedModelType = A
}

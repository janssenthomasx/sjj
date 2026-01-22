/**
 * Module: ID
 * Original ID: 502183
 * Exports: ID
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294)),
c = n(518193),
u = n(635589);

function d(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}
var g = log.logger(HSFPConstants.CommandType.DeleteSelection);
t.default = function(e) {

    function t() {

        return (0, a.default)(this, t),
        d(this, t, arguments)
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = c.HSApp.Selection.Manager;
            this.selected = e.selected();
            var t = c.HSApp.PaintPluginHelper.Util.MixPaintUtil;
            t  &&  !t.disconnectFaceGroupWithPrompt(this.selected, void 0, this._executeCmd.bind(this))  &&  this._executeCmd()
        }
}, {

key: "_executeCmd",
value: function() {

    if (!this._isValid(this.selected)) return g.warning("Can only deal with the entities with the same type. Cancel this command."), void this.mgr.cancel(this);
    var e = this._getPickedMolding(this.selected),
    t = this.context.transManager,
    n = t.startSession(),
    o = this.selected.filter((function(e) {

        var t = !0,
        n = e.metadata  &&  e.metadata.contentType;
        if (n) {

            var o = n.getTypeString().split("/").pop();
            HSCatalog.ContentTypeEnum.ext_Undeletable.find((function(e) {

                return e   == =  o
            }))  &&  (t = !u.HSCore.Util.PAssemblyBody.isContentHasPAssemblyParent(e))
    }
return (u.HSCore.Model.Light.isPhysicalLight(e)  ||  e instanceof u.HSCore.Model.MeshLight  ||  e.isFlagOn(u.HSCore.Model.ContentFlagEnum.EditLight))  &&  (t = !1), t
}));
o.filter((function(e) {

    if (e.contentType  &&  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_ShouldBeRemovedWithHost)) {

        var t = e.getHost();
        if (o.find((function(e) {

            return t  &&  t.ID   == =  e.ID
        }))) return !1
}
if (e instanceof u.HSCore.Model.Content) {

    for (var n = e.group, a = !1; n;) {

        var i, r = null   == =  (i = n.metadata)  ||  void 0   == =  i ? void 0 : i.seekId;
        if (r  &&  "none"  ! ==   r) {

            a = !0;
            break
        }
    n = n.group
}
if (a) return c.HSApp.UI.HSModal.confirm({

    title: ResourceManager.getString("customized_products_prompt"),
    content: ResourceManager.getString("customized_products_can_not_delete_hint"),
    enableCheckbox: !1,
    hideCancelButton: !0,
    okButtonContent: ResourceManager.getString("customized_products_get_it")
}), !1
}
return !0
})).forEach((function(n) {

var o = void 0;
if (n instanceof u.HSCore.Model.Content)
if (e) this._deleteMolding(n, e);
else if (n instanceof u.HSCore.Model.CustomizedFeatureModel) this._deleteCustomizedFeatureModel(n);
else if (n instanceof u.HSCore.Model.NCustomizedSketchModel) this._deleteNCustomizedSketchModel(n);
else {

    var a = !1;
    n.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)  &&  (a = c.HSApp.Util.Room.updateWallMoldingsBoundToContent(n, HSCatalog.ContentTypeEnum.ext_Wainscot)), o = t.createRequest(HSFPConstants.RequestType.DeleteProduct, [n]), t.commit(o, a)
} else n.instanceOf(HSConstants.ModelClass.NgWall) ? (o = this.mgr.createCommand(HSFPConstants.CommandType.DeleteNGWall, [n])).onExecute() : n.instanceOf(HSConstants.ModelClass.NgLight) ? (o = t.createRequest(HSFPConstants.RequestType.DeleteLightRequest, [n]), t.commit(o)) : c.HSApp.Util.Face.isOutdoorSpace(n) ? (o = this.mgr.createCommand(HSFPConstants.CommandType.DeleteOutdoorSpace, [n])).onExecute() : c.HSApp.Util.Face.canDeleteWithWalls(n)  &&  (o = this.mgr.createCommand(HSFPConstants.CommandType.DeleteNGRoom, [n])).onExecute()
}), this), n.commit(), this.mgr.complete(this);
var a = c.HSApp.App.getApp().activeView;
a  &&  a.pixiContext  &&  (a.pixiContext.dirty = !0)
}
}, {

key: "_deleteCustomizedFeatureModel",
value: function(e) {

    var t = this.context.transManager,
    n = [];
    if (this.context.app.environmentManager.isWallCeilingPlatformEnv()) {

        var o = t.createRequest(HSFPConstants.RequestType.CustomizedFeatureModel.ClearAll, [e]);
        n.push(o)
    } else {

    var a = t.createRequest(HSFPConstants.RequestType.DeleteProduct, [e]);
    n.push(a)
}
if (n.length > 1) {

    var i = t.createRequest(HSConstants.RequestType.Composite, [n]);
    t.commit(i)
} else 1   == =  n.length  &&  t.commit(n[0])
}
}, {

key: "_deleteNCustomizedSketchModel",
value: function(e) {

    var t = this.context.transManager,
    n = [],
    o = e.breps,
    a = c.HSApp.App.getApp().selectionManager.selected(!1);
    if (this.context.app.environmentManager.isWallCeilingPlatformEnv())
    if (e instanceof u.HSCore.Model.NCustomizedPlatform  &&  o.length > 1) {

        if (!a[0]) return;
        var i = t.createRequest(HSFPConstants.RequestType.DeletePlatform, [e, a[0].meshName]);
        n.push(i)
    } else {

    var r = t.createRequest(HSFPConstants.RequestType.NCustomizedFeatureModel.ClearAll, [e]);
    n.push(r)
}
else if (e instanceof u.HSCore.Model.NCustomizedPlatform  &&  o.length > 1) {

    if (!a[0]) return;
    var l = t.createRequest(HSFPConstants.RequestType.DeletePlatform, [e, a[0].meshName]);
    n.push(l)
} else {

var s = t.createRequest(HSFPConstants.RequestType.DeleteProduct, [e]);
n.push(s)
}
if (n.length > 1) {

    var d = t.createRequest(HSConstants.RequestType.Composite, [n]);
    t.commit(d)
} else 1   == =  n.length  &&  t.commit(n[0])
}
}, {

key: "_deleteMolding",
value: function(e, t) {

    var n = t  &&  t.includes("manualAddMolding");
    if (e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedCeiling)  &&  !n) {

        var o = this.mgr.createCommand(HSFPConstants.CommandType.EditParametricCeiling, [e]);
        this.mgr.execute(o), this.mgr.receive("deletesmartmolding", {

            moldingId: t
        }), this.mgr.complete()
} else {

var a = this.mgr.createCommand(HSFPConstants.CommandType.EditCustomizedMolding, [e, t]);
this.mgr.execute(a), this.mgr.receive("deletemolding"), this.mgr.complete()
}
}
}, {

key: "_getPickedMolding",
value: function(e) {

    var t = c.HSApp.App.getApp().selectionManager.selected(!0);
    if (t.length  &&  t[0].instanceOf(HSConstants.ModelClass.CustomizedModelMolding)) {

        var n = t[0].moldingId;
        return e  &&  e.length > 0  &&  e[0] instanceof u.HSCore.Model.CustomizedModel  &&  n ? n : void 0
    }
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "_isValid",
value: function(e) {

    var t = [u.HSCore.Model.Content, u.HSCore.Model.Light, u.HSCore.Model.Floor];
    return !(!e  ||  0   == =  e.length)  &&  t.some((function(t) {

        return e.every((function(e) {

            return e instanceof t
        }))
}))
}
}, {

key: "getDescription",
value: function() {

    return "删除操作"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(c.HSApp.Cmd.Command)
}

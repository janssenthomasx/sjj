/**
 * Module: module_224533
 * Original ID: 224533
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294));

function c(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = c(this, t))._lightSlot = e,
        n._appendedEntities = n._lightSlot.getEntitiesAppendOnLightSlot(),
        n._parentCustomizedModel = e.getUniqueParent(),
        n._webcadDocBefore = HSCore.Model.CustomizedModel.stringifyWebCADDocument(n._parentCustomizedModel.webCADDocument),
        n._webcadDocAfter = "",
        n.MaterialBrushUtil = HSApp.PaintPluginHelper.Util.MaterialBrushUtil,
        n
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this,
            t = [];
            this._parentCustomizedModel.faceMaterials.forEach((function(n, a, o) {

                n  &&  n.mixpaint  &&  n.mixpaint.faceGroupId  &&  a.indexOf(e._lightSlot.lightSlotId)  >=  0  &&  (t = t.concat(n.mixpaint.getFaceIds().filter((function(e) {

                    return e  ! ==   a
                }))))
        })), this._materialBefore = this.MaterialBrushUtil.getDiyFaceMaterialDump(this._parentCustomizedModel, t), this._spec = HSCore.Util.Content.removeCustomizedModelLightSlot(this._lightSlot), this._webcadDocAfter = HSCore.Model.CustomizedModel.stringifyWebCADDocument(this._parentCustomizedModel.webCADDocument), this._parentCustomizedModel.refreshFaceMaterial(t), this._materialAfter = this.MaterialBrushUtil.getDiyFaceMaterialDump(this._parentCustomizedModel, t)
}
}, {

key: "onUndo",
value: function() {

    var e = this;
    HSCore.Util.Content.addCustomizedModelLightSlot(this._spec), this._appendedEntities.forEach((function(t) {

        t.instanceOf(HSConstants.ModelClass.CustomizedModelMolding)  &&  HSCore.Util.Content.addCustomizedModelMolding({

            molding: t,
            parent: e._parentCustomizedModel
        })
})), this._parentCustomizedModel.webCADDocument = HSCore.Model.CustomizedModel.parseWebCADDocument(this._webcadDocBefore), this.MaterialBrushUtil.setDiyFaceMaterialDump(this._parentCustomizedModel, this._materialBefore)
}
}, {

key: "onRedo",
value: function() {

    HSCore.Util.Content.removeCustomizedModelLightSlot(this._lightSlot), this._parentCustomizedModel.webCADDocument = HSCore.Model.CustomizedModel.parseWebCADDocument(this._webcadDocAfter), this.MaterialBrushUtil.setDiyFaceMaterialDump(this._parentCustomizedModel, this._materialAfter)
}
}])
}(HSCore.Transaction.Request)
}

/**
 * Module: ClearCustomizedModelMaterialRequest
 * Original ID: 337130
 * Exports: ClearCustomizedModelMaterialRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ClearCustomizedModelMaterialRequest = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
c = n(635589);

function u(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.ClearCustomizedModelMaterialRequest = function(e) {

    function t(e, n) {

        var i;
        return (0, o.default)(this, t),
        (i = u(this, t))._entity = e,
        i._faceId = n,
        i._befores = [],
        i._afters = [],
        i.MixPaintUtil = HSApp.PaintPluginHelper.Util.MixPaintUtil,
        i.MaterialBrushUtil = HSApp.PaintPluginHelper.Util.MaterialBrushUtil,
        i
    }
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "onCommit",
        value: function() {

            if (this._befores = this.MaterialBrushUtil.getDiyFaceMaterialDump(this._entity, [this._faceId]), this.MixPaintUtil.extractCustomizedModelFaceGroupIds(this._entity, [this._faceId]).length > 0) {

                var e = this._entity.getFaceMaterial(this._faceId).mixpaint;
                e.clear(this._entity.getDefaultMaterialData()), this._entity.dirtyFaceMaterial(e.getFaceIds())
            } else {

            this._entity.removeFaceMaterial(this._faceId);
            var t = new Map;
            t.set(this._faceId, this._entity.getDefaultMaterialData()), this._entity.setMaterialData(t)
        }
    this._afters = this.MaterialBrushUtil.getDiyFaceMaterialDump(this._entity, [this._faceId])
}
}, {

key: "onUndo",
value: function() {

    this.MaterialBrushUtil.setDiyFaceMaterialDump(this._entity, this._befores)
}
}, {

key: "onRedo",
value: function() {

    this.MaterialBrushUtil.setDiyFaceMaterialDump(this._entity, this._afters)
}
}])
}(c.HSCore.Transaction.Request)
}

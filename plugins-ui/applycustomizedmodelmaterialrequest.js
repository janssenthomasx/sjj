/**
 * Module: ApplyCustomizedModelMaterialRequest
 * Original ID: 396819
 * Exports: ApplyCustomizedModelMaterialRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ApplyCustomizedModelMaterialRequest = void 0;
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
t.ApplyCustomizedModelMaterialRequest = function(e) {

    function t(e, n) {

        var i,
        a = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : {
        };
    return (0, o.default)(this, t),
    (i = u(this, t))._entity = e,
    i._materialMap = n,
    i._options = a,
    i._befores = [],
    i._afters = [],
    i.MaterialBrushUtil = HSApp.PaintPluginHelper.Util.MaterialBrushUtil,
    i.MixPaintUtil = HSApp.PaintPluginHelper.Util.MixPaintUtil,
    i
}
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this,
            t = Array.from(this._materialMap.keys());
            this._befores = this.MaterialBrushUtil.getDiyFaceMaterialDump(this._entity, t);
            var n = this.MixPaintUtil.extractCustomizedModelFaceGroupIds(this._entity, t),
            i = new Map,
            o = [];
            this._materialMap.forEach((function(t, n) {

                if (t instanceof c.HSCore.Material.Material) return e._entity.setFaceMaterial(n, t), void o.push(n);
                var a = e._entity.getFaceMaterial(n);
                if (a  &&  a.mixpaint  &&  a.mixpaint.faceGroupId) return a.mixpaint.clear(t), void e._entity.dirtyFaceMaterial(a.mixpaint.getFaceIds());
                e._entity.hasFaceMaterial(n)  &&  e._entity.removeFaceMaterial(n), i.set(n, t)
            })), o.length > 0  &&  c.HSCore.Util.Paints.updateMixPaintWithGroupBackground(this._entity, n, o), i.size  &&  this._entity.setMaterialData(i), this._options.refreshAll  &&  this._entity.refreshFaceMaterial(t), this._afters = this.MaterialBrushUtil.getDiyFaceMaterialDump(this._entity, t)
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

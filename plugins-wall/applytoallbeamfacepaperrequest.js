/**
 * Module: ApplyToAllBeamFacePaperRequest
 * Original ID: 868252
 * Exports: ApplyToAllBeamFacePaperRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ApplyToAllBeamFacePaperRequest = void 0;
var a = i(n(420799)),
o = i(n(684190)),
r = i(n(999944)),
l = i(n(126007)),
s = i(n(474653)),
c = i(n(713688)),
u = i(n(690294)),
d = n(857121);

function p(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
t.ApplyToAllBeamFacePaperRequest = function(e) {

    function t(e, n) {

        var i;
        return (0, o.default)(this, t),
        (i = p(this, t)).sourceFace = e,
        i.fp = HSApp.App.getApp().floorplan,
        i
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onCommit",
        value: function() {

            var e, n, i, o, r, l = this,
            u = this.sourceFace.material.cloneDeep(),
            d = [];
            this.sourceFace.roomInfos.forEach((function(e) {

                d.push.apply(d, (0, a.default)(e.beamFaces))
            })), u.mixpaint ? d.forEach((function(e) {

            return l._setFaceMixpaintMaterial(e, u)
        })) : d.forEach((function(e) {

        e.material = u.clone()
    })), (e = t, n = "onCommit", i = this, o = 3, r = (0, c.default)((0, s.default)(1 & o ? e.prototype : e), n, i), 2 & o  &&  "function"  ==  typeof r ? function(e) {

    return r.apply(i, e)
} : r)([])
}
}, {

key: "_setFaceMixpaintMaterial",
value: function(e, t) {

    var n, i = e.rawPath2d,
    a = new d.MixPaveApi;
    if (HSCore.Paint.MaterialUtil.isMixPaintMaterial(t)) {

        n = t.mixpaint.mixPave, (new d.RegionApi).setPath(n.regions[0], i)
    } else {

    var o = (n = a.createMixPave()).backgroundMaterial.seekId;
    a.addRegion(n, i, void 0, o)
}
t.mixpaint = new HSCore.Model.MixPaint, t.mixpaint.mixPave = n, e.material = t.clone(), e.material.mixpaint.faceEntity = e
}
}])
}(HSCore.Transaction.Common.StateRequest)
}

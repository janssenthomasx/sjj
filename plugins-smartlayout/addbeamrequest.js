/**
 * Module: AddBeamRequest
 * Original ID: 466835
 * Exports: AddBeamRequest
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.AddBeamRequest = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(713688)),
c = o(n(690294)),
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
t.AddBeamRequest = function(e) {

    function t(e, n, o, i, r, l, s, c) {

        var p;
        (0, a.default)(this, t),
        (p = d(this, t)).meta = void 0,
        p.layer = void 0,
        p.position = void 0,
        p.rotation = void 0,
        p.host = void 0,
        p.scale = void 0,
        p.flip = void 0,
        p.spec = void 0,
        p.meta = e;
        var g = u.HSCore.Doc.getDocManager().activeDocument;
        p.layer = c  ||  g.scene.activeLayer;
        var m = e  &&  e.defaultHeight  ||  0,
        h = e  &&  e.contentType;
        return u.HSCore.Util.Math.nearlyEquals(0, m)  &&  h  &&  (h.isTypeOf(u.HSCatalog.ContentTypeEnum.ext_Ventilation) ? m = u.HSConstants.Constants.DEFAULT_VENTILATION_Z : h.isTypeOf(u.HSCatalog.ContentTypeEnum.ext_CeilingAttached)  &&  (m = p.layer.height - e.ZLength)),
        p.position = n  ||  {

            x: 0,
            y: 0,
            z: m  ||  0
        },
    p.rotation = o  ||  0,
    p.host = r,
    p.scale = i,
    p.flip = l  ||  0,
    p
}
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            var e, n, o, a, i, r = this.createBeam();
            return (e = t, n = "onCommit", o = this, a = 3, i = (0, s.default)((0, l.default)(1 & a ? e.prototype : e), n, o), 2 & a  &&  "function"  ==  typeof i ? function(e) {

                return i.apply(o, e)
            } : i)([]), r
    }
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "createBeam",
value: function() {

    var e = new u.HSCore.Model.NCustomizedBeam;
    return e.initByMeta(this.meta), e.x = this.position.x, e.y = this.position.y, e.z = this.position.z, this.scale  &&  (e.XScale = this.scale.XScale, e.YScale = this.scale.YScale, e.ZScale = this.scale.ZScale), this.flip  &&  (e.flip = this.flip), "number"  ==  typeof this.rotation ? e.ZRotation = this.rotation : (e.XRotation = this.rotation.x, e.YRotation = this.rotation.y, e.ZRotation = this.rotation.z), this.layer.addChild(e), e.setBeamType(!0), e.dirtyGeometry(), e
}
}])
}(u.HSCore.Transaction.Common.StateRequest)
}

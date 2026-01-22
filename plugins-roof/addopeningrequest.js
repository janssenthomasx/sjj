/**
 * Module: AddOpeningRequest
 * Original ID: 60345
 * Exports: AddOpeningRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.AddOpeningRequest = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(713688)),
u = a(n(690294)),
c = n(815362),
d = n(635589),
p = a(n(939955));

function f(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.AddOpeningRequest = function(e) {

    function t(e, n, a, o, i, s, l, u, c) {

        var p;
        (0, r.default)(this, t),
        (p = f(this, t))._meta = void 0,
        p._layer = void 0,
        p._host = void 0,
        p._position = void 0,
        p._rotation = void 0,
        p._scale = void 0,
        p._oldOpening = void 0,
        p._autoBuild = void 0,
        p.result = void 0,
        p._meta = e;
        var g = d.HSCore.Doc.getDocManager().activeDocument;
        p._oldOpening = null  ==  c ? void 0 : c.oldOpening,
        p._autoBuild = void 0   == =  (null  ==  c ? void 0 : c.autoBuild)  ||  (null  ==  c ? void 0 : c.autoBuild),
        p._layer = u instanceof d.HSCore.Model.Layer ? u : g.scene.activeLayer;
        var h = e  &&  e.defaultHeight  ||  0,
        v = e  &&  e.contentType;
        return d.HSCore.Util.Math.nearlyEquals(0, h)  &&  v  &&  (v.isTypeOf(d.HSCatalog.ContentTypeEnum.ext_Ventilation) ? h = d.HSConstants.Constants.DEFAULT_VENTILATION_Z : v.isTypeOf(d.HSCatalog.ContentTypeEnum.ext_CeilingAttached)  &&  (h = p._layer.height - e.ZLength)),
        p._host = i,
        p._position = n  ||  {

            x: 0,
            y: 0,
            z: h  ||  0
        },
    p._rotation = a  ||  0,
    p._scale = o,
    p
}
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "onCommit",
        value: function() {

            var e, n, a, r, o, i, u = this._meta,
            p = this._getContentClass(this._meta);
            if (p) {

                (e = new p).initByMeta(u);
                var f = this._layer;
                if (e.x = this._position.x, e.y = this._position.y, e.z = this._position.z, !this._scale  &&  this._oldOpening  &&  d.HSCore.Util.Content.isSlabOpening(this._oldOpening)  &&  (this._scale = {

                    XScale: u.XLength ? this._oldOpening.XLength * this._oldOpening.XScale / u.XLength : 1,
                    YScale: u.YLength ? this._oldOpening.YLength * this._oldOpening.YScale / u.YLength : 1,
                    ZScale: 1
                }), this._scale  &&  (e instanceof d.HSCore.Model.Opening  &&  e.supportPM() ? (e.XLength  *=  this._scale.XScale, e.YLength  *=  this._scale.YScale, e.ZLength  *=  this._scale.ZScale, e.updateByPM()) : (e.XScale = this._scale.XScale, e.YScale = this._scale.YScale, e.ZScale = this._scale.ZScale)), "number"  ==  typeof this._rotation ? e.ZRotation = this._rotation : (e.XRotation = this._rotation.x, e.YRotation = this._rotation.y, e.ZRotation = this._rotation.z), this._oldOpening) {

                var g = this._oldOpening.thickness,
                h = new c.Vector2(e);
                if (this._host instanceof d.HSCore.Model.Wall) {

                    var v = this._host.width,
                    m = this._host.rightPath.getProjectedPtBy(h),
                    y = h.subtracted(m).normalize();
                    if (d.HSCore.Util.Content.isWallOpening(this._oldOpening)  &&  !d.HSCore.Util.Content.isWallNiche(this._oldOpening)  &&  d.HSCore.Util.Content.isWallNiche(e)) {

                        var S = m.added(y.multiplied(v / 4));
                        e.x = S.x, e.y = S.y, g = v / 2
                    } else if (d.HSCore.Util.Content.isWallNiche(this._oldOpening)  &&  d.HSCore.Util.Content.isWallOpening(e)  &&  !d.HSCore.Util.Content.isWallNiche(e)) {

                    var b = m.added(y.multiplied(v / 2));
                    e.x = b.x, e.y = b.y, g = v
                }
        } else if (this._host instanceof d.HSCore.Model.Slab) {

        var _ = this._host.thickness;
        d.HSCore.Util.Content.isSlabOpening(this._oldOpening)  &&  !d.HSCore.Util.Content.isSlabNiche(this._oldOpening)  &&  d.HSCore.Util.Content.isSlabNiche(e) ? (e.z = _ / 4, g = _ / 2) : d.HSCore.Util.Content.isSlabNiche(this._oldOpening)  &&  d.HSCore.Util.Content.isSlabOpening(e)  &&  !d.HSCore.Util.Content.isSlabNiche(e)  &&  (e.z = _ / 2, g = _)
    }
e.thickness = g
}
var C, k, P = f,
w = {

    content: e,
    host: this._host,
    parent: P
};
if (d.HSCore.Util.Content.addContent(w), this._autoBuild) null   == =  (C = (k = e).build)  ||  void 0   == =  C  ||  C.call(k)
}
return e.getHost() instanceof d.HSCore.Model.Wall  &&  (e instanceof d.HSCore.Model.Opening  ||  e instanceof d.HSCore.Model.ParametricOpening)  &&  e.linkFaces.forEach((function(e) {

    return d.HSCore.Util.Molding.reAddFaceMolding(e)
})), (n = t, a = "onCommit", r = this, o = 3, i = (0, l.default)((0, s.default)(1 & o ? n.prototype : n), a, r), 2 & o  &&  "function"  ==  typeof i ? function(e) {

return i.apply(r, e)
} : i)([]), e
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "_getContentClass",
value: function(e) {

    var t = d.HSConstants.ModelClass.NgContent;
    return p.default._CONTENT_CLASSNAME_BY_CONTENT_TYPE.some((function(n) {

        var a = n[0];
        return !!e.contentType.isTypeOf(a)  &&  (t = n[1], !0)
    })), d.HSCore.Model.Entity.getClass(t)
}
}])
}(d.HSCore.Transaction.Common.StateRequest)
}

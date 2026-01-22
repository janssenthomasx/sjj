/**
 * Module: DecorateRequest
 * Original ID: 127561
 * Exports: DecorateRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DecorateRequest = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(713688)),
c = i(n(690294)),
u = n(635589),
d = n(857121);

function p(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
var h = HSApp.Util.Core.define("".concat("hsw.plugin.walldecoration", ".req")),
f = t.DecorateRequest = function(e) {

    function t(e, n) {

        var i,
        o = arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2];
        return (0, a.default)(this, t),
        (i = p(this, t))._materialMeta = void 0,
        i._faces = void 0,
        i._PaintService = void 0,
        i._leftBottomStart = void 0,
        i._materialMeta = e,
        i._faces = n,
        i._leftBottomStart = o,
        i._PaintService = HSApp.PaintPluginHelper.Util.PaintService,
        i
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "onCommit",
        value: function() {

            var e, n, i, a, o;
            this._paintFaces(this._faces), (e = t, n = "onCommit", i = this, a = 3, o = (0, s.default)((0, l.default)(1 & a ? e.prototype : e), n, i), 2 & a  &&  "function"  ==  typeof o ? function(e) {

                return o.apply(i, e)
            } : o)([]);
        var r = HSApp.App.getApp();
        r.cmdManager  &&  r.cmdManager.current  &&  r.cmdManager.current.type   == =  HSFPConstants.CommandType.Decoration  &&  r.cmdManager.complete(r.cmdManager.current)
    }
}, {

key: "_paintFaces",
value: function(e) {

    var t = this,
    n = this._materialMeta,
    i = u.HSCore.Material.Util.getMaterialData(n);
    e.forEach((function(e) {

        var a = u.HSCore.Paint.PaintsUtil.getMaterial(e, void 0);
        if (t._isValidNewMaterial(a, i)) {

            if (n  &&  n.contentType.isTypeOf(u.HSCatalog.ContentTypeEnum.Wallwrap)  &&  t._firstLoadUpdateMaterial(e, i), t._PaintService.normalPaint(e, i), t._leftBottomStart) HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.resetPavingOptionToLeftBottom(e);
            e.dirtyMaterial()
        }
}))
}
}, {

key: "_isValidNewMaterial",
value: function(e, t) {

    if (!t  ||  !t.seekId) return !1;
    if (!e.mixpaint  ||  0   == =  e.mixpaint.mixPave.regions.length) return !0;
    var n = e.mixpaint.mixPave,
    i = n.getUniqueRegion(),
    a = n.regions[0].pattern.patternUnits[0].materials[0];
    return !(!i  ||  a.seekId   == =  t.seekId)
}
}, {

key: "_firstLoadUpdateMaterial",
value: function(e, t) {

    if (void 0  ! ==   e  &&  void 0  ! ==   t) {

        var n = d.MathService.ins.getBoxFromPath(e.rawPath2d),
        i = n.max.x - n.min.x,
        a = n.max.y - n.min.y;
        if (void 0  ! ==   t.tileSize_x  &&  void 0  ! ==   t.tileSize_y) {

            var o = 1 * t.tileSize_x / t.tileSize_y,
            r = i,
            l = i / o,
            s = a,
            c = a * o;
            l > a  ||  l   == =  a ? (t.tileSize_x = r, t.tileSize_y = l) : (t.tileSize_x = c, t.tileSize_y = s)
        }
}
}
}])
}(u.HSCore.Transaction.Common.StateRequest);
h.DecorateRequest = f
}

/**
 * Module: DrawRectangleGizmo
 * Original ID: 244869
 * Exports: DrawRectangleGizmo
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DrawRectangleGizmo = void 0;
var r = a(n(420799)),
o = a(n(684190)),
i = a(n(999944)),
s = a(n(126007)),
l = a(n(474653)),
u = a(n(713688)),
c = a(n(690294)),
d = n(815362),
p = n(518193),
f = n(526695),
g = n(492426),
h = n(635589);

function v(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}

function y(e, t, n, a) {

    var r = (0, u.default)((0, l.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(n, e)
    } : r
}
t.DrawRectangleGizmo = function(e) {

    function t() {

        var e;
        (0, o.default)(this, t);
        for (var n = arguments.length, a = new Array(n), r = 0; r < n; r++) a[r] = arguments[r];
        return (e = v(this, t, [].concat(a)))._lastPos = void 0,
        e._isPosValid = void 0,
        e
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "_getNormalTipKey",
        value: function() {

            return "slab_edit_sketch_draw_rectangle_tip"
        }
}, {

key: "updatePreview",
value: function() {

    var e, n;
    (y(t, "updatePreview", this, 3)([]), this._isCurrentPosValid()) ? null   == =  (e = this.previewElement)  ||  void 0   == =  e  ||  e.attr(g.Styles.previewPathStyle): null   == =  (n = this.previewElement)  ||  void 0   == =  n  ||  n.attr(g.Styles.invalidPreviewPathStyle)
}
}, {

key: "getPenIndicatorStyle",
value: function() {

    return this._isCurrentPosValid() ? y(t, "getPenIndicatorStyle", this, 3)([]) : g.Styles.intersectIndicatorStyle
}
}, {

key: "_isCurrentPosValid",
value: function() {

    return this._lastPos  &&  new d.Vector2(this.pos).equals(this._lastPos)  ||  (this._lastPos = this.pos, this._isPosValid = !f.Util.isPointInSideRootSlab(this.pos)), this._isPosValid
}
}, {

key: "updateInference",
value: function() {

    y(t, "updateInference", this, 3)([]);
    var e = this.cmd.sketch2dBuilder.getSketch();
    if (e) {

        var n = h.HSCore.Util.ExtraordinarySketch2d.getReferencePoints(e);
        n.push.apply(n, (0, r.default)(f.Util.getRootSlabReferencePoints())), this.inference.setCornerPoints(n)
    }
}
}])
}(p.HSApp.ExtraordinarySketch2d.Gizmo.DrawExRectangleGizmo)
}

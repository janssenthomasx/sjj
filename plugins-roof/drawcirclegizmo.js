/**
 * Module: DrawCircleGizmo
 * Original ID: 438312
 * Exports: DrawCircleGizmo
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DrawCircleGizmo = void 0;
var r = a(n(420799)),
o = a(n(684190)),
i = a(n(999944)),
s = a(n(126007)),
l = a(n(474653)),
u = a(n(713688)),
c = a(n(690294)),
d = n(815362),
p = n(518193),
f = n(492426),
g = n(526695);

function h(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, v() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function v() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (v = function() {

    return !!e
})()
}

function m(e, t, n, a) {

    var r = (0, u.default)((0, l.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(n, e)
    } : r
}
t.DrawCircleGizmo = function(e) {

    function t() {

        var e;
        (0, o.default)(this, t);
        for (var n = arguments.length, a = new Array(n), r = 0; r < n; r++) a[r] = arguments[r];
        return (e = h(this, t, [].concat(a)))._lastPos = void 0,
        e._isPosValid = void 0,
        e
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "_getNormalTipKey",
        value: function() {

            return "slab_edit_sketch_draw_circle_tip"
        }
}, {

key: "updatePreview",
value: function() {

    if (this.isPreview) {

        if (this.path  &&  2   == =  this.path.length) {

            this._isCurrentPosValid() ? this.previewElement.attr(f.Styles.previewPathStyle) : this.previewElement.attr(f.Styles.invalidPreviewPathStyle);
            var e = this.canvas,
            t = e.modelPointToCanvas(this.path[0]),
            n = e.modelPointToCanvas(this.path[1]);
            this.previewElement.center(t.x, t.y), this.previewElement.radius(HSCore.Util.Math.Vec2.distance(t, n)), this.previewElement.show()
        }
} else this.previewElement.hide()
}
}, {

key: "getPenIndicatorStyle",
value: function() {

    return this._isCurrentPosValid() ? m(t, "getPenIndicatorStyle", this, 3)([]) : f.Styles.intersectIndicatorStyle
}
}, {

key: "_isCurrentPosValid",
value: function() {

    return this._lastPos  &&  new d.Vector2(this.pos).equals(this._lastPos)  ||  (this._lastPos = this.pos, this._isPosValid = !g.Util.isPointInSideRootSlab(this.pos)), this._isPosValid
}
}, {

key: "updateInference",
value: function() {

    m(t, "updateInference", this, 3)([]);
    var e = this.cmd.sketch2dBuilder.getSketch();
    if (e) {

        var n = HSCore.Util.ExtraordinarySketch2d.getReferencePoints(e);
        n.push.apply(n, (0, r.default)(g.Util.getRootSlabReferencePoints())), this.inference.setCornerPoints(n)
    }
}
}])
}(p.HSApp.ExtraordinarySketch2d.Gizmo.DrawExCircleGizmo)
}

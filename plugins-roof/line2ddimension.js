/**
 * Module: Line2dDimension
 * Original ID: 495143
 * Exports: Line2dDimension
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Line2dDimension = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(713688)),
u = a(n(690294)),
c = n(518193),
d = n(815362),
p = n(526695);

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
t.Line2dDimension = function(e) {

    function t() {

        return (0, r.default)(this, t),
        f(this, t, arguments)
    }
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "_updatePositionDimension",
        value: function(e) {

            var n, a, r, o, i;
            if ((n = t, a = "_updatePositionDimension", r = this, o = 3, i = (0, l.default)((0, s.default)(1 & o ? n.prototype : n), a, r), 2 & o  &&  "function"  ==  typeof i ? function(e) {

                return i.apply(r, e)
            } : i)([e]), this.positionNearResult) {

            var u = this.sketchBuilder.getSketch();
            if (0  ==  u.background.regions.length) return;
            var c = new d.Loop(u.background.regions[0].outer);
            d.MathAlg.PositionJudge.ptToLoop(new d.Vector2(this.positionNearResult.to), c, p.outdoorTolerance).type  ! ==   d.MathAlg.PtLoopPositonType.IN  &&  (this.positionDimension.hide(), this.positionDimension.draw())
        }
}
}])
}(c.HSApp.ExtraordinarySketch2d.Gizmo.Line2dDimension)
}

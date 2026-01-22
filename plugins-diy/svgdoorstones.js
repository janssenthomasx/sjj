/**
 * Module: SvgDoorStones
 * Original ID: 121873
 * Exports: SvgDoorStones
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SvgDoorStones = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = n(635589),
d = n(183542),
u = n(804042),
p = n(812962),
g = n(234274);

function f(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}
t.SvgDoorStones = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = f(this, t, [e, n]))._openings = void 0,
        a._svgDoorStones = void 0,
        a._node = void 0,
        a._openings = [],
        a._node = n.layers().openings,
        a._svgDoorStones = [],
        a
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "build",
        value: function() {

            var e = this,
            t = [];
            this._app.floorplan.scene.activeLayer.forEachOpening((function(n) {

                if (e.isItemValid(n)  &&  (n instanceof c.HSCore.Model.Opening  &&  n.getDoorStoneFace())) {

                    t.push(n);
                    var a = new u.SvgDoorStone(e._app, e._ctx, n);
                    a.build(), e._svgDoorStones.push(a)
                }
        })), this._openings = t
}
}, {

key: "draw",
value: function() {

    if (this._openings.length  &&  (this._svgDoorStones.forEach((function(e) {

        e.draw()
    })), this._ctx._withPaint)) {

    var e = this._app.floorplan.scene.activeLayer;
    this._drawDoorStonesCapture(e)
}
}
}, {

key: "_drawDoorStonesCapture",
value: function(e) {

    var t = HSApp.View.SVG.PixiGroupTypeEnum,
    n = new p.MixPaintCapture(e).getCapture([t.DoorStone]);
    if (n) {

        var a = {

            unitScale: this.unitScale(),
            image: n.capture,
            box2d: n.modelBox,
            svgContext: this._ctx,
            svgNode: this._node
        };
    (new g.SvgCommon).drawImage(a)
}
}
}])
}(d.SvgBase)
}

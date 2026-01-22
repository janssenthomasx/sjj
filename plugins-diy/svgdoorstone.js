/**
 * Module: SvgDoorStone
 * Original ID: 804042
 * Exports: SvgDoorStone
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SvgDoorStone = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = n(183542),
d = n(19982);

function u(e, t, n) {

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
t.SvgDoorStone = function(e) {

    function t(e, n, a) {

        var i;
        return (0, o.default)(this, t),
        (i = u(this, t, [e, n]))._opening = a,
        i._svgPaints = void 0,
        i._svgPaints = void 0,
        i
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "build",
        value: function() {

            if (this._ctx._withPaint) {

                var e = this._opening.getDoorStoneFace();
                if (e) {

                    var t = e.rawGeometry.outer;
                    this._svgPaints = new d.SvgPaints(this._app, this._ctx, e, t, []), this._svgPaints.build()
                }
        }
}
}, {

key: "draw",
value: function() {

    this._ctx._withPaint  &&  this._svgPaints.draw()
}
}])
}(c.SvgBase)
}

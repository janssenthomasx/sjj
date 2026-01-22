/**
 * Module: IMarkerType
 * Original ID: 444387
 * Exports: MarkerItem, IMarkerType
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MarkerItem = t.IMarkerType = void 0;
var a = o(n(416996)),
i = o(n(684190)),
r = o(n(999944)),
l = o(n(866687)),
s = n(815362),
c = n(185445),
u = t.IMarkerType = function(e) {

    return e.Dimension = "dimensionMarker",
    e.DimensionShadow = "dimensionShadowMarker",
    e
}({
});
t.MarkerItem = function() {

    return (0, r.default)((function e(t) {

        var n = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : u.Dimension;
        (0, i.default)(this, e), this.context = t, this.node = void 0;
        var o = n + t.node.id,
        a = t.node.getElementById(o);
        if (a) this.node = a.instance;
        else {

            var r = n   == =  u.Dimension,
            l = r ? 1 : .6,
            s = r ? "#60646F" : "#f3f3f3",
            c = {

                x: 8,
                y: 8
            },
        d = 8 * l,
        p = 4 * l,
        g = 40 / 180 * Math.PI,
        m = Math.sin(g) * p,
        h = Math.cos(g) * p,
        f = "M8, ".concat(c.x - d, " L8, ").concat(c.x + d, " M").concat(c.x - m, ", ").concat(c.y - h, " L").concat(c.x + m, ", ").concat(c.y + h);
        this.node = t.defs().marker(16, 16, (function(e) {

            e.path(f).stroke(s)
        })), this.node.id(o)
}
}), [{

    key: "setCurve",
    value: function(e) {

        var t = [e.getStartPt(), e.getMidPt()].map(c.toSvgPoint),
        n = (0, a.default)(t, 2),
        o = n[0],
        i = n[1],
        r = s.Vector2.X().angleTo(new s.Vector2(i.x - o.x, i.y - o.y)) / Math.PI * 180;
        r > 90  &&  r < 270  &&  (r  +=  180);
        var u = 1 / this.context.getScaleFactor(),
        d = (new l.default.Matrix).scale(u, u, i.x, i.y).translate(0, -16);
        this.attr({

            x: i.x,
            y: i.y,
            transform: d
        }), this.node.text((1e3 * e.getLength()).toFixed())
}
}, {

key: "getNode",
value: function() {

    return this.node
}
}, {

key: "attr",
value: function(e) {

    return this.node.attr(e), this
}
}, {

key: "show",
value: function() {

    this.node.show()
}
}, {

key: "hide",
value: function() {

    this.node.hide()
}
}, {

key: "dispose",
value: function() {

    this.node.remove()
}
}])
}()
}

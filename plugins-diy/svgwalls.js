/**
 * Module: SvgWalls
 * Original ID: 126802
 * Exports: SvgWalls
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SvgWalls = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = n(183542),
d = n(157475);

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
t.SvgWalls = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = u(this, t, [e, n]))._bearwalls = void 0,
        a._loadbearing = void 0,
        a._bearwalls = [],
        a
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "build",
        value: function() {

            var e = this;
            this._app.floorplan.scene.activeLayer.forEachWall((function(t) {

                e._bearwalls.push(t)
            }))
    }
}, {

key: "draw",
value: function() {

    var e = this,
    t = this._ctx.pageSetting();
    this._loadbearing = this._ctx.layers().loadbearings;
    var n = this._ctx.getWallsMask();
    this._bearwalls.forEach((function(a) {

        if (a.crossPath  &&  a.crossPath.length) {

            var o = d.Util.loop2SVG(a.crossPath, e.unitScale());
            e._loadbearing.path(o).id("".concat(a.ID)).fill(t.wall.loadBearingColor).stroke({

                width: t.room.edgeWidth,
                color: t.room.edgeWidth
            }).maskWith(n)
    }
}))
}
}])
}(c.SvgBase)
}

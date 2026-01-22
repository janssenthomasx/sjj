/**
 * Module: SvgBuilderPave
 * Original ID: 706354
 * Exports: SvgBuilderPave
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SvgBuilderPave = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = n(183542),
d = n(165174),
u = n(414201),
p = n(20015),
g = n(823500),
f = n(126802),
h = n(917412);

function m(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, y() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function y() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (y = function() {

    return !!e
})()
}
t.SvgBuilderPave = function(e) {

    function t() {

        return (0, o.default)(this, t),
        m(this, t, arguments)
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "build",
        value: function(e) {

            var t = this,
            n = this._app,
            a = new c.SvgPaveContext(e);
            this._svgoutline = new c.SvgOutline(n, a), this._svg.push(this._svgoutline), this._svg.push(new p.SvgRooms(n, a, e)), this._svg.push(new d.SvgOpenings(n, a)), this._svg.push(new u.SvgCornerWindows(n, a)), this._svg.push(new g.SvgEmptyEntry(n, a)), this._svg.push(new f.SvgWalls(n, a));
            var o = this._svg.map((function(e) {

                return e.export()
            }));
        return Promise.all(o).then((function() {

            return t._position = a.getPositionInfo(), a.context().node.outerHTML
        }))
}
}])
}(h.SvgBuilder)
}

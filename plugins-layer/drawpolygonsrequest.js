/**
 * Module: DrawPolygonsRequest
 * Original ID: 386316
 * Exports: DrawPolygonsRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DrawPolygonsRequest = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
u = i(n(690294)),
c = n(518193),
d = n(635589);

function p(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}
t.DrawPolygonsRequest = function(e) {

    function t(e, n) {

        var i;
        return (0, a.default)(this, t),
        (i = p(this, t, [e, n])).sketch2dBuilder = e,
        i._regions.forEach((function(e) {

            e.topo = "-1_".concat(d.HSCore.Model.LayerSketch2dBuilder.HoleTopoTag)
        })),
    i
}
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "doRequest",
        value: function() {

            var e, n, i, a, r;
            (e = t, n = "doRequest", i = this, a = 3, r = (0, l.default)((0, s.default)(1 & a ? e.prototype : e), n, i), 2 & a  &&  "function"  ==  typeof r ? function(e) {

                return r.apply(i, e)
            } : r)([]), this.sketch2dBuilder.updateLayer()
    }
}])
}(c.HSApp.ExtraordinarySketch2d.Request.ExDrawLinesRequest)
}

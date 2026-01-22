/**
 * Module: DrawPolygonsRequest
 * Original ID: 523832
 * Exports: DrawPolygonsRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DrawPolygonsRequest = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(713688)),
u = a(n(690294)),
c = n(518193),
d = n(635589);

function p(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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

        var a;
        return (0, r.default)(this, t),
        (a = p(this, t, [e, n])).sketch2dBuilder = e,
        a._regions.forEach((function(e) {

            e.topo = "-1_".concat(d.HSCore.Model.OutdoorDrawingSketch2dBuilder.FaceTopoTag)
        })),
    a
}
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "doRequest",
        value: function() {

            var e, n, a, r, o;
            (e = t, n = "doRequest", a = this, r = 3, o = (0, l.default)((0, s.default)(1 & r ? e.prototype : e), n, a), 2 & r  &&  "function"  ==  typeof o ? function(e) {

                return o.apply(a, e)
            } : o)([]), this.sketch2dBuilder.updateAppendix()
    }
}])
}(c.HSApp.ExtraordinarySketch2d.Request.ExDrawLinesRequest)
}

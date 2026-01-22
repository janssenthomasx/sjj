/**
 * Module: DrawPolygonsRequest
 * Original ID: 449818
 * Exports: DrawPolygonsRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DrawPolygonsRequest = void 0;
var r = a(n(797560)),
o = a(n(684190)),
i = a(n(999944)),
s = a(n(126007)),
l = a(n(474653)),
u = a(n(713688)),
c = a(n(690294)),
d = n(518193),
p = n(635589);

function f(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var a = Object.getOwnPropertySymbols(e);
        t  &&  (a = a.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, a)
}
return n
}

function g(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
t.DrawPolygonsRequest = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = g(this, t, [e, n])).sketch2dBuilder = e,
        a._regions.forEach((function(e) {

            e.topo = "-1_".concat(p.HSCore.Model.RoofsDrawingSketch2dBuilder.RegionTopoTag)
        })),
    a
}
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "doRequest",
        value: function() {

            var e, n, a, r, o;
            (e = t, n = "doRequest", a = this, r = 3, o = (0, u.default)((0, l.default)(1 & r ? e.prototype : e), n, a), 2 & r  &&  "function"  ==  typeof o ? function(e) {

                return o.apply(a, e)
            } : o)([]), this.sketch2dBuilder.updateAppendix(), this._addRoofDrawingRegion()
    }
}, {

key: "_addRoofDrawingRegion",
value: function() {

    var e = this.sketch2dBuilder.getSketch();
    if (1   == =  e.faces.length) {

        var t = new p.HSCore.Model.RoofDrawingRegion;
        t.setSketch(function(e) {

            for (var t = 1; t < arguments.length; t++) {

                var n = null  !=  arguments[t] ? arguments[t] : {
                };
            t % 2 ? f(Object(n), !0).forEach((function(t) {

                (0, r.default)(e, t, n[t])
            })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : f(Object(n)).forEach((function(t) {

            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
        }))
}
return e
}({
}, e));
var n = d.HSApp.App.getApp().floorplan.scene.activeLayer.roofsDrawing;
n  &&  n.addChild(t)
}
}
}])
}(d.HSApp.ExtraordinarySketch2d.Request.ExDrawLinesRequest)
}

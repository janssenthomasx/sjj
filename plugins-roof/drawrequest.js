/**
 * Module: DrawRequest
 * Original ID: 58215
 * Exports: DrawRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DrawRequest = void 0;
var r = a(n(797560)),
o = a(n(684190)),
i = a(n(999944)),
s = a(n(126007)),
l = a(n(474653)),
u = a(n(690294)),
c = n(518193),
d = n(635589);

function p(e, t) {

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

function f(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
t.DrawRequest = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = f(this, t, [e, n])).sketch2dBuilder = void 0,
        a.sketch2dBuilder = e,
        a
    }
return (0, u.default)(t, e),
(0, i.default)(t, [{

        key: "doRequest",
        value: function() {

            var e = [{

                    outer: this._curves,
                    holes: [],
                    topo: "-1_".concat(d.HSCore.Model.RoofsDrawingSketch2dBuilder.RegionTopoTag)
                }];
        this.sketch2dBuilder.addRegions(e), this.sketch2dBuilder.updateAppendix(), this._addRoofDrawingRegion()
    }
}, {

key: "_addRoofDrawingRegion",
value: function() {

    var e = this.sketch2dBuilder.getSketch();
    if (1   == =  e.faces.length) {

        var t = new d.HSCore.Model.RoofDrawingRegion;
        t.setSketch(function(e) {

            for (var t = 1; t < arguments.length; t++) {

                var n = null  !=  arguments[t] ? arguments[t] : {
                };
            t % 2 ? p(Object(n), !0).forEach((function(t) {

                (0, r.default)(e, t, n[t])
            })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : p(Object(n)).forEach((function(t) {

            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
        }))
}
return e
}({
}, e));
var n = c.HSApp.App.getApp().floorplan.scene.activeLayer.roofsDrawing;
n  &&  n.addChild(t)
}
}
}])
}(c.HSApp.ExtraordinarySketch2d.Request.ExtraordinaryDrawRequest)
}

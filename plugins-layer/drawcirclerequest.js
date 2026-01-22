/**
 * Module: DrawCircleRequest
 * Original ID: 227245
 * Exports: SlabEditDrawRequest, DrawRegularPolygonRequest, DrawRectangleRequest, DrawCircleRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SlabEditDrawRequest = t.DrawRegularPolygonRequest = t.DrawRectangleRequest = t.DrawCircleRequest = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
u = n(518193),
c = n(635589);

function d(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
var f = t.SlabEditDrawRequest = function(e) {

    function t(e, n) {

        var i;
        return (0, a.default)(this, t),
        (i = d(this, t, [e, n])).sketch2dBuilder = void 0,
        i.sketch2dBuilder = e,
        i
    }
return (0, l.default)(t, e),
(0, r.default)(t, [{

        key: "doRequest",
        value: function() {

            var e = [{

                    outer: this._curves,
                    holes: [],
                    topo: "-1_".concat(c.HSCore.Model.LayerSketch2dBuilder.HoleTopoTag)
                }];
        this.sketch2dBuilder.addRegions(e), this.sketch2dBuilder.updateLayer()
    }
}])
}(u.HSApp.ExtraordinarySketch2d.Request.ExtraordinaryDrawRequest);
t.DrawRectangleRequest = function(e) {

    function t() {

        return (0, a.default)(this, t),
        d(this, t, arguments)
    }
return (0, l.default)(t, e),
(0, r.default)(t)
}(f),
t.DrawCircleRequest = function(e) {

    function t() {

        return (0, a.default)(this, t),
        d(this, t, arguments)
    }
return (0, l.default)(t, e),
(0, r.default)(t)
}(f),
t.DrawRegularPolygonRequest = function(e) {

    function t() {

        return (0, a.default)(this, t),
        d(this, t, arguments)
    }
return (0, l.default)(t, e),
(0, r.default)(t)
}(f)
}

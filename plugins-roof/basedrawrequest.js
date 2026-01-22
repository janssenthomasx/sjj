/**
 * Module: BaseDrawRequest
 * Original ID: 580273
 * Exports: DrawRegularPolygonRequest, DrawRectangleRequest, DrawCircleRequest, BaseDrawRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DrawRegularPolygonRequest = t.DrawRectangleRequest = t.DrawCircleRequest = t.BaseDrawRequest = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(690294)),
u = n(635589),
c = n(518193);

function d(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
var f = t.BaseDrawRequest = function(e) {

    function t() {

        return (0, r.default)(this, t),
        d(this, t, arguments)
    }
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "doRequest",
        value: function() {

            var e = this,
            t = [{

                    outer: this._curves,
                    holes: [],
                    topo: "-1_".concat(u.HSCore.Model.OutdoorDrawingSketch2dBuilder.DrawFaceTopoTag)
                }],
        n = t.map((function(t) {

            return {

                outer: t.outer.map((function(t) {

                    return e._cloneExCurve(t)
                })),
            holes: t.holes.map((function(t) {

                return t.map((function(t) {

                    return e._cloneExCurve(t)
                }))
        })),
    topo: t.topo
}
}));
this.sketch2dBuilder.addRegions(t), this.sketch2dBuilder.updateAppendix({

    drawRegions: n
})
}
}, {

key: "_cloneExCurve",
value: function(e) {

    return {

        curve: e.curve.clone(),
        topo: e.topo
    }
}
}])
}(c.HSApp.ExtraordinarySketch2d.Request.ExtraordinaryDrawRequest);
t.DrawRectangleRequest = function(e) {

    function t() {

        return (0, r.default)(this, t),
        d(this, t, arguments)
    }
return (0, l.default)(t, e),
(0, o.default)(t)
}(f),
t.DrawCircleRequest = function(e) {

    function t() {

        return (0, r.default)(this, t),
        d(this, t, arguments)
    }
return (0, l.default)(t, e),
(0, o.default)(t)
}(f),
t.DrawRegularPolygonRequest = function(e) {

    function t() {

        return (0, r.default)(this, t),
        d(this, t, arguments)
    }
return (0, l.default)(t, e),
(0, o.default)(t)
}(f)
}

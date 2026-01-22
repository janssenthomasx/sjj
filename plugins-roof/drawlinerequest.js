/**
 * Module: DrawLineRequest
 * Original ID: 201124
 * Exports: DrawLineRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DrawLineRequest = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(690294)),
u = n(635589);

function c(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
t.DrawLineRequest = function(e) {

    function t(e, n) {

        var a;
        return (0, r.default)(this, t),
        (a = c(this, t, [e, []])).sketch2dBuilder = void 0,
        a._regions = void 0,
        a.sketch2dBuilder = e,
        a._regions = n.map((function(e) {

            return {

                outer: e.outer.map((function(e) {

                    return {

                        curve: e
                    }
            })),
        holes: e.holes.map((function(e) {

            return e.map((function(e) {

                return {

                    curve: e
                }
        }))
})),
topo: "-1_".concat(u.HSCore.Model.OutdoorDrawingSketch2dBuilder.FaceTopoTag)
}
})),
a
}
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "doRequest",
        value: function() {

            this.sketch2dBuilder.addRegions(this._regions), this.sketch2dBuilder.updateAppendix()
        }
}])
}(HSApp.ExtraordinarySketch2d.Request.ExtraordinaryDrawRequest)
}

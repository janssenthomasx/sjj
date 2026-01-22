/**
 * Module: CmdDrawRegularPolygon
 * Original ID: 365109
 * Exports: CmdDrawRegularPolygon
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdDrawRegularPolygon = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(690294)),
u = n(518193),
c = n(495918);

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
t.CmdDrawRegularPolygon = function(e) {

    function t() {

        return (0, r.default)(this, t),
        d(this, t, arguments)
    }
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "_create2DGizmo",
        value: function(e) {

            return new c.DrawRegularPolygonGizmo(e.context, e.displayLayers.temp, this)
        }
}, {

key: "_createRequest",
value: function(e) {

    return this.context.transManager.createRequest(HSFPConstants.RequestType.OutdoorDrawing.DrawRegularPolygon, [this.sketch2dBuilder, e])
}
}, {

key: "getDescription",
value: function() {

    return "外部区域绘制-添加多边形区域"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.OutdoorDrawing
}
}])
}(u.HSApp.ExtraordinarySketch2d.Cmd.CmdDrawExRegularPolygon)
}

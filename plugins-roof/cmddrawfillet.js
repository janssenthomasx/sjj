/**
 * Module: CmdDrawFillet
 * Original ID: 545507
 * Exports: CmdDrawFillet
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdDrawFillet = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(690294)),
u = n(518193),
c = n(8232);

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
t.CmdDrawFillet = function(e) {

    function t() {

        return (0, r.default)(this, t),
        d(this, t, arguments)
    }
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "_create2DGizmo",
        value: function(e) {

            return new c.DrawFilletGizmo(e.context, e.displayLayers.temp, this, this._sketchBuilder)
        }
}, {

key: "_createRequest",
value: function(e, t) {

    return this.context.transManager.createRequest(HSFPConstants.RequestType.OutdoorDrawing.DrawFillet, [this._sketchBuilder, e, t])
}
}, {

key: "getDescription",
value: function() {

    return "外部区域绘制-倒角"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.OutdoorDrawing
}
}])
}(u.HSApp.ExtraordinarySketch2d.Cmd.CmdDrawFillet)
}

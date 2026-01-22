/**
 * Module: CmdMoveCurve
 * Original ID: 633105
 * Exports: CmdMoveCurve
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdMoveCurve = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(690294)),
u = n(518193);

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
t.CmdMoveCurve = function(e) {

    function t() {

        return (0, r.default)(this, t),
        c(this, t, arguments)
    }
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "_createRequest",
        value: function(e) {

            return this.context.transManager.createRequest(HSFPConstants.RequestType.OutdoorDrawing.MoveCurve, e)
        }
}, {

key: "getDescription",
value: function() {

    return "外部区域绘制-移动边"
}
}, {

key: "_getToposInvalidTip",
value: function() {

    return ResourceManager.getString("plugin_outdoor_drawing_topos_invalid")
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.OutdoorDrawing
}
}])
}(u.HSApp.ExtraordinarySketch2d.Cmd.CmdMoveCurve)
}

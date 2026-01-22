/**
 * Module: CmdDrawRectangle
 * Original ID: 241338
 * Exports: CmdDrawRectangle
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdDrawRectangle = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
u = n(518193),
c = n(535117);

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
t.CmdDrawRectangle = function(e) {

    function t() {

        return (0, a.default)(this, t),
        d(this, t, arguments)
    }
return (0, l.default)(t, e),
(0, r.default)(t, [{

        key: "_create2DGizmo",
        value: function(e) {

            return new c.DrawRectangleGizmo(e.context, e.displayLayers.temp, this)
        }
}, {

key: "_createRequest",
value: function(e) {

    return this.context.transManager.createRequest(HSFPConstants.RequestType.SlabEdit.DrawRectangle, [this.sketch2dBuilder, e])
}
}, {

key: "getDescription",
value: function() {

    return "楼板编辑添加矩形洞"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.SlabEdit
}
}])
}(u.HSApp.ExtraordinarySketch2d.Cmd.CmdDrawExRectangle)
}

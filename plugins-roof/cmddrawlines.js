/**
 * Module: CmdDrawLines
 * Original ID: 84580
 * Exports: CmdDrawLines
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdDrawLines = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(713688)),
u = a(n(690294)),
c = n(518193),
d = n(61829);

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
t.CmdDrawLines = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = p(this, t, [e])).sketch2dBuilder = e,
        n
    }
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "_create2DGizmo",
        value: function(e) {

            return new d.DrawLines(e.context, e.displayLayers.temp, this, !1)
        }
}, {

key: "onReceive",
value: function(e, n) {

    if ("keydown"   == =  e) {

        if (n.keyCode   == =  c.HSApp.Util.Keyboard.KeyCodes.ESC) return this.gizmo  &&  this.gizmo.onESC(n), !0
    } else if ("click"   == =  e) {

    if (n.event  &&  2   == =  n.event.button) return this.gizmo  &&  this.gizmo.onESC(), !0
} else if ("gizmo.completeSinglePath"   == =  e) {

var a = n.paths;
if (a.length > 0) {

    var r = this._createRequest(a),
    o = this.context.transManager;
    r  &&  o.commit(r), this.gizmo.reset(), this.showToast(a)
}
return !0
}
return (i = t, u = "onReceive", d = this, p = 3, f = (0, l.default)((0, s.default)(1 & p ? i.prototype : i), u, d), 2 & p  &&  "function"  ==  typeof f ? function(e) {

    return f.apply(d, e)
} : f)([e, n]);
var i, u, d, p, f
}
}, {

key: "_createRequest",
value: function(e) {

    return this.context.transManager.createRequest(HSFPConstants.RequestType.OutdoorDrawing.DrawLines, [this.sketch2dBuilder, e])
}
}, {

key: "getDescription",
value: function() {

    return "外部区域绘制-划线"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.RoofsDrawing
}
}])
}(c.HSApp.ExtraordinarySketch2d.Cmd.CmdDrawExLines)
}

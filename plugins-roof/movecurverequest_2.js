/**
 * Module: MoveCurveRequest
 * Original ID: 203390
 * Exports: MoveCurveRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MoveCurveRequest = void 0;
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
t.MoveCurveRequest = function(e) {

    function t() {

        return (0, r.default)(this, t),
        c(this, t, arguments)
    }
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "getFilterFaceTopoTag",
        value: function() {

            return HSCore.Model.RoofsDrawingSketch2dBuilder.RegionTopoTag
        }
}, {

key: "isValid",
value: function() {

    var e = this._edge.curve;
    if (e instanceof HSCore.Model.ExtraordinaryLine2d  ||  e instanceof HSCore.Model.ExtraordinaryCircleArc2d) {

        var t = HSCore.Util.ExtraordinarySketch2d.getAllEdgesFromSketchData(this._sketchdata);
        if (!u.HSApp.ExtraordinarySketch2d.Util.isWireValidByEdges(this._clonedChangedSketchdata, t, t.some((function(e) {

            return e.isBackground
        })) ? void 0 : this.getFilterFaceTopoTag())) return this._sketchInteractor.dirty({

        type: HSCore.Model.EntityEventType.Geometry
    }), !1
}
return !0
}
}])
}(u.HSApp.ExtraordinarySketch2d.Request.MoveCurveRequest)
}

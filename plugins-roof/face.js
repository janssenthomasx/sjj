/**
 * Module: Face
 * Original ID: 987475
 * Exports: Face
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Face = void 0;
var r = a(n(420799)),
o = a(n(684190)),
i = a(n(999944)),
s = a(n(126007)),
l = a(n(474653)),
u = a(n(713688)),
c = a(n(690294)),
d = n(518193),
p = n(635589);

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
t.Face = function(e) {

    function t(e, n, a, r) {

        return (0, o.default)(this, t),
        f(this, t, [e, n, a, r, new h(r, e)])
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "_createPolygonElement",
        value: function(e) {

            var t = this.context;
            return {

                polygon: this.entity.srcModel.topos.includes(p.HSCore.Model.OutdoorDrawingSketch2dBuilder.FaceTopoTag) ? t.path(e).attr(this.polygonStyle.normal) : t.path(e).attr(this.polygonStyle.transparent),
                mask: t.path(e).attr(this.maskStyle.transparent)
            }
    }
}, {

key: "_updatePolygonStyle",
value: function() {

    var e = this.entity;
    if (e.srcModel.topos.includes(p.HSCore.Model.OutdoorDrawingSketch2dBuilder.FaceTopoTag)) {

        var t = this.element[0];
        e.isFlagOn(p.HSCore.Model.EntityFlagEnum.selected) ? t.attr(this.polygonStyle.selected) : e.isFlagOn(p.HSCore.Model.ExSketchFlagEnum.hoverOn) ? t.attr(this.polygonStyle.hover) : t.attr(this.polygonStyle.normal)
    }
}
}, {

key: "polygonStyle",
get: function() {

    return this._polygonStyle  ||  (this._polygonStyle = {

        transparent: {

            "stroke-width": 0,
            fill: "#EDF1E8",
            opacity: 1,
            "vector-effect": "non-scaling-stroke"
        },
    normal: {

        "stroke-width": 0,
        fill: "#EDF1E8",
        opacity: 1,
        "vector-effect": "non-scaling-stroke"
    },
selected: {

    "stroke-width": 0,
    stroke: "#396EFE",
    fill: "#fff",
    opacity: 0,
    "vector-effect": "non-scaling-stroke"
},
hover: {

    "stroke-width": 0,
    stroke: "#3DFFF2",
    fill: "#fff",
    opacity: 0,
    "vector-effect": "non-scaling-stroke"
}
}), this._polygonStyle
}
}, {

key: "onFlagChanged",
value: function(e) {

    var n, a, r, o, i;
    (n = t, a = "onFlagChanged", r = this, o = 3, i = (0, u.default)((0, l.default)(1 & o ? n.prototype : n), a, r), 2 & o  &&  "function"  ==  typeof i ? function(e) {

        return i.apply(r, e)
    } : i)([e]), this._syncPointsFlag(e)
}
}, {

key: "_syncPointsFlag",
value: function(e) {

    var t = this.entity;
    if (!t.srcModel.topos.length  &&  (e   == =  p.HSCore.Model.ExSketchFlagEnum.hoverOn  ||  e   == =  p.HSCore.Model.EntityFlagEnum.selected)) {

        var n = t.sketch,
        a = 0;
        e   == =  p.HSCore.Model.EntityFlagEnum.selected ? a = p.HSCore.Model.ExSketchFlagEnum.selectedDriven : e   == =  p.HSCore.Model.ExSketchFlagEnum.hoverOn  &&  (a = p.HSCore.Model.ExSketchFlagEnum.hoverOnDriven);
        var o = t.isFlagOn(e),
        i = [t.srcModel],
        s = p.HSCore.Util.ExtraordinarySketch2d.getAllEdgesFromFaces(i),
        l = p.HSCore.Util.ExtraordinarySketch2d.getAllEdgesFromFaces(i, !0).filter((function(e) {

            return e.topos.includes("background")
        })),
    u = p.HSCore.Util.ExtraordinarySketch2d.getAllPointsFromEdges(l);
    s.push.apply(s, (0, r.default)(u)), s.map((function(e) {

        return n.findMapModel(e)
    })).forEach((function(e) {

    o ? e.setFlagOn(a, !0) : e.setFlagOff(a, !0)
}))
}
}
}])
}(d.HSApp.View.SVG.ExtraordinarySketch2d.Face2d);
var h = function(e) {

    function t() {

        return (0, o.default)(this, t),
        f(this, t, arguments)
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "_getMoveCmdType",
        value: function() {

            return HSFPConstants.CommandType.OutdoorDrawing.MoveFaces
        }
}])
}(d.HSApp.View.SVG.ExtraordinarySketch2d.Face2dController)
}

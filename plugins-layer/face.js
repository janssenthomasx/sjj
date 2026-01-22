/**
 * Module: Face
 * Original ID: 875874
 * Exports: Face
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Face = void 0;
var a = i(n(420799)),
r = i(n(684190)),
o = i(n(999944)),
s = i(n(126007)),
l = i(n(474653)),
u = i(n(713688)),
c = i(n(690294)),
d = n(518193),
p = n(635589);

function f(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}
t.Face = function(e) {

    function t() {

        return (0, r.default)(this, t),
        f(this, t, arguments)
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "_createPolygonElement",
        value: function(e) {

            var t = this.context;
            return {

                polygon: this.entity.srcModel.topos.includes(p.HSCore.Model.LayerSketch2dBuilder.HoleTopoTag) ? t.path(e).attr(this.polygonStyle.normal) : t.path(e).attr(this.polygonStyle.transparent),
                mask: t.path(e).attr(this.maskStyle.transparent)
            }
    }
}, {

key: "_updatePolygonStyle",
value: function() {

    var e = this.entity;
    if (e.srcModel.topos.includes(p.HSCore.Model.LayerSketch2dBuilder.HoleTopoTag)) {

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
            fill: "#ffffff",
            opacity: 0,
            "vector-effect": "non-scaling-stroke"
        },
    normal: {

        "stroke-width": 0,
        fill: "#ffffff",
        opacity: 0,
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

    var n, i, a, r, o;
    (n = t, i = "onFlagChanged", a = this, r = 3, o = (0, u.default)((0, l.default)(1 & r ? n.prototype : n), i, a), 2 & r  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(a, e)
    } : o)([e]), this._syncPointsFlag(e)
}
}, {

key: "_syncPointsFlag",
value: function(e) {

    var t = this.entity;
    if (!t.srcModel.topos.length  &&  (e   == =  p.HSCore.Model.ExSketchFlagEnum.hoverOn  ||  e   == =  p.HSCore.Model.EntityFlagEnum.selected)) {

        var n = t.sketch,
        i = 0;
        e   == =  p.HSCore.Model.EntityFlagEnum.selected ? i = p.HSCore.Model.ExSketchFlagEnum.selectedDriven : e   == =  p.HSCore.Model.ExSketchFlagEnum.hoverOn  &&  (i = p.HSCore.Model.ExSketchFlagEnum.hoverOnDriven);
        var r = t.isFlagOn(e),
        o = [t.srcModel],
        s = p.HSCore.Util.ExtraordinarySketch2d.getAllEdgesFromFaces(o),
        l = p.HSCore.Util.ExtraordinarySketch2d.getAllEdgesFromFaces(o, !0).filter((function(e) {

            return e.topos.includes("background")
        })),
    u = p.HSCore.Util.ExtraordinarySketch2d.getAllPointsFromEdges(l);
    s.push.apply(s, (0, a.default)(u)), s.map((function(e) {

        return n.findMapModel(e)
    })).forEach((function(e) {

    r ? e.setFlagOn(i, !0) : e.setFlagOff(i, !0)
}))
}
}
}])
}(d.HSApp.View.SVG.ExtraordinarySketch2d.Face2d)
}

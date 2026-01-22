/**
 * Module: Face
 * Original ID: 184862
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
p = n(635589),
f = n(127085);

function g(e, t, n) {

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

function v(e, t, n, a) {

    var r = (0, u.default)((0, l.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(n, e)
    } : r
}
t.Face = function(e) {

    function t(e, n, a, r) {

        var i;
        (0, o.default)(this, t),
        (i = g(this, t, [e, n, a, r]))._title = void 0,
        i._titleStyle = void 0,
        i._refreshShowDimensionTimerId = void 0;
        var s = i.context.hscanvas;
        return i.signalHook.listen(s.signalViewBoxChanged, i._onViewBoxChanged),
        i
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "_onViewBoxChanged",
        value: function(e) {

            var t, n = this;
            e  &&  !e.data.scaleChanged  ||  (this._refreshShowDimensionTimerId  &&  clearTimeout(this._refreshShowDimensionTimerId), null   == =  (t = this._title)  ||  void 0   == =  t  ||  t.hide(), this._refreshShowDimensionTimerId = setTimeout((function() {

                var e;
                null   == =  (e = n._title)  ||  void 0   == =  e  ||  e.show(), n.dirtyGraph()
            }), 400))
    }
}, {

key: "_getCanvasChangeRatio",
value: function() {

    return 1 / this.context.getScaleFactor() / (this.context.application.is2DViewActive() ? 1 : 1.2)
}
}, {

key: "_createPath",
value: function() {

    v(t, "_createPath", this, 3)([]), this._title  ||  (this._title = this._createPolygonTitle()), this.group.appendChild(this._title)
}
}, {

key: "_updatePath",
value: function() {

    v(t, "_updatePath", this, 3)([])
}
}, {

key: "_createPolygonElement",
value: function(e) {

    var t = this.context;
    return {

        polygon: t.path(""),
        mask: t.path(e).attr(this.maskStyle.transparent)
    }
}
}, {

key: "_createPolygonTitle",
value: function() {

    var e = this.entity.srcModel.toMathPolygon(),
    t = null  ==  e ? void 0 : e.getLoops();
    if (null  !=  t  &&  t.length) {

        var n = t[0],
        a = this.canvas.modelPointToCanvas(n.getCentroidPoint()),
        r = this.context.text("");
        return r.attr(this.titleStyle.normal), r.attr({

            x: a.x,
            y: a.y
        }), r
}
return null
}
}, {

key: "onDraw",
value: function() {

    v(t, "onDraw", this, 3)([]), this._updateTileStyle()
}
}, {

key: "onCleanup",
value: function() {

    var e;
    v(t, "onCleanup", this, 3)([]), null   == =  (e = this._title)  ||  void 0   == =  e  ||  e.remove()
}
}, {

key: "_getBgColor",
value: function() {

    var e;
    return null  ! ==   (e = this.entity)  &&  void 0  ! ==   e  &&  e.canEdit() ? "#6211ff" : "#ffffff"
}
}, {

key: "_getStrokeColor",
value: function() {

    var e;
    return null  ! ==   (e = this.entity)  &&  void 0  ! ==   e  &&  e.canEdit() ? "#1c1c1c" : "#ffffff"
}
}, {

key: "_getNameByType",
value: function(e) {

    return e   == =  f.ENParamRoofType.Plane ? ResourceManager.getString("roof_type_flat") : e   == =  f.ENParamRoofType.Pitched ? ResourceManager.getString("roof_type_shed") : e   == =  f.ENParamRoofType.HerringBone ? ResourceManager.getString("roof_type_gable") : e   == =  f.ENParamRoofType.Hip ? ResourceManager.getString("roof_type_hip") : e   == =  f.ENParamRoofType.SaltBox ? ResourceManager.getString("roof_type_salt_box") : e   == =  f.ENParamRoofType.BoxGable ? ResourceManager.getString("roof_type_box_gable") : e   == =  f.ENParamRoofType.Pyramid ? ResourceManager.getString("roof_type_pyramid") : ResourceManager.getString("plugin_roofdrawing_set_roof_type")
}
}, {

key: "polygonStyle",
get: function() {

    var e = this._getBgColor();
    if (!this._polygonStyle  ||  e  ! ==   this._polygonStyle.normal.fill) {

        var t = this._getStrokeColor();
        this._polygonStyle = {

            transparent: {

                "stroke-width": 1,
                stroke: t,
                fill: e,
                opacity: .1,
                "vector-effect": "non-scaling-stroke"
            },
        normal: {

            "stroke-width": 1,
            stroke: t,
            fill: e,
            opacity: .1,
            "vector-effect": "non-scaling-stroke"
        },
    selected: {

        "stroke-width": 1,
        stroke: "#396efe",
        fill: "#135eff",
        opacity: .6,
        "vector-effect": "non-scaling-stroke"
    },
hover: {

    "stroke-width": 1,
    stroke: "#3DFFF2",
    fill: "#3DFFF2",
    opacity: .4,
    "vector-effect": "non-scaling-stroke"
}
}
}
return this._polygonStyle
}
}, {

key: "maskStyle",
get: function() {

    return this.polygonStyle
}
}, {

key: "titleStyle",
get: function() {

    return this._titleStyle  ||  (this._titleStyle = {

        normal: {

            "font-family": "PingFangSC-Medium",
            "alignment-baseline": "middle",
            "text-anchor": "middle",
            fill: "#33353B",
            stroke: "none",
            "font-weight": 600,
            "font-size": 12,
            "pointer-events": "none"
        },
    selected: {

        "font-family": "PingFangSC-Medium",
        "alignment-baseline": "middle",
        "text-anchor": "middle",
        fill: "#ffffff",
        stroke: "none",
        "font-weight": 600,
        "font-size": 12,
        "pointer-events": "none"
    }
}), this._titleStyle
}
}, {

key: "onFlagChanged",
value: function(e) {

    v(t, "onFlagChanged", this, 3)([e]), this._syncPointsFlag(e)
}
}, {

key: "onGeometryDirty",
value: function() {

    var e = this.entity.srcModel.toMathPolygon(),
    t = null  ==  e ? void 0 : e.getLoops();
    if (null  !=  t  &&  t.length) {

        var n, a = t[0],
        r = this.canvas.modelPointToCanvas(a.getCentroidPoint());
        null   == =  (n = this._title)  ||  void 0   == =  n  ||  n.attr({

            x: r.x,
            y: r.y
        })
}
}
}, {

key: "_updateTileStyle",
value: function() {

    var e, t = this.entity,
    n = this._title,
    a = t.isFlagOn(p.HSCore.Model.EntityFlagEnum.selected) ? this.titleStyle.selected : this.titleStyle.normal,
    r = this._getCanvasChangeRatio();
    n.attr(a), n.attr({

        "font-size": (a["font-size"]  ||  12) * r
    });
var o = this.entity.builder.sketchable,
i = this._getNameByType(null   == =  (e = o.roof)  ||  void 0   == =  e ? void 0 : e.parameters.roofType);
n.plain  &&  n.plain(i)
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
    s.push.apply(s, (0, r.default)(u));
    var c = [];
    s.forEach((function(e) {

        var t = n.findMapModel(e);
        t  &&  c.push(t)
    })), c.forEach((function(e) {

    e  &&  (o ? e.setFlagOn(a, !0) : e.setFlagOff(a, !0))
}))
}
}
}])
}(d.HSApp.View.SVG.ExtraordinarySketch2d.Face2d)
}

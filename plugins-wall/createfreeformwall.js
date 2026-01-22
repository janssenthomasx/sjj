/**
 * Module: CreateFreeformWall
 * Original ID: 655051
 * Exports: CreateFreeformWall
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CreateFreeformWall = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(713688)),
c = i(n(690294)),
u = n(815362),
d = n(635589);

function p(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
t.CreateFreeformWall = function(e) {

    function t(e, n, i) {

        var o;
        (0, a.default)(this, t),
        (o = p(this, t, [e, n, i, !1])).dimOffsetPixelLength = 15,
        o.alignmentLines = [],
        o.path = [],
        o.inference = new HSApp.View.SVG.PointInference(e),
        o.pathStyle = {

            "stroke-dasharray": "- ",
            stroke: "#4d9bd6"
        },
    o.invalidPathStyle = {

        "stroke-dasharray": "- ",
        stroke: "#FF0000"
    },
o.autowidthPathStyle = {

    fill: "#239f86",
    stroke: "#239f86",
    "fill-opacity": .4
},
o.previewStyle = {

    fill: "#4d9bd6",
    stroke: "#4d9bd6",
    "fill-opacity": .4
},
o.invalidPreviewStyle = {

    fill: "#ffacac",
    stroke: "#ffacac",
    "fill-opacity": .4
},
o.autowidthPreviewStyle = {

    fill: "#4fc9b0",
    stroke: "#4fc9b0",
    "fill-opacity": .4
},
o.curveDimension = o._createDimension("CurveDimension", e, n, i),
o.signalHook.listen(o.curveDimension.signalInputSwitching, o._setLineFocus),
o.signalHook.listen(o.curveDimension.signalValueChangeCommit, o._onCurveValueChangeCommit),
o.lengthDimension = o._createDimension("LinearDimension", e, n, i),
o.lengthDimension.updateState(o.lengthDimension.LinearDimensionStateEnum.editable, !0),
o._setLineFocus(),
o.lengthDimension.min = HSConstants.Constants.MIN_WALL_LENGTH,
o.lengthDimension.max = HSConstants.Constants.MAX_WALL_LENGTH,
o.signalHook.listen(o.lengthDimension.valueChanged, o._onLengthValueChanged).listen(o.lengthDimension.valueChanging, o._onLengthValueChanging).listen(o.lengthDimension.valueChangeCommit, o._onLengthValueChangeCommit).listen(o.lengthDimension.inputSwitching, o._setCurveFocus),
o.signalHook.listen(o.context.hscanvas.signalViewBoxChanged, o._onViewBoxChanged);
var r = HSApp.App.getApp();
return o.signalHook.listen(r.appSettings.signalValueChanged, o._onSettingChanged).listen(r.floorplan.signalUnderlayChanged, o._onBackgroundChanged),
o.isPreview = !1,
o.isTracing = !1,
o.isLocked = !1,
o.tracingPosition = void 0,
o.reset(),
o._currentWallWidth = o.context.document.lastWallWidth  ||  o.context.document.globalWallWidth,
o.isFlipping = !1,
o.pressCtrl = !1,
o.autoWallwidth = !0,
o.isAutoWallwidth = !1,
o
}
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "currentWallWidth",
        get: function() {

            return this._currentWallWidth
        },
    set: function(e) {

        this._currentWallWidth = e, this.context  &&  this.context.document  &&  (this.context.document.lastWallWidth = e)
    }
}, {

key: "_createDimension",
value: function(e, t, n, i) {

    return this.context.hscanvas.gizmoManager.createGizmoByName(e, t, n, i)
}
}, {

key: "reset",
value: function() {

    this.pos = void 0, this.tracingPosition = void 0, this.isTracing = !1, this.isPreview = !1, this.isLocked = !1, this.pressCtrl = !1, this.path = [], this._clearTrace(), this.resetWallWidth(), this.resetInference(), this.hideAlignmentLines(), this.hideDimension(), this.previewElement  &&  this.previewElement.attr({

        d: ""
    }).hide(), this.currentStroke  &&  this.currentStroke.attr({

    d: ""
}).hide(), this.horizontal  &&  this.horizontal.attr({

d: ""
}).hide(), this.tracingPath  &&  (this.tracingIndicator.hide(), this.tracingPath.hide()), this.pathElement  &&  this.updatePath(), this.enableUndoRedo()
}
}, {

key: "hideDimension",
value: function() {

    this.lengthDimension.updateState(this.lengthDimension.LinearDimensionStateEnum.focus, !1), this.lengthDimension.hide(), this.curveDimension.hide()
}
}, {

key: "_onViewBoxChanged",
value: function() {

    HSApp.App.getApp().cmdManager.current   == =  this.cmd  &&  this.draw()
}
}, {

key: "_onSettingChanged",
value: function(e) {

    "defaultGlobalWallWidth"   == =  e.data.fieldName  &&  (this.currentWallWidth = this.context.document.globalWallWidth, this.isPreview  &&  this.draw())
}
}, {

key: "resetWallWidth",
value: function() {

    this.previousWallWidth  &&  (this.currentWallWidth = this.previousWallWidth, HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.ContextualTools).refresh(), this.previousWallWidth = void 0, this.pressCtrl  ||  (this.isFlipping = !1, this.pressCtrl = !1), this.isAutoWallwidth = !1)
}
}, {

key: "_onBackgroundChanged",
value: function(e) {

    this.resetInference()
}
}, {

key: "resetInference",
value: function() {

    var e = [],
    t = HSApp.App.getApp().floorplan,
    n = t.scene.activeLayer;
    n.forEachWall((function(t) {

        d.HSCore.Util.Wall.isArcWall(t)  ||  e.push(t)
    })), n.prev  &&  n.prev.forEachWall((function(t) {

    d.HSCore.Util.Wall.isArcWall(t)  ||  e.push(t)
})), this.inference.setSnapWalls(e);
var i = t.scene.activeLayer.underlay;
null  !=  i  &&  i.show ? i.cadPoints  &&  i.cadPoints.length > 0  &&  this.inference.setSnapCADPoints(i.cadPoints.map(function(e) {

    var t = HSApp.View.SVG.Util.CanvasPointToModel(e);
    return t = d.HSCore.Model.Vertex.create(t.x, t.y)
}.bind(this))) : this.inference.setSnapCADPoints([]);
var a = this.inference.getLayerSlabSnapLines(n);
this.inference.setSnapLines(a);
var o = this.isCenterMode();
this.inference.enableWallAxes = o, this.inference.enableWallBorders = !o
}
}, {

key: "isCenterMode",
value: function() {

    return !this.cmd  ||  this.cmd.isCenterMode()
}
}, {

key: "updateInference",
value: function() {

    for (var e, t, n = [], i = this.path.length - 1; e < t; e++) {

        var a = this.path[e],
        o = [{

                x: a.x,
                y: a.y
            }, {

            x: a.x + 1,
            y: a.y
        }],
r = [{

        x: a.x,
        y: a.y
    }, {

    x: a.x,
    y: a.y + 1
}];
n.push(o, r)
}
if (i > 2)
for (e = 0, t = i - 2; e < t; e++) {

    var l = this.path[e],
    s = this.path[e + 1];
    n.push([{

            x: l.x,
            y: l.y
        }, {

        x: s.x,
        y: s.y
    }])
}
var c = HSApp.App.getApp().floorplan.scene.activeLayer;
n = n.concat(this.inference.getLayerSlabSnapLines(c)), this.inference.setSnapLines(n);
var u = this.isCenterMode();
this.inference.enableWallAxes = u, this.inference.enableWallBorders = !u
}
}, {

key: "_pickWall",
value: function(e) {

    var t = {
    },
n = this.context.document,
i = this.context.hscanvas.displayList;
n.scene.activeLayer.forEachWall((function(n) {

    if (2  ! ==   Object.keys(t).length  &&  n.isValid()  &&  !d.HSCore.Util.Wall.isArcWall(n)) {

        var a = i[n.ID];
        if (a  &&  a.geometry) {

            var o = a.geometry;
            o  &&  d.HSCore.Util.Math.isPointOnPolygon(e, o)  &&  (t[n.ID] = n)
        }
}
}));
var a = [];
for (var o in t) a.push(t[o]);
return a
}
}, {

key: "_buildCurrentStroke",
value: function() {

    var e = "",
    t = this.getCurrentStroke();
    return t  &&  (t = t.map((function(e) {

        return HSApp.View.SVG.Util.ModelPointToCanvas(e)
    })), e  +=  this._toSVGPath(t)), e
}
}, {

key: "_toSVGPath",
value: function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1],
    n = "M".concat(e.map((function(e) {

        return "".concat(Math.round(e.x), ", ").concat(Math.round(e.y))
    })).join(" L"));
return t  &&  (n = "".concat(n, "Z")), n
}
}, {

key: "getCurrentStroke",
value: function() {

    if (this.isPreview) return this.path.length > 1 ? [this.path[0], this.path[1]] : void 0
}
}, {

key: "isCrossWall",
value: function(e) {

    return !1
}
}, {

key: "isLastPointOnPath",
value: function() {

    var e = this.path.length;
    if (e < 4) return !1;
    for (var t = this.path[e - 1], n = 0, i = this.path.length - 3; n < i; n++) {

        var a = this.path[n],
        o = this.path[n + 1];
        if (d.HSCore.Util.Math.isPointInLineSegment(t, a, o)) return !0
    }
return !1
}
}, {

key: "_findLastLineCrossed",
value: function() {

    var e = this.path.length;
    if (!(e < 2))
    for (var t = [this.path[e - 2], this.path[e - 1]], n = 0, i = this.path.length - 3; n < i; n++) {

        var a = this.path[n],
        o = this.path[n + 1];
        if (d.HSCore.Util.Math.segmentSegmentIntersection(t[0], t[1], a, o)) return [a, o]
    }
}
}, {

key: "_findStrokeCrossed",
value: function() {

    var e = this.getCurrentStroke();
    if (e  &&  !(this.path.length < 2)  &&  !(this.path.length < 2))
    for (var t = 0, n = this.path.length - 2; t < n; t++) {

        var i = this.path[t],
        a = this.path[t + 1];
        if (d.HSCore.Util.Math.segmentSegmentIntersection(e[0], e[1], i, a)) return [i, a]
    }
}
}, {

key: "isCrossPath",
value: function(e) {

    var t = this._findStrokeCrossed(),
    n = !1;
    return t  &&  (n = d.HSCore.Util.Math.isPointInLineSegment(e[0], t[0], t[1])  ||  d.HSCore.Util.Math.isPointInLineSegment(e[1], t[0], t[1])), t  &&  !n
}
}, {

key: "isStrokeValid",
value: function() {

    var e = this.getCurrentStroke();
    if (!e) return !0;
    if (d.HSCore.Util.Math.getDistance(e[0], e[1]) < .001) return !1;
    if (this.isCrossPath(e)  ||  this.isCrossWall(e)) return !1;
    var t = this.path.length;
    if (t > 1) {

        var n = [this.path[t - 2], this.path[t - 1]],
        i = d.HSCore.Util.Math.lineLineAngle(e[1], e[0], n[0], n[1]);
        if (d.HSCore.Util.Math.Vec2.dot({

            x: n[1].x - n[0].x,
            y: n[1].y - n[0].y
        }, {

        x: e[1].x - e[0].x,
        y: e[1].y - e[0].y
    }) < 0  &&  i < 10) return !1
}
return !0
}
}, {

key: "onDraw",
value: function() {

    var e, t;
    this.updateInference();
    var n = this.context;
    if (this.element) {

        var i = this.drawing;
        if (!this.layer.hasChild(i))
        for (t = 0, e = this.element.length; t < e; ++t) this.layer.appendChild(this.element[t]);
        this.updateTracingPath(), this.updatePath(), this.updateStroke(), this.updateCircleIndicator(), this.updatePreview(), this.updateLengthDimension(), this.lengthDimension.draw(), this.updateAngleReference()
    } else {

    this.previewElement = n.path().attr(this.previewStyle).hide(), this.circleIndicator = n.circle(16).center(0, 0).attr({

        fill: "white",
        stroke: "black",
        "stroke-width": "1"
    }).hide();
var a = this.getShrinkRatio();
for (this.tracingIndicator = n.image(HSConstants.Resources.svgs.solidPoint, 28 * a, 28 * a).attr("pointer-events", "none").hide(), this.intersetionPointIndicator = n.image(HSConstants.Resources.svgs.intersectionPoint, 28 * a, 28 * a).attr("pointer-events", "none").hide(), this.solidPointIndicator = n.image(HSConstants.Resources.svgs.solidPoint, 28 * a, 28 * a).attr("pointer-events", "none").hide(), this.tracingPath = n.path().attr({

    "stroke-dasharray": "-",
    "stroke-width": 1,
    stroke: "#a9a9a9"
}).hide(), this.pathElement = n.path().attr(this.pathStyle), this.currentStroke = n.path().attr(this.pathStyle), this.horizontal = n.path().attr(this.pathStyle).attr({

stroke: "#545454"
}), this.element = [this.pathElement, this.currentStroke, this.horizontal, this.previewElement, this.circleIndicator, this.tracingIndicator, this.tracingPath, this.intersetionPointIndicator, this.solidPointIndicator], t = 0; t < 2; t++) {

var o = n.path().attr({

    "stroke-width": 1,
    stroke: "#ff521d"
}).hide();
this.alignmentLines.push(o), this.element.push(o)
}
for (t = 0, e = this.element.length; t < e; ++t) this.layer.appendChild(this.element[t]);
this.element.push(this.drawing), this.onDraw()
}
}
}, {

key: "updateAngleReference",
value: function() {

    if (this.curveDimension.active  ||  this.curveDimension.activate(), 2  ! ==   this.path.length) return this.horizontal.attr({

        d: ""
    }).hide(), void this.curveDimension.hide();
var e = this._getAngleData(this.path[0], this.path[1]),
t = e.curLine,
n = e.line,
i = e.angle,
a = t.getDirection();
if (a.isParallel(u.Vector2.X())  ||  a.isParallel(u.Vector2.Y())) return this.horizontal.attr({

    d: ""
}).hide(), void this.curveDimension.hide();
var o = u.Arc2d.makeArcByStartEndPoints(n.getStartPt(), n.getEndPt(), t.getEndPt(), n.getDirection().cross(a) > 0),
r = this._getModelExtendLength(o.getCenter(), o.getStartPt());
this.curveDimension.data = {

    curve: o,
    extend: r,
    value: i
}, this.curveDimension.show();
var l = [n.getStartPt(), n.getEndPt()].map((function(e) {

    return HSApp.View.SVG.Util.ModelPointToCanvas(e)
}));
this.horizontal.attr({

    d: this._toSVGPath(l)
}).show()
}
}, {

key: "_getAngleData",
value: function(e, t) {

    var n, i = new u.Line2d(e, t),
    a = i.getLength(),
    o = i.getDirection();
    return n = o.dot(u.Vector2.X()) > 0 ? new u.Line2d(i.getStartPt(), u.Vector2.X(a).add(i.getStartPt())) : new u.Line2d(i.getStartPt(), u.Vector2.X(-a).add(i.getStartPt())), {

        angle: (180 * o.angle(n.getDirection()) / Math.PI).toFixed(1),
        line: n,
        curLine: i
    }
}
}, {

key: "_computeWallPath",
value: function(e) {

    var t;
    if (!(this.path.length < 2)) {

        var n = .001;
        if (Math.abs(e) < n) return this.path.slice(0);
        for (var i = function(t) {

            var n = new d.HSCore.Util.Math.Vec2(t[1].x - t[0].x, t[1].y - t[0].y);
            return n.normalize(), (n = d.HSCore.Util.Math.Vec2.rotateAroundPoint(n, {

                x: 0,
                y: 0
            }, Math.PI / 2)).scale(e), [{

                x: t[0].x + n.x,
                y: t[0].y + n.y
            }, {

            x: t[1].x + n.x,
            y: t[1].y + n.y
        }]
}, a = [], o = 0, r = this.path.length - 1; o < r; o++) {

t = i([this.path[o], this.path[o + 1]]), a.push(t)
}
for (var l = a.length, s = [a[0][0]], c = 0; c < a.length - 1; c++) {

    t = a[c];
    var u = a[c + 1];
    if (d.HSCore.Util.Math.isParallel(t[0], t[1], u[0], u[1], n)) s.push(t[1]);
    else {

        var p = d.HSCore.Util.Math.lineLineIntersection(t[0], t[1], u[0], u[1]);
        p  &&  s.push(p)
    }
}
var g = this._findLastLineCrossed(),
h = void 0;
if (g) {

    var f = i(g),
    m = a[l - 1];
    h = d.HSCore.Util.Math.lineLineIntersection(f[0], f[1], m[0], m[1])
} else h = a[l - 1][1];
return h  &&  s.push(h), d.HSCore.Util.Math.isSamePoint(this.path[0], this.path[this.path.length - 1], n)  &&  (s[0].x = h.x, s[0].y = h.y), s
}
}
}, {

key: "_computeOffset",
value: function(e) {

    if (this.isCenterMode()) return 0;
    e = e  ||  this.originPos;
    var t = .5 * this.currentWallWidth;
    if (this.tracingPosition  &&  this.path.length > 1) {

        var n = {

            x: e.x - this.path[0].x,
            y: e.y - this.path[0].y
        },
    i = {

        x: this.tracingPosition.x - e.x,
        y: this.tracingPosition.y - e.y
    },
a = n.x * i.y - i.x * n.y;
GeLib.MathUtils.larger(a, 0)  &&  (t  *=  -1)
}
return this.isFlipping  &&  (t  *=  -1), t
}
}, {

key: "updatePreview",
value: function() {

    var e;
    if (this.isPreview  &&  this.path.length > 1  &&  !d.HSCore.Util.Math.isSamePoint(this.path[0], this.path[1])) {

        var t = this._computeOffset(),
        n = this._computeWallPath(t);
        if (n) {

            var i = {

                endType: d.HSCore.Util.Math.isSamePoint(n[0], n[n.length - 1], .001) ? d.HSCore.Util.Collision.EndType.closedLine : d.HSCore.Util.Collision.EndType.openButt,
                miterLimit: .001
            };
        e = d.HSCore.Util.Collision.OffsetPolygon([n], this.currentWallWidth / 2, i);
        var a = "";
        e.forEach((function(e) {

            var t = HSApp.View.SVG.Util.buildSvgPath(e);
            a  +=  t  +=  "Z"
        }), this), this.previewElement.attr({

        d: a
    }).show()
}
} else this.previewElement.attr({

d: ""
}).hide();
this.previewPaths = e
}
}, {

key: "updateTracingPath",
value: function() {

    if (this.isTracing) {

        var e = HSFPConstants.Constants.PIXEL_TO_M_FACTOR,
        t = 28 * this.getShrinkRatio();
        this.tracingIndicator.attr("x", Math.round(this.pos.x * e) - .5 * t), this.tracingIndicator.attr("y", Math.round(-this.pos.y * e) - .5 * t), this.tracingIndicator.width(t).height(t).show();
        var n = HSApp.View.SVG.Util.buildSvgPath([this._tracingPosition, this.pos]);
        this.tracingPath.attr({

            d: n
        }), this.tracingPath.show()
} else this.tracingIndicator.hide(), this.tracingPath.hide()
}
}, {

key: "updatePath",
value: function() {

    var e = HSApp.View.SVG.Util.buildSvgPath(this.path);
    this.pathElement.attr({

        d: e
    })
}
}, {

key: "updateStroke",
value: function() {

    if (this.isPreview) {

        var e = this._buildCurrentStroke();
        this.currentStroke.attr({

            d: e
        }).show(), this.isStrokeValid() ? this.isAutoWallwidth ? (this.previewElement.attr(this.autowidthPreviewStyle), this.currentStroke.attr(this.autowidthPathStyle)) : (this.previewElement.attr(this.previewStyle), this.currentStroke.attr(this.pathStyle)) : (this.previewElement.attr(this.invalidPreviewStyle), this.currentStroke.attr(this.invalidPathStyle))
} else this.currentStroke.attr({

d: ""
}).hide()
}
}, {

key: "_getCanvasChangeRatio",
value: function() {

    return 1 / this.context.getScaleFactor() / (this.context.application.is2DViewActive() ? 1 : 2)
}
}, {

key: "getShrinkRatio",
value: function() {

    var e = this._getCanvasChangeRatio();
    return Math.min(e, 1)
}
}, {

key: "updateCircleIndicator",
value: function() {

    this.circleIndicator.hide(), this.intersetionPointIndicator.hide(), this.solidPointIndicator.hide();
    var e = function(e) {

        for (var t = HSApp.View.SVG.Util.ModelPointToCanvas.bind(HSApp.View.SVG.Util), n = this.inference._snapCADPoints ? this.inference._snapCADPoints : [], i = n.length - 1; i  >=  0; i--) {

            var a = n[i];
            if (d.HSCore.Util.Math.isSamePoint(e, a, .001)) {

                if (this.autoWallwidth  &&  !this.isCenterMode()  &&  2   == =  this.path.length) {

                    var o = HSApp.App.getApp(),
                    r = t(new d.HSCore.Util.Math.Vec2(this.path[0].x, this.path[0].y)),
                    l = t(new d.HSCore.Util.Math.Vec2(this.path[1].x, this.path[1].y)),
                    s = HSApp.Util.Underlay.calculateWallWidth(o.floorplan.scene.activeLayer.underlay, r, l),
                    c = s.wallWidth;
                    if (c > 0) {

                        if (!this.pressCtrl) {

                            var u = s.perpendicularLine,
                            p = new d.HSCore.Util.Math.Vec2(u.x1, u.y1),
                            g = GeLib.LineUtils.isLeft2D(r, l, p);
                            GeLib.MathUtils.larger(g, 0)  &&  (this.isFlipping = !0)
                        }
                    return this.previousWallWidth  ||  (this.previousWallWidth = this.currentWallWidth), this.currentWallWidth = c, HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.ContextualTools).refresh(), this.isAutoWallwidth = !0, !0
                }
        }
    return this.resetWallWidth(), !0
}
}
return this.resetWallWidth(), !1
}.bind(this),
t = function(e) {

    var t = this.inference._snapWalls ? this.inference._snapWalls : [];
    if (t.length)
    for (var n, i = (n = this.isCenterMode() ? d.HSCore.Util.Wall.getAllWallsPoints(t) : HSApp.Util.Wall.getAllWallsPath(t)).length - 1; i  >=  0; i--) {

        var a = n[i];
        if (d.HSCore.Util.Math.isSamePoint(e, a, .001)) return !0
    }
return !1
}.bind(this),
n = HSFPConstants.Constants.PIXEL_TO_M_FACTOR,
i = this.getCurrentStroke(),
a = this.getShrinkRatio(),
o = 28 * a;
if (i) {

    var r = i[1];
    this.circleIndicator.attr("cx", Math.round(r.x * n)), this.circleIndicator.attr("cy", Math.round(-r.y * n));
    var l = this._pickWall(r);
    this.isStrokeValid()  &&  e(r) ? (this.circleIndicator.attr({

        fill: "#4fc9b0"
    }), this.circleIndicator.attr("r", 12)) : this.isStrokeValid()  &&  l.length > 0 ? (this.circleIndicator.attr("fill", "#fbb03b"), this.circleIndicator.attr("r", 12 * a), this.solidPointIndicator.attr("x", Math.round(r.x * n) - .5 * o), this.solidPointIndicator.attr("y", Math.round(-r.y * n) - .5 * o), this.solidPointIndicator.width(o).height(o).show()) : (this.circleIndicator.attr("fill", "white"), this.circleIndicator.attr("r", 8 * a)), this.circleIndicator.show()
} else this.pos  &&  e(this.pos) ? (this.circleIndicator.attr("cx", Math.round(this.pos.x * n)), this.circleIndicator.attr("cy", Math.round(-this.pos.y * n)), this.circleIndicator.attr({

fill: "#4fc9b0"
}), this.circleIndicator.attr("r", 12), this.circleIndicator.show()) : this.pos  &&  t(this.pos) ? (this.intersetionPointIndicator.attr("x", Math.round(this.pos.x * n) - .5 * o), this.intersetionPointIndicator.attr("y", Math.round(-this.pos.y * n) - .5 * o), this.intersetionPointIndicator.width(o).height(o).show()) : this.pos  &&  this._pickWall(this.pos).length > 0  &&  (this.solidPointIndicator.attr("x", Math.round(this.pos.x * n) - .5 * o), this.solidPointIndicator.attr("y", Math.round(-this.pos.y * n) - .5 * o), this.solidPointIndicator.width(o).height(o).show())
}
}, {

key: "_trace",
value: function(e) {

    var t = this;
    if (0   == =  t.path.length) {

        var n = e.point,
        i = e.indicateLines;
        e.targets;
        if ((n  ||  !(i.length < 1))  &&  (!this._tracingPosition  ||  !d.HSCore.Util.Math.isSamePoint(this._tracingPosition, this.pos, .001))) {

            (function(e, t) {

                var n = t  ||  [];
                if (n.length)
                for (var i, a = (i = this.isCenterMode() ? d.HSCore.Util.Wall.getAllWallsPoints(n) : HSApp.Util.Wall.getAllWallsPath(n)).length - 1; a  >=  0; a--) {

                    var o = i[a];
                    if (d.HSCore.Util.Math.isSamePoint(e, o, .001)) return !0
                }
            return !1
        }).bind(this);
    var a = i[0],
    o = i[1],
    r = n;
    if (!r  &&  !o) {

        var l = this.inference.getSnapWalls(),
        s = d.HSCore.Util.Wall.getAllWallsPoints(l),
        c = void 0,
        u = void 0;
        s.forEach((function(e) {

            var n = {

                x: e.x,
                y: e.y
            };
        if (d.HSCore.Util.Math.isPointInLine(n, a[0], a[1], .001)) {

            var i = d.HSCore.Util.Math.getDistance(t.pos, n);
            (!u  ||  u  &&  i  <=  u)  &&  (u = i, c = n)
        }
})), r = c
}
void 0  ! ==   this._tracingTimer  &&  clearTimeout(this._tracingTimer), r  &&  (this._tracingTimer = setTimeout((function() {

    t.isTracing = !0, t.isPreview = !0, t._tracingPosition = r, t.draw(), t._tracingTimer = void 0
}), 100))
}
}
}
}, {

key: "_clearTrace",
value: function() {

    void 0  ! ==   this._tracingTimer  &&  clearTimeout(this._tracingTimer), this.tracingPosition = this._tracingPosition, this._tracingPosition = void 0, this.isTracing = !1
}
}, {

key: "doSnapping",
value: function(e, t) {

    var n = {
    };
if (this.snapToOpening(e, n)) this._trace(n);
else if (this.inference.solve(e, n, t)) {

    var i = n.indicateLines;
    this.updateAlignmentLines(i), this._trace(n), n.offset  &&  (this.pos.x  +=  n.offset.x, this.pos.y  +=  n.offset.y)
} else {

if (2   == =  this.path.length) {

    var a = this._getAngleData(this.path[0], e).angle;
    if (a  <=  47  &&  a  >=  43) {

        var o = this.curveDimension.curve,
        r = this._getCurveEndPoint(o, 45);
        r  &&  (r = r.subtracted(o.getCenter()).normalized().multiplied(new u.Vector2(e).subtracted(this.path[0]).getLength()).added(this.path[0]), this.pos.x = r.x, this.pos.y = r.y)
    }
}
if (this.hideAlignmentLines(), !this._tracingPosition) return;
this._clearTrace(), this.hideDimension()
}
}
}, {

key: "snapToOpening",
value: function(e, t) {

    var n = !1;
    return this.context.application.floorplan.scene.activeLayer.forEachOpening((function(i) {

        if (i.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_opening)) {

            var a, o = i.getHost();
            a = o  &&  o.instanceOf(HSConstants.ModelClass.NgWall) ? o.width : this.context.document.globalWallWidth;
            var r = i.XTotalSize;
            [{

                    x: +r / 2,
                    y: +a / 2
                }, {

                x: -r / 2,
                y: +a / 2
            }, {

            x: +r / 2,
            y: -a / 2
        }, {

        x: -r / 2,
        y: -a / 2
    }].forEach((function(a) {

var o = new d.HSCore.Util.Math.Vec2(a.x, a.y);
o.rotateDegrees(360 - i.rotation), o = o.add(i), d.HSCore.Util.Math.isSamePoint(e, o, .1)  &&  (t.point = o, n = !0, this.pos.x = o.x, this.pos.y = o.y)
}), this)
}
}), this), n
}
}, {

key: "onMouseMove",
value: function(e, t, n) {

    if (!this.isLocked) {

        if (!this.isCenterMode()) {

            var i, a = ResourceManager.getString("livehint_flip_draw_wall"),
            o = t,
            r = n;
            if ((i = this.getCurrentStroke())  &&  i.length > 1) {

                var l = new d.HSCore.Util.Math.Vec2(i[1].x - i[0].x, i[1].y - i[0].y);
                l.normalize(), l.x < 0  &&  (o  -=  140), l.y < 0  &&  (r  +=  50), updateMouseTips(a, {

                    x: o,
                    y: r
                })
        }
}
var s, c = HSApp.View.SVG.Util.ScreenPointToModel([t, n], this.context),
u = new d.HSCore.Util.Math.Vec2(c[0], c[1]);
if (this.originPos = u.clone(), this.context.application.appSettings.orthoModeOn  &&  this.path.length > 1) {

    var p = this.path[this.path.length - 2],
    g = u.x - p.x,
    h = u.y - p.y;
    Math.abs(g)  >=  Math.abs(h) ? (u.x = p.x + g, u.y = p.y, s = {

        x: g  >=  0 ? 1 : -1,
        y: 0
    }) : (u.x = p.x, u.y = p.y + h, s = {

    x: 0,
    y: h  >=  0 ? 1 : -1
})
}
this.pos = u, e.ctrlKey  ||  this.doSnapping(this.pos, {

    orthoDir: s
}), 1  ==  this.path.length ? d.HSCore.Util.Math.isSamePoint(this.pos, this.path[0])  ||  this.path.push({

x: this.pos.x,
y: this.pos.y
}) : 2  ==  this.path.length  &&  (this.path.pop(), this.path.push({

x: this.pos.x,
y: this.pos.y
})), this.currentStroke.show(), this.draw()
}
}
}, {

key: "onMouseDown",
value: function(e, t, n) {

    updateMouseTips();
    var i = this,
    a = function() {

        i.isPreview = !0, i.hideAlignmentLines()
    },
o = function(e) {

    e ? (i.path.push({

        x: e.x,
        y: e.y
    }), i.currentStroke.hide()) : console.assert(!1, "invalid arg.")
};
if (0   == =  e.button  &&  function(e) {

    return 0   == =  e.button  &&  i.isStrokeValid()
}(e))
if (2   == =  this.path.length) {

    var r = this._pickWall(this.pos),
    l = this.pos,
    s = HSApp.PaintPluginHelper.Util.MixPaintUtil;
    s  &&  !s.disconnectFaceGroupWithPrompt(r, void 0, this.createWall.bind(this), this.pos)  &&  this.createWall(this.pos), this.pos = l, 0   == =  r.length  &&  (o(this.pos), a())
} else o(this.pos), a();
var c = HSApp.App.getApp();
i = this, 0   == =  this.path.length ? c.hotkey.unregisterHotkey("esc", (function() {

    i.cmd.onESC()
}), i.cmd.type) : 1   == =  this.path.length  &&  c.hotkey.registerHotkey("esc", (function() {

i.cmd.onESC()
}), i.cmd.type), this._clearTrace()
}
}, {

key: "onESC",
value: function() {

    var e = this.pos;
    updateMouseTips(), this.reset(), this.pos = e, HSApp.App.getApp().hotkey.unregisterHotkey("esc", (function() {

        this.cmd.onESC()
    }), this.cmd.type)
}
}, {

key: "hideAlignmentLines",
value: function() {

    for (var e = 0; e < this.alignmentLines.length; e++) {

        this.alignmentLines[e].hide()
    }
}
}, {

key: "updateAlignmentLines",
value: function(e) {

    this.hideAlignmentLines();
    for (var t = 0; t < this.alignmentLines.length; t++) {

        var n = this.alignmentLines[t];
        if (e.length > t) {

            var i = e[t],
            a = HSApp.View.SVG.Util.buildSvgPath(i);
            n.attr({

                d: a
            }), n.show()
    }
}
}
}, {

key: "onCleanup",
value: function() {

    var e, n, i, a, o;
    updateMouseTips(), this._clearTrace(), this.lengthDimension.hide(), this.lengthDimension.deactivate(), this.curveDimension.hide(), this.curveDimension.deactivate(), this.enableUndoRedo(), this.isCenterMode()  ||  LiveHint.hide(), this.resetWallWidth(), HSApp.App.getApp().hotkey.unregisterHotkey("esc", (function() {

        this.cmd.onESC()
    }), this.cmd.type), (e = t, n = "onCleanup", i = this, a = 3, o = (0, s.default)((0, l.default)(1 & a ? e.prototype : e), n, i), 2 & a  &&  "function"  ==  typeof o ? function(e) {

    return o.apply(i, e)
} : o)([])
}
}, {

key: "_getModelExtendLength",
value: function(e, t) {

    var n = HSApp.View.SVG.Util.ModelToScreenFactor(this.context),
    i = this.dimOffsetPixelLength / n,
    a = new u.Vector2(t).subtracted(e).normalized();
    return i * (Math.abs(a.y) + 1)
}
}, {

key: "updateLengthDimension",
value: function() {

    var e = void 0;
    if (!(e = this.isTracing ? [this._tracingPosition, this.pos] : this.getCurrentStroke())  ||  d.HSCore.Util.Math.getDistance(e[0], e[1]) < this.currentWallWidth  ||  !this.isPreview) this.hideDimension();
    else {

        var t = new d.HSCore.Util.Math.Vec2(e[1].x - e[0].x, e[1].y - e[0].y);
        t.normalize();
        var n = d.HSCore.Util.Math.Vec2.rotateAroundPoint(t, {

            x: 0,
            y: 0
        }, -Math.PI / 2),
    i = n.clone().scale(this._getModelExtendLength(e[0], e[1])),
    a = n.clone().scale(0),
    o = -d.HSCore.Util.Math.getAngleHorizontaleCCW(e[0], e[1]),
    r = d.HSCore.Util.Math.Vec2.fromCoordinate(e[0]),
    l = d.HSCore.Util.Math.Vec2.fromCoordinate(e[1]),
    s = d.HSCore.Util.Math.Vec2.lerp(r, l, .5);
    r.add(i), l.add(i), s.add(i).add(a);
    var c = this.lengthDimension;
    c.start = r, c.end = l, c.textPosition = s, c.rotation = o, this.lengthDimension.active  ||  this.lengthDimension.activate(), this._setLineFocus(), this.lengthDimension.show()
}
}
}, {

key: "_onLengthValueChanged",
value: function(e) {

    this.isTracing  ||  (this.isLocked = !0);
    var t = void 0;
    if (t = this.isTracing ? [this._tracingPosition, this.pos] : this.getCurrentStroke()) {

        var n = e.data.value;
        if (n  &&  !(Math.abs(n) < .001)) {

            var i = d.HSCore.Util.Math.Vec2.difference(t[1], t[0]);
            i.normalize(), i.scale(n), this.pos.x = t[0].x + i.x, this.pos.y = t[0].y + i.y, this.isPreview  &&  (this.path.pop(), this.path.push({

                x: this.pos.x,
                y: this.pos.y
            }))
    }
}
}
}, {

key: "_setLineFocus",
value: function() {

    this.lengthDimension.updateState(this.lengthDimension.LinearDimensionStateEnum.focus, !0), this.curveDimension.focus = !1, this.lengthDimension.draw()
}
}, {

key: "_setCurveFocus",
value: function() {

    this.lengthDimension.updateState(this.lengthDimension.LinearDimensionStateEnum.focus, !1), this.curveDimension.focus = !0, this.lengthDimension.draw()
}
}, {

key: "_onLengthValueChanging",
value: function(e) {

    this.isLocked = !1
}
}, {

key: "_onLengthValueChangeCommit",
value: function(e) {

    var t = e.data,
    n = t.commitType,
    i = t.value;
    if (n  ! ==   this.lengthDimension.LinearDimensionCommitTypeEnum.click)
    if (n  ! ==   this.lengthDimension.LinearDimensionCommitTypeEnum.tab) this._valueCommit();
    else if (2   == =  this.path.length) {

        var a = new u.Vector2(this.path[1]).subtracted(this.path[0]),
        o = new u.Vector2(this.path[0]).added(a.normalized().multiplied(i));
        o.equals(this.path[1], 1e-4)  ||  (this.pos = {

            x: o.x,
            y: o.y
        }, this.path.pop(), this.path.push({

        x: this.pos.x,
        y: this.pos.y
    }), this.draw())
}
}
}, {

key: "_valueCommit",
value: function() {

    if (this.isStrokeValid()) {

        if (this.isTracing) this.path.push({

            x: this.pos.x,
            y: this.pos.y
        }), this._clearTrace();
    else {

        var e = this._pickWall(this.pos),
        t = this.pos,
        n = this.isLocked;
        this.createWall(this.pos), this.hideAlignmentLines(), this.isPreview = !1, 0   == =  e.length  &&  n  &&  (this.isPreview = !0, this.pos = t, this.path.push({

            x: t.x,
            y: t.y
        }))
}
this.draw()
}
}
}, {

key: "_onCurveValueChangeCommit",
value: function(e) {

    if (2   == =  this.path.length) {

        var t = e.data,
        n = t.commitType,
        i = t.gizmo,
        a = t.value,
        o = this._getCurveEndPoint(i.curve, a);
        o  &&  !o.equals(this.path[1], 1e-4)  &&  (this.pos = {

            x: o.x,
            y: o.y
        }, this.path.pop(), this.path.push({

        x: this.pos.x,
        y: this.pos.y
    }), n   == =  HSApp.Util.Keyboard.KeyCodes.TAB ? this.draw() : n   == =  HSApp.Util.Keyboard.KeyCodes.ENTER  &&  (this.isLocked = !0, this._valueCommit()))
}
}
}, {

key: "_getCurveEndPoint",
value: function(e, t) {

    if (e instanceof u.Arc2d) return e.getStartPt().rotated(e.getCenter(), t * Math.PI / 180 * (e.isCCW() ? 1 : -1))
}
}, {

key: "wallFlipping",
value: function() {

    this.isCenterMode()  ||  (this.pressCtrl = !0, this.isFlipping = !this.isFlipping, this.draw())
}
}, {

key: "autoWallWidthToggle",
value: function() {

    this.isCenterMode()  ||  (this.autoWallwidth = !this.autoWallwidth, this.draw(), HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.ContextualTools).refresh())
}
}, {

key: "canCreateWall",
value: function() {

    if (this.path.length < 2) return !1;
    var e = this.path[this.path.length - 1];
    return this._pickWall(e).length > 0  ||  this.isLastPointOnPath()
}
}, {

key: "createWall",
value: function(e) {

    var t, n, i = this._computeOffset(e),
    a = this._computeWallPath(i);
    if (this.path.length > 1  &&  (t = this._pickWall(this.path[0]), n = this._pickWall(this.path[this.path.length - 1])), a  &&  i > 0) {

        a.reverse();
        var o = t;
        t = n, n = o
    }
var r = {

    wallPath: a,
    wallWidth: this.currentWallWidth,
    firstWall: t,
    lastWall: n
},
l = HSApp.App.getApp();
l.pluginManager.getPlugin(HSFPConstants.PluginType.LeftMenu).hideLeftMenu(), l.cmdManager.receive("gizmo.createwall", r)
}
}, {

key: "disableUndoRedo",
value: function() {

    var e = this.context.application;
    ["ctrl+z", "meta+z", "ctrl+y", "meta+y"].forEach((function(t) {

        e.hotkey.disable(t)
    }))
}
}, {

key: "enableUndoRedo",
value: function() {

    var e = this.context.application;
    ["ctrl+z", "meta+z", "ctrl+y", "meta+y"].forEach((function(t) {

        e.hotkey.enable(t)
    }))
}
}])
}(HSApp.View.SVG.Temp)
}

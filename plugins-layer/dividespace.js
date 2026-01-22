/**
 * Module: DivideSpace
 * Original ID: 702645
 * Exports: DivideSpace
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DivideSpace = void 0;
var r = i(n(684190)),
o = i(n(999944)),
s = i(n(126007)),
l = i(n(474653)),
u = i(n(713688)),
c = i(n(690294)),
d = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var r,
        o,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return s;
    if (r = t ? i : n) {

        if (r.has(e)) return r.get(e);
        r.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((o = (r = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (o.get  ||  o.set) ? r(s, l, o) : s[l] = e[l]);
return s
}(e, t)
}(n(815362));

function p(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return f(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? f(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var i = 0,
a = function() {
};
return {

    s: a,
    n: function() {

        return i  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[i++]
    }
},
e: function(e) {

    throw e
},
f: a
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var r,
o = !0,
s = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return o = e.done,
    e
},
e: function(e) {

    s = !0,
    r = e
},
f: function() {

    try {

        o  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw r
}
}
}
}

function f(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}

function h(e, t, n) {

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
var y = HSApp.View.SVG.Temp;
t.DivideSpace = function(e) {

    function t(e, n, i) {

        var a;
        (0, r.default)(this, t),
        (a = h(this, t, [e, n, i, !1])).alignmentLines = [],
        a.path = [],
        a.inference = new HSApp.View.SVG.PointInference(e),
        a.pathStyle = {

            "stroke-dasharray": "- ",
            "stroke-width": 2,
            stroke: "#4d9bd6"
        },
    a.invalidPathStyle = {

        "stroke-dasharray": "- ",
        "stroke-width": 3,
        stroke: "#FF0000"
    },
a.autowidthPathStyle = {

    fill: "#239f86",
    stroke: "#239f86",
    "fill-opacity": .4
},
a.previewStyle = {

    fill: "#4d9bd6",
    stroke: "#4d9bd6",
    "stroke-width": 3,
    "fill-opacity": .4
},
a.invalidPreviewStyle = {

    fill: "#ffacac",
    stroke: "#ffacac",
    "fill-opacity": .4
},
a.autowidthPreviewStyle = {

    fill: "#4fc9b0",
    stroke: "#4fc9b0",
    "fill-opacity": .4
},
a.lengthDimension = a._createLinearDimension(e, n, i),
a.lengthDimension.updateState(a.lengthDimension.LinearDimensionStateEnum.editable, !0),
a.lengthDimension.updateState(a.lengthDimension.LinearDimensionStateEnum.focus, !0),
a.lengthDimension.min = HSConstants.Constants.MIN_WALL_LENGTH,
a.lengthDimension.max = HSConstants.Constants.MAX_WALL_LENGTH,
a.signalHook.listen(a.lengthDimension.valueChanged, a._onLengthValueChanged).listen(a.lengthDimension.valueChanging, a._onLengthValueChanging).listen(a.lengthDimension.valueChangeCommit, a._onLengthValueChangeCommit);
var o = HSApp.App.getApp();
return a.signalHook.listen(o.floorplan.signalUnderlayChanged, a._onBackgroundChanged),
document.addEventListener("keydown", a.onDocumentKeyDown.bind(a)),
a.isPreview = !1,
a.isTracing = !1,
a.isLocked = !1,
a.tracingPosition = void 0,
a.reset(),
a.currentWallWidth = a.context.document.globalWallWidth,
a.isFlipping = !1,
a.pressCtrl = !1,
a.autoWallwidth = !0,
a.isAutoWallwidth = !1,
a
}
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "_createLinearDimension",
        value: function(e, t, n) {

            return this.context.hscanvas.gizmoManager.createGizmoByName("LinearDimension", e, t, n)
        }
}, {

key: "reset",
value: function() {

    this.pos = void 0, this.tracingPosition = void 0, this.isTracing = !1, this.isPreview = !1, this.isLocked = !1, this.pressCtrl = !1, this.path = [], this._clearTrace(), this.resetInference(), this.hideAlignmentLines(), this.lengthDimension.updateState(this.lengthDimension.LinearDimensionStateEnum.focus, !0), this.lengthDimension.hide(), this.lengthDimension.draw(), this.previewElement  &&  this.previewElement.attr({

        d: ""
    }).hide(), this.currentStroke  &&  this.currentStroke.attr({

    d: ""
}).hide(), this.tracingPath  &&  (this.tracingIndicator.hide(), this.tracingPath.hide()), this.pathElement  &&  this.updatePath(), this.enableUndoRedo()
}
}, {

key: "_onViewBoxChanged",
value: function() {

    HSApp.App.getApp().cmdManager.current   == =  this.cmd  &&  this.draw()
}
}, {

key: "_onBackgroundChanged",
value: function(e) {

    this.resetInference()
}
}, {

key: "resetInference",
value: function() {

    var e = HSApp.App.getApp().floorplan;
    this.inference.setSnapLines([]);
    var t = e.scene.activeLayer.underlay;
    null  !=  t  &&  t.show  &&  t.cadPoints  &&  t.cadPoints.length > 0 ? this.inference.setSnapCADPoints(t.cadPoints.map(function(e) {

        var t = HSApp.View.SVG.Util.CanvasPointToModel(e);
        return t = HSCore.Model.Vertex.create(t.x, t.y)
    }.bind(this))) : this.inference.setSnapCADPoints([])
}
}, {

key: "isCenterMode",
value: function() {

    return !0
}
}, {

key: "updateInference",
value: function() {

    var e, t = [],
    n = this.path.length - 1;
    if (n > 0  &&  !this.isOrthoMode) {

        var i = this.path[n - 1],
        a = [{

                x: i.x,
                y: i.y
            }, {

            x: i.x + 1,
            y: i.y
        }],
r = [{

        x: i.x,
        y: i.y
    }, {

    x: i.x,
    y: i.y + 1
}];
t.push(a, r)
}
if (n  >=  2  &&  !this.isOrthoMode)
for (e = 0; e < n - 1; e++) {

    var o = this.path[e],
    s = this.path[e + 1];
    t.push([{

            x: o.x,
            y: o.y
        }, {

        x: s.x,
        y: s.y
    }])
}
for (var l = this.loopPath, u = 0; u < l.length - 1; u++) {

    var c = l[u],
    d = l[u + 1],
    p = HSCore.Util.Math.isSamePoint(c, d);
    assert(!p, "Snap will not work with zero length line"), p  ||  t.push([c, d])
}
this.inference.setSnapLines(t)
}
}, {

key: "_buildCurrentStroke",
value: function() {

    var e = HSFPConstants.Constants.PIXEL_TO_M_FACTOR,
    t = "",
    n = this.getCurrentStroke();
    return n  &&  (t  +=  "M" + Math.round(n[0].x * e) + ", " + Math.round(-n[0].y * e), t  +=  "L" + Math.round(n[1].x * e) + ", " + Math.round(-n[1].y * e)), t
}
}, {

key: "getCurrentStroke",
value: function() {

    if (this.isPreview) {

        var e = this.path.length;
        return e > 1 ? [this.path[e - 2], this.path[e - 1]] : void 0
    }
}
}, {

key: "isLastPointInSide",
value: function() {

    var e = this.path.length,
    t = this.path[e - 1],
    n = this.loopPath;
    return HSCore.Util.Math.isPointInPolygon(t, n, !0)
}
}, {

key: "isLastPointOnPath",
value: function() {

    var e = this.path.length;
    if (e < 3) return !1;
    for (var t = this.path[e - 1], n = 0; n < e - 2; n++) {

        var i = this.path[n],
        a = this.path[n + 1];
        if (HSCore.Util.Math.isPointInLineSegment(t, i, a)) return !0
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
        r = this.path[n + 1];
        if (HSCore.Util.Math.segmentSegmentIntersection(t[0], t[1], a, r)) return [a, r]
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
        if (HSCore.Util.Math.segmentSegmentIntersection(e[0], e[1], i, a)) return [i, a]
    }
}
}, {

key: "isCrossPath",
value: function(e) {

    var t = this._findStrokeCrossed(),
    n = !1;
    return t  &&  (n = HSCore.Util.Math.isPointInLineSegment(e[0], t[0], t[1])  ||  HSCore.Util.Math.isPointInLineSegment(e[1], t[0], t[1])), t  &&  !n
}
}, {

key: "isStrokeValid",
value: function() {

    var e = this.getCurrentStroke();
    if (!e) return !0;
    if (HSCore.Util.Math.getDistance(e[0], e[1]) < .001) return !1;
    if (this.isCrossPath(e)  ||  this.isLastPointOnPath()  ||  !this.isLastPointInSide()) return !1;
    var t = this.path.length;
    if (t > 1) {

        var n = [this.path[t - 2], this.path[t - 1]],
        i = HSCore.Util.Math.lineLineAngle(e[1], e[0], n[0], n[1]);
        if (HSCore.Util.Math.Vec2.dot({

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

key: "setFloor",
value: function(e) {

    var t = this;
    this.entity = e;
    var n = this.entity.getUniqueParent();
    this.zValue = n.thickness / 2;
    var i = this.context.application.geometryManager.getGeometry(this.entity);
    i = HSCore.Util.Loop.cleanupLoopArray(i, HSCore.Util.Math.isSamePoint), this.loopPath = i.concat(i[0]);
    for (var a = [], r = 0; r < this.loopPath.length - 1; r++) {

        var o = this.loopPath[r],
        s = this.loopPath[r + 1],
        l = GeLib.LineUtils.toTHREELine3(o, s);
        a.push(l)
    }
this.lines = a, this.edgeLines = [], this.entity.outerLoop.forEachCoEdge((function(e) {

    if (!e.edge.isInnerEdge  &&  !HSCore.Util.Math.isSamePoint(e.from, e.to)) {

        var n = GeLib.LineUtils.toTHREELine3(e.from, e.to);
        n.edge = e.edge, t.edgeLines.push(n)
    }
})), this.draw()
}
}, {

key: "onCleanup",
value: function() {

    var e, n, i, a, r;
    this.lengthDimension.hide(), this.lengthDimension.deactivate(), this.enableUndoRedo(), this.isCenterMode()  ||  LiveHint.hide(), document.removeEventListener("keydown", this.onDocumentKeyDown.bind(this)), HSApp.App.getApp().hotkey.unregisterHotkey("esc", this.onESC.bind(this), this.cmd.type), (e = t, n = "onCleanup", i = this, a = 3, r = (0, u.default)((0, l.default)(1 & a ? e.prototype : e), n, i), 2 & a  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(i, e)
    } : r)([])
}
}, {

key: "_drawBackground",
value: function() {

    if (!this.background) {

        var e = this.context,
        t = this.getGridSize(),
        n = HSFPConstants.Constants.PIXEL_TO_M_FACTOR;
        this.background = e.rect(t.width * n, t.height * n).move(-t.width * n / 2, -t.height * n / 2).attr({

            fill: "#FFFFFF",
            stroke: "#ECECEC",
            opacity: .5
        })
}
}
}, {

key: "_drawHightlightFloor",
value: function() {

    var e = this;
    if (!this.floorElement  &&  this.loopPath) {

        var t = this.floorElement = this.context.group(),
        n = HSApp.View.SVG.Util.buildSvgPath(this.loopPath),
        i = this.context.path(n).attr({

            stroke: "#4A90E2",
            "stroke-width": "4px",
            "fill-opacity": .25,
            fill: "#4A90E2"
        });
    t.appendChild(i);
    var a = HSFPConstants.Constants.PIXEL_TO_M_FACTOR,
    r = {

        "fill-opacity": 1,
        fill: "white",
        "stroke-opacity": .9,
        "stroke-width": "1px"
    };
this.loopPath.forEach((function(n) {

    var i = a * n.x,
    o = -a * n.y,
    s = e.context.circle(18).center(i, o).attr(r);
    t.appendChild(s)
}));
var o = new HSApp.View.SVG.Events.Hook(this.floorElement, this.entity, this.context);
this._eventHooks.push(o)
}
}
}, {

key: "onDraw",
value: function() {

    var e;
    this.updateInference();
    var t = this.context;
    if (this.element) {

        var n = this.drawing;
        if (!this.layer.hasChild(n)) {

            e = 0;
            for (var i = this.element.length; e < i; ++e) this.layer.appendChild(this.element[e])
        }
    this.updateTracingPath(), this.updatePath(), this.updateStroke(), this.updateCircleIndicator(), this.updateLengthDimension(), this.lengthDimension.draw()
} else {

for (this._drawBackground(), this._drawHightlightFloor(), this.previewElement = t.group().hide(), this.circleIndicator = t.circle(16).center(0, 0).attr({

    fill: "white",
    stroke: "black",
    "stroke-width": "1"
}).hide(), this.tracingIndicator = t.circle(16).center(0, 0).attr({

stroke: "orange",
"stroke-width": "4"
}).hide(), this.tracingPath = t.path().attr({

"stroke-dasharray": "-",
"stroke-width": 1,
stroke: "#a9a9a9"
}).hide(), this.pathElement = t.path().attr(this.pathStyle), this.currentStroke = t.path().attr(this.pathStyle), this.element = [this.background, this.floorElement, this.pathElement, this.currentStroke, this.previewElement, this.circleIndicator, this.tracingIndicator, this.tracingPath], e = 0; e < 2; e++) {

var a = t.path().attr({

    "stroke-width": 1,
    stroke: "#ff521d"
}).hide();
this.alignmentLines.push(a), this.element.push(a)
}
this.element.push(this.drawing), this.onDraw()
}
}
}, {

key: "updatePickPoints",
value: function() {
}
}, {

key: "updateTracingPath",
value: function() {

    if (this.isTracing) {

        var e = HSFPConstants.Constants.PIXEL_TO_M_FACTOR;
        this.tracingIndicator.attr("cx", Math.round(this.pos.x * e)), this.tracingIndicator.attr("cy", Math.round(-this.pos.y * e)), this.tracingIndicator.show();
        var t = HSApp.View.SVG.Util.buildSvgPath([this._tracingPosition, this.pos]);
        this.tracingPath.attr({

            d: t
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

key: "updateCircleIndicator",
value: function() {

    this.circleIndicator.hide();
    var e = function(e) {

        for (var t = this.inference._snapCADPoints ? this.inference._snapCADPoints : [], n = t.length - 1; n  >=  0; n--) {

            var i = t[n];
            if (HSCore.Util.Math.isSamePoint(e, i, .001)) {

                if (this.autoWallwidth  &&  !this.isCenterMode()  &&  2   == =  this.path.length) {

                    var a = HSApp.App.getApp(),
                    r = HSApp.View.SVG.Util.ModelPointToCanvas(new HSCore.Util.Math.Vec2(this.path[0].x, this.path[0].y)),
                    o = HSApp.View.SVG.Util.ModelPointToCanvas(new HSCore.Util.Math.Vec2(this.path[1].x, this.path[1].y)),
                    s = HSApp.Util.Underlay.calculateWallWidth(a.floorplan.scene.activeLayer.underlay, r, o),
                    l = s.wallWidth;
                    if (l > 0) {

                        if (!this.pressCtrl) {

                            var u = s.perpendicularLine,
                            c = new HSCore.Util.Math.Vec2(u.x1, u.y1),
                            d = GeLib.LineUtils.isLeft2D(r, o, c);
                            GeLib.MathUtils.larger(d, 0)  &&  (this.isFlipping = !0)
                        }
                    return this.previousWallWidth  ||  (this.previousWallWidth = this.currentWallWidth), this.currentWallWidth = l, HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.ContextualTools).refresh(), this.isAutoWallwidth = !0, !0
                }
        }
    return !0
}
}
return !1
}.bind(this),
t = HSFPConstants.Constants.PIXEL_TO_M_FACTOR,
n = this.getCurrentStroke();
if (n) {

    var i = n[1],
    a = this._pickEdge(i);
    this.circleIndicator.attr("cx", Math.round(i.x * t)), this.circleIndicator.attr("cy", Math.round(-i.y * t)), this.isStrokeValid()  &&  e(i) ? (this.circleIndicator.attr({

        fill: "#4fc9b0"
    }), this.circleIndicator.attr("r", 12)) : this.isStrokeValid()  &&  a.length > 0 ? (this.circleIndicator.attr("fill", "#fbb03b"), this.circleIndicator.attr("r", 12)) : (this.circleIndicator.attr("fill", "white"), this.circleIndicator.attr("r", 8)), this.circleIndicator.show()
} else if (this.pos  &&  e(this.pos)) this.circleIndicator.attr("cx", Math.round(this.pos.x * t)), this.circleIndicator.attr("cy", Math.round(-this.pos.y * t)), this.circleIndicator.attr({

fill: "#4fc9b0"
}), this.circleIndicator.attr("r", 12), this.circleIndicator.show();
else if (!this.isTracing  &&  (this.path.length > 0  ||  this.pos)) {

    var r = this.path[this.path.length - 1]  ||  this.pos,
    o = this._pickEdge(r);
    o  &&  o.length > 0  &&  (this.circleIndicator.attr("cx", Math.round(this.pos.x * t)), this.circleIndicator.attr("cy", Math.round(-this.pos.y * t)), this.circleIndicator.attr({

        fill: "#4fc9b0"
    }), this.circleIndicator.attr("r", 12), this.circleIndicator.show())
}
}
}, {

key: "_pickEdge",
value: function(e) {

    var t = GeLib.VectorUtils.toTHREEVector3(e);
    t.z = this.zValue;
    var n, i = p(this.lines);
    try {

        for (i.s(); !(n = i.n()).done;) {

            var a = n.value;
            if (HSCore.Util.Math.isPointInLineSegment(t, a.start, a.end, .1)) {

                var r, o = this.edgeLines.map((function(e) {

                    return {

                        edgeLine: e,
                        dist: d.MathAlg.CalculateDistance.pointToCurve3d(t, e.edge.curve)
                    }
            }));
        o.sort((function(e, t) {

            return e.dist - t.dist
        }));
    var s = null   == =  (r = o[0])  ||  void 0   == =  r ? void 0 : r.edgeLine;
    if (s  &&  s.edge) return [{

            edge: s.edge
        }];
if (s  &&  s.wall) {

    var l = this.getPathToFloorEdge(e, s.wall);
    return l ? [{

            edge: l.destEdge,
            extraPath: l.path
        }] : []
}
}
}
} catch (e) {

i.e(e)
} finally {

i.f()
}
return []
}
}, {

key: "_trace",
value: function(e) {

    var t = this;
    if (!t.isTracing  &&  0   == =  t.path.length) {

        var n = e.point,
        i = e.indicateLines;
        if (n  ||  !(i.length  <=  1)) {

            var a = n  ||  HSCore.Util.Math.lineLineIntersection(i[0][0], i[0][1], i[1][0], i[1][1]);
            this._tracingPosition  &&  HSCore.Util.Math.isSamePoint(this._tracingPosition, this.pos, .001)  ||  (void 0  ! ==   this._tracingTimer  &&  clearTimeout(this._tracingTimer), this._tracingPosition = a, this._tracingTimer = setTimeout((function() {

                HSCore.Util.Math.isSamePoint(t._tracingPosition, t.pos, .001) ? (t.isTracing = !0, t.isPreview = !0, t.draw()) : t._tracingPosition = void 0, t._tracingTimer = void 0
            }), 500))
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
if (this.inference.solve(e, n, t)) {

    var i = n.indicateLines;
    this.updateAlignmentLines(i), this._trace(n), n.offset  &&  (this.pos.x  +=  n.offset.x, this.pos.y  +=  n.offset.y)
} else this.hideAlignmentLines()
}
}, {

key: "onMouseMove",
value: function(e, t, n) {

    if (!this.isLocked) {

        var i = HSApp.View.SVG.Util.ScreenPointToModel([t, n], this.context),
        a = new HSCore.Util.Math.Vec2(i[0], i[1]);
        this.originPos = a, this.updateCurrentPos(a.clone(), !e.ctrlKey), this.currentStroke.show(), this.draw()
    }
}
}, {

key: "updateCurrentPos",
value: function(e) {

    var t, n = !(arguments.length > 1  &&  void 0  ! ==   arguments[1])  ||  arguments[1];
    if (this.isOrthoMode  &&  this.path.length > 1) {

        var i = this.path[this.path.length - 2],
        a = e.x - i.x,
        r = e.y - i.y;
        Math.abs(a)  >=  Math.abs(r) ? (e.x = i.x + a, e.y = i.y, t = {

            x: a  >=  0 ? 1 : -1,
            y: 0
        }) : (e.x = i.x, e.y = i.y + r, t = {

        x: 0,
        y: r  >=  0 ? 1 : -1
    })
}
this.pos = e, n  &&  this.doSnapping(this.pos, {

    orthoDir: t
}), 1   == =  this.path.length ? HSCore.Util.Math.isSamePoint(this.pos, this.path[0])  ||  this.path.push({

x: this.pos.x,
y: this.pos.y
}) : this.path.length > 1  &&  (this.path.pop(), this.path.push({

x: this.pos.x,
y: this.pos.y
}))
}
}, {

key: "commitPath",
value: function() {

    var e = this.getDividingPath();
    if (e.length > 1) {

        var t, n, i = e[0],
        a = e[e.length - 1],
        r = this._pickEdge(i),
        o = this._pickEdge(a);
        if (r.length > 0  &&  o.length > 0) {

            var s = r[0],
            l = o[0];
            s.extraPath  &&  (t = s.extraPath.reverse()), l.extraPath  &&  (n = l.extraPath), i = t ? t[0] : e[0], a = n ? n[n.length - 1] : e[e.length - 1];
            var u = HSApp.Util.Edge.getClosestPointOnEdge(s.edge, new THREE.Vector3(i.x, i.y, this.zValue)),
            c = HSApp.Util.Edge.getClosestPointOnEdge(l.edge, new THREE.Vector3(a.x, a.y, this.zValue)),
            d = {

                path: e,
                startExtraPath: t,
                endExtraPath: n,
                firstEdges: r.map((function(e) {

                    return e.edge
                })),
            lastEdges: o.map((function(e) {

                return e.edge
            })),
        firstPointOnEdge: u,
        lastPointOnEdge: c
    };
return this.cmd.receive("gizmo.dividespace", d), void this.reset()
}
}
assert(!1, "error in commit path")
}
}, {

key: "getDividingPath",
value: function() {

    for (var e = this, t = HSCore.Util.Math.isSegmentsIncluded, n = !0, i = 0; n  &&  i < this.path.length - 1; i++) n = this.lines.some((function(n) {

        return t(n.start, n.end, e.path[i], e.path[i + 1])
    }));
return n ? [] : this.path.slice(i - 1)
}
}, {

key: "onCommitPoint",
value: function() {

    var e = this;

    function t(t) {

        e.path.push({

            x: t.x,
            y: t.y
        }), e.currentStroke.hide()
}
var n, i = this.getCurrentStroke();
i ? this._pickEdge(i[1]).length > 0  &&  !this._isAllPathSegmentsOnLines(this.path, this.lines) ? this.commitPath() : this.isStrokeValid()  &&  t(this.pos) : this.pos  &&  (n = this.pos, e._pickEdge(n).length > 0  &&  (t(this.pos), e.isPreview = !0, e.hideAlignmentLines()))
}
}, {

key: "_isAllPathSegmentsOnLines",
value: function(e, t) {

    if (!e  ||  !t  ||  e.length < 2) return !1;
    for (var n = HSCore.Util.Math.isSegmentsIncluded, i = !0, a = function(a) {

        i = t.some((function(t) {

            return n(t.start, t.end, e[a], e[a - 1])
        }))
}, r = e.length - 1; i  &&  r > 0; r--) a(r);
return i
}
}, {

key: "onMouseDown",
value: function(e, t, n) {

    0   == =  e.button  &&  this.onCommitPoint();
    var i = HSApp.App.getApp();
    0   == =  this.path.length ? i.hotkey.unregisterHotkey("esc", this.onESC.bind(this), this.cmd.type) : 1   == =  this.path.length  &&  i.hotkey.registerHotkey("esc", this.onESC.bind(this), this.cmd.type), this._clearTrace()
}
}, {

key: "onDocumentKeyDown",
value: function(e) {

    16   == =  e.keyCode  &&  (this.isOrthoMode = !this.isOrthoMode, this.updateCurrentPos(this.originPos.clone(), !e.ctrlKey), this.dirtyGraph())
}
}, {

key: "onESC",
value: function() {

    var e = this.pos;
    this.reset(), this.pos = e, HSApp.App.getApp().hotkey.unregisterHotkey("esc", this.onESC.bind(this), this.cmd.type)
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

key: "updateLengthDimension",
value: function() {

    var e = void 0;
    if (!(e = this.isTracing ? [this._tracingPosition, this.pos] : this.getCurrentStroke())  ||  HSCore.Util.Math.getDistance(e[0], e[1]) < this.currentWallWidth  ||  !this.isPreview) return this.lengthDimension.updateState(this.lengthDimension.LinearDimensionStateEnum.focus, !1), void this.lengthDimension.hide();
    var t = 15 / HSApp.View.SVG.Util.ModelToScreenFactor(this.context),
    n = new HSCore.Util.Math.Vec2(e[1].x - e[0].x, e[1].y - e[0].y);
    n.normalize();
    var i = Math.abs(n.y) + 1,
    a = HSCore.Util.Math.Vec2.rotateAroundPoint(n, {

        x: 0,
        y: 0
    }, -Math.PI / 2),
r = a.clone().scale(t * i),
o = a.clone().scale(0),
s = -HSCore.Util.Math.getAngleHorizontaleCCW(e[0], e[1]),
l = HSCore.Util.Math.Vec2.fromCoordinate(e[0]),
u = HSCore.Util.Math.Vec2.fromCoordinate(e[1]),
c = HSCore.Util.Math.Vec2.lerp(l, u, .5);
l.add(r), u.add(r), c.add(r).add(o);
var d = this.lengthDimension;
d.start = l, d.end = u, d.textPosition = c, d.rotation = s, this.lengthDimension.active  ||  this.lengthDimension.activate(), this.lengthDimension.updateState(this.lengthDimension.LinearDimensionStateEnum.focus, !0), this.lengthDimension.show()
}
}, {

key: "_onLengthValueChanged",
value: function(e) {

    this.isTracing  ||  (this.isLocked = !0);
    var t = void 0;
    if (t = this.isTracing ? [this._tracingPosition, this.pos] : this.getCurrentStroke()) {

        var n = e.data.value;
        if (n  &&  !(Math.abs(n) < .001)) {

            var i = HSCore.Util.Math.Vec2.difference(t[1], t[0]);
            i.normalize(), i.scale(n), this.pos.x = t[0].x + i.x, this.pos.y = t[0].y + i.y, this.isPreview  &&  (this.path.pop(), this.path.push({

                x: this.pos.x,
                y: this.pos.y
            }))
    }
}
}
}, {

key: "_onLengthValueChanging",
value: function(e) {

    this.isLocked = !1
}
}, {

key: "_onLengthValueChangeCommit",
value: function(e) {

    e.data.commitType  ! ==   this.lengthDimension.LinearDimensionCommitTypeEnum.click  &&  e.data.commitType  ! ==   this.lengthDimension.LinearDimensionCommitTypeEnum.tab  &&  this.isStrokeValid()  &&  (this.isTracing ? (this.path.push({

        x: this.pos.x,
        y: this.pos.y
    }), this._clearTrace()) : (this.onCommitPoint(), this.isLocked = !1), this.draw())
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
}(y)
}

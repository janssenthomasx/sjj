/**
 * Module: CreateOutdoorSpace
 * Original ID: 173524
 * Exports: CreateOutdoorSpace
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CreateOutdoorSpace = void 0;
var r = i(n(420799)),
o = i(n(684190)),
s = i(n(999944)),
l = i(n(126007)),
u = i(n(474653)),
c = i(n(713688)),
d = i(n(690294)),
p = h(n(815362)),
f = h(n(158960));

function h(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return (h = function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var r, o, s = {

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
})(e, t)
}

function g(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return y(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? y(e, t) : void 0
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

function y(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}

function v(e, t, n) {

    return t = (0, u.default)(t),
    (0, l.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, u.default)(e).constructor) : t.apply(e, n))
}

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}
t.CreateOutdoorSpace = function(e) {

    function t(e, n, i) {

        var a;
        (0, o.default)(this, t),
        (a = v(this, t, [e, n, i, !1])).dimOffsetPixelLength = 15,
        a._context = e,
        a.alignmentLines = [],
        a.path = [],
        a.tempEdges = [],
        a.tempEdgeId = 0,
        a.inference = new HSApp.View.SVG.PointInference(e),
        a.pathStyle = {

            stroke: "#444444",
            "stroke-width": "1px ",
            "vector-effect": "non-scaling-stroke"
        },
    a.invalidPathStyle = {

        "stroke-dasharray": "- ",
        stroke: "black"
    },
a.autowidthPathStyle = {

    fill: "#239f86",
    stroke: "#239f86",
    "fill-opacity": .4
},
a.previewStyle = {

    fill: "#4d9bd6",
    stroke: "#4d9bd6",
    "fill-opacity": .4,
    "vector-effect": "non-scaling-stroke"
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
a.signalHook.listen(a.lengthDimension.valueChanged, a._onLengthValueChanged).listen(a.lengthDimension.valueChanging, a._onLengthValueChanging).listen(a.lengthDimension.valueChangeCommit, a._onLengthValueChangeCommit),
a.signalHook.listen(a.context.hscanvas.signalViewBoxChanged, a._onViewBoxChanged);
var r = HSApp.App.getApp();
return a.signalHook.listen(r.appSettings.signalValueChanged, a._onSettingChanged).listen(r.floorplan.signalUnderlayChanged, a._onBackgroundChanged),
a.reset(),
a.currentWallWidth = a.context.document.globalWallWidth,
a.isFlipping = !1,
a.autoWallwidth = !0,
a.isAutoWallwidth = !1,
a
}
return (0, d.default)(t, e),
(0, s.default)(t, [{

        key: "_createLinearDimension",
        value: function(e, t, n) {

            return this.context.hscanvas.gizmoManager.createGizmoByName("LinearDimension", e, t, n)
        }
}, {

key: "reset",
value: function() {

    this.pos = void 0, this.tracingPosition = void 0, this.isTracing = !1, this.isPreview = !1, this.isLocked = !1, this.pressCtrl = !1, this.path = [], this._clearTrace(), this.resetWallWidth(), this.resetInference(), this.hideAlignmentLines(), this.lengthDimension.updateState(this.lengthDimension.LinearDimensionStateEnum.focus, !0), this.lengthDimension.hide(), this.lengthDimension.draw(), this.previewElement  &&  this.previewElement.attr({

        d: ""
    }).hide(), this.currentStroke  &&  this.currentStroke.attr({

    d: ""
}).hide(), this.tracingPath  &&  (this.tracingIndicator.hide(), this.tracingPath.hide()), this.pathElement  &&  this.updatePath(), this.enableUndoRedo(), this.removeTempEdges()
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

    this.previousWallWidth  &&  (this.currentWallWidth = this.previousWallWidth, HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.ContextualTools).refresh(), this.previousWallWidth = void 0, this.isFlipping = !1, this.pressCtrl = !1, this.isAutoWallwidth = !1)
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
    t = HSApp.App.getApp().floorplan;
    t.scene.rootLayer.forEachWall((function(t) {

        HSCore.Util.Wall.isArcWall(t)  ||  e.push(t)
    })), this.inference.setSnapWalls(e);
var n = t.scene.activeLayer.underlay;
null  !=  n  &&  n.show  &&  n.cadPoints  &&  n.cadPoints.length > 0 ? this.inference.setSnapCADPoints(n.cadPoints.map(function(e) {

    var t = HSApp.View.SVG.Util.CanvasPointToModel(e);
    return t = HSCore.Model.Vertex.create(t.x, t.y)
}.bind(this))) : this.inference.setSnapCADPoints([]);
var i = this._getOutdoorLayerSlabSnapLines();
this.inference.setSnapLines(i);
var a = this.isCenterMode();
this.inference.enableWallAxes = a, this.inference.enableWallBorders = !a
}
}, {

key: "_getOutdoorLayerSlabSnapLines",
value: function() {

    var e = this,
    t = [],
    n = HSApp.App.getApp().floorplan.scene.outdoorLayer;
    return HSCore.Util.Layer.getLayerProfileEdges(n).forEach((function(n) {

        var i = n.from,
        a = n.to;
        t.push([{

                x: i.x,
                y: i.y
            }, {

            x: a.x,
            y: a.y
        }]);
var r = e.inference.getSnapLines([i]);
t = t.concat(r)
})), t
}
}, {

key: "_getSnapLines",
value: function() {

    var e = [];
    if (e = e.concat(this._getOutdoorLayerSlabSnapLines()), this.path.length < 2) return e;
    for (var t = this.path.slice(0, -1), n = t.length, i = 0; i < n; i++) {

        var a = this.inference.getSnapLines([t[i]]);
        e = e.concat(a)
    }
if (n < 2) return e;
for (var r = n - 1, o = 0; o < r; o++) {

    var s = t[o],
    l = t[o + 1];
    e.push([{

            x: s.x,
            y: s.y
        }, {

        x: l.x,
        y: l.y
    }])
}
return e
}
}, {

key: "isCenterMode",
value: function() {

    return !0
}
}, {

key: "updateInference",
value: function() {

    var e = this._getSnapLines();
    this.inference.setSnapLines(e);
    var t = this.isCenterMode();
    this.inference.enableWallAxes = t, this.inference.enableWallBorders = !t
}
}, {

key: "_pickWall",
value: function(e) {

    var t = {
    },
n = this.context.document,
i = this.context.hscanvas.displayList;
n.scene.rootLayer.forEachWall((function(n) {

    if (2  ! ==   Object.keys(t).length  &&  n.isValid()  &&  !HSCore.Util.Wall.isArcWall(n)) {

        var a = i[n.ID];
        if (a  &&  a.geometry) {

            var r = a.geometry;
            r  &&  HSCore.Util.Math.isPointOnPolygon(e, r)  &&  (t[n.ID] = n)
        }
}
}));
var a = [];
for (var r in t) a.push(t[r]);
return a
}
}, {

key: "_isPathPicked",
value: function(e) {

    var t = this.path.slice(0, -2),
    n = t.length;
    if (n < 2) return !1;
    for (var i = GeLib.VectorUtils.toTHREEVector3(e), a = n - 1, r = 0; r < a; r++) {

        var o = t[r],
        s = t[r] + 1;
        if (o = GeLib.VectorUtils.toTHREEVector3(o), s = GeLib.VectorUtils.toTHREEVector3(s), GeLib.VectorUtils.isPointEqual(i, o)  ||  GeLib.VectorUtils.isPointEqual(i, s)) return !0
    }
return !1
}
}, {

key: "_pickEdgeFromTempEdges",
value: function(e) {

    var t = {
    },
n = GeLib.VectorUtils.toTHREEVector3(e);
this.tempEdges.forEach((function(e) {

    var i = GeLib.VectorUtils.toTHREEVector3(e.from),
    a = GeLib.VectorUtils.toTHREEVector3(e.to);
    (GeLib.VectorUtils.isPointEqual(n, i)  ||  GeLib.VectorUtils.isPointEqual(n, a))  &&  (t[e.id] = e)
}));
var i = [];
for (var a in t) i.push(t[a]);
return i
}
}, {

key: "_pickEdgeFromLayerSlab",
value: function(e, t) {

    var n, i = [],
    a = g(HSCore.Util.Layer.getLayerProfileEdges(t));
    try {

        for (a.s(); !(n = a.n()).done;) {

            var r = n.value;
            HSCore.Util.Math.isPointInLineSegment(e, r.from, r.to)  &&  i.push(r)
        }
} catch (e) {

a.e(e)
} finally {

a.f()
}
return i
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

key: "isCrossSlabEdge",
value: function(e, t) {

    var n = this._pickEdgeFromLayerSlab(e[0], t),
    i = this._pickEdgeFromLayerSlab(e[1], t),
    a = new Set;
    n.concat(i).forEach((function(e) {

        a.add(e)
    }));
var r, o = g(HSCore.Util.Layer.getLayerProfileEdges(t));
try {

    for (o.s(); !(r = o.n()).done;) {

        var s = r.value;
        if (!a.has(s)  &&  (!(HSCore.Util.Math.isPointInLineSegment(e[0], s.from, s.to)  ||  HSCore.Util.Math.isPointInLineSegment(e[1], s.from, s.to)  ||  HSCore.Util.Math.isPointInLineSegment(s.from, e[0], e[1])  ||  HSCore.Util.Math.isPointInLineSegment(s.to, e[0], e[1]))  &&  HSCore.Util.Math.segmentSegmentIntersection(e[0], e[1], s.from, s.to))) return !0
    }
} catch (e) {

o.e(e)
} finally {

o.f()
}
return !1
}
}, {

key: "isCrossRoomEdge",
value: function(e) {

    var t, n = g(HSApp.App.getApp().floorplan.scene.rootLayer.slabBuilder.getRoomPaths().map((function(e) {

        return e.outer
    })).flat());
try {

    for (n.s(); !(t = n.n()).done;) {

        var i = t.value,
        a = new HSMath.Vector2(e[0]),
        r = new HSMath.Vector2(e[1]);
        if (!i.containsPoint(a)  &&  !i.containsPoint(r)  &&  HSCore.Util.Math.segmentSegmentIntersection(e[0], e[1], i.getStartPt(), i.getEndPt())) return !0
    }
} catch (e) {

n.e(e)
} finally {

n.f()
}
return !1
}
}, {

key: "isCrossPath",
value: function(e) {

    var t = this.path.slice(0, -2),
    n = t.length;
    if (n < 2) return !1;
    for (var i = n - 1, a = 0; a < i; a++) {

        var r = t[a],
        o = t[a + 1];
        if (HSCore.Util.Math.segmentSegmentIntersection(e[0], e[1], r, o, !1)) return !0
    }
return !1
}
}, {

key: "isCrossTempEdge",
value: function(e) {

    var t = this._pickEdgeFromTempEdges(e[0]),
    n = this._pickEdgeFromTempEdges(e[1]),
    i = new Set;
    t.concat(n).forEach((function(e) {

        i.add(e)
    }));
var a, r = g(this.tempEdges);
try {

    for (r.s(); !(a = r.n()).done;) {

        var o = a.value;
        if (!i.has(o)  &&  HSCore.Util.Math.segmentSegmentIntersection(e[0], e[1], o.from, o.to)) return !0
    }
} catch (e) {

r.e(e)
} finally {

r.f()
}
return !1
}
}, {

key: "isPointInSideSlab",
value: function(e) {

    if (!e) return !1;
    var t, n = HSApp.App.getApp().floorplan,
    i = g(n.scene.rootLayer.slabBuilder.getRoomPaths());
    try {

        for (i.s(); !(t = i.n()).done;) {

            var a = t.value,
            r = new HSMath.Loop(a.outer).toPath();
            if (HSCore.Util.Math.isPointInPolygon(e, r, !1)) return !0
        }
} catch (e) {

i.e(e)
} finally {

i.f()
}
for (var o = n.scene.outdoorLayer, s = 0, l = Object.values(o.floorSlabs); s < l.length; s++) {

    var u = l[s].baseProfile.toPolygon();
    if (HSCore.Util.Math.isPointInPolygon(e, u, !1)) return !0
}
return !1
}
}, {

key: "isLineInSideSlab",
value: function(e) {

    if (!(e.length < 2)) {

        var t, n = HSApp.App.getApp().floorplan,
        i = g(n.scene.rootLayer.slabBuilder.getRoomPaths());
        try {

            for (i.s(); !(t = i.n()).done;) {

                var a = t.value,
                r = new HSMath.Loop(a.outer).toPath();
                if (HSCore.Util.Math.isPointOnPolygon(e[0], r)  &&  HSCore.Util.Math.isPointOnPolygon(e[1], r)) return !0
            }
    } catch (e) {

    i.e(e)
} finally {

i.f()
}
for (var o = n.scene.outdoorLayer, s = 0, l = Object.values(o.floorSlabs); s < l.length; s++) {

    var u = l[s].baseProfile.toPolygon();
    if (HSCore.Util.Math.isPointOnPolygon(e[0], u)  &&  HSCore.Util.Math.isPointOnPolygon(e[1], u)) return !0
}
return !1
}
}
}, {

key: "isLastPointOnPath",
value: function() {

    var e = this.path.length;
    if (e < 4) return !1;
    for (var t = this.path[e - 1], n = 0, i = this.path.length - 3; n < i; n++) {

        var a = this.path[n],
        r = this.path[n + 1];
        if (HSCore.Util.Math.isPointInLineSegment(t, a, r)) return !0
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

key: "isStrokeValid",
value: function() {

    var e = this.getCurrentStroke();
    if (!e) return !0;
    if (HSCore.Util.Math.getDistance(e[0], e[1]) < .001) return !1;
    var t = this.context.document.scene.outdoorLayer;
    if (this.isCrossTempEdge(e)  ||  this.isCrossSlabEdge(e, t)  ||  this.isCrossRoomEdge(e)  ||  this.isPointInSideSlab(e[1])  ||  this.isLineInSideSlab(e)) return !1;
    var n = this.path.length;
    if (n > 1) {

        var i = [this.path[n - 2], this.path[n - 1]],
        a = HSCore.Util.Math.lineLineAngle(e[1], e[0], i[0], i[1]);
        if (HSCore.Util.Math.Vec2.dot({

            x: i[1].x - i[0].x,
            y: i[1].y - i[0].y
        }, {

        x: e[1].x - e[0].x,
        y: e[1].y - e[0].y
    }) < 0  &&  a < 10) return !1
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
        this.updateTracingPath(), this.updatePath(), this.updateStroke(), this.updateCircleIndicator(), this.updateLengthDimension(), this.lengthDimension.draw()
    } else {

    for (this.previewElement = n.path().attr(this.previewStyle).hide(), this.circleIndicator = n.circle(16).center(0, 0).attr({

        fill: "black",
        stroke: "black",
        "stroke-width": "1",
        "vector-effect": "non-scaling-stroke"
    }).hide(), this.tracingIndicator = n.circle(16).center(0, 0).attr({

    stroke: "#3DFFC5",
    "stroke-width": "4",
    "vector-effect": "non-scaling-stroke"
}).hide(), this.tracingPath = n.path().attr({

"stroke-dasharray": "-",
"stroke-width": 1,
stroke: "#a9a9a9"
}).hide(), this.pathElement = n.path().attr(this.pathStyle), this.currentStroke = n.path().attr(this.pathStyle), this.element = [this.pathElement, this.currentStroke, this.previewElement, this.circleIndicator, this.tracingIndicator, this.tracingPath], t = 0; t < 2; t++) {

var a = n.path().attr({

    "stroke-width": "1px",
    stroke: "#3efec5",
    "vector-effect": "non-scaling-stroke"
}).hide();
this.alignmentLines.push(a), this.element.push(a)
}
for (t = 0, e = this.element.length; t < e; ++t) this.layer.appendChild(this.element[t]);
this.element.push(this.drawing), this.onDraw()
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

            var n = new HSCore.Util.Math.Vec2(t[1].x - t[0].x, t[1].y - t[0].y);
            return n.normalize(), (n = HSCore.Util.Math.Vec2.rotateAroundPoint(n, {

                x: 0,
                y: 0
            }, Math.PI / 2)).scale(e), [{

                x: t[0].x + n.x,
                y: t[0].y + n.y
            }, {

            x: t[1].x + n.x,
            y: t[1].y + n.y
        }]
}, a = [], r = 0, o = this.path.length - 1; r < o; r++) {

t = i([this.path[r], this.path[r + 1]]), a.push(t)
}
for (var s = a.length, l = [a[0][0]], u = 0; u < a.length - 1; u++) {

    t = a[u];
    var c = a[u + 1];
    if (HSCore.Util.Math.isParallel(t[0], t[1], c[0], c[1], n)) l.push(t[1]);
    else {

        var d = HSCore.Util.Math.lineLineIntersection(t[0], t[1], c[0], c[1]);
        d  &&  l.push(d)
    }
}
var p = this._findLastLineCrossed(),
f = void 0;
if (p) {

    var h = i(p),
    g = a[s - 1];
    f = HSCore.Util.Math.lineLineIntersection(h[0], h[1], g[0], g[1])
} else f = a[s - 1][1];
return f  &&  l.push(f), HSCore.Util.Math.isSamePoint(this.path[0], this.path[this.path.length - 1], n)  &&  (l[0].x = f.x, l[0].y = f.y), l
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

key: "updateTracingPath",
value: function() {

    if (this.isTracing) {

        var e = HSFPConstants.Constants.PIXEL_TO_M_FACTOR;
        this.tracingIndicator.attr("cx", Math.round(this.pos.x * e)), this.tracingIndicator.attr("cy", Math.round(-this.pos.y * e)), this.tracingIndicator.show();
        var t = HSApp.View.SVG.Util.buildSvgPath([this._tracingPosition, this.pos]);
        this.tracingPath.attr({

            d: t
        });
    var n = this.context.getScaleFactor();
    this.tracingIndicator.radius(3.5 / n), this.tracingPath.show()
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
    return this.resetWallWidth(), !0
}
}
return this.resetWallWidth(), !1
}.bind(this),
t = HSFPConstants.Constants.PIXEL_TO_M_FACTOR,
n = this.getCurrentStroke();
if (n) {

    var i = this.context.getScaleFactor(),
    a = n[1];
    this.circleIndicator.attr("cx", Math.round(a.x * t)), this.circleIndicator.attr("cy", Math.round(-a.y * t)), this.isStrokeValid()  &&  e(a) ? (this.circleIndicator.attr({

        fill: "#4fc9b0"
    }), this.circleIndicator.attr("r", 12)) : this.isStrokeValid()  &&  this._isLinePicked() ? (this.circleIndicator.attr("fill", "#3DFFC5"), this.circleIndicator.radius(6 / i)) : this.isStrokeValid() ? (this.circleIndicator.attr("fill", "black"), this.circleIndicator.radius(3.5 / i)) : (this.circleIndicator.attr("fill", "#EB5D46"), this.circleIndicator.radius(3.5 / i)), this.circleIndicator.show()
} else this.pos  &&  e(this.pos)  &&  (this.circleIndicator.attr("cx", Math.round(this.pos.x * t)), this.circleIndicator.attr("cy", Math.round(-this.pos.y * t)), this.circleIndicator.attr({

fill: "#4fc9b0"
}), this.circleIndicator.attr("r", 12), this.circleIndicator.show())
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
if (this.snapToOpening(e, n)) this._trace(n);
else if (this.inference.solve(e, n, t)) {

    var i = n.indicateLines;
    this.updateAlignmentLines(i), this._trace(n), n.offset  &&  (this.pos.x  +=  n.offset.x, this.pos.y  +=  n.offset.y)
} else this.hideAlignmentLines()
}
}, {

key: "snapToOpening",
value: function(e, t) {

    var n = !1;
    return this.context.application.floorplan.forEachContent((function(i) {

        if (i.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_opening)) {

            var a, r = i.getHost();
            a = r  &&  r.instanceOf(HSConstants.ModelClass.NgWall) ? r.width : this.context.document.globalWallWidth;
            var o = i.XTotalSize;
            [{

                    x: +o / 2,
                    y: +a / 2
                }, {

                x: -o / 2,
                y: +a / 2
            }, {

            x: +o / 2,
            y: -a / 2
        }, {

        x: -o / 2,
        y: -a / 2
    }].forEach((function(a) {

var r = new HSCore.Util.Math.Vec2(a.x, a.y);
r.rotate(HSCore.Util.Math.toRadians(360 - i.rotation)), r = r.add(i), HSCore.Util.Math.isSamePoint(e, r, .1)  &&  (t.point = r, n = !0, this.pos.x = r.x, this.pos.y = r.y)
}), this)
}
}), this), n
}
}, {

key: "onMouseMove",
value: function(e, t, n) {

    if (!this.isLocked) {

        var i, a = HSApp.View.SVG.Util.ScreenPointToModel([t, n], this.context),
        r = new HSCore.Util.Math.Vec2(a[0], a[1]);
        if (this.originPos = r.clone(), this.context.application.appSettings.orthoModeOn  &&  this.path.length > 1) {

            var o = this.path[this.path.length - 2],
            s = r.x - o.x,
            l = r.y - o.y;
            Math.abs(s)  >=  Math.abs(l) ? (r.x = o.x + s, r.y = o.y, i = {

                x: s  >=  0 ? 1 : -1,
                y: 0
            }) : (r.x = o.x, r.y = o.y + l, i = {

            x: 0,
            y: l  >=  0 ? 1 : -1
        })
}
this.pos = r, e.ctrlKey  ||  this.doSnapping(this.pos, {

    orthoDir: i
}), 1  ==  this.path.length ? HSCore.Util.Math.isSamePoint(this.pos, this.path[0])  ||  this.path.push({

x: this.pos.x,
y: this.pos.y
}) : this.path.length > 1  &&  (this.path.pop(), this.path.push({

x: this.pos.x,
y: this.pos.y
})), this.currentStroke.show(), this.draw()
}
}
}, {

key: "_isLinePicked",
value: function() {

    if (0   == =  this.path.length) return !1;
    var e = this.path.length,
    t = this.path[e - 1];
    if (this._pickEdge(t).length > 0) return !0;
    for (var n = HSApp.App.getApp().floorplan.scene.rootLayer.slabBuilder.getGlobalPaths(), i = Object.values(HSApp.App.getApp().floorplan.scene.outdoorLayer.faces).filter((function(e) {

        return e instanceof HSCore.Model.Floor
    })).map((function(e) {

    return new p.Loop(e.realPath[0].outer.map((function(e) {

        return e.getStartPt()
    }))).getAllCurves()
})), a = [], o = 1; o < this.path.length; o++) a.push(new p.Line2d(this.path[o - 1], this.path[o]));
var s, l = new f.ClipperPlusLibWrapper,
u = !1,
c = g(n);
try {

    var d = function() {

        var e = s.value,
        t = new p.Loop(e.outer).getAllCurves(),
        n = l.union([t], i).flat(),
        o = [].concat((0, r.default)(n.flat()), a),
        c = [];
        if (o.forEach((function(e) {

            c.push({

                curve: e
            })
    })), l.exbool(c).list.length > n.length + 1) return u = !0, 1
};
for (c.s(); !(s = c.n()).done  &&  !d(););
} catch (e) {

c.e(e)
} finally {

c.f()
}
return u
}
}, {

key: "onCommitPoint",
value: function(e) {

    var t = this,
    n = function(e) {

        t.path.push({

            x: e.x,
            y: e.y
        }), t.currentStroke.hide(), HSApp.App.getApp().cmdManager.receive("gizmo.createuirequest")
};
if (t.pos  &&  !t.isPointInSideSlab(t.pos)  &&  t.isStrokeValid()) {

    var i = this.getCurrentStroke();
    if (i) {

        var a = this._pickEdge(i[0]),
        r = this._pickEdge(i[1]),
        o = this._isLinePicked(),
        s = this._createEdgesFromPath(i, a[0], r[0]);
        this.tempEdges = this.tempEdges.concat(s), o ? this.commitPath() : n(this.pos)
    } else n(this.pos), t.isPreview = !0, t.hideAlignmentLines()
}
}
}, {

key: "onMouseDown",
value: function(e, t, n) {

    0   == =  e.button  &&  this.onCommitPoint(e);
    var i = HSApp.App.getApp(),
    a = this;
    0   == =  this.path.length ? i.hotkey.unregisterHotkey("esc", (function() {

        a.cmd.onESC()
    }), a.cmd.type) : 1   == =  this.path.length  &&  i.hotkey.registerHotkey("esc", (function() {

    a.cmd.onESC()
}), a.cmd.type), this._clearTrace()
}
}, {

key: "onESC",
value: function() {

    var e = this.pos;
    this.reset(), this.pos = e, HSApp.App.getApp().hotkey.unregisterHotkey("esc", (function() {

        this.cmd.onESC()
    }), this.cmd.type)
}
}, {

key: "_createEdgesFromPath",
value: function(e, t, n) {

    for (var i, a, r = this, o = function(e) {

        return e + r.tempEdgeId++
    }, s = function(e) {

    return {

        id: o("vertex"),
        x: e.x,
        y: e.y
    }
}, l = function(e, t) {

var n, i = GeLib.VectorUtils.toTHREEVector3(e),
a = !1;
if (t  &&  function(e, t) {

    var n = new THREE.Line3(GeLib.VectorUtils.toTHREEVector3(t.from), GeLib.VectorUtils.toTHREEVector3(t.to)),
    i = GeLib.LineUtils.isPointOnLineSegment(e, n);
    return i
}(i, t)  &&  (n = t, a = !0), !n) return s(e);
var r = GeLib.VectorUtils.toTHREEVector3(n.from);
if (GeLib.VectorUtils.isPointEqual(i, r)) return n.from;
var o = GeLib.VectorUtils.toTHREEVector3(n.to);
if (GeLib.VectorUtils.isPointEqual(i, o)) return n.to;
var l = s(e);
return a  &&  (l.associatedEdge = n), l
}, u = function(e, t, n) {

for (var i = e.length, a = e[0], r = e[i - 1], o = l(a, t), u = l(r, n), c = [o], d = 1; d < i - 1; d++) {

    var p = e[d];
    c.push(s(p))
}
return c.push(u), c
}(e, t, n), c = [], d = 0, p = u.length - 1; d < p; d++) {

var f = u[d],
h = u[d + 1],
g = {

    from: i = f,
    to: a = h,
    id: o("edge"),
    direction: HSCore.Util.Math.Vec2.fromCoordinate(a).subtract(i)
};
c.push(g)
}
return c
}
}, {

key: "removeTempEdges",
value: function() {

    this.tempEdges = [], this.tempEdgeId = 0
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

    var e, n, i, a, r;
    this.lengthDimension.hide(), this.lengthDimension.deactivate(), this.enableUndoRedo(), this.isCenterMode()  ||  LiveHint.hide(), this.resetWallWidth(), HSApp.App.getApp().hotkey.unregisterHotkey("esc", (function() {

        this.cmd.onESC()
    }), this.cmd.type), this.removeTempEdges(), (e = t, n = "onCleanup", i = this, a = 3, r = (0, c.default)((0, u.default)(1 & a ? e.prototype : e), n, i), 2 & a  &&  "function"  ==  typeof r ? function(e) {

    return r.apply(i, e)
} : r)([])
}
}, {

key: "updateLengthDimension",
value: function() {

    var e = void 0;
    if (!(e = this.isTracing ? [this._tracingPosition, this.pos] : this.getCurrentStroke())  ||  HSCore.Util.Math.getDistance(e[0], e[1]) < this.currentWallWidth  ||  !this.isPreview) return this.lengthDimension.updateState(this.lengthDimension.LinearDimensionStateEnum.focus, !1), void this.lengthDimension.hide();
    var t = HSApp.View.SVG.Util.ModelToScreenFactor(this.context),
    n = this.dimOffsetPixelLength / t,
    i = new HSCore.Util.Math.Vec2(e[1].x - e[0].x, e[1].y - e[0].y);
    i.normalize();
    var a = Math.abs(i.y) + 1,
    r = HSCore.Util.Math.Vec2.rotateAroundPoint(i, {

        x: 0,
        y: 0
    }, -Math.PI / 2),
o = r.clone().scale(n * a),
s = r.clone().scale(0),
l = -HSCore.Util.Math.getAngleHorizontaleCCW(e[0], e[1]),
u = HSCore.Util.Math.Vec2.fromCoordinate(e[0]),
c = HSCore.Util.Math.Vec2.fromCoordinate(e[1]),
d = HSCore.Util.Math.Vec2.lerp(u, c, .5);
u.add(o), c.add(o), d.add(o).add(s);
var p = this.lengthDimension;
p.start = u, p.end = c, p.textPosition = d, p.rotation = l, this.lengthDimension.active  ||  this.lengthDimension.activate(), this.lengthDimension.updateState(this.lengthDimension.LinearDimensionStateEnum.focus, !0), this.lengthDimension.show()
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

    e.data.commitType  ! ==   this.lengthDimension.LinearDimensionCommitTypeEnum.click  &&  e.data.commitType  ! ==   this.lengthDimension.LinearDimensionCommitTypeEnum.tab  &&  (this.isStrokeValid() ? (this.isTracing ? (this.path.push({

        x: this.pos.x,
        y: this.pos.y
    }), this._clearTrace()) : (this.onCommitPoint(), this.isLocked = !1), this.draw()) : this.isLocked = !1)
}
}, {

key: "autoWallWidthToggle",
value: function() {

    if (!this.isCenterMode()) {

        this.autoWallwidth = !this.autoWallwidth, this.draw();
        this.autoWallwidth;
        HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.ContextualTools).refresh()
    }
}
}, {

key: "canCreateWall",
value: function() {

    if (this.path.length < 2) return !1;
    var e = this.path[this.path.length - 1];
    return this._pickWall(e).length > 0  ||  this.isLastPointOnPath()
}
}, {

key: "_pickEdge",
value: function(e) {

    var t = [];
    t = (t = t.concat(this._pickWall(e))).concat(this._pickEdgeFromTempEdges(e));
    var n = this.context.document.scene.outdoorLayer;
    return t = t.concat(this._pickEdgeFromLayerSlab(e, n))
}
}, {

key: "commitPath",
value: function() {

    var e = [],
    t = [],
    n = this.getCurrentStroke();
    n  &&  (e = this._pickEdge(n[0]), t = this._pickEdge(n[1]));
    var i = {

        path: n.slice(0),
        startEdges: e,
        endEdges: t
    },
a = HSApp.App.getApp();
a.pluginManager.getPlugin(HSFPConstants.PluginType.LeftMenu).hideLeftMenu(), a.cmdManager.receive("gizmo.createoutdoorspace", i)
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

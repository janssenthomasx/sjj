/**
 * Module: module_550639
 * Original ID: 550639
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = n(194243),
    r = i(n(420799)),
    o = i(n(592136)),
    s = i(n(713688)),
    l = i(n(684190)),
    u = i(n(999944)),
    c = i(n(126007)),
    d = i(n(474653)),
    p = i(n(690294)),
    f = i(n(521400)),
    h = i(n(133467)),
    g = i(n(251375)),
    y = i(n(21488)),
    v = i(n(72465)),
    m = n(635589),
    S = n(518193),
    C = function(e, t) {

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
}(n(815362)),
_ = ["startPos",
    "endPos"];

function M(e, t, n) {

    return t = (0, d.default)(t),
    (0, c.default)(e, P() ? Reflect.construct(t, n  ||  [], (0, d.default)(e).constructor) : t.apply(e, n))
}

function P() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (P = function() {

    return !!e
})()
}
var k = "hsw.plugin.measuretool",
b = S.HSApp.Util.Core.define(k),
H = S.HSApp.Util.Core.define(k + ".cmd"),
w = S.HSApp.Util.Core.define(k + ".ui"),
E = "MeasureTool",
x = function(e) {

    function t() {

        var e;
        return (0, l.default)(this, t),
        (e = M(this, t, [{

                name: "Measure tool plugin",
                description: E
            }])).app = void 0,
    e
}
return (0, p.default)(t, e),
(0, u.default)(t, [{

        key: "onActive",
        value: function(e) {

            this.app = e.app;
            var t = this.app.cmdManager;
            b.Handler.init(this.app), t.register(HSFPConstants.CommandType.MeasureTool, H.CmdMeasureTool), t.register(HSFPConstants.CommandType.MeasureTool3D, v.default), t.signalCommandStarted.listen(b.Handler.measureBegin, b.Handler), t.signalCommandResumed.listen(b.Handler.measureBegin, b.Handler), t.signalCommandSuspending.listen(b.Handler.measureEnd, b.Handler), t.signalCommandTerminating.listen(b.Handler.measureEnd, b.Handler)
        }
}])
}(S.HSApp.Plugin.IPlugin);
S.HSApp.Plugin.registerPlugin(k + ".Plugin", x);
var L = "house.template.measure";
b.Handler = {

    init: function(e) {

        this.app = e
    },
getCanvas2d: function() {

    var e,
    t;
    return (null   == =  (e = (t = this.app.activeEnvironment).getCanvas2d)  ||  void 0   == =  e ? void 0 : e.call(t))  ||  this.app.getActive2DView()
},
registerCommandDisplay: function(e) {

    var t = this.getCanvas2d();
    if (t) {

        var n = t.cmdDisplayList[E]  ||  new w.MeasureToolGizmo(t.context, t.displayLayers.temp, e, this.app);
        n  &&  (n.cmd = e, n.draw(), t.cmdDisplayList[e.type] = n),
        this.cmdDisplay = n
    }
},
unregisterCommandDisplay: function(e) {

    var t = this.getCanvas2d();
    t  &&  (t.cmdDisplayList[e.type]  &&  (t.cmdDisplayList[e.type].onCleanup(), delete t.cmdDisplayList[e.type]), this.cmdDisplay.onCleanup())
},
measureBegin: function(e) {

    var t,
    n = e.data.cmd;
    (n instanceof H.CmdMeasureTool  &&  this.registerCommandDisplay(n), n instanceof H.CmdMeasureTool  ||  n instanceof v.default)  &&  (null   == =  (t = this.app.signalCustomFunctionStart)  ||  void 0   == =  t  ||  t.dispatch({

        key: L
    }))
},
measureEnd: function(e) {

    var t,
    n = e.data.cmd;
    (n instanceof H.CmdMeasureTool  &&  this.unregisterCommandDisplay(n), n instanceof H.CmdMeasureTool  ||  n instanceof v.default)  &&  (null   == =  (t = this.app.signalCustomFunctionTerminated)  ||  void 0   == =  t  ||  t.dispatch({

        key: L
    }))
}
};
var T = function(e) {

    function t(e, n, i, a) {

        var r;
        return (0, l.default)(this, t),
        (r = M(this, t, [e, n, i])).app = void 0,
        r.highlightBounds = void 0,
        r.snapRadius = void 0,
        r.cursorInModel = void 0,
        r.tracingAxes = void 0,
        r.snapAxesCandidates = void 0,
        r.snapIndicator = void 0,
        r.snapPosition = void 0,
        r.isTracing = void 0,
        r.beginPosition = void 0,
        r.endPosition = void 0,
        r.highlightedContents = void 0,
        r.activeLineDimension = void 0,
        r._currentSnappedContent = void 0,
        r.hasAttachedElement = void 0,
        r.app = a,
        r.highlightBounds = {
        },
    r.snapRadius = .1,
    r.cursorInModel = new m.HSCore.Util.Math.Vec2(0, 0),
    r.tracingAxes = [],
    r.snapAxesCandidates = [],
    r.snapIndicator = void 0,
    r.snapPosition = void 0,
    r.isTracing = !1,
    r.beginPosition = new m.HSCore.Util.Math.Vec2,
    r.endPosition = new m.HSCore.Util.Math.Vec2,
    r.highlightedContents = [],
    r.hasAttachedElement = !0,
    r.signalHook.listen(r.app.activeView.signalViewBoxChanged, r._onViewBoxChanged),
    r
}
return (0, p.default)(t, e),
(0, u.default)(t, [{

        key: "_onViewBoxChanged",
        value: function(e) {

            this.updateDimension(this.activeLineDimension, {

                startPos: this.beginPosition,
                endPos: this.endPosition,
                autoResize: !0
            })
    }
}, {

key: "onDraw",
value: function() {

    if (!this.element) {

        this.snapIndicator = this.context.circle(22).center(0, 0).attr({

            fill: "#3DFFC5",
            "stroke-width": 1,
            stroke: "#1C1C1C"
        }), this.drawing  &&  this.drawing.attr({

        cursor: "url(" + HSConstants.Resources.svgs.measuringCursor + ") 2 22, crosshair"
    }), this.element = [this.snapIndicator, this.drawing];
for (var e = 0, t = this.element.length; e < t; ++e) this.layer.appendChild(this.element[e]);
this.snapIndicator.hide()
}
}
}, {

key: "createLengthDimension",
value: function(e, t, n) {

    var i = S.HSApp.View.SVG.Util.createLinearDimension(e, t, n, {

        fontSize: 16,
        showArrow: !0,
        arrowWidth: 24,
        arrowHeight: 9,
        autoResize: !1,
        startArrowImage: f.default,
        endArrowImage: g.default,
        lineColor: "#396EFE",
        textColor: "#33353B"
    });
this.addChildGizmo(i), i.hide(), i.draw(), this.activeLineDimension = i
}
}, {

key: "updateDimension",
value: function(e, t) {

    if (e) {

        var n = t.startPos,
        i = t.endPos,
        a = (0, o.default)(t, _);
        S.HSApp.View.SVG.Util.updateDimension(e, n, i, void 0, void 0, a), e.draw()
    }
}
}, {

key: "_updateSnapPosition",
value: function(e) {

    this.snapPosition = new m.HSCore.Util.Math.Vec2(e.x, e.y)
}
}, {

key: "getShrinkRatio",
value: function() {

    return 1 / this.context.getScaleFactor()
}
}, {

key: "_showSnapIndicator",
value: function() {

    if (this.snapIndicator  &&  this.snapPosition) {

        var e = S.HSApp.View.SVG.Util.ModelPointToCanvas([this.snapPosition.x, this.snapPosition.y]),
        t = this.getShrinkRatio(),
        n = 7 * t;
        this.snapIndicator.radius(n), this.snapIndicator.stroke({

            width: t
        }), this.snapIndicator.attr({

        cx: e[0],
        cy: e[1]
    }), this.snapIndicator.show()
}
}
}, {

key: "_hideSnapIndicator",
value: function() {

    this.snapIndicator  &&  this.snapIndicator.hide()
}
}, {

key: "onMouseMove",
value: function(e, t, n) {

    var i = {
    },
a = S.HSApp.View.SVG.Util.ScreenPointToModel([t, n], this.context);
if (this.isTracing) {

    var r = {

        x: a[0],
        y: a[1]
    };
this.trySnapToAxes(r, i)  &&  (a[0] = i.point.x, a[1] = i.point.y)
}
this.cursorInModel.x = a[0], this.cursorInModel.y = a[1];
var o = !0,
s = void 0;
if (this.app.activeEnvironmentId   == =  HSFPConstants.Environment.CustomizedCeilingModel  ||  this.app.activeEnvironmentId   == =  HSFPConstants.Environment.NCustomizedCeilingModel) {

    var l = this.app.activeEnvironment.ceiling.getOuterLoopPolygon();
    l  &&  (o = m.HSCore.Util.Math.isPointInPolygon({

        x: this.cursorInModel.x,
        y: this.cursorInModel.y
    }, l, !1))
} else this.app.activeEnvironmentId   == =  HSFPConstants.Environment.CustomizedBackgroundWall  ||  this.app.activeEnvironmentId   == =  HSFPConstants.Environment.CustomizedPlatform  ||  this.app.activeEnvironmentId   == =  HSFPConstants.Environment.NCustomizedBackgroundWall  ||  this.app.activeEnvironmentId   == =  HSFPConstants.Environment.NCustomizedPlatform ? o = !1 : this.app.activeEnvironmentId   == =  HSFPConstants.Environment.SlabEdit  &&  (s = this.app.activeEnvironment.sketchBuilder.getSketch());
o  &&  (this.trySnapToSlab(i)  ||  this.trySnapToStructureFace(i)  ||  this.trySnapToContent(i)  ||  this.trySnapToExtraordinarySketch2d(s, i)) ? (this._updateSnapPosition(i.point), this.snapAxesCandidates = i.lines, this._showSnapIndicator()) : (this._hideSnapIndicator(), this.snapPosition = void 0, this.snapAxesCandidates = []), this.isTracing  &&  (this.snapPosition ? (this.endPosition.x = this.snapPosition.x, this.endPosition.y = this.snapPosition.y) : (this.endPosition.x = a[0], this.endPosition.y = a[1])), this.updateDimension(this.activeLineDimension, {

    startPos: this.beginPosition,
    endPos: this.endPosition,
    autoResize: !0
})
}
}, {

key: "onMouseDown",
value: function(e) {

    if (2  ==  e.button  &&  this.childItems) {

        var t = Array.from(this.childItems).pop();
        this.childItems.delete(t), t  &&  t.onCleanup()
    }
}
}, {

key: "onMouseClick",
value: function(e, t, n) {

    var i = S.HSApp.View.SVG.Util.ScreenPointToModel([t, n], this.context);
    if (this.isTracing) this.updateDimension(this.activeLineDimension, {

        startArrowImage: h.default,
        endArrowImage: y.default,
        lineColor: "#1c1c1c",
        startPos: this.beginPosition,
        endPos: this.endPosition
    }), this.tracingAxes = [], this.isTracing = !1;
else {

    var a;
    this.clearContentHighlight(), this.snapPosition ? (this.beginPosition.x = this.snapPosition.x, this.beginPosition.y = this.snapPosition.y, this.endPosition.x = this.snapPosition.x, this.endPosition.y = this.snapPosition.y) : (this.beginPosition.x = i[0], this.beginPosition.y = i[1], this.endPosition.x = i[0], this.endPosition.y = i[1]);
    var o = new m.HSCore.Util.Math.Line(this.beginPosition.x, this.beginPosition.y, this.beginPosition.x + 10, this.beginPosition.y),
    s = new m.HSCore.Util.Math.Line(this.beginPosition.x, this.beginPosition.y, this.beginPosition.x, this.beginPosition.y + 10);
    this.tracingAxes = [o, s], (a = this.tracingAxes).push.apply(a, (0, r.default)(this.snapAxesCandidates)), this.createLengthDimension(this.context, this.layer, this.cmd), this.isTracing = !0
}
this._currentSnappedContent  &&  this.highlightedContents.push(this._currentSnappedContent)
}
}, {

key: "clearContentHighlight",
value: function() {

    var e = this;
    this.highlightedContents.forEach((function(t) {

        t  !=  e._currentSnappedContent  &&  e.unHighlightContent(t)
    }))
}
}, {

key: "clearContentBoundHighlight",
value: function() {

    var e = this;
    Object.keys(this.highlightBounds).forEach((function(t) {

        e.unHighlightContent(t)
    }))
}
}, {

key: "highlightContent",
value: function(e) {

    if (!this.highlightBounds[e.ID]) {

        var t = S.HSApp.View.SVG.Util.buildSVGContentBound(e),
        n = this.context.rect(t.width, t.height).move(t.left, t.top);
        n.attr({

            stroke: "#909090",
            "stroke-width": 2
        }), n.rotate(e.rotation), this.highlightBounds[e.ID] = n, this.layer.appendChild(n), n.show(), this.element.push(n)
}
}
}, {

key: "unHighlightContent",
value: function(e) {

    var t = this.highlightBounds[e];
    t  &&  (t.hide(), this.layer.removeChild(t), delete this.highlightBounds[e])
}
}, {

key: "onCleanup",
value: function() {

    var e, n, i, a, r;
    this.childItems.forEach((function(e) {

        e.cleanup()
    })), this.childItems = new Set, this.clearContentHighlight(), this.clearContentBoundHighlight(), (e = t, n = "onCleanup", i = this, a = 3, r = (0, s.default)((0, d.default)(1 & a ? e.prototype : e), n, i), 2 & a  &&  "function"  ==  typeof r ? function(e) {

    return r.apply(i, e)
} : r)([])
}
}, {

key: "trySnapToOutline",
value: function(e, t) {

    if (!e  ||  0   == =  e.length) return !1;
    for (var n = [], i = 0; i < e.length; i++) {

        var a = new m.HSCore.Util.Math.Vec2(e[i].x, e[i].y),
        o = m.HSCore.Util.Math.Vec2.distance(this.cursorInModel, a);
        if (Math.abs(o) < this.snapRadius) {

            var s = (i + e.length - 1) % e.length,
            l = (i + 1) % e.length,
            u = [new m.HSCore.Util.Math.Line(e[s].x, e[s].y, e[i].x, e[i].y), new m.HSCore.Util.Math.Line(e[i].x, e[i].y, e[l].x, e[l].y)];
            n.push({

                point: a,
                distance: o,
                lines: u,
                snapPoint: !0
            })
    }
}
if (0  ==  n.length) {

    var c = [];
    c.push.apply(c, (0, r.default)(e)), c.push(e[0]);
    for (var d = 0; d < c.length - 1; d++) {

        var p = c[d],
        f = c[d + 1],
        h = new m.HSCore.Util.Math.Line(p.x, p.y, f.x, f.y),
        g = h.getClosestSegmentPoint(this.cursorInModel.x, this.cursorInModel.y),
        y = m.HSCore.Util.Math.Vec2.distance(this.cursorInModel, g);
        if (Math.abs(y) < this.snapRadius) {

            var v = new m.HSCore.Util.Math.Vec2(f.x - p.x, f.y - p.y);
            v.normalize(), v.rotate(Math.PI / 2);
            var S = [h, new m.HSCore.Util.Math.Line(g.x, g.y, g.x + v.x, g.y + v.y)];
            n.push({

                point: g,
                distance: y,
                lines: S,
                snapPoint: !1
            })
    }
}
}
if (n.length > 0) {

    var C = n.reduce((function(e, t) {

        return e.distance < t.distance ? e : t
    }));
return Object.assign(t, C), !0
}
return !1
}
}, {

key: "trySnapToSlab",
value: function(e) {

    var t, n = S.HSApp.App.getApp().floorplan.scene.activeLayer,
    i = [],
    a = [],
    r = this;
    return Object.values(n.floorSlabs).forEach((function(e) {

        var t = {
        },
    n = e.baseProfile.toPolygon();
    r.trySnapToOutline(n, t)  &&  (t.snapPoint ? i.push(t) : a.push(t))
})), i.length > 0 ? t = i.reduce((function(e, t) {

return e.distance < t.distance ? e : t
})) : a.length > 0  &&  (t = a.reduce((function(e, t) {

return e.distance < t.distance ? e : t
}))), !!t  &&  (Object.assign(e, t), !0)
}
}, {

key: "trySnapToStructureFace",
value: function(e) {

    var t, n = S.HSApp.App.getApp(),
    i = this,
    a = [],
    r = [],
    o = function(e) {

        var t = e.faceInfo  &&  e.faceInfo.curve;
        if (t) {

            var n = [t.getStartPt(), t.getEndPt()],
            o = {
            };
        i.trySnapToOutline(n, o)  &&  (o.snapPoint ? a.push(o) : r.push(o))
    }
},
s = n.floorplan.scene.activeLayer,
l = [s];
return s.prev  &&  l.push(s.prev), l.forEach((function(e) {

    e.forEachStructureFace(o)
})), a.length > 0 ? t = a.reduce((function(e, t) {

return e.distance < t.distance ? e : t
})) : r.length > 0  &&  (t = r.reduce((function(e, t) {

return e.distance < t.distance ? e : t
}))), !!t  &&  (Object.assign(e, t), !0)
}
}, {

key: "trySnapToContent",
value: function(e) {

    var t = this,
    n = S.HSApp.App.getApp(),
    i = !1;

    function a(n) {

        if (!n.isFlagOn(m.HSCore.Model.EntityFlagEnum.hidden)  &&  !n.isFlagOn(m.HSCore.Model.EntityFlagEnum.removed)) {

            var a = !0;
            t.highlightedContents.forEach((function(e) {

                e  ==  n.ID  &&  (a = !1)
            })), a  &&  t.unHighlightContent(n.ID), i  ||  (n.refreshBoundInternal(), (i = t.trySnapToOutline(n.outline, e)) ? (t._currentSnappedContent = n.ID, t.highlightContent(n)) : delete t._currentSnappedContent)
    }
}
var r = n.floorplan.scene.activeLayer,
o = [r];
return r.prev  &&  o.push(r.prev), o.forEach((function(e) {

    e.forEachContent(a)
})), i
}
}, {

key: "trySnapToAxes",
value: function(e, t) {

    for (var n = S.HSApp.View.SVG.Util.ScreenPointToModel([0, 0], this.context), i = S.HSApp.View.SVG.Util.ScreenPointToModel([10, 0], this.context), a = Math.abs(i[0] - n[0]), r = [], o = 0; o < this.tracingAxes.length; o++) {

        var s = this.tracingAxes[o].getClosestPoint(new m.HSCore.Util.Math.Vec2(e.x, e.y)),
        l = m.HSCore.Util.Math.Vec2.distance(e, s);
        Math.abs(l) < a  &&  r.push({

            point: s,
            distance: l
        })
}
if (r.length > 0) {

    var u = 0;
    return r.forEach((function(e, t) {

        r[u].distance > e.distance  &&  (u = t)
    })), Object.assign(t, r[u]), !0
}
return !1
}
}, {

key: "trySnapToExtraordinarySketch2d",
value: function(e, t) {

    var n = this,
    i = [],
    a = [];
    if (!e) return !1;
    var r, o = m.HSCore.Util.ExtraordinarySketch2d.getAllCurvesFromSketchData(e),
    s = m.HSCore.Util.ExtraordinarySketch2d.getAllPointsFromSketchData(e);
    return o.forEach((function(e) {

        if (e instanceof C.Line2d) {

            var t = C.MathAlg.Distance.pointToCurve2d(n.cursorInModel, e);
            if (t  <=  n.snapRadius) {

                var r = e.getStartPt(),
                o = e.getEndPt(),
                s = e.getClosestPoint(n.cursorInModel),
                l = new m.HSCore.Util.Math.Line(r.x, r.y, o.x, o.y);
                i.push({

                    point: new m.HSCore.Util.Math.Vec2(s.x, s.y),
                    lines: [l],
                    distance: t,
                    snapPoint: !1
                })
        }
}
if (e instanceof C.Arc2d) {

    var u = e.getProjectedPtBy(n.cursorInModel),
    c = u.distanceTo(n.cursorInModel);
    if (c  <=  n.snapRadius) {

        var d = new m.HSCore.Util.Math.Vec2(u.x, u.y);
        a.push({

            point: d,
            lines: [],
            distance: c,
            snapPoint: !0
        })
}
}
})), s.forEach((function(e) {

var t = new C.Vector2(e).distanceTo(n.cursorInModel);
if (t  <=  n.snapRadius) {

    var i = new m.HSCore.Util.Math.Vec2(e.x, e.y);
    a.push({

        point: i,
        lines: [],
        distance: t,
        snapPoint: !0
    })
}
})), a.length > 0 ? r = a.reduce((function(e, t) {

return e.distance < t.distance ? e : t
})) : i.length > 0  &&  (r = i.reduce((function(e, t) {

return e.distance < t.distance ? e : t
}))), !!r  &&  (Object.assign(t, r), !0)
}
}])
}(S.HSApp.View.SVG.Temp);
w.MeasureToolGizmo = T;
var A = function(e) {

    function t() {

        return (0, l.default)(this, t),
        M(this, t, arguments)
    }
return (0, p.default)(t, e),
(0, u.default)(t, [{

        key: "canUndoRedo",
        value: function() {

            return !1
        }
}, {

key: "canSuspend",
value: function() {

    return !1
}
}, {

key: "getDescription",
value: function() {

    return "标尺"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ViewOperation
}
}, {

key: "isInteractive",
value: function() {

    return !0
}
}])
}(S.HSApp.Cmd.Command);
H.CmdMeasureTool = A,
window.onMeasureToolButtonClicked = function(e) {

    var t = S.HSApp.App.getApp();
    S.HSApp.Selection.Manager.unselectAll();
    var n = t.cmdManager;
    if (t.is2DViewActive())
    if (n.current instanceof H.CmdMeasureTool) n.complete();
    else {

        var i = n.createCommand(HSFPConstants.CommandType.MeasureTool);
        n.cancel(),
        n.execute(i)
    }
else {

    var a = n.createCommand(HSFPConstants.CommandType.MeasureTool3D, [null  ==  e ? void 0 : e.gizmo3D]);
    n.execute(a)
}
var r = new S.HSApp.Util.Storage("hsw.plugin.measuretool.Plugin");
r.get("use_measure_2d_tools")  ||  LiveHint.show(ResourceManager.getString("use_measure_2d_tools"), 5e3, (function() {

    LiveHint.hide(), r.set("use_measure_2d_tools", "true")
}), {

canclose: !0
})
}
}

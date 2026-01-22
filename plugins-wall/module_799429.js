/**
 * Module: module_799429
 * Original ID: 799429
 */

(e, t, n) => {

    var i = n(684190),
    a = n(999944),
    o = n(126007),
    r = n(474653),
    l = n(713688),
    s = n(690294);

    function c(e, t, n) {

        return t = r(t),
        o(e, u() ? Reflect.construct(t, n  ||  [], r(e).constructor) : t.apply(e, n))
    }

function u() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (u = function() {

    return !!e
})()
}
var d = function(e) {

    "use strict";

    function t(e, n, a, o) {

        var r;
        i(this, t),
        (r = c(this, t, [e, n, a, !1])).dimOffsetPixelLength = 15,
        r.inference = new HSApp.View.SVG.PointInference(e),
        r.lengthDimension = r._createLinearDimension(e, n, a),
        r.lengthDimension.updateState(r.lengthDimension.LinearDimensionStateEnum.editable, !0),
        r.lengthDimension.updateState(r.lengthDimension.LinearDimensionStateEnum.focus, !0),
        r.lengthDimension.min = HSConstants.Constants.MIN_WALL_LENGTH,
        r.lengthDimension.max = HSConstants.Constants.MAX_WALL_LENGTH,
        r.signalHook.listen(r.lengthDimension.valueChanged, r._onLengthValueChanged).listen(r.lengthDimension.valueChanging, r._onLengthValueChanging).listen(r.lengthDimension.valueChangeCommit, r._onLengthValueChangeCommit);
        var l = HSApp.App.getApp();
        return r.signalHook.listen(l.floorplan.signalUnderlayChanged, r._onBackgroundChanged),
        r.reset(),
        r.snapRadius = .1,
        r.snapIndicator = void 0,
        r.snapIndicatorRadius = 15,
        r.snapPosition = void 0,
        r.freePickCircleStyle = {

            fill: "#237ab9",
            "stroke-width": 0,
            "fill-opacity": .55
        },
    r.snapCircleStyle = {

        stroke: "orange",
        "stroke-width": "4"
    },
r.wallInfo = {
},
r.cursorPos = new HSCore.Util.Math.Vec2(0, 0),
r.snapSelected = !1,
r.snappedLines = [],
r
}
return s(t, e),
a(t, [{

        key: "_createLinearDimension",
        value: function(e, t, n) {

            return this.context.hscanvas.gizmoManager.createGizmoByName("LinearDimension", e, t, n)
        }
}, {

key: "reset",
value: function() {

    this.path = [], this._clearTrace(), this.resetInference(), this.lengthDimension.updateState(this.lengthDimension.LinearDimensionStateEnum.focus, !0), this.lengthDimension.hide(), this.lengthDimension.draw(), this.snapIndicator  &&  this.snapIndicator.hide(), this.freePickCircleIndicator  &&  this.freePickCircleIndicator.hide(), this.fromPointSelected = !1, this.tracingPosition = void 0, this.pos = void 0, this.snappedLines = void 0, this.snapSelected = !1, this.snapPosition = void 0, this.enableUndoRedo()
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

    var e = [],
    t = HSApp.App.getApp().floorplan;
    t.scene.activeLayer.forEachWall((function(t) {

        HSCore.Util.Wall.isArcWall(t)  ||  e.push(t)
    })), this.inference.setSnapWalls(e), this.inference.setSnapLines([]);
var n = t.scene.activeLayer.underlay;
null  !=  n  &&  n.show  &&  n.cadPoints  &&  n.cadPoints.length > 0 ? this.inference.setSnapCADPoints(n.cadPoints.map(function(e) {

    var t = HSApp.View.SVG.Util.CanvasPointToModel(e);
    return t = HSCore.Model.Vertex.create(t.x, t.y)
}.bind(this))) : this.inference.setSnapCADPoints([]);
var i = this.isCenterMode();
this.inference.enableWallAxes = i, this.inference.enableWallBorders = !i
}
}, {

key: "isCenterMode",
value: function() {

    return "centerMode"   == =  this.cmd.mode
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
this.inference.setSnapLines(n);
var c = this.isCenterMode();
this.inference.enableWallAxes = c, this.inference.enableWallBorders = !c
}
}, {

key: "isLastPointOnPath",
value: function() {

    var e = this.path.length;
    if (e < 4) return !1;
    for (var t = this.path[e - 1], n = 0, i = this.path.length - 3; n < i; n++) {

        var a = this.path[n],
        o = this.path[n + 1];
        if (HSCore.Util.Math.isPointInLineSegment(t, a, o)) return !0
    }
return !1
}
}, {

key: "onDraw",
value: function() {

    var e, t;
    this.updateInference();
    this.context;
    if (this.element) {

        var n = this.drawing;
        if (!this.layer.hasChild(n))
        for (e = 0, t = this.element.length; e < t; ++e) this.layer.appendChild(this.element[e]);
        this._updatePositionIndicator(), this.updateLengthDimension(), this.lengthDimension.draw()
    } else {

    for (this.freePickCircleIndicator = this.context.circle(2 * this.snapIndicatorRadius).center(0, 0).attr(this.freePickCircleStyle), this.element = [this.freePickCircleIndicator, this.drawing]; e < t; ++e) this.layer.appendChild(this.element[e]);
    for (this.drawing, this.freePickCircleIndicator.hide(), this.snapIndicator = this.context.circle(16).center(0, 0).attr(this.snapCircleStyle), this.snapIndicator.click(this.onMouseDown.bind(this)), this.element = [this.snapIndicator, this.drawing], e = 0, t = this.element.length; e < t; ++e) this.layer.appendChild(this.element[e]);
    this.drawing, this.snapIndicator.hide(), this.onDraw()
}
}
}, {

key: "_updatePositionIndicator",
value: function() {

    this.fromPointSelected  &&  this.freePickCircleIndicator  &&  this.cursorInCanvas  &&  (this.freePickCircleIndicator.attr({

        cx: this.cursorInCanvas.x,
        cy: this.cursorInCanvas.y
    }), this.freePickCircleIndicator.show())
}
}, {

key: "_clearTrace",
value: function() {

    void 0  ! ==   this._tracingTimer  &&  clearTimeout(this._tracingTimer)
}
}, {

key: "_updateSnapPosition",
value: function(e) {

    var t = HSApp.View.SVG.Util.ModelPointToCanvas([e.x, e.y]);
    this.snapPosition = new HSCore.Util.Math.Vec2(t[0], t[1]), this.cursorInCanvas = this.snapPosition.clone()
}
}, {

key: "_showSnapIndicator",
value: function() {

    this.snapIndicator  &&  this.snapPosition  &&  (this.snapIndicator.attr({

        cx: this.snapPosition.x,
        cy: this.snapPosition.y
    }), this.snapIndicator.show())
}
}, {

key: "_hideSnapIndicator",
value: function() {

    this.snapIndicator  &&  this.snapIndicator.hide()
}
}, {

key: "trySnapToOutlineIntersecPoint",
value: function(e, t) {

    if (!e  ||  0   == =  e.length) return !1;
    for (var n = [], i = 0; i < e.length; i++) {

        var a = new HSCore.Util.Math.Vec2(e[i].x, e[i].y),
        o = HSCore.Util.Math.Vec2.distance(this.cursorPos, a);
        if (Math.abs(o) < this.snapRadius) {

            var r = (i + e.length - 1) % e.length,
            l = (i + 1) % e.length,
            s = [new HSCore.Util.Math.Line(e[r].x, e[r].y, e[i].x, e[i].y), new HSCore.Util.Math.Line(e[i].x, e[i].y, e[l].x, e[l].y)];
            n.push({

                point: a,
                distance: o,
                lines: s
            })
    }
}
if (n.length > 0) {

    var c = 0;
    return n.forEach((function(e, t) {

        n[c].distance > e.distance  &&  (c = t)
    })), Object.assign(t, n[c]), !0
}
return !1
}
}, {

key: "getNearestWallInfo",
value: function(e, t) {

    HSApp.App.getApp();
    var n = !0,
    i = {
    };
return t.forEach((function(t) {

    var a = t.segment,
    o = GeLib.LineUtils.getClosestPointOfSegment(a, e),
    r = HSCore.Util.Math.getDistance(o, e);
    (n  ||  r < i.distance)  &&  (n = !1, i = {

        point: o,
        distance: r,
        wall: t.wall
    })
})), i
}
}, {

key: "filterOutllines",
value: function(e, t) {

    var n = HSCore.Util.Wall.getWallDirection(t),
    i = e.filter((function(e) {

        var t = new THREE.Vector3(e.x0 - e.x1, e.y0 - e.y1, 0);
        return GeLib.VectorUtils.isParallel(t, n)
    }));
return 0   == =  i.length  &&  (i = [new HSCore.Util.Math.Line(t.from.x, t.from.y, t.to.x, t.to.y)]), i
}
}, {

key: "trySnapToWall",
value: function(e) {

    var t = !1,
    n = HSApp.App.getApp(),
    i = n.getActive2DView(),
    a = this,
    o = void 0;
    return n.floorplan.scene.activeLayer.forEachWall((function(n) {

        var r;
        if (n.bound.isValid()  &&  (!o  ||  HSCore.Util.Wall.isWallConnected(o, n))) {

            var l = {
            };
        if (t) {

            var s = i.displayList[n.ID];
            if (a.trySnapToOutlineIntersecPoint(s.geometry, l)) {

                var c = {

                    lines: r = a.filterOutllines(l.lines, n),
                    wall: n
                };
            e.linesInfo.push(c)
        }
} else {

var u = i.displayList[n.ID];
(t = a.trySnapToOutlineIntersecPoint(u.geometry, l))  &&  (o = n, r = a.filterOutllines(l.lines, n), e.linesInfo = [{

        lines: r,
        wall: n
    }], e.point = l.point)
}
}
})), t
}
}, {

key: "isWallEndPoint",
value: function(e, t) {

    return HSCore.Util.Math.nearlyEquals(e.x, t.from.x)  &&  HSCore.Util.Math.nearlyEquals(e.y, t.from.y)  ||  HSCore.Util.Math.nearlyEquals(e.x, t.to.x)  &&  HSCore.Util.Math.nearlyEquals(e.y, t.to.y)
}
}, {

key: "onMouseMove",
value: function(e, t, n) {

    var i = HSApp.View.SVG.Util.ScreenPointToModel([t, n], this.context);
    if (this.fromPointSelected) {

        var a = new THREE.Vector3(i[0], i[1], 0);
        if (this.snapPosition) {

            this.tracingPosition = HSApp.View.SVG.Util.CanvasPointToModel(this.snapPosition);
            var o = [];
            if (this.snappedLines.forEach((function(e) {

                e.lines.forEach((function(t) {

                    var n = new THREE.Vector3(t.x0, t.y0, 0),
                    i = new THREE.Vector3(t.x1, t.y1, 0),
                    a = new THREE.Line3(n, i);
                    o.push({

                        segment: a,
                        wall: e.wall
                    })
            }))
    })), this.wallInfo = this.getNearestWallInfo(a, o), !this.wallInfo.point  ||  !this.wallInfo.wall) return;
var r = new THREE.Line3(GeLib.VectorUtils.toTHREEVector3(this.wallInfo.wall.from), GeLib.VectorUtils.toTHREEVector3(this.wallInfo.wall.to)),
l = GeLib.LineUtils.getClosestPointOfSegment(r, this.wallInfo.point),
s = HSApp.View.SVG.Util.ModelPointToCanvas(l);
this.cursorInCanvas = {

    x: s.x,
    y: s.y
}, this.pos = {

x: this.wallInfo.point.x,
y: this.wallInfo.point.y
}
}
} else {

this.cursorPos.x = i[0], this.cursorPos.y = i[1];
var c = {
};
if (this.trySnapToWall(c)) {

    this._updateSnapPosition(c.point), void 0  ! ==   this._tracingTimer  &&  clearTimeout(this._tracingTimer), this.tracingPosition = HSApp.View.SVG.Util.CanvasPointToModel(this.snapPosition);
    var u = this;
    this._tracingTimer = setTimeout((function() {

        var e = !0;
        if (u.snapPosition) {

            var t = HSApp.View.SVG.Util.CanvasPointToModel(u.snapPosition);
            if (HSCore.Util.Math.isSamePoint(u.tracingPosition, t, .001)) u.snapSelected = !0, u.snappedLines = c.linesInfo, u.freePickCircleIndicator.hide(), u._showSnapIndicator(), HSApp.App.getApp().hotkey.registerHotkey("esc", (function() {

                u.cmd.onESC()
            }), u.cmd.type), e = !1
    }
e  &&  (u.freePickCircleIndicator.show(), u.snapIndicator.hide(), u.tracingPosition = void 0, u.snappedLines = void 0, u.snapSelected = !1, HSApp.App.getApp().hotkey.unregisterHotkey("esc", (function() {

    u.cmd.onESC()
}), u.cmd.type));
clearTimeout(this._tracingTimer), u._tracingTimer = void 0
}), 10)
} else this.reset()
}
this.draw()
}
}, {

key: "cutDone",
value: function() {

    if (this.pos  &&  this.wallInfo.wall) {

        var e = HSCore.Util.Math.Vec2.fromCoordinate(this.pos).subtract(this.wallInfo.wall.from).magnitude() / this.wallInfo.wall.length,
        t = {

            wall: this.wallInfo.wall,
            lerp: e
        };
    HSApp.App.getApp().cmdManager.receive("gizmo.freecutwall", t), this.reset()
}
}
}, {

key: "onMouseDown",
value: function(e, t, n) {

    0   == =  e.button  &&  (this.fromPointSelected ? this.cutDone() : this.snapSelected  &&  (this.fromPointSelected = !0)), this._clearTrace()
}
}, {

key: "onESC",
value: function() {

    this.reset(), HSApp.App.getApp().hotkey.unregisterHotkey("esc", (function() {

        this.cmd.onESC()
    }), this.cmd.type)
}
}, {

key: "onCleanup",
value: function() {

    var e, n, i, a, o;
    this.lengthDimension.hide(), this.lengthDimension.deactivate(), this.enableUndoRedo(), this.isCenterMode()  ||  LiveHint.hide(), this.snapIndicator  &&  this.snapIndicator.hide(), this.freePickCircleIndicator  &&  this.freePickCircleIndicator.hide(), HSApp.App.getApp().hotkey.unregisterHotkey("esc", (function() {

        this.cmd.onESC()
    }), this.cmd.type), (e = t, n = "onCleanup", i = this, o = l(r(1 & (a = 3) ? e.prototype : e), n, i), 2 & a  &&  "function"  ==  typeof o ? function(e) {

    return o.apply(i, e)
} : o)([])
}
}, {

key: "updateLengthDimension",
value: function() {

    if (this.tracingPosition  &&  this.pos) {

        var e = void 0;
        if (HSCore.Util.Math.nearlyEquals(this.tracingPosition.x, this.pos.x)) {

            if (HSCore.Util.Math.nearlyEquals(this.tracingPosition.y, this.pos.y)) return;
            e = this.tracingPosition.y > this.pos.y ? [this.pos, this.tracingPosition] : [this.tracingPosition, this.pos]
        } else e = this.tracingPosition.x < this.pos.x ? [this.pos, this.tracingPosition] : [this.tracingPosition, this.pos];
    var t = HSApp.View.SVG.Util.ModelToScreenFactor(this.context),
    n = this.dimOffsetPixelLength / t,
    i = new HSCore.Util.Math.Vec2(e[1].x - e[0].x, e[1].y - e[0].y);
    i.normalize();
    var a = Math.abs(i.y) + 1,
    o = HSCore.Util.Math.Vec2.rotateAroundPoint(i, {

        x: 0,
        y: 0
    }, -Math.PI / 2),
r = o.clone().scale(n * a),
l = o.clone().scale(0),
s = -HSCore.Util.Math.getAngleHorizontaleCCW(e[0], e[1]),
c = HSCore.Util.Math.Vec2.fromCoordinate(e[0]),
u = HSCore.Util.Math.Vec2.fromCoordinate(e[1]),
d = HSCore.Util.Math.Vec2.lerp(c, u, .5);
c.add(r), u.add(r), d.add(r).add(l);
var p = this.lengthDimension;
p.start = c, p.end = u, p.textPosition = d, p.rotation = s, this.lengthDimension.active  ||  this.lengthDimension.activate(), this.lengthDimension.updateState(this.lengthDimension.LinearDimensionStateEnum.focus, !0), this.lengthDimension.show()
}
}
}, {

key: "_onLengthValueChanged",
value: function(e) {

    var t = [this.tracingPosition, this.pos];
    if (t) {

        var n = e.data.value;
        if (n  &&  !(Math.abs(n) < .001)) {

            var i = HSCore.Util.Math.Vec2.difference(t[1], t[0]);
            i.normalize(), i.scale(n), this.pos.x = t[0].x + i.x, this.pos.y = t[0].y + i.y
        }
}
}
}, {

key: "_onLengthValueChanging",
value: function(e) {
}
}, {

key: "_onLengthValueChangeCommit",
value: function(e) {

    e.data.commitType  ! ==   this.lengthDimension.LinearDimensionCommitTypeEnum.click  &&  e.data.commitType  ! ==   this.lengthDimension.LinearDimensionCommitTypeEnum.tab  &&  (this.cutDone(), this.draw())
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
}(HSApp.View.SVG.Temp);
e.exports = {

    FreeCutWall: d
}
}

/**
 * Module: CreateRectWalls
 * Original ID: 434564
 * Exports: CreateRectWalls
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CreateRectWalls = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(713688)),
c = i(n(690294));

function u(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
var p = HSApp.View.SVG.LinearDimension,
g = HSApp.View.SVG.LinearDimensionStateEnum,
h = HSApp.View.SVG.LinearDimensionCommitTypeEnum;
t.CreateRectWalls = function(e) {

    function t(e, n, i) {

        var o;
        (0, a.default)(this, t),
        (o = u(this, t, [e, n, i, !1])).fp = HSApp.App.getApp().floorplan,
        o.dimOffsetPixelLength = 15,
        o.inference = new HSApp.View.SVG.PointInference(e),
        o.alignmentLines = [];
        var r = HSApp.App.getApp();
        o.signalHook.listen(r.appSettings.signalValueChanged, o._onSettingChanged).listen(i.signalRequestCommitted, o.reset),
        o.pathStyle = {

            "stroke-dasharray": "- ",
            stroke: "#4d9bd6"
        },
    o._currentWallWidth = e.document.lastWallWidth  ||  e.document.globalWallWidth;
    var l = o.currentWallWidth * HSFPConstants.Constants.PIXEL_TO_M_FACTOR;
    return o.previewStyle = {

        fill: "#c5daeb",
        stroke: "#a8ceec",
        "stroke-width": l,
        "stroke-opacity": .8,
        "fill-opacity": .5
    },
o._onInputSwitching = o._onInputSwitching.bind(o),
o._onLengthValueChangeCommit = o._onLengthValueChangeCommit.bind(o),
o._onWidthValueChangeCommit = o._onWidthValueChangeCommit.bind(o),
o._onViewBoxChanged = o._onViewBoxChanged.bind(o),
o.lengthDimension = new p(e, n, i),
o.lengthDimension.updateState(g.editable, !0),
o.lengthDimension.min = HSConstants.Constants.MIN_WALL_LENGTH,
o.lengthDimension.max = HSConstants.Constants.MAX_WALL_LENGTH,
o.signalHook.listen(o.lengthDimension.valueChangeCommit, o._onLengthValueChangeCommit),
o.widthDimension = new p(e, n, i),
o.widthDimension.updateState(g.editable, !0),
o.widthDimension.min = HSConstants.Constants.MIN_WALL_LENGTH,
o.widthDimension.max = HSConstants.Constants.MAX_WALL_LENGTH,
o.signalHook.listen(o.widthDimension.valueChangeCommit, o._onWidthValueChangeCommit).listen(o.context.hscanvas.signalViewBoxChanged, o._onViewBoxChanged),
o.reset(),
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

key: "reset",
value: function() {

    this.orig = [1e4, 1e4], this.path = [], this.pos = void 0, this.isPreview  &&  this._deactivateDimension(), this.isPreview = !1, this.activeDim = void 0, this.resetInference(), this.lengthDimension.hide(), this.lengthDimension.draw(), this.widthDimension.hide(), this.widthDimension.draw(), this.previewElement  &&  this.previewElement.attr({

        d: ""
    }), this.pathElement  &&  this.pathElement.attr({

    d: ""
})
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

key: "doSnapping",
value: function(e, t) {

    var n = {
    };
if (this.snapToOpening(e, n));
else if (this.inference.solve(e, n, t)) {

    var i = n.indicateLines;
    this.updateAlignmentLines(i), n.offset  &&  (this.pos.x  +=  n.offset.x, this.pos.y  +=  n.offset.y)
} else this.hideAlignmentLines()
}
}, {

key: "snapToOpening",
value: function(e, t) {

    var n = !1;
    return this.context.application.floorplan.forEachContent((function(i) {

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

var o = new HSCore.Util.Math.Vec2(a.x, a.y);
o.rotate(HSCore.Util.Math.toRadians(360 - i.rotation)), o = o.add(i), HSCore.Util.Math.isSamePoint(e, o, .1)  &&  (t.point = o, n = !0, this.pos.x = o.x, this.pos.y = o.y)
}), this)
}
}), this), n
}
}, {

key: "onESC",
value: function() {

    this.reset(), HSApp.App.getApp().hotkey.unregisterHotkey("esc", (function() {

        this.cmd.onESC()
    }), this.cmd.type)
}
}, {

key: "resetInference",
value: function() {

    var e = [],
    t = HSApp.App.getApp().floorplan,
    n = t.scene.activeLayer,
    i = [n];
    n.prev  &&  i.push(n.prev), i.forEach((function(t) {

        t.forEachWall((function(t) {

            HSCore.Util.Wall.isArcWall(t)  ||  e.push(t)
        }))
})), this.inference.setSnapWalls(e);
var a = t.scene.activeLayer.underlay;
null  !=  a  &&  a.show  &&  a.cadPoints  &&  a.cadPoints.length > 0 ? this.inference.setSnapCADPoints(a.cadPoints.map(function(e) {

    var t = HSApp.View.SVG.Util.CanvasPointToModel(e);
    return t = HSCore.Model.Vertex.create(t.x, t.y)
}.bind(this))) : this.inference.setSnapCADPoints([]);
var o = this.inference.getLayerSlabSnapLines(n);
this.inference.setSnapLines(o);
this.isCenterMode();
this.inference.enableWallAxes = !0, this.inference.enableWallBorders = !1
}
}, {

key: "updateInference",
value: function() {

    for (var e = [], t = this.path.length - 1, n = 0, i = t; n < i; n++) {

        var a = this.path[n],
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
e.push(o, r)
}
if (t > 2)
for (; n < i; n++) {

    var l = this.path[n],
    s = this.path[n + 1];
    e.push([{

            x: l.x,
            y: l.y
        }, {

        x: s.x,
        y: s.y
    }])
}
var c = HSApp.App.getApp().floorplan.scene.activeLayer;
e = e.concat(this.inference.getLayerSlabSnapLines(c)), this.inference.setSnapLines(e);
var u = this.isCenterMode();
this.inference.enableWallAxes = u, this.inference.enableWallBorders = !u
}
}, {

key: "isCenterMode",
value: function() {

    return !1
}
}, {

key: "onDraw",
value: function() {

    var e;
    this.updateInference();
    var t = this.context;
    if (this.element) {

        this.drawing;
        if (!this.layer.hasChild(this.drawing)) {

            e = 0;
            for (var n = this.element.length; e < n; ++e) this.layer.appendChild(this.element[e])
        }
    this.updateStrokePath();
    var i = this.currentWallWidth * HSFPConstants.Constants.PIXEL_TO_M_FACTOR;
    this.previewElement.attr("stroke-width", i), this.updatePreview(), this.updateLengthDimension(), this.updateWidthDimension()
} else {

for (this.element = [], this.previewElement = t.path().attr(this.previewStyle), this.pathElement = t.path().attr(this.pathStyle), HSApp.View.SVG.Util.addStyleAttr(this.pathElement.node, "pointer-events : none;"), this.element.push(this.pathElement, this.previewElement, this.drawing), e = 0; e < 2; e++) {

    var a = t.path().attr({

        "stroke-width": 1,
        stroke: "#ff521d"
    }).hide();
this.alignmentLines.push(a), this.element.push(a)
}
this.onDraw()
}
}
}, {

key: "_buildPathSVGString",
value: function(e) {

    var t = "";
    if (4  ! ==   e.length) return t;
    for (var n = HSFPConstants.Constants.PIXEL_TO_M_FACTOR, i = 0, a = e.length; i < a; i++) t  +=  (0   == =  i ? "M" : "L") + Math.round(e[i].x * n) + ", " + Math.round(-e[i].y * n);
    return t  +=  "Z"
}
}, {

key: "_buildStrokeSVGString",
value: function() {

    var e = this._getInnerRoomPoints();
    return this._buildPathSVGString(e)
}
}, {

key: "_buildPreviewSVGString",
value: function() {

    var e = this._getMidRoomPoints();
    return this._buildPathSVGString(e)
}
}, {

key: "_addPoint",
value: function() {

    0  ! ==   this.path.length  &&  HSCore.Util.Math.isSamePoint(this.pos, this.path[0])  ||  this.path.push({

        x: this.pos.x,
        y: this.pos.y
    })
}
}, {

key: "_getRoomPoints",
value: function(e) {

    var t = [];
    if (2  ! ==   this.path.length) return t;
    t = [{

            x: this.path[0].x,
            y: this.path[0].y
        }, {

        x: this.path[1].x,
        y: this.path[0].y
    }, {

    x: this.path[1].x,
    y: this.path[1].y
}, {

x: this.path[0].x,
y: this.path[1].y
}];
var n = HSCore.Util.Collision.OffsetPolygon([t], e);
return t = n[0]  ||  n
}
}, {

key: "_getMidRoomPoints",
value: function() {

    return this._getRoomPoints(this.currentWallWidth / 2)
}
}, {

key: "_getInnerRoomPoints",
value: function() {

    return this._getRoomPoints(0)
}
}, {

key: "onDragMove",
value: function(e, t, n) {

    this.onMouseMove(e, t, n)
}
}, {

key: "onMouseMove",
value: function(e, t, n) {

    (this.onMouseEvent(e, t, n), e.ctrlKey  ||  this.doSnapping(this.pos, {
    }), this.path)  &&  (1  ==  this.path.length ? this._addPoint() : 2  ==  this.path.length  &&  (this.path.pop(), this._addPoint()), this.activeDim  &&  (this.activeDim.updateState(g.focus, !0), this.activeDim.draw()), HSApp.App.getApp().cmdManager.current   == =  this.cmd  &&  this.draw())
}
}, {

key: "onMouseDown",
value: function(e, t, n) {

    var i = this;
    this.onMouseEvent(e, t, n);
    var a = this;
    0   == =  e.button  &&  (2   == =  this.path.length ? this._createRoom() : (this._addPoint(), a.isPreview = !0, a._activateDimension(), a.setActiveDimension(a.lengthDimension)));
    var o = HSApp.App.getApp();
    0   == =  this.path.length ? o.hotkey.unregisterHotkey("esc", (function() {

        i.cmd.onESC()
    }), this.cmd.type) : 1   == =  this.path.length  &&  o.hotkey.registerHotkey("esc", (function() {

    i.cmd.onESC()
}), this.cmd.type)
}
}, {

key: "onMouseEvent",
value: function(e, t, n) {

    var i = HSApp.View.SVG.Util.ScreenPointToCanvas([t, n], this.context);
    this.orig = i;
    var a = HSApp.View.SVG.Util.CanvasPointToModel(i);
    this.pos = new HSCore.Util.Math.Vec2(a[0], a[1])
}
}, {

key: "onCleanup",
value: function() {

    var e, n, i, a, o;
    this.orig = void 0, this.path = [], this.pos = void 0, this.lengthDimension.cleanup(), this.lengthDimension = void 0, this.widthDimension.cleanup(), this.widthDimension = void 0, this.previewElement = void 0, this.pathElement = void 0, HSApp.App.getApp().hotkey.unregisterHotkey("esc", (function() {

        this.cmd.onESC()
    }), this.cmd.type), (e = t, n = "onCleanup", i = this, a = 3, o = (0, s.default)((0, l.default)(1 & a ? e.prototype : e), n, i), 2 & a  &&  "function"  ==  typeof o ? function(e) {

    return o.apply(i, e)
} : o)([])
}
}, {

key: "updateStrokePath",
value: function() {

    if (this.isPreview) {

        var e = this._buildStrokeSVGString();
        this.pathElement.attr("d")  ! ==   e  &&  this.pathElement.attr({

            d: e
        })
} else this.pathElement.attr({

d: ""
})
}
}, {

key: "updatePreview",
value: function() {

    if (this.isPreview) {

        var e = this._buildPreviewSVGString();
        this.previewElement.attr("d")  ! ==   e  &&  this.previewElement.attr({

            d: e
        })
} else this.previewElement.attr({

d: ""
})
}
}, {

key: "getStartPaths",
value: function() {

    var e = {

        length: void 0,
        width: void 0
    };
return this.isPreview  &&  2   == =  this.path.length ? (e.length = [{

        x: this.path[0].x,
        y: this.path[0].y
    }, {

    x: this.path[1].x,
    y: this.path[0].y
}], e.width = [{

x: this.path[1].x,
y: this.path[0].y
}, {

x: this.path[1].x,
y: this.path[1].y
}], e) : e
}
}, {

key: "getDimensionPaths",
value: function() {

    var e = {

        length: void 0,
        width: void 0
    },
t = this._getInnerRoomPoints();
return this.isPreview  &&  4   == =  t.length ? (e.length = [t[0], t[1]], e.width = [t[3], t[0]], e) : e
}
}, {

key: "updateLengthDimension",
value: function() {

    var e = this.getDimensionPaths();
    this.updateDimension(this.lengthDimension, e.length)
}
}, {

key: "updateWidthDimension",
value: function() {

    var e = this.getDimensionPaths();
    this.updateDimension(this.widthDimension, e.width)
}
}, {

key: "updateDimension",
value: function(e, t) {

    if (!t  ||  !this.isPreview  ||  HSCore.Util.Math.getDistance(t[0], t[1]) < this.currentWallWidth) return e.hide(), void e.draw();
    var n = new HSCore.Util.Math.Vec2(t[1].x - t[0].x, t[1].y - t[0].y);
    n.normalize();
    var i = HSCore.Util.Math.Vec2.rotateAroundPoint(n, {

        x: 0,
        y: 0
    }, Math.PI / 2),
a = -HSCore.Util.Math.getAngleHorizontaleCCW(t[0], t[1]),
o = HSApp.View.SVG.Util.ModelToScreenFactor(this.context),
r = this.dimOffsetPixelLength / o,
l = i.clone().scale(r),
s = HSCore.Util.Math.Vec2.fromCoordinate(t[0]),
c = HSCore.Util.Math.Vec2.fromCoordinate(t[1]),
u = HSCore.Util.Math.Vec2.lerp(s, c, .5);
s.add(l), c.add(l), u.add(l), e.start = s, e.end = c, e.textPosition = u, e.rotation = a, e.active  ||  e.activate(), e.show(), e.draw()
}
}, {

key: "_updateWall",
value: function(e, t) {

    var n = e.data.value;
    if (n  &&  t  &&  !(Math.abs(n) < .001)) {

        var i = HSCore.Util.Math.Vec2.difference(t[1], t[0]);
        i.normalize(), i.scale(n), this.pos.x = i.x ? t[0].x + i.x : this.pos.x, this.pos.y = i.y ? t[0].y + i.y : this.pos.y, this.isPreview  &&  (this.path.pop(), this._addPoint())
    }
}
}, {

key: "isValidCommit",
value: function(e) {

    return e.data.commitType  ! ==   h.click
}
}, {

key: "_onLengthValueChangeCommit",
value: function(e) {

    if (this.isValidCommit(e)) {

        var t = this.getStartPaths().length;
        t  &&  (this._updateWall(e, t), this.draw(), e.data.commitType   == =  h.enter  &&  this._onInputSwitching())
    }
}
}, {

key: "_onWidthValueChangeCommit",
value: function(e) {

    if (this.isValidCommit(e)) {

        var t = this.getStartPaths().width;
        t  &&  (this._updateWall(e, t), e.data.commitType   == =  h.enter  &&  (this._createRoom(), this.isPreview = !1), this.draw())
    }
}
}, {

key: "_onViewBoxChanged",
value: function() {

    HSApp.App.getApp().cmdManager.current   == =  this.cmd  &&  this.draw()
}
}, {

key: "_activateDimension",
value: function() {

    [this.lengthDimension, this.widthDimension].forEach((function(e) {

        e.inputSwitching.listen(this._onInputSwitching, this)
    }), this)
}
}, {

key: "_deactivateDimension",
value: function() {

    [this.lengthDimension, this.widthDimension].forEach((function(e) {

        e.inputSwitching.unlisten(this._onInputSwitching, this)
    }), this)
}
}, {

key: "_onInputSwitching",
value: function(e) {

    if (this.activeDim) {

        for (var t = [this.lengthDimension, this.widthDimension], n = -1, i = 0; i < t.length; ++i) {

            if (t[i]   == =  this.activeDim) {

                n = i;
                break
            }
    }
if (-1  ! ==   n) {

    var a = t[(n + 1) % t.length];
    this.setActiveDimension(a)
}
}
}
}, {

key: "setActiveDimension",
value: function(e) {

    e  ! ==   this.activeDim  &&  (this.activeDim = e, [this.lengthDimension, this.widthDimension].forEach((function(e) {

        e  ! ==   this.activeDim  &&  (e.updateState(g.focus, !1), e.draw())
    }), this));
this.activeDim.updateState(g.focus, !0), this.activeDim.draw()
}
}, {

key: "_onSettingChanged",
value: function(e) {

    "defaultGlobalWallWidth"   == =  e.data.fieldName  &&  (this.currentWallWidth = this.context.document.globalWallWidth, this.isPreview  &&  this.draw())
}
}, {

key: "_createRoom",
value: function() {

    var e = HSApp.App.getApp().cmdManager,
    t = this._getMidRoomPoints();
    4   == =  t.length  &&  e.receive("gizmo.createroom", {

        roomTemplatePoints: t,
        wallWidth: this.currentWallWidth
    })
}
}])
}(HSApp.View.SVG.Temp)
}
